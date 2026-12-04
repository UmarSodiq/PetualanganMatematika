import { metric } from '@vercel/functions';
import {
  clearSessionCookieHeader,
  createSessionCookieHeader,
  createTeacherSession,
  DatabaseNotConfiguredError,
  ensureSchema,
  extractSessionToken,
  getAuthenticatedTeacher,
  hashPassword,
  hashSessionToken,
  jsonResponse,
  verifyPassword,
} from './_lib/db.js';

const USERNAME_REGEX = /^[a-z0-9._-]{3,32}$/;

export async function GET(request: Request): Promise<Response> {
  const startedAt = performance.now();
  try {
    const sql = await ensureSchema();
    const teacher = await getAuthenticatedTeacher(sql, request);

    metric('teacher.auth_status', 1, { authenticated: String(Boolean(teacher)) });

    if (!teacher) {
      return jsonResponse({ authenticated: false, teacher: null });
    }

    return jsonResponse({
      authenticated: true,
      teacher: {
        id: teacher.id,
        username: teacher.username,
        name: teacher.name,
        schoolName: teacher.schoolName,
      },
    });
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      metric('teacher.auth_status', 1, { outcome: 'db_unconfigured' });
      return jsonResponse({ error: 'DATABASE_NOT_CONFIGURED', message: error.message }, 503);
    }
    console.error('[api/teacher-auth GET]', error);
    metric('teacher.auth_status', 1, { outcome: 'error' });
    return jsonResponse({ error: 'INTERNAL_ERROR', message: 'Gagal memeriksa sesi login guru.' }, 500);
  } finally {
    metric('teacher_auth.duration_ms', performance.now() - startedAt, { method: 'GET' });
  }
}

