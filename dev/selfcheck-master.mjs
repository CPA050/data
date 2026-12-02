// 验证：错题重练里出现「已掌握」按钮，点了就移出错题本并跳到下一题
import { chromium } from 'playwright-core';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const BASE = 'http://localhost:5173';

const browser = await chromium.launch({ executablePath: EDGE, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));

await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
await page.waitForSelector('input[name="username"]', { timeout: 20000 });
await page.fill('input[name="username"]', 'zz_master_' + Date.now().toString().slice(-6));
await page.click('button[type="submit"], .auth-submit');
await page.waitForSelector('input[name="confirm"]', { timeout: 20000 });
await page.fill('input[name="password"]', '123456');
await page.fill('input[name="confirm"]', '123456');
await page.click('button[type="submit"]');
await page.waitForSelector('.tabbar', { timeout: 30000 });

// 造两道错题
await page.evaluate(async () => {
  const token = localStorage.getItem('oq:oq:token') || '';
  const me = JSON.parse(localStorage.getItem('oq:oq:user') || '""');
  for (const q of ['已掌握测试甲', '已掌握测试乙']) {
    await fetch('/api/wrong-add', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
      body: JSON.stringify({ user_id: me, q, opts: ['对', '错'], a: 0, subject: '数学', chapter: '测', user_choice: [1] }),
    });
  }
});
await page.reload({ waitUntil: 'domcontentloaded' });
await page.waitForSelector('.tabbar', { timeout: 20000 });
await page.click('.tabbar [data-tab="wrong"]');
await page.waitForTimeout(900);

const out = {};
out.itemButtons = await page.$$eval('.view .item [data-act="remove"]', (els) => els.map((e) => e.textContent.trim()));
await page.click('.view [data-act="practice"]');
await page.waitForTimeout(800);
const start = await page.$('.modal-actions .btn-primary');
if (start) await start.click();
await page.waitForSelector('.quiz .q-card', { timeout: 20000 });
await page.waitForTimeout(400);

out.toolLabels = await page.$$eval('.quiz .q-tool', (els) => els.map((e) => e.textContent.trim()));
out.before = await page.$eval('.quiz .quiz-count', (e) => e.textContent.replace(/\s+/g, ' ').trim());
await page.click('.quiz .q-tool[data-act="master"]');
await page.waitForTimeout(1200);
out.after = await page.$eval('.quiz .quiz-count', (e) => e.textContent.replace(/\s+/g, ' ').trim()).catch(() => 'quiz closed');
out.toast = await page.$$eval('.toast', (els) => els.map((e) => e.textContent.trim())).catch(() => []);
out.wrongLeft = await page.evaluate(async () => {
  const token = localStorage.getItem('oq:oq:token') || '';
  const me = JSON.parse(localStorage.getItem('oq:oq:user') || '""');
  const rows = await (await fetch(`/api/wrong?user_id=${encodeURIComponent(me)}`, { headers: { authorization: 'Bearer ' + token } })).json();
  return Array.isArray(rows) ? rows.map((r) => r.q) : rows;
});

console.log(JSON.stringify({ ...out, errors }, null, 1));
await browser.close();
