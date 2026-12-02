// e2e：错题去重计数 + 连对 3 次自动移出 + 选项乱序
import { chromium } from 'playwright-core';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const BASE = 'http://localhost:5173';

const browser = await chromium.launch({ executablePath: EDGE, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

const out = {};

await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
await page.waitForSelector('input[name="username"]', { timeout: 20000 });
await page.fill('input[name="username"]', 'zz_track_' + Date.now().toString().slice(-6));
await page.click('button[type="submit"], .auth-submit');
await page.waitForSelector('input[name="confirm"]', { timeout: 20000 });
await page.fill('input[name="password"]', '123456');
await page.fill('input[name="confirm"]', '123456');
await page.click('button[type="submit"]');
await page.waitForSelector('.tabbar', { timeout: 30000 });

// 种 1 道会答错的题：答案固定 A，但用户选 B
await page.evaluate(async () => {
  const token = localStorage.getItem('oq:oq:token') || '';
  const user = JSON.parse(localStorage.getItem('oq:oq:user') || '""');
  await fetch('/api/questions-add', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
    body: JSON.stringify({
      user_id: user,
      questions: [{ q: '错题计数的测试题', opts: ['甲的选项', '乙的选项', '丙的选项', '丁的选项'], a: 0, chapter: '测', subject: '数学' }],
    }),
  });
});
await page.reload({ waitUntil: 'domcontentloaded' });
await page.waitForSelector('.tabbar', { timeout: 20000 });
await page.waitForTimeout(700);

// 连续错两次同一题
for (let round = 0; round < 2; round += 1) {
  await page.click('[data-act="shuffle"]');
  await page.waitForSelector('.quiz .q-card', { timeout: 20000 });
  await page.waitForTimeout(300);
  // 选一个错的选项（不是正确项）
  const wrongIdx = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('.quiz .opt')];
    const texts = btns.map((b) => b.querySelector('.opt-text')?.textContent?.trim());
    return texts.findIndex((t) => t && t !== '甲的选项');
  });
  await page.click(`.quiz .opt[data-idx="${wrongIdx}"]`);
  await page.waitForSelector('.answer-panel', { timeout: 15000 });
  await page.waitForTimeout(500);
  await page.click('[data-act="exit"]').catch(() => {});
  await page.waitForTimeout(400);
  const end = await page.$('.modal-actions .btn-primary, .modal-actions .btn-danger');
  if (end) await end.click();
  await page.waitForTimeout(600);
}

// 通过 API 看错题条数与错误次数
out.wrongState = await page.evaluate(async () => {
  const token = localStorage.getItem('oq:oq:token') || '';
  const user = JSON.parse(localStorage.getItem('oq:oq:user') || '""');
  const r = await fetch(`/api/wrong?user_id=${encodeURIComponent(user)}`, { headers: { authorization: 'Bearer ' + token } });
  const rows = await r.json();
  return Array.isArray(rows) ? rows.map((w) => ({ q: w.q, wrong_count: w.wrong_count, right_streak: w.right_streak })) : rows;
});

// 进错题页看标签
await page.click('.tabbar [data-tab="wrong"]');
await page.waitForTimeout(700);
out.badges = await page.$$eval('.view .tag', (els) => els.map((e) => e.textContent.trim()));

// 连对 3 次 → 自动移出
await page.click('[data-act="practice-wrong"]').catch(() => {});
await page.waitForTimeout(500);
const startBtn = await page.$('.modal-actions .btn-primary');
if (startBtn) await startBtn.click();
await page.waitForTimeout(500);

for (let round = 0; round < 3; round += 1) {
  const ok = await page.$('.quiz .opt');
  if (!ok) break;
  const rightIdx = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('.quiz .opt')];
    const texts = btns.map((b) => b.querySelector('.opt-text')?.textContent?.trim());
    return texts.findIndex((t) => t === '甲的选项');
  });
  await page.click(`.quiz .opt[data-idx="${rightIdx}"]`);
  await page.waitForTimeout(1400);
  // 自动跳到下一题时，只剩 1 题 → 结束
  if (await page.$('.quiz-stats, .modal-actions')) break;
}

await page.waitForTimeout(800);
out.afterMastery = await page.evaluate(async () => {
  const token = localStorage.getItem('oq:oq:token') || '';
  const user = JSON.parse(localStorage.getItem('oq:oq:user') || '""');
  const r = await fetch(`/api/wrong?user_id=${encodeURIComponent(user)}`, { headers: { authorization: 'Bearer ' + token } });
  const rows = await r.json();
  return Array.isArray(rows) ? rows.length : rows;
});

console.log(JSON.stringify({ ...out, errors }, null, 1));
await browser.close();
