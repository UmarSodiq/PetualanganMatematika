import { metric } from '@vercel/functions';
import {
  DatabaseNotConfiguredError,
  ensureSchema,
  getAuthenticatedTeacher,
  jsonResponse,
} from './_lib/db.js';

export async function GET(request: Request): Promise<Response> {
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
      metric('teacher.dashboard_viewed', 1, { outcome: 'unauthorized' });
      return jsonResponse(
        { error: 'AUTH_REQUIRED', message: 'Silakan masuk dengan akun guru Anda terlebih dahulu.' },
        401
      );
    }

    const assignments = (await sql`
      SELECT code, title, teacher_name, difficulty, operation, question_count, is_time_attack, custom_questions, created_at
      FROM teacher_assignments
      WHERE code = ${code} AND teacher_id = ${teacher.id}
      LIMIT 1
    `) as Record<string, unknown>[];

    if (assignments.length === 0) {
      metric('teacher.dashboard_viewed', 1, { outcome: 'forbidden_or_not_found' });
      return jsonResponse(
        { error: 'FORBIDDEN', message: 'Tugas tidak ditemukan atau bukan milik akun Anda.' },
        403
      );
    }

    const rows = (await sql`
      SELECT
        id,
        assignment_code,
        student_name,
        student_class,
        score,
        correct_count,
        total_questions,
        accuracy,
        stars,
        time_seconds,
        wrong_questions,
        submitted_at
      FROM assignment_submissions
      WHERE assignment_code = ${code}
      ORDER BY submitted_at DESC
      LIMIT 200
    `) as Record<string, unknown>[];

    const submissions = rows.map((r) => ({
      id: Number(r.id),
      assignmentCode: String(r.assignment_code),
      studentName: String(r.student_name),
      studentClass: String(r.student_class || ''),
      score: Number(r.score),
      correctCount: Number(r.correct_count),
      totalQuestions: Number(r.total_questions),
      accuracy: Number(r.accuracy),
      stars: Number(r.stars),
      timeSeconds: Number(r.time_seconds),
      wrongQuestions: Array.isArray(r.wrong_questions)
        ? r.wrong_questions.map((item) => String(item))
        : [],
      submittedAt: String(r.submitted_at),
    }));

    const totalSubmissions = submissions.length;
    const avgAccuracy =
      totalSubmissions > 0
        ? Math.round(submissions.reduce((sum, s) => sum + s.accuracy, 0) / totalSubmissions)
        : 0;
    const highestScore =
      totalSubmissions > 0 ? Math.max(...submissions.map((s) => s.score)) : 0;

    const a = assignments[0];
    metric('teacher.dashboard_viewed', 1, { outcome: 'success' });

    return jsonResponse({
      assignment: {
        code: String(a.code),
        title: String(a.title),
        teacherName: String(a.teacher_name),
        difficulty: String(a.difficulty),
        operation: String(a.operation),
        questionCount: Number(a.question_count),
        isTimeAttack: Boolean(a.is_time_attack),
        customQuestions: Array.isArray(a.custom_questions) ? a.custom_questions : [],
        createdAt: String(a.created_at),
      },
      summary: {
        totalSubmissions,
        avgAccuracy,
        highestScore,
      },
      submissions,
    });
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      metric('teacher.dashboard_viewed', 1, { outcome: 'db_unconfigured' });
      return jsonResponse({ error: 'DATABASE_NOT_CONFIGURED', message: error.message }, 503);
    }
    console.error('[api/submissions GET]', error);
    metric('teacher.dashboard_viewed', 1, { outcome: 'error' });
    return jsonResponse({ error: 'INTERNAL_ERROR', message: 'Gagal memuat hasil siswa.' }, 500);
  } finally {
    metric('submissions.duration_ms', performance.now() - startedAt, { method: 'GET' });
  }
}

export async function POST(request: Request): Promise<Response> {
  const startedAt = performance.now();

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const assignmentCode = String(body.assignmentCode || '').trim().toUpperCase();
    const studentName = String(body.studentName || '').trim().slice(0, 60);
    const studentClass = String(body.studentClass || '').trim().slice(0, 30);
    const score = Math.max(0, Math.round(Number(body.score || 0)));
    const correctCount = Math.max(0, Math.round(Number(body.correctCount || 0)));
    const totalQuestions = Math.max(1, Math.round(Number(body.totalQuestions || 1)));
    const accuracy = Math.min(100, Math.max(0, Math.round((correctCount / totalQuestions) * 100)));
    const stars = Math.min(3, Math.max(1, Math.round(Number(body.stars || 1))));
    const timeSeconds = Math.max(1, Math.round(Number(body.timeSeconds || 1)));
    const wrongQuestions = Array.isArray(body.wrongQuestions)
      ? body.wrongQuestions.slice(0, 20).map((item) => String(item).slice(0, 120))
      : [];

    if (!assignmentCode || !studentName) {
      return jsonResponse(
        { error: 'VALIDATION_ERROR', message: 'Kode tugas dan nama siswa wajib diisi.' },
        400
      );
    }

    const sql = await ensureSchema();
    const exists = (await sql`
      SELECT code FROM teacher_assignments WHERE code = ${assignmentCode} LIMIT 1
    `) as Record<string, unknown>[];

    if (exists.length === 0) {
      metric('submissions.created', 1, { outcome: 'assignment_not_found' });
      return jsonResponse({ error: 'NOT_FOUND', message: 'Kode tugas tidak ditemukan.' }, 404);
    }

    const inserted = (await sql`
      INSERT INTO assignment_submissions (
        assignment_code,
        student_name,
        student_class,
        score,
        correct_count,
        total_questions,
        accuracy,
        stars,
        time_seconds,
        wrong_questions
      )
      VALUES (
        ${assignmentCode},
        ${studentName},
        ${studentClass},
        ${score},
        ${correctCount},
        ${totalQuestions},
        ${accuracy},
        ${stars},
        ${timeSeconds},
        ${JSON.stringify(wrongQuestions)}::jsonb
      )
      RETURNING id, submitted_at
    `) as Record<string, unknown>[];

    metric('submissions.created', 1, { outcome: 'success' });
    return jsonResponse(
      {
        ok: true,
        id: Number(inserted[0].id),
        submittedAt: String(inserted[0].submitted_at),
      },
      201
    );
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      metric('submissions.created', 1, { outcome: 'db_unconfigured' });
      return jsonResponse({ error: 'DATABASE_NOT_CONFIGURED', message: error.message }, 503);
    }
    console.error('[api/submissions POST]', error);
    metric('submissions.created', 1, { outcome: 'error' });
    return jsonResponse({ error: 'INTERNAL_ERROR', message: 'Gagal menyimpan nilai ke dashboard guru.' }, 500);
  } finally {
    metric('submissions.duration_ms', performance.now() - startedAt, { method: 'POST' });
  }
}
