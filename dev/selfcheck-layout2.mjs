// 验证：①首页一屏不滚 ②下拉有弹性位移 ③收藏页有学科筛选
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
await page.fill('input[name="username"]', 'zz_flex_' + Date.now().toString().slice(-6));
await page.click('button[type="submit"], .auth-submit');
await page.waitForSelector('input[name="confirm"]', { timeout: 20000 });
await page.fill('input[name="password"]', '123456');
await page.fill('input[name="confirm"]', '123456');
await page.click('button[type="submit"]');
await page.waitForSelector('.tabbar', { timeout: 30000 });
await page.waitForTimeout(600);

const out = {};
out.scroll = await page.evaluate(() => ({
  body: document.documentElement.scrollHeight - window.innerHeight,
  view: (() => {
    const v = document.querySelector('.view');
    return v ? v.scrollHeight - v.clientHeight : null;
  })(),
}));

// 模拟下拉手势
const client = await ctx.newCDPSession(page);
const touch = (type, y) =>
  client.send('Input.dispatchTouchEvent', {
    type,
    touchPoints: type === 'touchEnd' ? [] : [{ x: 200, y }],
  });
await touch('touchStart', 300);
await page.waitForTimeout(120);
await touch('touchMove', 420);
await page.waitForTimeout(120);
out.transformWhilePulling = await page.evaluate(() => getComputedStyle(document.querySelector('.view')).transform);
await touch('touchEnd');
await page.waitForTimeout(450);
out.transformAfterRelease = await page.evaluate(() => getComputedStyle(document.querySelector('.view')).transform);

// 收藏页学科筛选
await page.evaluate(async () => {
  const token = localStorage.getItem('oq:oq:token') || '';
  const me = JSON.parse(localStorage.getItem('oq:oq:user') || '""');
  await fetch('/api/questions-add', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
    body: JSON.stringify({
      user_id: me,
      questions: [
        { q: '收藏题甲', opts: ['a', 'b'], a: 0, subject: '数学', chapter: '一' },
        { q: '收藏题乙', opts: ['a', 'b'], a: 1, subject: '英语', chapter: '二' },
      ],
    }),
  });
  const rows = await (await fetch('/api/questions', { headers: { authorization: 'Bearer ' + token } })).json();
  const arr = Array.isArray(rows) ? rows : rows.questions || [];
  for (const r of arr) {
    await fetch('/api/favorites-add', {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
      body: JSON.stringify({ user_id: me, question_id: r.id }),
    });
  }
});
await page.reload({ waitUntil: 'domcontentloaded' });
await page.waitForSelector('.tabbar', { timeout: 20000 });
await page.click('.tabbar [data-tab="fav"]');
await page.waitForTimeout(900);
out.favChips = await page.$$eval('.view .chip', (els) => els.map((e) => e.textContent.replace(/\s+/g, ' ').trim()));
await page.click('.view .chip[data-subject="数学"]');
await page.waitForTimeout(400);
out.favItems = await page.$$eval('.view .item .item-q', (els) => els.map((e) => e.textContent.trim()));

// 错题页「已掌握」按钮文案
await page.click('.tabbar [data-tab="wrong"]');
await page.waitForTimeout(600);
out.wrongButtons = await page.$$eval('.view .item [data-act="remove"]', (els) => els.map((e) => e.textContent.trim()));

console.log(JSON.stringify({ ...out, errors }, null, 1));
await browser.close();
