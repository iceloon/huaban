// Run against an existing build: node _tools/check-model-types.mjs
// Node 24 + Chrome; no packages, user profile, API keys or upstream service required.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempDisposable } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';

const channel = '离线回归渠道';
const models = ['fixture-alpha', 'fixture-beta']; // Neither name implies video.
const control = 'fixture-control'; // Unchanged text option: catches empty/wrong listboxes.
const chromeBin = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const timeout = 20_000;

function ownedProcess(command, args, options) {
  const child = spawn(command, args, options);
  const closed = new Promise(resolve => child.once('close', resolve));
  child[Symbol.asyncDispose] = async () => {
    if (child.exitCode === null && child.signalCode === null) child.kill();
    await closed;
  };
  return child;
}

async function startupLine(stream, pattern) {
  const reader = createInterface({ input: stream, signal: AbortSignal.timeout(timeout) });
  try {
    for await (const line of reader) {
      const match = line.match(pattern);
      if (match) return match[1];
    }
    throw Error(`No startup message matching ${pattern}`);
  } finally { reader.close(); stream.resume(); }
}

// Only attach to the page in the Chrome process started by this script.
async function connect(address) {
  const socket = new WebSocket(address);
  await once(socket, 'open', { signal: AbortSignal.timeout(timeout) });
  const pending = new Map();
  const events = new EventTarget();
  let id = 0;
  socket.onmessage = ({ data }) => {
    const msg = JSON.parse(data);
    if (!msg.id) return events.dispatchEvent(new CustomEvent(msg.method, { detail: msg.params }));
    const task = pending.get(msg.id);
    if (!task) return;
    pending.delete(msg.id); clearTimeout(task.timer);
    if (msg.error) task.reject(Error(`${task.method}: ${msg.error.message}`));
    else task.resolve(msg.result);
  };
  socket.onclose = () => {
    for (const { timer, reject } of pending.values()) { clearTimeout(timer); reject(Error('Chrome disconnected')); }
    pending.clear();
  };
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const seq = ++id;
      const timer = setTimeout(() => { pending.delete(seq); reject(Error(`CDP timeout: ${method}`)); }, timeout + 5_000);
      pending.set(seq, { method, resolve, reject, timer });
      socket.send(JSON.stringify({ id: seq, method, params }));
    });
  }
  return { send, events, close: () => socket.close() };
}

// Runs in the browser, one stage per document. Only the initial stage writes a fixture;
// subsequent assertions observe the real form, its save handler and the visible default pickers.
async function exercise(stage, channel, models, control) {
  const wait = async (label, probe) => {
    const until = performance.now() + 15_000;
    do {
      const result = probe();
      if (result) return result;
      await new Promise(resolve => setTimeout(resolve, 50));
    } while (performance.now() < until);
    throw Error(`Timed out: ${stage} / ${label}`);
  };
  const get = (selector, label = selector) => wait(label, () => {
    const el = document.querySelector(selector);
    return el?.checkVisibility() && !el.disabled && el;
  });
  const button = (text, root = document) => wait(text, () => [...root.querySelectorAll('button')]
    .find(el => el.checkVisibility() && !el.disabled && el.textContent.trim() === text));
  const click = el => { el.scrollIntoView({ block: 'center', behavior: 'instant' }); el.focus(); el.click(); };
  const eq = (got, expected, label) => {
    if (got !== expected) throw Error(`${stage} / ${label}: expected ${expected}, got ${got}`);
  };
  if (stage === 'workspace') {
    click(await button('选择文件夹'));
    return;
  }
  if (stage === 'seed') {
    await button('新建项目');
    const key = 'asui-workspace-v23-settings-channels';
    eq(localStorage.getItem(key), null, 'fresh profile');
    localStorage.setItem(key, JSON.stringify([{
      id: 'fixture-channel', name: channel, protocol: 'completions', endpoint: location.origin + '/fixture/v1',
      apiKey: '', proxy: false, models: [models[0], control].map(name => ({
        id: name, name, capabilities: ['Agent', '文本'],
      })),
    }]));
    return;
  }
  const edit = `#settings-section-channels button[aria-label="编辑渠道 ${channel}"]`;
  const drawer = '[aria-label="渠道设置"]';
  const row = name => get(`${drawer} article select[aria-label="${name} 的模型类型"]`);
  const save = async () => {
    click(await button('保存', await get(drawer)));
    await wait('保存后关闭渠道设置', () => !document.querySelector(drawer));
  };
  const menus = async (kind, expected, pick = false) => {
    const trigger = await get(`#settings-section-general button[aria-haspopup="listbox"][aria-label^="${kind}生成 "]`);
    async function open() {
      click(trigger);
      await wait(`${kind}下拉框展开`, () => trigger.getAttribute('aria-expanded') === 'true');
      return get('#settings-section-general [role="listbox"]');
    }
    let list = await open();
    for (const name of [...models, control]) {
      const options = [...list.querySelectorAll('button[role="option"]')].filter(el => el.textContent.trim() === name);
      eq(options.length, Number(expected.includes(name)), `${kind} / ${name} 选项数`);
      if (pick && expected.includes(name)) {
        eq(options[0].disabled, false, `${name} 可选`);
        click(options[0]);
        await wait(`${name} 已设为默认`, () => trigger.getAttribute('aria-expanded') === 'false' && trigger.textContent.trim() === name);
        list = await open();
        eq([...list.querySelectorAll('[aria-selected="true"]')].some(el => el.textContent.trim() === name), true, `${name} 选中状态`);
      }
    }
    click(trigger);
    await wait(`${kind}下拉框关闭`, () => trigger.getAttribute('aria-expanded') === 'false');
  };
  if (stage === 'video') {
    await menus('视频', models, true);
    await menus('文本', [control]);
  } else if (stage === 'restored') {
    await menus('视频', []);
    await menus('文本', [...models, control]);
  }
  click(await get(edit));
  if (stage === 'configure') {
    click(await button('选择模型', await get(drawer)));
    const input = await get(`${drawer} input[aria-label="手动输入模型名称"]`);
    // Use the native setter so React observes the input as a user edit.
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, models[1]);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    click(await button('增加', await get(drawer)));
    await get(`${drawer} button[aria-pressed="true"] strong[title="${models[1]}"]`);
    click(await button('确定', await get(drawer)));
  }
  for (const name of models) {
    const select = await row(name);
    eq(select.closest('article')?.querySelector('strong')?.textContent.trim(), name, '已选模型行');
    eq(select.value, stage === 'video' ? 'video' : 'auto', `${name} 原有类型`);
    if (stage !== 'restored') {
      const value = stage === 'configure' ? 'video' : 'auto';
      select.value = value;
      eq(select.value, value, `${name} 存在 ${value} 选项`);
      for (const event of ['input', 'change']) select.dispatchEvent(new Event(event, { bubbles: true }));
    }
  }
  if (stage !== 'restored') await save();
}

