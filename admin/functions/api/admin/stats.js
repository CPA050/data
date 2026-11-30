// functions/api/admin/stats.js —— 概览：账号/题库/日志总量 + 最近 7 天活跃
import { route, json } from '../../_lib/http.js';
import { currentAdmin } from '../../_lib/admin.js';

const one = async (db, sql, ...args) => {
  const row = await db.prepare(sql).bind(...args).first();
  return row ? Number(Object.values(row)[0] || 0) : 0;
};

export const onRequestGet = route(async ({ request, env }) => {
  const me = await currentAdmin(request, env);
  const db = env.exam_db;

  const now = new Date();
  const dayStart = (offsetDays) => {
    const d = new Date(now);
    d.setDate(d.getDate() - offsetDays);
    d.setHours(0, 0, 0, 0);
    return d.toISOString();
  };

  const [users, questions, wrongs, favs, logs, todayLogs, todayActive, logTableOk] = await Promise.all([
    one(db, 'SELECT COUNT(*) FROM users'),
    one(db, 'SELECT COUNT(*) FROM questions'),
    one(db, 'SELECT COUNT(*) FROM wrong_questions'),
    one(db, 'SELECT COUNT(*) FROM favorites'),
    one(db, 'SELECT COUNT(*) FROM activity_log').catch(() => -1),
    one(db, 'SELECT COUNT(*) FROM activity_log WHERE created_at >= ?', dayStart(0)).catch(() => 0),
    one(db, "SELECT COUNT(DISTINCT username) FROM activity_log WHERE created_at >= ? AND username <> ''", dayStart(0)).catch(() => 0),
    (async () => {
      try {
        await db.prepare('SELECT 1 FROM activity_log LIMIT 1').all();
        return true;
      } catch {
        return false;
      }
    })(),
  ]);

  // 最近 7 天：每天的请求数 / 活跃人数
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const from = dayStart(i);
    const to = dayStart(i - 1);
    const reqs = await one(db, 'SELECT COUNT(*) FROM activity_log WHERE created_at >= ? AND created_at < ?', from, to).catch(() => 0);
    const people = await one(
      db,
      "SELECT COUNT(DISTINCT username) FROM activity_log WHERE created_at >= ? AND created_at < ? AND username <> ''",
      from,
      to,
    ).catch(() => 0);
    days.push({ day: from.slice(0, 10), requests: reqs, users: people });
  }

  return json({
    ok: true,
    me,
    logTableOk,
    totals: { users, questions, wrongs, favs, logs },
    today: { requests: todayLogs, users: todayActive },
    days,
  });
});
