// functions/_lib/settings.js —— 站点开关（目前只有"是否允许注册"）
// 表不存在或读失败时统一按"允许注册"处理，绝不因为开关问题把注册整挂。

export const DEFAULT_SETTINGS = { allow_register: '1' };

export async function readSettings(env) {
  const out = { ...DEFAULT_SETTINGS };
  try {
    const res = await env.exam_db.prepare('SELECT key, value FROM settings').all();
    for (const row of res.results || []) out[String(row.key)] = String(row.value);
  } catch {
    /* 没跑 0007 迁移时用默认值 */
  }
  return out;
}

export async function writeSetting(env, key, value) {
  await env.exam_db
    .prepare(
      `INSERT INTO settings (key, value, updated_at) VALUES (?, ?, datetime('now'))
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')`,
    )
    .bind(String(key), String(value))
    .run();
}

export function registrationOpen(settings) {
  return settings.allow_register !== '0';
}
