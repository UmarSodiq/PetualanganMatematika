import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { neon } from '@neondatabase/serverless';

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super('DATABASE_URL belum dikonfigurasi. Hubungkan Neon Postgres di Vercel Marketplace terlebih dahulu.');
    this.name = 'DatabaseNotConfiguredError';
  }
}

let cachedSql: ReturnType<typeof neon> | null = null;
let schemaInitialized = false;

export const SESSION_COOKIE_NAME = 'teacher_session';
const SESSION_MAX_AGE_SECONDS = 14 * 24 * 60 * 60; // 14 days

export function getSql() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) {
    throw new DatabaseNotConfiguredError();
  }
  if (!cachedSql) {
    cachedSql = neon(url);
  }
  return cachedSql;
}

export async function ensureSchema() {
  const sql = getSql();
  if (schemaInitialized) return sql;

  await sql`
    CREATE TABLE IF NOT EXISTS teachers (
      id SERIAL PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      school_name TEXT NOT NULL DEFAULT '',
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    ALTER TABLE teachers
    ADD COLUMN IF NOT EXISTS username TEXT
  `;

  const emailCol = (await sql`
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'teachers'
      AND column_name = 'email'
    LIMIT 1
  `) as Record<string, unknown>[];

  if (emailCol.length > 0) {
    await sql`
      UPDATE teachers
      SET username = LOWER(TRIM(email))
      WHERE (username IS NULL OR username = '')
        AND email IS NOT NULL
        AND TRIM(email) <> ''
    `;

    await sql`
      ALTER TABLE teachers
      ALTER COLUMN email DROP NOT NULL
    `;
  }

  await sql`
    CREATE UNIQUE INDEX IF NOT EXISTS idx_teachers_username
    ON teachers (username)
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS teacher_sessions (
      token_hash TEXT PRIMARY KEY,
      teacher_id INTEGER NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
      expires_at TIMESTAMPTZ NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS idx_teacher_sessions_teacher_id
    ON teacher_sessions (teacher_id)
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS teacher_assignments (
      code TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      teacher_name TEXT NOT NULL,
      teacher_pin_hash TEXT NOT NULL DEFAULT '',
      teacher_id INTEGER REFERENCES teachers(id) ON DELETE CASCADE,
      difficulty TEXT NOT NULL,
      operation TEXT NOT NULL,
      question_count INTEGER NOT NULL DEFAULT 10,
      is_time_attack BOOLEAN NOT NULL DEFAULT FALSE,
      custom_questions JSONB NOT NULL DEFAULT '[]'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    ALTER TABLE teacher_assignments
    ADD COLUMN IF NOT EXISTS custom_questions JSONB NOT NULL DEFAULT '[]'::jsonb
  `;

  await sql`
    ALTER TABLE teacher_assignments
    ADD COLUMN IF NOT EXISTS teacher_id INTEGER REFERENCES teachers(id) ON DELETE CASCADE
  `;

  await sql`
    ALTER TABLE teacher_assignments
    ALTER COLUMN teacher_pin_hash SET DEFAULT ''
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS idx_assignments_teacher_id
    ON teacher_assignments (teacher_id, created_at DESC)
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS assignment_submissions (
      id SERIAL PRIMARY KEY,
      assignment_code TEXT NOT NULL REFERENCES teacher_assignments(code) ON DELETE CASCADE,
      student_name TEXT NOT NULL,
      student_class TEXT NOT NULL DEFAULT '',
      score INTEGER NOT NULL DEFAULT 0,
      correct_count INTEGER NOT NULL DEFAULT 0,
      total_questions INTEGER NOT NULL DEFAULT 10,
      accuracy INTEGER NOT NULL DEFAULT 0,
      stars INTEGER NOT NULL DEFAULT 1,
      time_seconds INTEGER NOT NULL DEFAULT 0,
      wrong_questions JSONB NOT NULL DEFAULT '[]'::jsonb,
      submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS idx_submissions_assignment_code
    ON assignment_submissions (assignment_code, submitted_at DESC)
  `;

  schemaInitialized = true;
  return sql;
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  if (!password || !stored || !stored.includes(':')) return false;
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, storedHash] = parts;
  if (!salt || !storedHash || !/^[0-9a-f]+$/i.test(storedHash)) return false;

  try {
    const derived = scryptSync(password, salt, 64);
    const storedBuf = Buffer.from(storedHash, 'hex');
    if (derived.length !== storedBuf.length) return false;
    return timingSafeEqual(derived, storedBuf);
  } catch {
    return false;
  }
}

export function hashSessionToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

function isSecureRequest(request: Request): boolean {
  const forwardedProto = request.headers.get('x-forwarded-proto');
  return (
    request.url.startsWith('https://') ||
    forwardedProto === 'https'
  );
}

export function createSessionCookieHeader(token: string, request: Request): string {
  const parts = [
    `${SESSION_COOKIE_NAME}=${token}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    `Max-Age=${SESSION_MAX_AGE_SECONDS}`,
  ];
  if (isSecureRequest(request)) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

export function clearSessionCookieHeader(request: Request): string {
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    'Max-Age=0',
  ];
  if (isSecureRequest(request)) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

export function extractSessionToken(request: Request): string | null {
  const cookieHeader = request.headers.get('cookie');
  if (cookieHeader) {
    const cookies = cookieHeader.split(';');
    for (const part of cookies) {
      const idx = part.indexOf('=');
      if (idx === -1) continue;
      const name = part.slice(0, idx).trim();
      if (name === SESSION_COOKIE_NAME) {
        const value = part.slice(idx + 1).trim();
        if (value) return value;
      }
    }
  }

  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.toLowerCase().startsWith('bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token) return token;
  }

  return null;
}

export async function createTeacherSession(
  sql: ReturnType<typeof neon>,
  teacherId: number
): Promise<string> {
  const rawToken = randomBytes(32).toString('hex');
  const tokenHash = hashSessionToken(rawToken);

  await sql`
    DELETE FROM teacher_sessions
    WHERE teacher_id = ${teacherId} AND expires_at <= NOW()
  `;

  await sql`
    INSERT INTO teacher_sessions (token_hash, teacher_id, expires_at)
    VALUES (${tokenHash}, ${teacherId}, NOW() + INTERVAL '14 days')
  `;

  return rawToken;
}

export interface AuthenticatedTeacher {
  id: number;
  username: string;
  name: string;
  schoolName: string;
  tokenHash: string;
}

export async function getAuthenticatedTeacher(
  sql: ReturnType<typeof neon>,
  request: Request
): Promise<AuthenticatedTeacher | null> {
  const rawToken = extractSessionToken(request);
  if (!rawToken) return null;

  const tokenHash = hashSessionToken(rawToken);
  const rows = (await sql`
    SELECT t.id, t.username, t.name, t.school_name
    FROM teacher_sessions s
    JOIN teachers t ON t.id = s.teacher_id
    WHERE s.token_hash = ${tokenHash} AND s.expires_at > NOW()
    LIMIT 1
  `) as Record<string, unknown>[];

  if (rows.length === 0) return null;

  const row = rows[0];
  return {
    id: Number(row.id),
    username: String(row.username || ''),
    name: String(row.name),
    schoolName: String(row.school_name || ''),
    tokenHash,
  };
}

export function generateAssignmentCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `MTK-${suffix}`;
}

export function jsonResponse(
  body: unknown,
  status: number = 200,
  extraHeaders?: Record<string, string>
): Response {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      ...(extraHeaders || {}),
    },
  });
}
