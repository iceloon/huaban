#!/usr/bin/env node
// Sub2API 本地画板：源码构建后的同源 HTTP 服务
// 用法: node serve.mjs [端口]  (默认 8899)
import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const WEB = path.join(ROOT, 'dist');
if (!fs.existsSync(path.join(WEB, '.huaban-build'))) {
  console.error('未找到构建结果。请先运行 npm ci && npm run build。');
  process.exit(1);
}
const PORT = Number(process.argv[2] || 8899);

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf',
  '.otf': 'font/otf', '.mp4': 'video/mp4', '.webm': 'video/webm', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8', '.map': 'application/json; charset=utf-8',
};

// 风格库全量数据（本地分页）
let SL = null;
function styleLibrary() {
  if (!SL) {
    try { SL = JSON.parse(fs.readFileSync(path.join(ROOT, '_api/style-library.all.json'), 'utf8')); }
    catch { SL = { items: [], total: 0 }; }
  }
  return SL;
}

function sendJson(res, obj, code = 200) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(body);
}

async function apiRoute(u, url, res) {
  const p = url.pathname;

  if (p === '/api/style-library/categories') {
    return sendJson(res, JSON.parse(fs.readFileSync(path.join(ROOT, '_api/style-library.categories.json'), 'utf8')));
  }
  if (p === '/api/style-library') {
    const db = styleLibrary();
    const page = Math.max(1, Number(url.searchParams.get('page') || 1));
    const pageSize = Math.max(1, Number(url.searchParams.get('pageSize') || 50));
    const q = (url.searchParams.get('q') || '').trim().toLowerCase();
    const cat = url.searchParams.get('category') || '';
    let items = db.items;
    if (q) items = items.filter(i => (i.name || '').toLowerCase().includes(q) || (i.promptPreview || '').toLowerCase().includes(q));
    if (cat) items = items.filter(i => (i.categories || []).includes(cat) || i.category === cat);
    const start = (page - 1) * pageSize;
    return sendJson(res, { items: items.slice(start, start + pageSize), total: items.length, page, pageSize });
  }
  if (p.startsWith('/api/style-library/')) {
    if (u.method !== 'GET') return sendJson(res, {error:'请使用 GET。'}, 405);
    let id; try { id = decodeURIComponent(p.slice('/api/style-library/'.length)); } catch { return sendJson(res, {error:'风格编号格式错误。'}, 400); }
    const item = styleLibrary().items.find(i => i.id === id);
    if (!item) return sendJson(res, {error:'本地目录没有此风格。'}, 404);
    try { const {styleDetail} = await import('./local-style-details.mjs'); return sendJson(res, await styleDetail(ROOT, item)); }
    catch { return sendJson(res, {error:'该风格的完整提示词尚未缓存，暂时未能读取，请稍后再试。'}, 503); }
  }
  if (p === '/api/videos/generate') {
    const { videoRoute } = await import('./local-videos.mjs');
    return videoRoute(u, res, sendJson);
  }
  if (p === '/api/images/generate') {
    const { imageRoute } = await import('./local-images.mjs');
    return imageRoute(u, res, sendJson, ROOT);
  }
  if (p === '/api/agent/skills') {
    const f = path.join(ROOT, '_api/agent_skills.json');
    return fsp.readFile(f).then(buf => {
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
      res.end(buf);
    }).catch(() => sendJson(res, { items: [] }));
  }
  if (p === '/api/agent/tasks' || p.startsWith('/api/agent/tasks/')) {
    const { agentRoute } = await import('./local-agent.mjs');
    return agentRoute(u, url, res, sendJson);
  }
  if (p === '/api/agent/skills/import') return sendJson(res, { ok: true });
  if (p === '/api/local-models') {
    return sendJson(res, JSON.parse(fs.readFileSync(path.join(ROOT, '_api/local-models.json'), 'utf8')));
  }
  if (p === '/api/telemetry') { res.writeHead(204); return res.end(); }

  // 其余后端接口：镜像里没有服务端能力，返回空壳保证前端不崩
  if (/\/api\/(images|videos|vision|agent|prd|slices|cutout|canvas-|workspace|captcha|director|local-models)/.test(p)) {
    return sendJson(res, { ok: false, offline: true, message: '离线镜像：该接口需要原站后端' });
  }
  return sendJson(res, { ok: false, offline: true }, 200);
}


