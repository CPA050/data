// 验证：错题页选学科后重练只出该学科；重练里显示「错 N 次」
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
await page.fill('input[name="username"]', 'zz_sub_' + Date.now().toString().slice(-6));
await page.click('button[type="submit"], .auth-submit');
await page.waitForSelector('input[name="confirm"]', { timeout: 20000 });
await page.fill('input[name="password"]', '123456');
await page.fill('input[name="confirm"]', '123456');
await page.click('button[type="submit"]');
await page.waitForSelector('.tabbar', { timeout: 30000 });

await page.evaluate(async () => {
  const token = localStorage.getItem('oq:oq:token') || '';
  const me = JSON.parse(localStorage.getItem('oq:oq:user') || '""');
  const add = (q, subject) =>
    fetch('/api/wrong-add', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
      body: JSON.stringify({ user_id: me, q, opts: ['对', '错'], a: 0, subject, chapter: '一', user_choice: [1] }),
    });
  await add('数学错题一', '数学');
  await add('数学错题一', '数学'); // 错两次
  await add('英语错题一', '英语');
});
await page.reload({ waitUntil: 'domcontentloaded' });
await page.waitForSelector('.tabbar', { timeout: 20000 });
await page.click('.tabbar [data-tab="wrong"]');
await page.waitForTimeout(900);

const out = {};
out.chips = await page.$$eval('.view .chip', (els) => els.map((e) => e.textContent.replace(/\s+/g, ' ').trim()));
await page.click('.view .chip[data-subject="数学"]');
await page.waitForTimeout(400);
out.filteredItems = await page.$$eval('.view .item', (els) => els.map((e) => e.querySelector('.item-q')?.textContent.trim()));
out.practiceLabel = await page.$eval('.view [data-act="practice"]', (e) => e.textContent.trim());

await page.click('.view [data-act="practice"]');
await page.waitForTimeout(700);
const start = await page.$('.modal-actions .btn-primary');
if (start) await start.click();
await page.waitForSelector('.quiz .q-card', { timeout: 20000 });
await page.waitForTimeout(400);
out.count = await page.$eval('.quiz .quiz-count', (e) => e.textContent.replace(/\s+/g, ' ').trim());
out.subLine = await page.$eval('.quiz .q-sub', (e) => e.textContent.replace(/\s+/g, ' ').trim()).catch(() => null);

console.log(JSON.stringify({ ...out, errors }, null, 1));
await browser.close();