export async function POST(request: Request): Promise<Response> {
  const startedAt = performance.now();
  let action = 'unknown';

  try {
    const body = (await request.json()) as Record<string, unknown>;
    action = String(body.action || '').trim();
    const sql = await ensureSchema();

    if (action === 'register') {
      const name = String(body.name || '').trim().slice(0, 60);
      const schoolName = String(body.schoolName || '').trim().slice(0, 80);
      const username = String(body.username || '').trim().toLowerCase().slice(0, 32);
      const password = String(body.password || '');
      const confirmPassword = String(body.confirmPassword || '');

      if (name.length < 2) {
        return jsonResponse(
          { error: 'VALIDATION_ERROR', message: 'Nama guru minimal 2 karakter.' },
          400
        );
      }
      if (!username || !USERNAME_REGEX.test(username)) {
        return jsonResponse(
          {
            error: 'VALIDATION_ERROR',
            message: 'Username harus 3–32 karakter (huruf, angka, titik, strip, atau underscore, tanpa spasi).',
          },
          400
        );
      }
      if (password.length < 6 || password.length > 64) {
        return jsonResponse(
          { error: 'VALIDATION_ERROR', message: 'Kata sandi harus 6–64 karakter.' },
          400
        );
      }
      if (password !== confirmPassword) {
        return jsonResponse(
          { error: 'VALIDATION_ERROR', message: 'Konfirmasi kata sandi tidak cocok.' },
          400
        );
      }

      const existing = (await sql`
        SELECT id FROM teachers WHERE username = ${username} LIMIT 1
      `) as Record<string, unknown>[];
      if (existing.length > 0) {
        metric('teacher.auth_action', 1, { action: 'register', outcome: 'username_taken' });
        return jsonResponse(
          { error: 'USERNAME_TAKEN', message: 'Username ini sudah dipakai. Silakan masuk atau pilih username lain.' },
          409
        );
      }

      const passwordHash = hashPassword(password);
      const inserted = (await sql`
        INSERT INTO teachers (username, name, school_name, password_hash)
        VALUES (${username}, ${name}, ${schoolName}, ${passwordHash})
        ON CONFLICT (username) DO NOTHING
        RETURNING id, username, name, school_name
      `) as Record<string, unknown>[];

      if (inserted.length === 0) {
        return jsonResponse(
          { error: 'USERNAME_TAKEN', message: 'Username ini sudah dipakai. Silakan masuk.' },
          409
        );
      }

      const row = inserted[0];
      const teacherId = Number(row.id);
      const sessionToken = await createTeacherSession(sql, teacherId);

      metric('teacher.auth_action', 1, { action: 'register', outcome: 'success' });
      return jsonResponse(
        {
          ok: true,
          teacher: {
            id: teacherId,
            username: String(row.username),
            name: String(row.name),
            schoolName: String(row.school_name || ''),
          },
        },
        201,
        { 'Set-Cookie': createSessionCookieHeader(sessionToken, request) }
      );
    }

    if (action === 'login') {
      const username = String(body.username || '').trim().toLowerCase().slice(0, 120);
      const password = String(body.password || '');

      if (!username || !password) {
        return jsonResponse(
          { error: 'VALIDATION_ERROR', message: 'Username dan kata sandi wajib diisi.' },
          400
        );
      }

      const rows = (await sql`
        SELECT id, username, name, school_name, password_hash
        FROM teachers
        WHERE username = ${username}
        LIMIT 1
      `) as Record<string, unknown>[];

      if (rows.length === 0 || !verifyPassword(password, String(rows[0].password_hash))) {
        metric('teacher.auth_action', 1, { action: 'login', outcome: 'invalid_credentials' });
        return jsonResponse(
          { error: 'INVALID_CREDENTIALS', message: 'Username atau kata sandi salah.' },
          401
        );
      }

      const row = rows[0];
      const teacherId = Number(row.id);
      const sessionToken = await createTeacherSession(sql, teacherId);

      metric('teacher.auth_action', 1, { action: 'login', outcome: 'success' });
      return jsonResponse(
        {
          ok: true,
          teacher: {
            id: teacherId,
            username: String(row.username),
            name: String(row.name),
            schoolName: String(row.school_name || ''),
          },
        },
        200,
        { 'Set-Cookie': createSessionCookieHeader(sessionToken, request) }
      );
    }

    if (action === 'logout') {
      const rawToken = extractSessionToken(request);
      if (rawToken) {
        const tokenHash = hashSessionToken(rawToken);
        await sql`DELETE FROM teacher_sessions WHERE token_hash = ${tokenHash}`;
      }
      metric('teacher.auth_action', 1, { action: 'logout', outcome: 'success' });
      return jsonResponse(
        { ok: true },
        200,
        { 'Set-Cookie': clearSessionCookieHeader(request) }
      );
    }

    if (action === 'change_password') {
      const teacher = await getAuthenticatedTeacher(sql, request);
      if (!teacher) {
        return jsonResponse(
          { error: 'AUTH_REQUIRED', message: 'Silakan masuk terlebih dahulu.' },
          401
        );
      }

      const currentPassword = String(body.currentPassword || '');
      const newPassword = String(body.newPassword || '');
      const confirmNewPassword = String(body.confirmNewPassword || '');

      const rows = (await sql`
        SELECT password_hash FROM teachers WHERE id = ${teacher.id} LIMIT 1
      `) as Record<string, unknown>[];

      if (rows.length === 0 || !verifyPassword(currentPassword, String(rows[0].password_hash))) {
        metric('teacher.auth_action', 1, { action: 'change_password', outcome: 'invalid_password' });
        return jsonResponse(
          { error: 'INVALID_PASSWORD', message: 'Kata sandi lama salah.' },
          401
        );
      }

      if (newPassword.length < 6 || newPassword.length > 64) {
        return jsonResponse(
          { error: 'VALIDATION_ERROR', message: 'Kata sandi baru harus 6–64 karakter.' },
          400
        );
      }
      if (newPassword !== confirmNewPassword) {
        return jsonResponse(
          { error: 'VALIDATION_ERROR', message: 'Konfirmasi kata sandi baru tidak cocok.' },
          400
        );
      }

      const nextHash = hashPassword(newPassword);
      await sql`
        UPDATE teachers
        SET password_hash = ${nextHash}, updated_at = NOW()
        WHERE id = ${teacher.id}
      `;

      // Invalidate other sessions for safety while keeping current session active
      await sql`
        DELETE FROM teacher_sessions
        WHERE teacher_id = ${teacher.id} AND token_hash <> ${teacher.tokenHash}
      `;

      metric('teacher.auth_action', 1, { action: 'change_password', outcome: 'success' });
      return jsonResponse({ ok: true });
    }

    return jsonResponse({ error: 'VALIDATION_ERROR', message: 'Aksi autentikasi tidak dikenal.' }, 400);
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      metric('teacher.auth_action', 1, { action, outcome: 'db_unconfigured' });
      return jsonResponse({ error: 'DATABASE_NOT_CONFIGURED', message: error.message }, 503);
    }
    console.error('[api/teacher-auth POST]', error);
    metric('teacher.auth_action', 1, { action, outcome: 'error' });
    return jsonResponse({ error: 'INTERNAL_ERROR', message: 'Gagal memproses autentikasi akun guru.' }, 500);
  } finally {
    metric('teacher_auth.duration_ms', performance.now() - startedAt, { method: 'POST', action });
  }
}
