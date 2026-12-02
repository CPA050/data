// functions/api/wrong-add.js —— 记录一道错题
// 同一道题反复错只保留一条：已有记录时把 wrong_count +1、right_streak 清零，
// 不再堆一堆重复条目（管理台/错题本里能直接看到「错了 N 次」）。
import { route, json, readJson, HttpError } from '../_lib/http.js';
import { currentUser, assertSameUser } from '../_lib/session.js';
import { toDbOpts, toDbAnswer, toDbChoice } from '../_lib/db.js';

export const onRequestPost = route(async ({ request, env }) => {
  const user = await currentUser(request, env);
  const body = await readJson(request);
  assertSameUser(body.user_id, user);

  const q = String(body.q || '').trim();
  if (!q) throw new HttpError(400, '缺少题干 q');

  const opts = toDbOpts(body.opts);
  const a = toDbAnswer(body.a);
  const chapter = String(body.chapter || '');
  const subject = String(body.subject || '默认题库');
  const choice = toDbChoice(body.user_choice);
  const now = new Date().toISOString();

  // 先看是不是已经有这道题
  let existed = null;
  try {
    const found = await env.exam_db
      .prepare('SELECT id, wrong_count FROM wrong_questions WHERE user_id = ? AND q = ? LIMIT 1')
      .bind(user, q)
      .first();
    existed = found || null;

    if (existed) {
      await env.exam_db
        .prepare(
          'UPDATE wrong_questions SET wrong_count = COALESCE(wrong_count, 1) + 1, right_streak = 0, user_choice = ?, chapter = ?, subject = ?, last_at = ? WHERE id = ?',
        )
        .bind(choice, chapter, subject, now, existed.id)
        .run();
      return json({ ok: true, success: true, duplicated: true, wrong_count: (existed.wrong_count || 1) + 1 });
    }

    await env.exam_db
      .prepare(
        'INSERT INTO wrong_questions (user_id, q, opts, a, chapter, subject, user_choice, wrong_count, right_streak, last_at) VALUES (?, ?, ?, ?, ?, ?, ?, 1, 0, ?)',
      )
      .bind(user, q, opts, a, chapter, subject, choice, now)
      .run();
    return json({ ok: true, success: true, duplicated: false, wrong_count: 1 });
  } catch (err) {
    // 线上老库可能还没有这些列（migrations/0009 未跑），退回旧写法保证能记上
    const message = String(err && err.message);
    if (!/no such column|no such table/i.test(message)) throw err;
    if (existed) return json({ ok: true, success: true, duplicated: true });
    await env.exam_db
      .prepare('INSERT INTO wrong_questions (user_id, q, opts, a, subject) VALUES (?, ?, ?, ?, ?)')
      .bind(user, q, opts, a, subject)
      .run();
    return json({ ok: true, success: true, duplicated: false });
  }
});
