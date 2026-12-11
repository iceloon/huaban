// Sub2API Grok generation is distinct from the Ark task protocol.
import { createHash, randomUUID } from 'node:crypto';
import { mkdir, open, stat, statfs, unlink, link, realpath } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
const origin = 'https://api.one2api.top';
const bad = (status, message) => Object.assign(new Error(message), {status});
const validId = id => typeof id === 'string' && /^[a-z0-9][a-z0-9._-]{0,191}$/i.test(id);
const baseModel = 'grok-imagine-video';
export const isGrokVideo = model => model === baseModel || model === baseModel+'-1.5';
export function grokBody(b, model, referenceUrl) {
  if (!isGrokVideo(model)) throw bad(422,'未知的 Grok 视频型号。');
  if (b.workflow || b.videoEditMode || b.sourceVideoSrc || b.lastFrameSrc) throw bad(422,'当前 Grok 生成只支持文生视频或单张首帧图，不支持尾帧和视频编辑。');
  if (typeof b.prompt!=='string' || !b.prompt.trim() || b.prompt.length>32000) throw bad(422,'请提供不超过 32000 字符的视频提示词。');
  const refs=b.referenceAssets??[];
  if (!Array.isArray(refs) || refs.length>12 || refs.some(r=>r?.mediaType!=='image'||typeof r.src!=='string'||!r.src)) throw bad(422,'Grok 生成仅接受一张参考图，不支持视频或音频素材。');
  const images=[...new Set([b.firstFrameSrc,b.sourceImageSrc,...refs.map(r=>r.src)].filter(Boolean))];
  if (images.length>1) throw bad(422,'请只保留一张 Grok 首帧或参考图。');
  const duration=b.durationSeconds??5, resolution=String(b.resolution??'480p').toLowerCase(), ratio=b.aspectRatio??'adaptive';
  if (!Number.isInteger(duration)||duration<1||duration>15) throw bad(422,'Grok 视频时长请选择 1 至 15 整秒。');
  if (!['480p','720p'].includes(resolution) && !(resolution==='1080p'&&model===baseModel+'-1.5'&&images.length)) throw bad(422,'请选择 480p 或 720p；1080p 仅适用于 Grok 1.5 单图生成。');
  if (!['adaptive','16:9','9:16','1:1','4:3','3:4','3:2','2:3'].includes(ratio)) throw bad(422,'该宽高比不适用于 Grok，请选择自适应、16:9、9:16 或 1:1。');
  return {model,prompt:b.prompt.trim(),duration,resolution,...(ratio==='adaptive'?{}:{aspect_ratio:ratio}),...(images.length?{image:{url:referenceUrl('image',images[0],model)}}:{})};
}
export function grokReceipt(j) {
  if (j?.error || ['failed','error','expired','cancelled','canceled'].includes(j?.status) || !validId(j?.request_id)) throw bad(502,'Grok 已收到请求但未返回有效任务 ID；请先核对任务记录，避免重复提交。');
  return j.request_id;
}
function directory(owner) {
  if (owner===undefined) return path.join(homedir(),'.huaban-local','videos');
  if (typeof owner!=='string'||!/^[a-f0-9]{64}$/.test(owner)) throw bad(403,'视频归属无效。');
  return path.join(process.env.HUABAN_DATA_DIR||path.join(homedir(),'.huaban-cloud'),'videos',owner);
}
const LIMIT=128*1024*1024;
const inFlight=new Map();
async function saveContent(id,{owner,fetcher,key}) {
  const dir=directory(owner), name=createHash('sha256').update(id).digest('hex')+'.mp4', dest=path.join(dir,name),src='/canvas-assets/grok/'+name;
  await mkdir(dir,{recursive:true,mode:0o700});
  if ((await stat(dest).catch(e=>{if(e.code!=='ENOENT')throw e;}))?.isFile()) return src;
  if (inFlight.has(dest)) return inFlight.get(dest);
  if (inFlight.size>=4) throw bad(429,'成片下载繁忙，请稍后查询原任务。');
  const work=(async()=>{
    const space=await statfs(dir);
    if (space.bavail*space.bsize<2*LIMIT) throw bad(507,'成片存储空间不足；请保留任务 ID。');
    const r=await fetcher(origin+'/v1/videos/'+encodeURIComponent(id)+'/content',{headers:{Authorization:'Bearer '+key,Accept:'video/mp4'},redirect:'error',signal:AbortSignal.timeout(120000)});
    const expected=r.headers.get('content-length');
    if (r.status!==200 || !r.body || Number(expected)>LIMIT || !/^(video\/mp4|application\/octet-stream)(;|$)/i.test(r.headers.get('content-type')??'')) {await r.body?.cancel();throw bad(502,'Grok 成片暂未能下载，请查询原任务，不必重新生成。');}
    const temp=path.join(dir,'.'+randomUUID()+'.part');const file=await open(temp,'wx',0o600);
    try {
      let size=0,header=Buffer.alloc(0);
      for await(const chunk of r.body){const b=Buffer.from(chunk);size+=b.length;if(size>LIMIT)throw bad(413,'成片超过 128 MiB 下载限制。');
        if(header.length<12)header=Buffer.concat([header,b.subarray(0,12-header.length)]);
        if(header.length>=8&&header.toString('ascii',4,8)!=='ftyp')throw bad(502,'渠道返回的成片不是 MP4。');
        await file.writeFile(b);
      }
      if(size<12 || (expected!==null && size!==Number(expected)))throw bad(502,'成片未完整下载，请稍后查询原任务。');
      await file.sync(); await link(temp,dest).catch(e=>{if(e.code!=='EEXIST')throw e;});return src;
    }finally{await file.close();await unlink(temp).catch(()=>{});}
  })(); inFlight.set(dest,work);
  try{return await work;}catch(e){if(e.status)throw e;throw bad(502,'读取 Grok 成片失败，请稍后查询原任务。');}finally{inFlight.delete(dest);}
}
export async function grokResult(j,id,context={}) {
  if(!validId(id))throw bad(422,'Grok 任务 ID 无效。');
  if(j?.error || ['failed','expired','cancelled','canceled','error'].includes(j?.status))throw bad(422,'Grok 视频任务失败、已取消或已过期，请查看渠道任务记录。');
  if(['pending','queued','running','processing','in_progress'].includes(j?.status))return {task:{taskId:id,status:j.status==='queued'?'queued':'running',statusText:'Grok 正在生成'}};
  if(j?.status!=='done')throw bad(502,'渠道返回未知的 Grok 任务状态，请保留任务 ID。');
  const v=j.video;if(v?.respect_moderation===false)throw bad(422,'Grok 成片未通过渠道审核。');
  if(typeof v?.url!=='string'||!v.url)throw bad(502,'Grok 已完成但没有返回视频地址。');
  const expected='/v1/videos/'+encodeURIComponent(id)+'/content'; let src;
  if(v.url===expected || v.url===origin+expected)src=await saveContent(id,context);
  else {let u;try{u=new URL(v.url);}catch{} if(!u||u.protocol!=='https:'||u.origin===origin||u.username||u.password||!u.hostname.includes('.')||/^[\d.]+$/.test(u.hostname)||/\.(?:localhost|local)$/i.test(u.hostname))throw bad(502,'Grok 返回了不匹配的成片地址。');src=u.href;}
  return {video:{src,taskId:id,status:'succeeded',...(Number.isFinite(v.duration)?{durationSeconds:v.duration}:{})}};
}
// Local/cloud have the same narrow media route; the cloud caller supplies the signed browser owner.
export async function serveGrokMedia(req,res,name,owner) {
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
  if(!/^[a-f0-9]{64}\.mp4$/.test(name)){res.writeHead(404);return res.end();}
  const file=path.join(directory(owner),name);let handle;
  try{
    if(await realpath(file)!==path.join(await realpath(directory(owner)),name))throw Error();handle=await open(file,'r');const st=await handle.stat();if(!st.isFile()||!st.size)throw Error();
    let start=0,end=st.size-1;const range=req.headers.range;const headers={'accept-ranges':'bytes','cache-control':'private, no-store','content-type':'video/mp4','x-content-type-options':'nosniff'};
    if(range){const m=/^bytes=(\d*)-(\d*)$/.exec(range);if(m&&(m[1]||m[2])){if(m[1]){start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]));}else start=Math.max(0,st.size-Number(m[2]));}else start=Infinity;
      if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>end||start>=st.size){res.writeHead(416,{...headers,'content-range':'bytes */'+st.size});return res.end();}headers['content-range']=`bytes ${start}-${end}/${st.size}`;
    }
    res.writeHead(range?206:200,{...headers,'content-length':end-start+1});if(req.method==='HEAD')return res.end();
    const stream=handle.createReadStream({start,end,autoClose:true});handle=null;stream.on('error',()=>res.destroy());res.on('close',()=>stream.destroy());stream.pipe(res);
  }catch{if(res.headersSent)res.destroy();else{res.writeHead(404);res.end();}}finally{await handle?.close();}
}
