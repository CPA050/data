// dev/seed.mjs —— 造本地测试数据（账号 + 题库 + 日志）
// 用法：DB_FILE=dev/test.db node admin/dev/seed.mjs
import { D1Shim } from './d1.mjs';
import { hashPassword } from '../functions/_lib/auth.js';
import { initSchema } from './dbinit.mjs';

const db = new D1Shim(process.env.DB_FILE || 'dev/test.db');
initSchema(db);

const hash = await hashPassword('admin123456');
const users = [
  ['admin', hash],
  ['shlqm', hash],
  ['lqm', hash],
  ['202402027', hash],
];
for (const [name, pw] of users) {
  db.prepare('INSERT OR REPLACE INTO users (username, password_hash, created_at) VALUES (?, ?, ?)').bind(name, pw, '2026-10-18T09:00:00Z').run();
}

const chapters = ['第一章 营养学基础', '工程测量员培训班', '一建建筑'];
for (let i = 0; i < 24; i++) {
  const user = i < 16 ? '202402027' : 'shlqm';
  db.prepare('INSERT INTO questions (user_id, q, opts, a, chapter, subject) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(user, `测试题目 ${i + 1}：下列哪项正确？`, JSON.stringify(['A. 甲', 'B. 乙', 'C. 丙', 'D. 丁']), '0', chapters[i % 3], chapters[i % 3])
    .run();
}

const now = Date.now();
const actions = ['登录/注册', '读取题库', 'AI 调用', '添加题目', '查看错题本', '删除题目'];
for (let i = 0; i < 60; i++) {
  const t = new Date(now - i * 37 * 60_000).toISOString();
  const user = ['admin', 'shlqm', '202402027', 'lqm'][i % 4];
  db.prepare(
    'INSERT INTO activity_log (user_id, username, method, path, action, status, duration_ms, ip, country, ua, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
  )
    .bind(
      user,
      user,
      i % 5 === 0 ? 'POST' : 'GET',
      i % 5 === 0 ? '/api/questions-add' : '/api/questions',
      actions[i % actions.length],
      i % 13 === 0 ? 500 : 200,
      Math.round(20 + Math.random() * 300),
      `203.0.113.${i % 250}`,
      'CN',
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15',
      t,
    )
    .run();
}

db.prepare('INSERT INTO wrong_questions (user_id, q, opts, a, chapter, subject, user_choice) VALUES (?,?,?,?,?,?,?)')
  .bind('shlqm', '错题样例题干', '["A. 甲","B. 乙"]', '0', '第一章', '工程测量员培训班', '1')
  .run();

console.log('seeded users=%s questions=24 logs=60', users.length);
