// 验证前端答对时确实上报了 /api/wrong-streak
import { chromium } from 'playwright-core';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const BASE = 'http://localhost:5173';

const browser = await chromium.launch({ executablePath: EDGE, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const hits = [];
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('request', (r) => {
  if (r.url().includes('/api/wrong-streak')) hits.push(r.postData());
});

await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
await page.waitForSelector('input[name="username"]', { timeout: 20000 });
const user = 'zz_streak_' + Date.now().toString().slice(-6);
await page.fill('input[name="username"]', user);
await page.click('button[type="submit"], .auth-submit');
await page.waitForSelector('input[name="confirm"]', { timeout: 20000 });
await page.fill('input[name="password"]', '123456');
await page.fill('input[name="confirm"]', '123456');
await page.click('button[type="submit"]');
await page.waitForSelector('.tabbar', { timeout: 30000 });

await page.evaluate(async (name) => {
  const token = localStorage.getItem('oq:oq:token') || '';
  const me = JSON.parse(localStorage.getItem('oq:oq:user') || '""') || name;
  await fetch('/api/questions-add', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
    body: JSON.stringify({ user_id: me, questions: [{ q: '连对测试题', opts: ['正确项', '干扰一', '干扰二'], a: 0, chapter: '测', subject: '数学' }] }),
  });
  // 先手动记一次错，让它进错题本
  await fetch('/api/wrong-add', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
    body: JSON.stringify({ user_id: me, q: '连对测试题', opts: ['正确项', '干扰一', '干扰二'], a: 0, subject: '数学', chapter: '测', user_choice: [1] }),
  });
}, user);

await page.reload({ waitUntil: 'domcontentloaded' });
await page.waitForSelector('.tabbar', { timeout: 20000 });
await page.waitForTimeout(700);

await page.click('[data-act="shuffle"]');
await page.waitForSelector('.quiz .q-card', { timeout: 20000 });
await page.waitForTimeout(300);
const okIdx = await page.evaluate(() => {
  const btns = [...document.querySelectorAll('.quiz .opt')];
  return btns.findIndex((b) => b.querySelector('.opt-text')?.textContent?.trim() === '正确项');
});
await page.click(`.quiz .opt[data-idx="${okIdx}"]`);
await page.waitForTimeout(1500);

console.log(JSON.stringify({ hits, count: hits.length, errors }, null, 1));
await browser.close();
