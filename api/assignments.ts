import { metric } from '@vercel/functions';
import {
  DatabaseNotConfiguredError,
  ensureSchema,
  generateAssignmentCode,
  getAuthenticatedTeacher,
  jsonResponse,
} from './_lib/db.js';

interface SanitizedCustomQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  hint?: string;
  explanation?: string;
}

class CustomQuestionValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CustomQuestionValidationError';
  }
}

function parseStoredCustomQuestions(raw: unknown): SanitizedCustomQuestion[] {
  if (!Array.isArray(raw)) return [];
  const out: SanitizedCustomQuestion[] = [];
  for (let i = 0; i < raw.length; i++) {
    const item = raw[i] as Record<string, unknown> | null;
    if (!item || typeof item !== 'object') continue;
    const question = String(item.question || '').trim();
    const optsRaw = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()) : [];
    const correctIndex = Number(item.correctIndex);
    if (!question || optsRaw.length !== 4 || optsRaw.some((o) => !o)) continue;
    if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) continue;
    const hint = typeof item.hint === 'string' && item.hint.trim() ? item.hint.trim() : undefined;
    const explanation =
      typeof item.explanation === 'string' && item.explanation.trim()
        ? item.explanation.trim()
        : undefined;
    out.push({
      id: typeof item.id === 'string' && item.id.trim() ? item.id.trim() : `cq_${i + 1}`,
      question,
      options: [optsRaw[0], optsRaw[1], optsRaw[2], optsRaw[3]],
      correctIndex: correctIndex as 0 | 1 | 2 | 3,
      hint,
      explanation,
    });
  }
  return out;
}

