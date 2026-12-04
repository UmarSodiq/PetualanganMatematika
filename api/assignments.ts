import { metric } from '@vercel/functions';
import {
  DatabaseNotConfiguredError,
  ensureSchema,
  generateAssignmentCode,
  hashTeacherPin,
  jsonResponse,
} from './_lib/db.js';

const VALID_DIFFICULTIES = new Set([
  'kelas1',
  'kelas2',
  'kelas3',
  'kelas4',
  'kelas5',
  'kelas6',
  'kelas1_2',
  'kelas3_4',
  'kelas5_6',
]);
const VALID_OPERATIONS = new Set([
  'campur',
  'bilangan',
  'aljabar',
  'pengukuran',
  'geometri',
  'data_peluang',
  'tambah',
  'kurang',
  'kali',
  'bagi',
  'uang',
  'pecahan',
  'waktu',
  'bangun_datar',
  'satuan',
]);

export async function GET(request: Request): Promise<Response> {
  const startedAt = performance.now();
  const url = new URL(request.url);
  const code = url.searchParams.get('code')?.trim().toUpperCase();
  const teacherPin = request.headers.get('x-teacher-pin')?.trim();

  try {
    const sql = await ensureSchema();

    // Public student lookup by assignment code
    if (code) {
      const rows = (await sql`
        SELECT code, title, teacher_name, difficulty, operation, question_count, is_time_attack, created_at
        FROM teacher_assignments
        WHERE code = ${code}
        LIMIT 1
      `) as Record<string, unknown>[];

      if (rows.length === 0) {
        metric('assignments.fetched', 1, { outcome: 'not_found' });
        return jsonResponse({ error: 'NOT_FOUND', message: 'Kode tugas tidak ditemukan.' }, 404);
      }

      const row = rows[0];
      metric('assignments.fetched', 1, { outcome: 'success' });
      return jsonResponse({
        assignment: {
          code: String(row.code),
          title: String(row.title),
          teacherName: String(row.teacher_name),
          difficulty: String(row.difficulty),
          operation: String(row.operation),
          questionCount: Number(row.question_count),
          isTimeAttack: Boolean(row.is_time_attack),
          createdAt: String(row.created_at),
        },
      });
    }

    // Teacher list of assignments by PIN
    if (!teacherPin || teacherPin.length < 4) {
      return jsonResponse(
        { error: 'PIN_REQUIRED', message: 'Masukkan PIN Guru (minimal 4 karakter).' },
        401
      );
    }

    const pinHash = hashTeacherPin(teacherPin);
    const rows = (await sql`
      SELECT
        a.code,
        a.title,
        a.teacher_name,
        a.difficulty,
        a.operation,
        a.question_count,
        a.is_time_attack,
        a.created_at,
        COUNT(s.id)::int AS submission_count,
        COALESCE(ROUND(AVG(s.accuracy))::int, 0) AS avg_accuracy
      FROM teacher_assignments a
      LEFT JOIN assignment_submissions s ON s.assignment_code = a.code
      WHERE a.teacher_pin_hash = ${pinHash}
      GROUP BY a.code
      ORDER BY a.created_at DESC
      LIMIT 50
    `) as Record<string, unknown>[];

    metric('assignments.listed', 1, { outcome: 'success' });
    return jsonResponse({
      assignments: rows.map((row) => ({
        code: String(row.code),
        title: String(row.title),
        teacherName: String(row.teacher_name),
        difficulty: String(row.difficulty),
        operation: String(row.operation),
        questionCount: Number(row.question_count),
        isTimeAttack: Boolean(row.is_time_attack),
        createdAt: String(row.created_at),
        submissionCount: Number(row.submission_count || 0),
        avgAccuracy: Number(row.avg_accuracy || 0),
      })),
    });
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      metric('assignments.fetched', 1, { outcome: 'db_unconfigured' });
      return jsonResponse({ error: 'DATABASE_NOT_CONFIGURED', message: error.message }, 503);
    }
    console.error('[api/assignments GET]', error);
    metric('assignments.fetched', 1, { outcome: 'error' });
    return jsonResponse({ error: 'INTERNAL_ERROR', message: 'Gagal memuat data tugas.' }, 500);
  } finally {
    metric('assignments.duration_ms', performance.now() - startedAt, { method: 'GET' });
  }
}