await using profile = await mkdtempDisposable(join(tmpdir(), 'huaban-model-types-'));
await using service = ownedProcess(process.execPath, ['serve.mjs', '0'], {
  cwd: new URL('..', import.meta.url), stdio: ['ignore', 'pipe', 'inherit'],
});
const origin = await startupLine(service.stdout, /(http:\/\/127\.0\.0\.1:\d+)\//);
await using chrome = ownedProcess(chromeBin, [
  '--headless', '--remote-debugging-address=127.0.0.1', '--remote-debugging-port=0', `--user-data-dir=${profile.path}`,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-sync', '--use-mock-keychain',
  '--disable-background-networking', '--disable-component-update', '--disable-quic', '--window-size=1440,900',
  '--proxy-server=http://127.0.0.1:1', '--proxy-bypass-list=127.0.0.1', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1', 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });
const debug = await startupLine(chrome.stderr, /DevTools listening on ws:\/\/(127\.0\.0\.1:\d+)\//);
const targets = await (await fetch(`http://${debug}/json/list`, { signal: AbortSignal.timeout(timeout) })).json();
const target = targets.find(t => t.type === 'page' && t.url === 'about:blank');
assert.ok(target && new URL(target.webSocketDebuggerUrl).host === debug, 'Expected owned Chrome page');
const cdp = await connect(target.webSocketDebuggerUrl);
try {
  const faults = [], forbidden = [];
  cdp.events.addEventListener('Runtime.exceptionThrown', ({ detail: { exceptionDetails: e } }) => faults.push(e.exception?.description || e.text));
  cdp.events.addEventListener('Fetch.requestPaused', ({ detail: { requestId, request } }) => {
    const url = new URL(request.url);
    let command = 'Fetch.continueRequest', params = { requestId };
    if (url.origin !== origin || request.method !== 'GET') {
      command = 'Fetch.failRequest'; params.errorReason = 'BlockedByClient';
    } else if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/fixture/')) {
      command = 'Fetch.fulfillRequest';
      Object.assign(params, { responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: 'application/json' }],
        body: Buffer.from(JSON.stringify({ models: {}, tasks: [] })).toString('base64') });
    }
    if (url.origin === origin && /^\/(fixture\/|api\/(models$|(?:images|videos)\/generate|agent\/tasks\/))/.test(url.pathname)) forbidden.push(url.pathname);
    cdp.send(command, params).catch(e => faults.push(e.message));
  });
  await cdp.send('Page.enable'); await cdp.send('Runtime.enable');
  await cdp.send('Network.setBypassServiceWorker', { bypass: true });
  await cdp.send('Fetch.enable');
  await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: `Object.defineProperty(window,'showDirectoryPicker',{value:undefined,writable:true,configurable:true})` });
  async function navigate(url) {
    const loaded = once(cdp.events, 'Page.loadEventFired', { signal: AbortSignal.timeout(timeout) });
    await Promise.all([loaded, url ? cdp.send('Page.navigate', { url }) : cdp.send('Page.reload', { ignoreCache: true })]);
  }
  async function run(stage) {
    const args = [stage, channel, models, control].map(v => JSON.stringify(v)).join(',');
    const result = await cdp.send('Runtime.evaluate', { expression: `(${exercise})(${args})`, awaitPromise: true, userGesture: true });
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  }
  await navigate(origin + '/projects'); await run('workspace'); await run('seed');
  await navigate(origin + '/projects?tab=settings'); await run('configure');
  await navigate(); await run('video'); // Fresh document: verify lists and selection, then restore auto.
  await navigate(); await run('restored');
  assert.deepEqual(faults, [], 'Unexpected page/CDP errors');
  assert.deepEqual(forbidden, [], 'Unexpected upstream/model API attempts');
  console.log(`PASS: ${models.join(', ')} (existing + manually added): video saved and selectable after reload, absent from text; auto saved and text membership restored after second reload. No upstream calls.`);
} finally { cdp.close(); }
