import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import puppeteer from 'puppeteer-core';

const origin = process.env.HUABAN_TEST_ORIGIN || 'http://127.0.0.1:8899';
assert.match(origin, /^http:\/\/127\.0\.0\.1:\d+$/, 'Test origin must be local');
const { items } = JSON.parse(await readFile(new URL('../_api/style-library.all.json', import.meta.url)));
const sample = items.find(item => item.source === '公共风格库' && item.promptPreview?.endsWith('…'));
assert.ok(sample, 'Expected a public style with a truncated preview');
const detailPath = '/api/style-library/' + encodeURIComponent(sample.id);
const field = 'textarea#generation-prompt-floating';
const digest = text => createHash('sha256').update(text).digest('hex');

// Puppeteer owns a fresh, disposable profile; it never connects to an existing Chrome.
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true, pipe: true,
  args: ['--disable-extensions', '--disable-sync', '--use-mock-keychain', '--disable-background-networking', '--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],
});
let page;
const blockedActions = [];
try {
  page = await browser.newPage();
  page.setDefaultTimeout(20000);
  await page.setBypassServiceWorker(true);
  await page.setRequestInterception(true);
  page.on('request', req => {
    const u = new URL(req.url());
    if (['blob:', 'data:'].includes(u.protocol)) return void req.continue();
    const local = u.origin === origin;
    if (local && req.method() === 'GET' && u.pathname === '/api/agent/tasks') {
      return void req.respond({ status: 200, contentType: 'application/json', body: '{"tasks":[]}' });
    }
    const readOnlyAPI = /^\/api\/(style-library(?:\/[^/]+)?|local-models|agent\/skills)$/.test(u.pathname);
    if (local && req.method() === 'GET' && (!u.pathname.startsWith('/api/') || readOnlyAPI)) return void req.continue();
    if (/\/api\/(images|videos|agent\/tasks)(\/|$)/.test(u.pathname)) blockedActions.push(u.pathname);
    return void req.abort('blockedbyclient');
  });
  // Exercise the app's own OPFS fallback, scoped to this temporary browser profile.
  await page.evaluateOnNewDocument(() => Object.defineProperty(window, 'showDirectoryPicker', { value: undefined, writable: true, configurable: true }));
  await page.goto(origin, { waitUntil: 'domcontentloaded' });
  const button = label => page.waitForFunction(text => [...document.querySelectorAll('button')].find(b => b.textContent.trim() === text), {}, label);
  await (await button('选择文件夹')).asElement().click();
  await button('新建项目');
  await page.goto(origin + '/styles', { waitUntil: 'domcontentloaded' });
  const apply = await page.waitForFunction(id => [...(document.querySelector(`article[data-analytics-style="${CSS.escape(id)}"]`)?.querySelectorAll('button') || [])].find(b => b.textContent.trim() === '应用'), {}, sample.id);
  const [response] = await Promise.all([
    page.waitForResponse(r => r.url() === origin + detailPath && r.request().method() === 'GET'),
    apply.asElement().click(),
  ]);
  assert.equal(response.status(), 200, 'Style detail HTTP status');
  const detail = await response.json();
  assert.equal(detail.id, sample.id, 'Style detail must refer to the clicked card');
  assert.equal(typeof detail.prompt, 'string', 'Style detail has no full prompt');
  assert.ok(detail.prompt.length > sample.promptPreview.length && detail.prompt !== sample.promptPreview, 'Style detail contains only the preview');
  await page.waitForFunction(() => /^\/projects\/[^/]+\/?$/.test(location.pathname));
  await page.waitForSelector(field, { visible: true });
  await page.waitForFunction(selector => document.querySelector(selector)?.value.length > 0, {}, field);
  const value = await page.$eval(field, el => el.value);
  assert.equal(value, detail.prompt, 'Visible canvas prompt must exactly match the detail response');
  assert.equal(digest(value), sample.promptFingerprint, 'Visible canvas prompt must match the catalog fingerprint');
  assert.deepEqual(blockedActions, [], 'Unexpected generation/task request attempts');
  console.log(JSON.stringify({ status: 'PASS', style: sample.name, project: new URL(page.url()).pathname, field, previewLength: sample.promptPreview.length, inputLength: value.length, inputSha256: digest(value), catalogFingerprint: sample.promptFingerprint, generationAttempts: blockedActions.length }));
} catch (error) {
  console.error('Stage evidence:', JSON.stringify({ location: page?.url(), blockedActions, pageText: await page?.evaluate(() => document.body.innerText.slice(0, 400)).catch(() => null) }));
  throw error;
} finally {
  await browser.close();
}