export async function POST(request: Request): Promise<Response> {
  const startedAt = performance.now();

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const title = String(body.title || '').trim().slice(0, 80);
    const teacherName = String(body.teacherName || '').trim().slice(0, 50);
    const teacherPin = String(body.teacherPin || '').trim();
    const difficulty = String(body.difficulty || 'kelas3_4');
    const operation = String(body.operation || 'campur');
    const isTimeAttack = Boolean(body.isTimeAttack);
    const rawCount = Number(body.questionCount || 10);
    const questionCount = Math.min(25, Math.max(5, Number.isFinite(rawCount) ? Math.round(rawCount) : 10));

    if (!title || !teacherName || teacherPin.length < 4) {
      return jsonResponse(
        { error: 'VALIDATION_ERROR', message: 'Judul tugas, nama guru, dan PIN (min. 4 digit) wajib diisi.' },
        400
      );
    }

    if (!VALID_DIFFICULTIES.has(difficulty) || !VALID_OPERATIONS.has(operation)) {
      return jsonResponse({ error: 'VALIDATION_ERROR', message: 'Pilihan kelas atau topik tidak valid.' }, 400);
    }

    const sql = await ensureSchema();
    const pinHash = hashTeacherPin(teacherPin);

    let code = generateAssignmentCode();
    for (let attempt = 0; attempt < 5; attempt++) {
      const existing = (await sql`SELECT code FROM teacher_assignments WHERE code = ${code} LIMIT 1`) as Record<
        string,
        unknown
      >[];
      if (existing.length === 0) break;
      code = generateAssignmentCode();
    }

    const inserted = (await sql`
      INSERT INTO teacher_assignments (
        code, title, teacher_name, teacher_pin_hash, difficulty, operation, question_count, is_time_attack
      )
      VALUES (
        ${code}, ${title}, ${teacherName}, ${pinHash}, ${difficulty}, ${operation}, ${questionCount}, ${isTimeAttack}
      )
      RETURNING code, title, teacher_name, difficulty, operation, question_count, is_time_attack, created_at
    `) as Record<string, unknown>[];

    const row = inserted[0];
    metric('assignments.created', 1, { outcome: 'success', difficulty, operation });

    return jsonResponse(
      {
        assignment: {
          code: String(row.code),
          title: String(row.title),
          teacherName: String(row.teacher_name),
          difficulty: String(row.difficulty),
          operation: String(row.operation),
          questionCount: Number(row.question_count),
          isTimeAttack: Boolean(row.is_time_attack),
          createdAt: String(row.created_at),
          submissionCount: 0,
          avgAccuracy: 0,
        },
      },
      201
    );
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      metric('assignments.created', 1, { outcome: 'db_unconfigured' });
      return jsonResponse({ error: 'DATABASE_NOT_CONFIGURED', message: error.message }, 503);
    }
    console.error('[api/assignments POST]', error);
    metric('assignments.created', 1, { outcome: 'error' });
    return jsonResponse({ error: 'INTERNAL_ERROR', message: 'Gagal membuat tugas baru.' }, 500);
  } finally {
    metric('assignments.duration_ms', performance.now() - startedAt, { method: 'POST' });
  }
}

export async function DELETE(request: Request): Promise<Response> {
  const startedAt = performance.now();
  const url = new URL(request.url);
  const code = url.searchParams.get('code')?.trim().toUpperCase();
  const teacherPin = request.headers.get('x-teacher-pin')?.trim();

  if (!code || !teacherPin || teacherPin.length < 4) {
    return jsonResponse({ error: 'VALIDATION_ERROR', message: 'Kode tugas dan PIN Guru diperlukan.' }, 400);
  }

  try {
    const sql = await ensureSchema();
    const pinHash = hashTeacherPin(teacherPin);

    const deleted = (await sql`
      DELETE FROM teacher_assignments
      WHERE code = ${code} AND teacher_pin_hash = ${pinHash}
      RETURNING code
    `) as Record<string, unknown>[];

    if (deleted.length === 0) {
      metric('assignments.deleted', 1, { outcome: 'forbidden_or_missing' });
      return jsonResponse({ error: 'NOT_FOUND', message: 'Tugas tidak ditemukan atau PIN tidak cocok.' }, 404);
    }

    metric('assignments.deleted', 1, { outcome: 'success' });
    return jsonResponse({ ok: true, code });
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      return jsonResponse({ error: 'DATABASE_NOT_CONFIGURED', message: error.message }, 503);
    }
    console.error('[api/assignments DELETE]', error);
    metric('assignments.deleted', 1, { outcome: 'error' });
    return jsonResponse({ error: 'INTERNAL_ERROR', message: 'Gagal menghapus tugas.' }, 500);
  } finally {
    metric('assignments.duration_ms', performance.now() - startedAt, { method: 'DELETE' });
  }
}