// 注入到 HTML：同一 pathname 下 query 变化时（如 /projects -> /projects?tab=settings），
// 静态 RSC 快照无法匹配 Next.js 的 router state tree，改为整页加载以获得正确的内联 RSC。
const MPA_SHIM = `<script id="__rsc_mpa_shim">(function(){try{
  var origPush = history.pushState.bind(history);
  history.pushState = function(state, title, url){
    try{
      if(url){
        var next = new URL(url, location.href);
        if(next.pathname === location.pathname && next.search !== location.search){
          location.assign(next.href); return;
        }
      }
    }catch(e){}
    return origPush(state, title, url);
  };

  // 浏览器兼容：Safari/Firefox 没有 File System Access API，
  // 用 OPFS 目录顶上，让「选择文件夹」依然可以进入工作空间。
  var opfsPick = async function(){
    var root = await navigator.storage.getDirectory();
    var dir  = await root.getDirectoryHandle('asaicv-workspace', { create: true });
    try {
      var fh = await dir.getFileHandle('canvas.md', { create: true });
      var w  = await fh.createWritable();
      await w.write('# 本地工作空间\\n');
      await w.close();
    } catch(e){}
    return dir;
  };
  if(!window.showDirectoryPicker){
    window.showDirectoryPicker = opfsPick;
    window.__asaicv_opfs_fallback = true;
  } else {
    var nativePicker = window.showDirectoryPicker.bind(window);
    window.showDirectoryPicker = async function(){
      try { return await nativePicker(); }
      catch (e) {
        if (e && (e.name === 'AbortError' || e.name === 'SecurityError')) return await opfsPick();
        throw e;
      }
    };
  }
}catch(e){}})();</script>`;

function sendHtml(filePath, res) {
  return fsp.readFile(filePath, 'utf8').then((html) => {
    if (!html.includes('__rsc_mpa_shim')) {
      html = html.includes('</head>') ? html.replace('</head>', MPA_SHIM + '</head>') : MPA_SHIM + html;
    }
    const buf = Buffer.from(html, 'utf8');
    res.writeHead(200, {
      'content-type': 'text/html; charset=utf-8',
      'content-length': buf.length,
      'cache-control': 'no-store',
    });
    res.end(buf);
  }).catch(() => { res.writeHead(500); res.end('500'); });
}



// ---------- /api/models 上游代理（解决渠道拉取模型的 CORS）----------
function readBody(req, limit = 1_000_000) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > limit) req.destroy(); });
    req.on('end', () => resolve(data));
    req.on('error', () => resolve(''));
  });
}

async function proxyModels(req, res) {
  let payload = {};
  try { payload = JSON.parse(await readBody(req) || '{}'); } catch {}
  const endpoint = String(payload.endpoint || '').replace(/\/+$/, '');
  const apiKey = String(payload.apiKey || '');
  const protocol = String(payload.protocol || 'completions');
  const validateKey = !!payload.validateKey;

  if (!endpoint) return sendJson(res, { error: 'missing endpoint' }, 400);

  const headers = { accept: 'application/json' };
  if (protocol === 'anthropic') {
    headers['x-api-key'] = apiKey;
    headers['anthropic-version'] = '2023-06-01';
  } else {
    headers.authorization = `Bearer ${apiKey}`;
  }

  // validateKey：原站会先探 /auth/key，上游没有该端点时放行
  const target = validateKey ? `${endpoint}/auth/key` : `${endpoint}/models`;
  try {
    const up = await fetch(target, { headers, redirect: 'follow' });
    const text = await up.text();
    if (validateKey) {
      // 上游无该端点时视为通过，交给后续 /models 判定
      if (up.status === 404) return sendJson(res, { ok: true, note: 'no /auth/key on upstream' }, 200);
      res.writeHead(up.status, { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*' });
      return res.end(text);
    }
    res.writeHead(up.status, {
      'content-type': up.headers.get('content-type') || 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'access-control-allow-origin': '*',
    });
    res.end(text);
    console.log(`[proxy] ${up.status} ${endpoint}/models  models=${(() => { try { const j = JSON.parse(text); return (j.data || j.models || j).length; } catch { return '?'; } })()}`);
  } catch (e) {
    console.error('[proxy] 上游失败:', e.message);
    sendJson(res, { error: String(e.message || e) }, 502);
  }
}

// ---------- 动态项目画板路由 /projects/<id> ----------
const PROJECT_RE = /^\/projects\/([A-Za-z0-9_-]{1,160})\/?$/;
const PROJECT_PH = '__PROJECT_ID__';

// 项目 ID 模板化：把占位符换成本次请求的真实 ID
function renderTemplate(text, id) {
  return text.split(PROJECT_PH).join(id);
}

function serveProjectHtml(id, res) {
  const fp = path.join(WEB, '_canvas/canvas.template.html');
  return fsp.readFile(fp, 'utf8').then((html) => {
    let out = renderTemplate(html, id);
    if (!out.includes('__rsc_mpa_shim')) {
      out = out.includes('</head>') ? out.replace('</head>', MPA_SHIM + '</head>') : MPA_SHIM + out;
    }
    const buf = Buffer.from(out, 'utf8');
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'content-length': buf.length, 'cache-control': 'no-store' });
    res.end(buf);
  }).catch(() => { res.writeHead(500); res.end('500'); });
}

