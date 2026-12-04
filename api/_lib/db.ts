import { createHash, timingSafeEqual } from 'node:crypto';
import { neon } from '@neondatabase/serverless';

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super('DATABASE_URL belum dikonfigurasi. Hubungkan Neon Postgres di Vercel Marketplace terlebih dahulu.');
    this.name = 'DatabaseNotConfiguredError';
  }
}

let cachedSql: ReturnType<typeof neon> | null = null;
let schemaInitialized = false;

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
    CREATE TABLE IF NOT EXISTS teacher_settings (
      id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
      pin_hash TEXT NOT NULL,
      teacher_name TEXT NOT NULL DEFAULT 'Guru',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS teacher_assignments (
      code TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      teacher_name TEXT NOT NULL,
      teacher_pin_hash TEXT NOT NULL,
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

export function hashTeacherPin(pin: string): string {
  const salt = process.env.TEACHER_PIN_SALT || 'petualangan-matematika-cilik-v1';
  return createHash('sha256').update(`${salt}:${pin.trim()}`).digest('hex');
}

export function safeHashEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export interface TeacherAuthStatus {
  configured: boolean;
  lockedByEnv: boolean;
  pinHash: string | null;
  teacherName: string;
}

export async function getTeacherAuthStatus(
  sql: ReturnType<typeof neon>
): Promise<TeacherAuthStatus> {
  const envPin = process.env.TEACHER_ACCESS_PIN?.trim();
  if (envPin && envPin.length >= 4) {
    return {
      configured: true,
      lockedByEnv: true,
      pinHash: hashTeacherPin(envPin),
      teacherName: 'Guru',
    };
  }

  const rows = (await sql`
    SELECT pin_hash, teacher_name
    FROM teacher_settings
    WHERE id = 1
    LIMIT 1
  `) as Record<string, unknown>[];

  if (rows.length === 0) {
    return {
      configured: false,
      lockedByEnv: false,
      pinHash: null,
      teacherName: 'Guru',
    };
  }

  return {
    configured: true,
    lockedByEnv: false,
    pinHash: String(rows[0].pin_hash),
    teacherName: String(rows[0].teacher_name || 'Guru'),
  };
}

export type TeacherPinVerification =
  | {
      ok: true;
      teacherName: string;
      lockedByEnv: boolean;
    }
  | {
      ok: false;
      statusCode: 401 | 403;
      error: 'PIN_NOT_CONFIGURED' | 'PIN_REQUIRED' | 'INVALID_PIN';
      message: string;
    };

export async function verifyTeacherPin(
  sql: ReturnType<typeof neon>,
  pin: string | null | undefined
): Promise<TeacherPinVerification> {
  const status = await getTeacherAuthStatus(sql);
  if (!status.configured || !status.pinHash) {
    return {
      ok: false,
      statusCode: 403,
      error: 'PIN_NOT_CONFIGURED',
      message: 'PIN Guru belum diatur. Buka Mode Guru untuk pengaturan awal.',
    };
  }

  const cleaned = (pin || '').trim();
  if (cleaned.length < 4) {
    return {
      ok: false,
      statusCode: 401,
      error: 'PIN_REQUIRED',
      message: 'Masukkan PIN Guru yang benar.',
    };
  }

  const candidateHash = hashTeacherPin(cleaned);
  if (!safeHashEquals(candidateHash, status.pinHash)) {
    return {
      ok: false,
      statusCode: 401,
      error: 'INVALID_PIN',
      message: 'PIN Guru salah! Hanya guru yang dapat mengakses halaman ini.',
    };
  }

  return {
    ok: true,
    teacherName: status.teacherName,
    lockedByEnv: status.lockedByEnv,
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

export function jsonResponse(body: unknown, status: number = 200): Response {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}
