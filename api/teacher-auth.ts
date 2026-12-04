import { metric } from '@vercel/functions';
import {
  DatabaseNotConfiguredError,
  ensureSchema,
  getTeacherAuthStatus,
  hashTeacherPin,
  jsonResponse,
  verifyTeacherPin,
} from './_lib/db.js';

export async function GET(): Promise<Response> {
  const startedAt = performance.now();
  try {
    const sql = await ensureSchema();
    const status = await getTeacherAuthStatus(sql);
    metric('teacher.auth_status', 1, { configured: String(status.configured) });
    return jsonResponse({
      configured: status.configured,
      lockedByEnv: status.lockedByEnv,
      teacherName: status.teacherName,
    });
  } catch (error) {
    if (error instanceof DatabaseNotConfiguredError) {
      metric('teacher.auth_status', 1, { outcome: 'db_unconfigured' });
      return jsonResponse({ error: 'DATABASE_NOT_CONFIGURED', message: error.message }, 503);
    }
    console.error('[api/teacher-auth GET]', error);
    metric('teacher.auth_status', 1, { outcome: 'error' });
    return jsonResponse({ error: 'INTERNAL_ERROR', message: 'Gagal memeriksa status PIN Guru.' }, 500);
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

    if (action === 'setup') {
      const status = await getTeacherAuthStatus(sql);
      if (status.configured || status.lockedByEnv) {
        metric('teacher.auth_action', 1, { action: 'setup', outcome: 'already_configured' });
        return jsonResponse(
          {
            error: 'ALREADY_CONFIGURED',
            message: 'PIN Guru sudah dikunci sebelumnya dan tidak bisa ditimpa.',
          },
          409
        );
      }

      const pin = String(body.pin || '').trim();
      const confirmPin = String(body.confirmPin || '').trim();
      const teacherName = String(body.teacherName || 'Guru').trim().slice(0, 50) || 'Guru';

      if (pin.length < 6 || pin.length > 24) {
        return jsonResponse(
          { error: 'VALIDATION_ERROR', message: 'PIN Guru harus 6–24 karakter agar aman dari tebakan.' },
          400
        );
      }
      if (pin !== confirmPin) {
        return jsonResponse(
          { error: 'VALIDATION_ERROR', message: 'Konfirmasi PIN tidak cocok.' },
          400
        );
      }

      const pinHash = hashTeacherPin(pin);
      const inserted = (await sql`
        INSERT INTO teacher_settings (id, pin_hash, teacher_name)
        VALUES (1, ${pinHash}, ${teacherName})
        ON CONFLICT (id) DO NOTHING
        RETURNING id
      `) as Record<string, unknown>[];

      if (inserted.length === 0) {
        metric('teacher.auth_action', 1, { action: 'setup', outcome: 'conflict' });
        return jsonResponse(
          {
            error: 'ALREADY_CONFIGURED',
            message: 'PIN Guru sudah dikunci sebelumnya dan tidak bisa ditimpa.',
          },
          409
        );
      }

      metric('teacher.auth_action', 1, { action: 'setup', outcome: 'success' });
      return jsonResponse({ ok: true, configured: true, teacherName }, 201);
    }

    if (action === 'login') {
      const pin = String(body.pin || '').trim();
      const auth = await verifyTeacherPin(sql, pin);
      if (!auth.ok) {
        metric('teacher.auth_action', 1, { action: 'login', outcome: auth.error });
        return jsonResponse({ error: auth.error, message: auth.message }, auth.statusCode);
      }

      metric('teacher.auth_action', 1, { action: 'login', outcome: 'success' });
      return jsonResponse({
        ok: true,
        teacherName: auth.teacherName,
        lockedByEnv: auth.lockedByEnv,
      });
    }

    if (action === 'change') {
      const status = await getTeacherAuthStatus(sql);
      if (status.lockedByEnv) {
        return jsonResponse(
          {
            error: 'ENV_LOCKED',
            message: 'PIN dikunci melalui Environment Variable server (TEACHER_ACCESS_PIN).',
          },
          403
        );
      }

      const currentPin = String(body.currentPin || '').trim();
      const auth = await verifyTeacherPin(sql, currentPin);
      if (!auth.ok) {
        metric('teacher.auth_action', 1, { action: 'change', outcome: auth.error });
        return jsonResponse({ error: auth.error, message: auth.message }, auth.statusCode);
      }

      const newPin = String(body.newPin || '').trim();
      const confirmNewPin = String(body.confirmNewPin || '').trim();

      if (newPin.length < 6 || newPin.length > 24) {
        return jsonResponse(
          { error: 'VALIDATION_ERROR', message: 'PIN Baru harus 6–24 karakter.' },
          400
        );
      }
      if (newPin !== confirmNewPin) {
        return jsonResponse(
          { error: 'VALIDATION_ERROR', message: 'Konfirmasi PIN Baru tidak cocok.' },
          400
        );
      }

      const nextHash = hashTeacherPin(newPin);
      await sql`
        UPDATE teacher_settings
        SET pin_hash = ${nextHash}, updated_at = NOW()
        WHERE id = 1
      `;

      metric('teacher.auth_action', 1, { action: 'change', outcome: 'success' });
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
    return jsonResponse({ error: 'INTERNAL_ERROR', message: 'Gagal memproses autentikasi Mode Guru.' }, 500);
  } finally {
    metric('teacher_auth.duration_ms', performance.now() - startedAt, { method: 'POST', action });
  }
}