function serveProjectRsc(id, res) {
  const fp = path.join(WEB, '_rsc/project.__ID__.txt');
  return fsp.readFile(fp, 'utf8').then((txt) => {
    const buf = Buffer.from(renderTemplate(txt, id), 'utf8');
    res.writeHead(200, { 'content-type': 'text/x-component', 'content-length': buf.length, 'cache-control': 'no-store',
      vary: 'rsc, next-router-state-tree, next-router-prefetch' });
    res.end(buf);
  }).catch(() => { res.writeHead(200, { 'content-type': 'text/x-component' }); res.end('0:null\n'); });
}

// ---------- RSC payload（Next.js App Router 客户端导航必需）----------
let RSC_INDEX = null;
function rscIndex() {
  if (!RSC_INDEX) {
    try { RSC_INDEX = JSON.parse(fs.readFileSync(path.join(WEB, '_rsc/index.json'), 'utf8')); }
    catch { RSC_INDEX = {}; }
  }
  return RSC_INDEX;
}

// 归一化：去掉 _rsc 等缓存破坏参数，稳定 key
function rscKey(pathname, searchParams) {
  const q = [...searchParams.entries()]
    .filter(([k]) => k !== '_rsc' && k !== '_rsc2')
    .sort(([a], [b]) => a.localeCompare(b));
  return pathname + (q.length ? '?' + q.map(([k, v]) => `${k}=${v}`).join('&') : '');
}

