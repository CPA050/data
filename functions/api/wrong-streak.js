// functions/api/wrong-streak.js —— 错题掌握进度
// 在错题里连对 3 次就自动移出错题本，达到「学会了」的效果。
import { route, json, readJson, HttpError } from '../_lib/http.js';
import { currentUser } from '../_lib/session.js';

export const onRequestPost = route(async ({ request, env }) => {
  const user = await currentUser(request, env);
  const body = await readJson(request);
  const q = String(body.q || '').trim();
  if (!q) throw new HttpError(400, '缺少题干 q');

  const hit = await env.exam_db
    .prepare('SELECT id, right_streak FROM wrong_questions WHERE user_id = ? AND q = ? LIMIT 1')
    .bind(user, q)
    .first();

  // 不在错题本里（这题本来没错）→ 什么都不用做
  if (!hit) return json({ ok: true, tracked: false });

  const streak = Number(hit.right_streak || 0) + 1;
  if (streak >= 3) {
    await env.exam_db.prepare('DELETE FROM wrong_questions WHERE id = ?').bind(hit.id).run();
    return json({ ok: true, tracked: true, removed: true, right_streak: 0, mastered: true });
  }

  try {
    await env.exam_db
      .prepare('UPDATE wrong_questions SET right_streak = ? WHERE id = ?')
      .bind(streak, hit.id)
      .run();
    return json({ ok: true, tracked: true, removed: false, right_streak: streak, need: 3 - streak });
  } catch (err) {
    if (/no such column/i.test(String(err && err.message))) {
      return json({ ok: true, tracked: true, removed: false, right_streak: streak, need: 3 - streak });
    }
    throw err;
  }
});