function sanitizeCustomQuestions(raw: unknown): SanitizedCustomQuestion[] {
  if (raw === undefined || raw === null) return [];
  if (!Array.isArray(raw)) {
    throw new CustomQuestionValidationError('Format daftar soal custom tidak valid.');
  }
  if (raw.length > 25) {
    throw new CustomQuestionValidationError('Maksimal 25 soal custom per paket tugas.');
  }

  const sanitized: SanitizedCustomQuestion[] = [];
  for (let i = 0; i < raw.length; i++) {
    const item = raw[i] as Record<string, unknown> | null;
    if (!item || typeof item !== 'object') {
      throw new CustomQuestionValidationError(`Soal custom #${i + 1} tidak valid.`);
    }
    const question = String(item.question || '').trim().slice(0, 280);
    if (!question) {
      throw new CustomQuestionValidationError(`Teks pertanyaan soal custom #${i + 1} wajib diisi.`);
    }
    if (!Array.isArray(item.options) || item.options.length !== 4) {
      throw new CustomQuestionValidationError(`Soal custom #${i + 1} harus memiliki tepat 4 pilihan jawaban.`);
    }
    const opts = item.options.map((o) => String(o || '').trim().slice(0, 100));
    if (opts.some((o) => !o)) {
      throw new CustomQuestionValidationError(`Semua 4 pilihan (A, B, C, D) pada soal custom #${i + 1} wajib diisi.`);
    }
    const lowerSet = new Set(opts.map((o) => o.toLowerCase()));
    if (lowerSet.size !== 4) {
      throw new CustomQuestionValidationError(`Pilihan A–D pada soal custom #${i + 1} tidak boleh kembar.`);
    }
    const correctIndex = Number(item.correctIndex);
    if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) {
      throw new CustomQuestionValidationError(`Pilih kunci jawaban benar (A/B/C/D) untuk soal custom #${i + 1}.`);
    }

    const hint = typeof item.hint === 'string' && item.hint.trim()
      ? item.hint.trim().slice(0, 200)
      : undefined;
    const explanation = typeof item.explanation === 'string' && item.explanation.trim()
      ? item.explanation.trim().slice(0, 280)
      : undefined;
    const id = typeof item.id === 'string' && item.id.trim()
      ? item.id.trim().slice(0, 40)
      : `cq_${i + 1}`;

    sanitized.push({
      id,
      question,
      options: [opts[0], opts[1], opts[2], opts[3]],
      correctIndex: correctIndex as 0 | 1 | 2 | 3,
      hint,
      explanation,
    });
  }
  return sanitized;
}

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

  try {
    const sql = await ensureSchema();

    // Public student lookup by assignment code (?tugas=CODE)
    if (code) {
      const rows = (await sql`
        SELECT code, title, teacher_name, difficulty, operation, question_count, is_time_attack, custom_questions, created_at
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
          customQuestions: parseStoredCustomQuestions(row.custom_questions),
          createdAt: String(row.created_at),
        },
      });
    }

    // Teacher list of assignments isolated strictly to authenticated teacher account
    const teacher = await getAuthenticatedTeacher(sql, request);
    if (!teacher) {
      metric('assignments.listed', 1, { outcome: 'unauthorized' });
      return jsonResponse(
        { error: 'AUTH_REQUIRED', message: 'Silakan masuk dengan akun guru Anda terlebih dahulu.' },
        401
      );
    }

    const rows = (await sql`
      SELECT
        a.code,
        a.title,
        a.teacher_name,
        a.difficulty,
        a.operation,
        a.question_count,
        a.is_time_attack,
        a.custom_questions,
        a.created_at,
        COUNT(s.id)::int AS submission_count,
        COALESCE(ROUND(AVG(s.accuracy))::int, 0) AS avg_accuracy
      FROM teacher_assignments a
      LEFT JOIN assignment_submissions s ON s.assignment_code = a.code
      WHERE a.teacher_id = ${teacher.id}
      GROUP BY a.code
      ORDER BY a.created_at DESC
      LIMIT 100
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
        customQuestions: parseStoredCustomQuestions(row.custom_questions),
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
    const sql = await ensureSchema();
    const teacher = await getAuthenticatedTeacher(sql, request);
    if (!teacher) {
      metric('assignments.created', 1, { outcome: 'unauthorized' });
      return jsonResponse(
        { error: 'AUTH_REQUIRED', message: 'Silakan masuk dengan akun guru Anda terlebih dahulu.' },
        401
      );
    }

    const body = (await request.json()) as Record<string, unknown>;
    const title = String(body.title || '').trim().slice(0, 80);
    const teacherName = String(body.teacherName || teacher.name || '').trim().slice(0, 50);
    const difficulty = String(body.difficulty || 'kelas3_4');
    const operation = String(body.operation || 'campur');

    const customQuestions = sanitizeCustomQuestions(body.customQuestions);
    const hasCustom = customQuestions.length > 0;
    const isTimeAttack = hasCustom ? false : Boolean(body.isTimeAttack);

    const rawCount = Number(body.questionCount ?? (hasCustom ? customQuestions.length : 10));
    let questionCount = Number.isFinite(rawCount) ? Math.round(rawCount) : 10;
    if (hasCustom) {
      questionCount = Math.min(25, Math.max(customQuestions.length, questionCount));
    } else {
      questionCount = Math.min(25, Math.max(5, questionCount));
    }

    if (!title || !teacherName) {
      return jsonResponse(
        { error: 'VALIDATION_ERROR', message: 'Judul tugas dan nama guru wajib diisi.' },
        400
      );
    }

    if (!VALID_DIFFICULTIES.has(difficulty) || !VALID_OPERATIONS.has(operation)) {
      return jsonResponse({ error: 'VALIDATION_ERROR', message: 'Pilihan kelas atau topik tidak valid.' }, 400);
    }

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
        code, title, teacher_name, teacher_pin_hash, teacher_id, difficulty, operation, question_count, is_time_attack, custom_questions
      )
      VALUES (
        ${code}, ${title}, ${teacherName}, '', ${teacher.id}, ${difficulty}, ${operation}, ${questionCount}, ${isTimeAttack}, ${JSON.stringify(customQuestions)}::jsonb
      )
      RETURNING code, title, teacher_name, difficulty, operation, question_count, is_time_attack, custom_questions, created_at
    `) as Record<string, unknown>[];

    const row = inserted[0];
    metric('assignments.created', 1, {
      outcome: 'success',
      difficulty,
      operation,
      hasCustom: String(hasCustom),
    });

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
          customQuestions: parseStoredCustomQuestions(row.custom_questions),
          createdAt: String(row.created_at),
          submissionCount: 0,
          avgAccuracy: 0,
        },
      },
      201
    );
  } catch (error) {
    if (error instanceof CustomQuestionValidationError) {
      return jsonResponse({ error: 'VALIDATION_ERROR', message: error.message }, 400);
    }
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

  if (!code) {
    return jsonResponse({ error: 'VALIDATION_ERROR', message: 'Kode tugas diperlukan.' }, 400);
  }

  try {
    const sql = await ensureSchema();
    const teacher = await getAuthenticatedTeacher(sql, request);
    if (!teacher) {
      metric('assignments.deleted', 1, { outcome: 'unauthorized' });
      return jsonResponse(
        { error: 'AUTH_REQUIRED', message: 'Silakan masuk dengan akun guru Anda.' },
        401
      );
    }

    const deleted = (await sql`
      DELETE FROM teacher_assignments
      WHERE code = ${code} AND teacher_id = ${teacher.id}
      RETURNING code
    `) as Record<string, unknown>[];

    if (deleted.length === 0) {
      metric('assignments.deleted', 1, { outcome: 'not_found_or_forbidden' });
      return jsonResponse(
        { error: 'NOT_FOUND', message: 'Tugas tidak ditemukan atau bukan milik akun Anda.' },
        404
      );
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
