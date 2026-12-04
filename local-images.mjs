import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Never follow redirects, download an upstream URL, or forward the rest of the client config.
const one2api = 'https://api.one2api.top/v1';
const bases = new Set([one2api, 'https://api.openai.com/v1']);
const seedreamModels = new Set(['gpt-image-seedream-4-0', 'gpt-image-seedream-5-0-pro']);
const err = (status, message) => Object.assign(new Error(message), { status });
const MB = 1024 * 1024;
const png = Buffer.from('89504e470d0a1a0a', 'hex');
let active = 0;
async function bounded(stream, max, status, message) {
  const chunks = []; let n = 0;
  for await (const x of stream) {
    if ((n += x.length) > max) throw err(status, message);
    chunks.push(x);
  }
  return Buffer.concat(chunks, n);
}
function imageSize(model, w, h) {
  if (model === 'dall-e-2') return '1024x1024';
  const long = model === 'dall-e-3' ? 1792 : 1536;
  if (Number(w)>0 && Number(h)>0) {
    if (w/h > 1.2) return `${long}x1024`;
    if (h/w > 1.2) return `1024x${long}`;
  }
  return '1024x1024';
}
function seedreamSize({size, width, height}) {
  if (size === '2K' || size === '4K') return size;
  if (Number.isSafeInteger(width) && Number.isSafeInteger(height) && width > 0 && height > 0 &&
      width * height >= 921600 && width * height <= 64e6) return `${width}x${height}`;
  return '2K';
}
function imageInfo(img, seedream) {
  if (img.length >= 33 && img.subarray(0,8).equals(png) && img.readUInt32BE(8) === 13 && img.toString('ascii',12,16) === 'IHDR')
    return {ext:'png', width:img.readUInt32BE(16), height:img.readUInt32BE(20)};
  if (seedream && img[0] === 0xff && img[1] === 0xd8) {
    // Skip metadata by its declared length; frame headers precede the first scan.
    let pos = 2;
    while (img[pos++] === 0xff) {
      while (img[pos] === 0xff) pos++;
      const marker = img[pos++];
      if (marker === 0xda || marker === 0xd9 || pos + 2 > img.length) break;
      const len = img.readUInt16BE(pos);
      if (len < 2 || pos + len > img.length) break;
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4,0xc8,0xcc].includes(marker)) {
        if (len < 11 || len !== 8 + 3 * img[pos+7]) break;
        return {ext:'jpg', width:img.readUInt16BE(pos+5), height:img.readUInt16BE(pos+3)};
      }
      pos += len;
    }
  }
  throw err(502, seedream ? '渠道返回的数据不是有效的 PNG 或 JPEG 图片。' : '渠道返回的数据不是 PNG 图片。');
}
export async function imageRoute(req, res, send, root, upstreamFetch = fetch) {
  const host = req.headers.host || '';
  const reply = (code, message) => send(res, {error:message}, code);
  if (req.method !== 'POST') return reply(405, '请使用 POST 创建图片。');
  if (!/^(?:localhost|127\.0\.0\.1)(?::\d+)?$/.test(host) || req.headers.origin !== `http://${host}`) return reply(403, '请从本机画布提交生图请求。');
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||'')) return reply(415, '生图请求须为 JSON。');
  const bodyLimit = 2*MB;
  if (Number(req.headers['content-length'])>bodyLimit) return reply(413, '当前仅支持纯文字生图，请去掉参考图或附件。');
  if (active >= 2) return reply(429, '本机已有生图请求在处理，请稍后再试。');
  active++;
  try {
    const raw = await bounded(req,bodyLimit,413,'请求过大，请先发送纯文字。');
    let b; try { b=JSON.parse(raw.toString('utf8')); } catch { throw err(400,'生图请求格式错误。'); }
    if (!b || typeof b !== 'object' || Array.isArray(b)) throw err(400,'生图请求格式错误。');
    const {baseUrl,apiKey,model,prompt}=b;
    if (typeof model!=='string' || !model.trim() || typeof apiKey!=='string' || !apiKey.trim()) throw err(422,'请在设置 → 通用 → 图片生成选择已开通生图的渠道和模型。');
    if (/^DeepSeek-V4\.1-Flash$/i.test(model.trim())) throw err(422,'DeepSeek-V4.1-Flash 是对话模型。请保留 Agent 对话设置，在「通用 → 图片生成」单独选择生图模型。');
    const base=typeof baseUrl==='string'?baseUrl.trim().replace(/\/+$/,''):'';
    if (!bases.has(base)) throw err(422,'本机纯文字生图目前只接入 One2API 和 OpenAI 官方 /v1 的 Images 接口。');
    if (b.sourceImageSrc || b.referenceAssets?.length || b.referenceImageSrcs?.length || b.feedbackItems?.length || b.workflow || b.sourceImageMode==='edit') throw err(422,'此入口当前只支持纯文字生图，请移除参考图；精修、切图和全景需独立接口。');
    if (typeof prompt!=='string' || !prompt.trim() || prompt.length>32000) throw err(400,'请输入 1 到 32000 个字符的生图提示词。');
    const seedream = base === one2api && seedreamModels.has(model.trim());
    const fields = {model:model.trim(), prompt:prompt.trim()};
    if (seedream) {
      Object.assign(fields, {size:seedreamSize(b), response_format:'b64_json', watermark:b.watermark === true});
    } else {
      Object.assign(fields, {size:imageSize(model,b.width,b.height), n:1});
      if (/^(?:gpt-image|chatgpt-image)/i.test(model)) { fields.output_format='png'; if (b.background==='transparent') fields.background='transparent'; }
      else { fields.response_format='b64_json'; }
    }
    const up=await upstreamFetch(base+'/images/generations',{method:'POST',redirect:'error',signal:AbortSignal.timeout(180000),headers:{'Content-Type':'application/json',Authorization:`Bearer ${apiKey}`},body:JSON.stringify(fields)});
    if (!up.ok) { await up.body?.cancel(); const details={400:'请核对生图模型及尺寸。',401:'请检查所选图片渠道的 Key。',402:'请检查渠道余额。',403:'请检查该 Key 的生图权限。',404:'渠道未开放该模型或 Images 接口。',429:'请检查额度、限流状态后再试。'}; throw err(up.status>=400&&up.status<500?up.status:502,`生图渠道返回 HTTP ${up.status}。${details[up.status]||'请检查上游服务状态。'}`); }
    const upstreamBody=await bounded(up.body,24*MB,502,'渠道返回的图片过大。');
    let item; try { item=JSON.parse(upstreamBody).data?.[0]; } catch { throw err(502,'渠道响应不是 Images JSON。'); }
    if (typeof item?.b64_json!=='string') throw err(502,'渠道未返回请求的 base64 图片。请检查它是否支持 Images API 的 base64 输出，勿连续重试。');
    const img=Buffer.from(item.b64_json,'base64');
    const {ext,width,height}=imageInfo(img,seedream);
    if (!width || !height || width*height>64e6) throw err(502,'渠道返回的图片尺寸异常。');
    const id=randomUUID(), filename=id+'.'+ext; const dir=path.join(root,'canvas-assets','generated');
    try { await mkdir(dir,{recursive:true,mode:0o700}); await writeFile(path.join(dir,filename),img,{flag:'wx',mode:0o600}); } catch {throw err(500,'已收到图片，但写入本地图片目录失败，请检查磁盘空间和权限再重试。');}
    send(res,{version:{versionId:id,src:'/canvas-assets/generated/'+filename,prompt,width,height,pixelWidth:width,pixelHeight:height,createdAt:new Date().toISOString()}},200);
  } catch(e) {
    if(e.status) return reply(e.status,e.message);
    return reply(e.name==='TimeoutError'?504:502,'生图渠道连接失败或已超时。请先查看渠道调用记录，避免重复扣费。');
  } finally { active--; }
}