function serveRsc(pathname, searchParams, res) {
  const pm = pathname.match(PROJECT_RE);
  if (pm) return serveProjectRsc(pm[1], res);
  const idx = rscIndex();
  const key = rscKey(pathname, searchParams);
  let entry = idx[key];
  // 退化匹配：同 pathname 下最接近的
  if (!entry) {
    const cand = Object.keys(idx).filter(k => k.split('?')[0] === pathname);
    if (cand.length) entry = idx[cand[0]];
  }
  if (!entry) {
    // 没有抓到的 RSC：返回空操作指令，避免客户端导航直接抛错
    res.writeHead(200, { 'content-type': 'text/x-component', 'cache-control': 'no-store' });
    return res.end('0:null\n');
  }
  const body = fs.readFileSync(path.join(WEB, '_rsc', entry.file));
  res.writeHead(200, {
    'content-type': 'text/x-component',
    'content-length': body.length,
    'cache-control': 'no-store',
    vary: 'rsc, next-router-state-tree, next-router-prefetch',
  });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
  let pathname;
  try { pathname = decodeURIComponent(url.pathname); } catch { res.writeHead(400); return res.end(); }
  if (pathname.includes('\\') || pathname.includes('\0') || pathname.split('/').some(part => part.startsWith('.'))) {
    res.writeHead(404); return res.end();
  }

  // Next.js 客户端导航 / 预取：必须返回 RSC，否则导航中断（表现为点了没反应）
  if (url.searchParams.has('_rsc') || req.headers['rsc'] === '1' || req.headers['next-router-prefetch']) {
    try { return serveRsc(pathname, url.searchParams, res); }
    catch (e) {
      console.error('RSC error:', e.message);
      if (!res.headersSent) {
        res.writeHead(200, { 'content-type': 'text/x-component', 'cache-control': 'no-store' });
        res.end('0:null\n');
      }
      return;
    }
  }

  const grokMedia = pathname.match(/^\/canvas-assets\/grok\/([0-9a-f]{64}\.mp4)$/);
  if (grokMedia) { const {serveGrokMedia}=await import('./grok-video.mjs'); return serveGrokMedia(req,res,grokMedia[1]); }

  if (pathname === '/api/models') {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST,OPTIONS' });
      return res.end();
    }
    return proxyModels(req, res).catch(() => sendJson(res, { error: 'proxy failed' }, 502));
  }

  if (pathname.startsWith('/api/')) return apiRoute(req, url, res).catch(() => sendJson(res, { ok: false }, 500));

  // 带 query 的路由需要对应的 HTML 快照（否则内联 RSC 的 searchParams 与实际 URL 不符，
  // 客户端 hydration 后不会渲染该 tab）
  const routeKey = pathname + rscKey(pathname, url.searchParams).slice(pathname.length);
  const ROUTE_HTML = {
    '/projects?tab=settings': 'projects/settings.html',
  };
  if (ROUTE_HTML[routeKey]) {
    const fp = path.join(WEB, ROUTE_HTML[routeKey]);
    const s = await fsp.stat(fp).catch(() => null);
    if (s) return sendHtml(fp, res);
  }

  // 动态画板路由
  const pm2 = pathname.match(PROJECT_RE);
  if (pm2) return serveProjectHtml(pm2[1], res);

  // 静态文件与路由目录 fallback
  // Public assets stay in one place, outside dist/; never serve repository files.
  const media = /^\/(?:brand|contact|fonts|provider-logos|style-library)\//.test(pathname)
    || /^\/canvas-assets\/generated\/[a-f0-9-]+\.(?:png|jpg|jpeg|webp)$/i.test(pathname)
    || ['/favicon.ico', '/project-default-bg.png'].includes(pathname);
  const publicRoot = media ? ROOT : WEB;
  let filePath = path.join(publicRoot, pathname);
  if (filePath !== publicRoot && !filePath.startsWith(publicRoot + path.sep)) { res.writeHead(403); return res.end('forbidden'); }

  try {
    let st = await fsp.stat(filePath).catch(() => null);
    if (st?.isDirectory()) { filePath = path.join(filePath, 'index.html'); st = await fsp.stat(filePath).catch(() => null); }
    if (!st && !path.extname(pathname)) {
      // 路由 fallback：/xxx -> xxx/index.html 或 xxx.html
      for (const cand of [path.join(WEB, pathname + '.html'), path.join(WEB, pathname, 'index.html')]) {
        const s2 = await fsp.stat(cand).catch(() => null);
        if (s2) { filePath = cand; st = s2; break; }
      }
    }
    if (!st) {
      // 最终兜底：返回首页（Next.js 客户端会自己路由/显示 404）
      const idx = path.join(WEB, 'index.html');
      const s3 = await fsp.stat(idx).catch(() => null);
      if (s3 && !path.extname(pathname)) { filePath = idx; st = s3; }
    }
    if (!st) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      return res.end('404 Not Found: ' + pathname);
    }
    // A few compatibility filenames in the captured release were literal 404 bodies.
    if (pathname.startsWith('/_next/static/chunks/') && st.size === 9 && (await fsp.readFile(filePath, 'utf8')) === 'Not Found') {
      res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('Not Found');
    }
    const ext = path.extname(filePath).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    const isHtml = ext === '.html';
    if (isHtml) return sendHtml(filePath, res);
    const stat2 = await fsp.stat(filePath);
    res.writeHead(200, {
      'content-type': type,
      'content-length': stat2.size,
      'cache-control': media ? 'public, max-age=86400' : 'no-cache',
    });
    fs.createReadStream(filePath).pipe(res);
  } catch (e) {
    res.writeHead(500, { 'content-type': 'text/plain' });
    res.end('500 ' + e.message);
  }
});

server.once('error', (error) => {
  console.error(`启动失败：${error.message}`);
  process.exitCode = 1;
});
server.listen(PORT, '127.0.0.1', () => {
  console.log(`Sub2API 画板: http://127.0.0.1:${server.address().port}/`);
});
