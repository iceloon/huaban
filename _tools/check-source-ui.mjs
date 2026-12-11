import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createInterface } from 'node:readline';
import puppeteer from 'puppeteer-core';

// Offline browser regression: launch the built app on an ephemeral loopback port;
// local demo storage only. No private project state, model keys or paid upstreams.
const service = spawn(process.execPath, ['serve.mjs', '0'], { cwd: new URL('..', import.meta.url), stdio: ['ignore', 'pipe', 'inherit'] });
const lines = createInterface({ input: service.stdout });
const stopped = once(service, 'exit');
const prompt = '回归样例：用完整提示词画一张构图清晰的春日海报。';
let browser;
try {
  const origin = await Promise.race([
    (async () => { for await (const line of lines) { const match = line.match(/(http:\/\/127\.0\.0\.1:\d+)\//); if (match) return match[1]; } throw Error('No test port'); })(),
    stopped.then(([code]) => { throw Error(`Server exited: ${code}`); }),
  ]);
  for (const path of ['/src/features/video-tasks.mjs','/.git/config','/serve.mjs','/package.json']) assert.equal((await fetch(origin+path)).status,404,path);
  browser = await puppeteer.launch({ executablePath: process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, pipe: true,
    args: ['--disable-extensions','--disable-sync','--use-mock-keychain','--no-proxy-server','--disable-background-networking'], defaultViewport:{width:1440,height:900} });
  const page = await browser.newPage(); const faults = [], writes = [];
  page.on('pageerror', e => faults.push(e.message));
  await page.setRequestInterception(true);
  page.on('request', r => {
    const url = new URL(r.url());
    if (['blob:','data:'].includes(url.protocol)) return void r.continue();
    if (url.origin !== origin) return void r.abort();
    const details = url.pathname.match(/^\/api\/style-library\/(?!categories$)(.+)$/);
    if (details && r.method()==='GET') return void r.respond({status:200,contentType:'application/json',body:JSON.stringify({id:decodeURIComponent(details[1]),name:'演示风格',category:'插画',source:'公共风格库',prompt,samples:[]})});
    if (url.pathname==='/api/agent/tasks' && r.method()==='GET') return void r.respond({status:200,contentType:'application/json',body:'{"tasks":[]}'});
    if (r.method()!=='GET') { if (/^\/api\/(images|videos|agent\/tasks)/.test(url.pathname)) writes.push(url.pathname); return void r.abort(); }
    return void r.continue();
  });
  await page.evaluateOnNewDocument(() => Object.defineProperty(window,'showDirectoryPicker',{value:undefined,writable:true,configurable:true}));
  const button = text => page.waitForFunction(label => [...document.querySelectorAll('button')].find(b => b.textContent.trim()===label), {}, text);
  await page.goto(origin,{waitUntil:'domcontentloaded'}); await (await button('选择文件夹')).asElement().click(); await button('新建项目');
  await page.goto(origin+'/styles',{waitUntil:'domcontentloaded'});
  await page.waitForSelector('article[data-analytics-style]');
  const selector = 'input[type=search]'; await page.type(selector,'logo');
  await page.waitForFunction(() => document.querySelector('article')?.textContent.toLowerCase().includes('logo'));
  await page.click('button[role=tab]:last-child');
  await page.waitForFunction(() => document.querySelector('button[role=tab]:last-child')?.getAttribute('aria-selected')==='true');
  await page.click('button[role=tab]:first-child');
  const apply = await page.waitForFunction(() => [...document.querySelectorAll('article button')].find(b=>b.textContent.trim()==='应用'));
  await apply.asElement().click();
  await page.waitForFunction(p => location.pathname.startsWith('/projects/') && document.querySelector('textarea#generation-prompt-floating')?.value === p, {}, prompt);
  await page.reload({waitUntil:'domcontentloaded'}); await page.waitForSelector('.react-flow, canvas');
  assert.deepEqual(faults,[]); assert.deepEqual(writes,[]);
  console.log('PASS: workspace, project navigation, style search and favorites, full prompt applied, canvas reload; no generation calls');
} finally { if (browser) await browser.close(); service.kill(); lines.close(); await stopped; }
