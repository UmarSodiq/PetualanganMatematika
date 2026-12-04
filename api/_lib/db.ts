import { createHash } from 'node:crypto';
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
    CREATE TABLE IF NOT EXISTS teacher_assignments (
      code TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      teacher_name TEXT NOT NULL,
      teacher_pin_hash TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      operation TEXT NOT NULL,
      question_count INTEGER NOT NULL DEFAULT 10,
      is_time_attack BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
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
