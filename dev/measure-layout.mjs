// 布局紧凑度测量：首页是否一屏、答题卡内间距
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
await page.fill('input[name="username"]', 'zz_layout_' + Date.now().toString().slice(-6));
await page.click('button[type="submit"], .auth-submit');
await page.waitForSelector('input[name="password"]', { timeout: 20000 });
await page.fill('input[name="password"]', '123456');
await page.fill('input[name="confirm"]', '123456');
await page.click('button[type="submit"]');
await page.waitForSelector('.tabbar', { timeout: 30000 });
await page.waitForTimeout(700);

// 种 2 道题（判分单选），并让首页刷新
await page.evaluate(async () => {
  const token = localStorage.getItem('oq:oq:token') || '';
  const user = JSON.parse(localStorage.getItem('oq:oq:user') || '""');
  await fetch('/api/questions-add', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
    body: JSON.stringify({ user_id: user, questions: [
      { q: '一加一等于几', opts: ['1', '2', '3', '4'], a: 1, chapter: '测', subject: '数学' },
      { q: '水的化学式', opts: ['CO2', 'H2O', 'O2', 'NaCl'], a: 1, chapter: '测', subject: '化学' },
    ] }),
  });
});
await page.reload({ waitUntil: 'domcontentloaded' });
await page.waitForSelector('.tabbar', { timeout: 20000 });
await page.waitForTimeout(800);

const home = await page.evaluate(() => {
  const doc = document.documentElement;
  const items = [...document.querySelectorAll('.view-inner > *')].map((el) => {
    const r = el.getBoundingClientRect();
    return { cls: el.className.split(' ')[0], top: Math.round(r.top), h: Math.round(r.height) };
  });
  return { scroll: doc.scrollHeight - innerHeight, h: doc.scrollHeight, vh: innerHeight, items };
});
console.log('HOME', JSON.stringify(home, null, 1));

// 进乱序练习看卡片内部间距
await page.click('[data-act="shuffle"]');
await page.waitForTimeout(600);
const modalStart = await page.$('.modal-actions .btn-primary');
if (modalStart) await modalStart.click();
await page.waitForSelector('.quiz .q-card', { timeout: 20000 });
await page.waitForTimeout(400);

const quiz = await page.evaluate(() => {
  const card = document.querySelector('.quiz .q-card');
  const style = card && getComputedStyle(card);
  const kids = card ? [...card.children].map((el) => {
    const r = el.getBoundingClientRect();
    return { cls: el.className.split(' ')[0], h: Math.round(r.height), mb: getComputedStyle(el).marginBottom, mt: getComputedStyle(el).marginTop };
  }) : [];
  const body = document.querySelector('.quiz-body');
  return {
    cardPad: style && style.padding,
    cardGap: style && style.gap,
    kids,
    bodyScroll: body ? body.scrollHeight - body.clientHeight : 0,
  };
});
console.log('QUIZ', JSON.stringify(quiz, null, 1));
console.log('ERRORS', JSON.stringify(errors));
await browser.close();
