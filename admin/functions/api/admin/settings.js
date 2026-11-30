// functions/api/admin/settings.js —— 站点开关：允许/禁止新账号注册
import { route, json, readJson, HttpError } from '../../_lib/http.js';
import { currentAdmin } from '../../_lib/admin.js';

async function readSettings(env) {
  const out = { allow_register: '1' };
  try {
    const res = await env.exam_db.prepare('SELECT key, value FROM settings').all();
    for (const row of res.results || []) out[String(row.key)] = String(row.value);
  } catch (e) {
    return { ...out, _missingTable: String(e.message || '').includes('no such table') };
  }
  return out;
}

export const onRequestGet = route(async ({ request, env }) => {
  await currentAdmin(request, env);
  const s = await readSettings(env);
  return json({
    ok: true,
    needMigrate: !!s._missingTable,
    allowRegister: s.allow_register !== '0',
    updatedAt: s.allow_register_updated_at || '',
  });
});

export const onRequestPost = route(async ({ request, env }) => {
  await currentAdmin(request, env);
  const body = await readJson(request);
  if (typeof body.allowRegister !== 'boolean') throw new HttpError(400, 'allowRegister 需要 true 或 false');
  const value = body.allowRegister ? '1' : '0';
  try {
    await env.exam_db
      .prepare(
        `INSERT INTO settings (key, value, updated_at) VALUES ('allow_register', ?, datetime('now'))
         ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')`,
      )
      .bind(value)
      .run();
  } catch (e) {
    if (String(e.message || '').includes('no such table')) {
      throw new HttpError(500, '设置表还不存在，请先跑 migrations/0007_settings.sql');
    }
    throw e;
  }
  return json({ ok: true, allowRegister: body.allowRegister });
});
