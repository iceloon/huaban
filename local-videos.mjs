import { createHmac, randomBytes } from 'node:crypto';
import {isGrokVideo,grokBody,grokReceipt,grokResult} from './grok-video.mjs';

const origin = 'https://api.one2api.top';
const tasks = origin + '/api/v3/contents/generations/tasks';
const grokVideos = origin + '/v1/videos';
const models = new Map(Object.entries({
  'doubao-seedance-2-0-260128':['480p','720p','1080p'],
  'doubao-seedance-2-0-fast-260128':['480p','720p'],
  'doubao-seedance-2-0-mini-260615':['480p','720p'],
  'doubao-seedance-2-5-260628':['480p','720p','1080p','4k'],
  'MiniMaxH3-480p-realistic':['480p'], 'MiniMaxH3-720p-realistic':['720p'],
  'MiniMaxH3-2k-sec':['2K'], 'MiniMaxH3-480p-text-4s':['480p']
}));
const bad = (status,msg) => Object.assign(new Error(msg),{status});
const validId = id => typeof id==='string' && /^[A-Za-z0-9][A-Za-z0-9_.-]{0,191}$/.test(id);
const textOnly = 'MiniMaxH3-480p-text-4s';
const labels = {queued:'排队中',running:'生成中',failed:'生成失败',cancelled:'已取消',expired:'已过期'};
const hints = {400:'请检查模型参数或素材格式。',401:'请检查视频渠道的 Key。',403:'请检查视频 Key 所属分组的权限。',404:'请核对接口、任务 ID 和创建任务时的 Key。',429:'请稍后再查询，或检查分组频率限制。',503:'渠道当前没有可用账号或暂时不可用。'};
const pollCache = new Map(), salt = randomBytes(32);
const ambiguous = '提交结果未确认，请先到 One2API 核对任务记录，避免重复提交。';
function modelFamily(model) {
  if(isGrokVideo(model)) return 'grok';
  if(models.has(model)) return model.startsWith('MiniMax') ? 'minimax' : 'seedance';
  throw bad(422,'请选择 One2API 文档中列出的 Seedance、MiniMaxH3 或 Grok 视频模型。');
}
const taskBase = family => family==='grok' ? grokVideos : tasks;
function receiptId(j,family) {
  if(family==='grok') {
    try { return grokReceipt(j); }
    catch { throw bad(502,`渠道返回 JSON，但没有可用于查询的 Grok request_id。${ambiguous}`); }
  }
  // On the Ark protocol an ordinary request_id is a trace id, not a task id.
  const id=[j?.id,j?.task_id,typeof j?.request_id==='string' && /^(cgt-|main\.task_)/.test(j.request_id)?j.request_id:null].find(validId);
  if(!id) throw bad(502,`渠道返回 JSON，但没有可用于查询的任务 ID。${ambiguous}`);
  return id;
}
async function readJson(stream,limit,status,msg) {
  const chunks=[]; let n=0;
  if (!stream) throw bad(status,msg);
  for await(const x of stream) { if ((n+=x.length)>limit) throw bad(status,msg); chunks.push(x); }
  try {return JSON.parse(Buffer.concat(chunks,n));} catch {throw bad(status,msg);}
}
function httpsLink(value) {
  try {const u=new URL(value); if(u.protocol==='https:' && !u.username && !u.password && u.hostname.includes('.') && !u.hostname.endsWith('.local') && !u.hostname.endsWith('.localhost') && !/^[\d.]+$/.test(u.hostname)) return u.href;} catch {}
}
const imageLimit = 20*1024*1024, requestLimit = 32*1024*1024;
function referenceUrl(kind,src,model) {
  if(typeof src==='string' && src.startsWith('data:')) {
    if(kind!=='image' || !(model.startsWith('doubao-seedance-2-0-') || isGrokVideo(model))) throw bad(422,'此渠道当前仅为 Seedance 2.0 和 Grok 的图片开放本地内联；此模型或素材类型请使用 HTTPS 链接。');
    const comma=src.indexOf(','), mime=src.slice(0,comma);
    if(!['data:image/png;base64','data:image/jpeg;base64','data:image/webp;base64'].includes(mime)) throw bad(422,'本地参考图请选择 PNG、JPEG 或 WebP。');
    const encoded=src.slice(comma+1);
    if(encoded.length>4*Math.ceil(imageLimit/3)) throw bad(413,'单张参考图请控制在 20 MiB 以内。');
    if(!encoded || encoded.length%4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) throw bad(422,'本地参考图编码不完整，请重新选择图片。');
    const bytes=Buffer.from(encoded,'base64');
    if(bytes.length>imageLimit) throw bad(413,'单张参考图请控制在 20 MiB 以内。');
    const ok=mime.includes('/png;')?bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a':mime.includes('/jpeg;')?bytes.subarray(0,3).toString('hex')==='ffd8ff':bytes.toString('ascii',0,4)==='RIFF' && bytes.toString('ascii',8,12)==='WEBP';
    if(!ok) throw bad(422,'图片内容与格式不符，请重新导出参考图。');
    return src;
  }
  const link=httpsLink(src); if(link) return link;
  throw bad(422,'没有收到素材内容。请在画布里重新选择本地图片，或提供素材的 HTTPS 链接。');
}
function toContent(b,model) {
  const content=[];
  if(typeof b.prompt==='string' && b.prompt.trim()) content.push({type:'text',text:b.prompt.trim()});
  const media=(kind,src,role)=>{const url=referenceUrl(kind,src,model); const type=kind+'_url'; content.push({type,[type]:{url},role});};
  if(b.firstFrameSrc) media('image',b.firstFrameSrc,'first_frame');
  if(b.sourceImageSrc && b.sourceImageSrc!==b.firstFrameSrc) media('image',b.sourceImageSrc,'reference_image');
  if(b.lastFrameSrc) media('image',b.lastFrameSrc,'last_frame');
  if(b.referenceAssets!=null && !Array.isArray(b.referenceAssets)) throw bad(422,'参考素材格式不正确。');
  for(const a of b.referenceAssets||[]) {const kind=a?.mediaType;if(!['image','video','audio'].includes(kind)) throw bad(422,'参考素材类型不正确。'); media(kind,a.src,'reference_'+kind);}
  if(model===textOnly && content.some(x=>x.type!=='text')) throw bad(422,'该模型仅支持文字。');
  if(!content.length) throw bad(422,'请输入视频提示词或提供参考素材。');
  return content;
}
function createBody(b,model) {
  if(b.workflow || b.sourceVideoSrc || b.videoEditMode) throw bad(422,'此适配器支持视频节点生成，未接入专用编辑工作流。');
  const resolutions=models.get(model), resolution=resolutions.find(r=>r.toLowerCase()===String(b.resolution??(resolutions.includes('720p')?'720p':resolutions[0])).toLowerCase());
  if(!resolution) throw bad(422,`该视频模型支持 ${resolutions.join('、')}。`);
  const duration=b.durationSeconds??(model===textOnly?4:5),max=model==='doubao-seedance-2-5-260628'?30:15;
  if(!Number.isInteger(duration)||duration<4||duration>max||(model===textOnly&&duration!==4)) throw bad(422,model===textOnly?'该模型固定生成 4 秒。':`请选择 4 至 ${max} 整秒。`);
  const ratio=b.aspectRatio??'16:9'; if(!['adaptive','16:9','9:16','1:1','3:4','4:3','21:9'].includes(ratio)) throw bad(422,'视频宽高比不正确。');
  const data={model,duration,resolution,ratio,content:toContent(b,model)};
  for(const name of ['generate_audio','watermark']) if(typeof b[name]==='boolean') data[name]=b[name];
  if(Number.isSafeInteger(b.seed)) data.seed=b.seed;
  return data;
}
function errorCode(value) {return typeof value==='string' && /^[A-Za-z][A-Za-z0-9._]{0,90}$/.test(value)?value:'';}
async function request(fetcher,url,key,method='GET',data) {
  const create=method==='POST', started=Date.now();
  let receivedStatus;
  const elapsed=()=>`${((Date.now()-started)/1000).toFixed(1)} 秒`;
  try {
    const r=await fetcher(url,{method,redirect:'error',signal:AbortSignal.timeout(create?60000:30000),headers:{Authorization:'Bearer '+key,...(data?{'Content-Type':'application/json'}:{})},...(data?{body:JSON.stringify(data)}:{})});
    receivedStatus=r.status;
    if(!r.ok) {const j=await readJson(r.body,131072,502,'').catch(()=>null); const code=errorCode(j?.error?.code??j?.error?.type);throw bad(r.status>=400&&r.status<=599?r.status:502,`视频渠道 HTTP ${r.status}${code?' ('+code+')':''}。${hints[r.status]||''}${create&&r.status>=500?ambiguous:''}`);}
    if(method==='DELETE') { await r.body?.cancel(); return null; }
    return await readJson(r.body,1024*1024,502,create?`收到 HTTP ${r.status}，但没有读到有效的 JSON 回执。${ambiguous}`:'视频渠道未返回预期 JSON。');
  } catch(e) {
    if(e.status) throw e;
    const known=['UND_ERR_CONNECT_TIMEOUT','UND_ERR_HEADERS_TIMEOUT','UND_ERR_BODY_TIMEOUT','UND_ERR_SOCKET','ECONNRESET','ECONNREFUSED','EAI_AGAIN','ENOTFOUND','ETIMEDOUT','EPIPE'];
    const code=known.includes(e.cause?.code)?e.cause.code:e.name==='TimeoutError'?'TIMEOUT':'NETWORK_ERROR';
    throw bad(502,`${receivedStatus?`收到 HTTP ${receivedStatus} 后读取响应中断`:'未收到渠道 HTTP 回执'}（${code}，${elapsed()}）。${create?ambiguous:'请稍后查询。'}`);
  }
}
function normalize(j,id) {
  const status=j?.status;
  if(status==='succeeded') {const src=httpsLink(j.content?.video_url); if(!src) throw bad(422,'任务已完成但没有可用的视频链接，请在 One2API 查看任务记录。'); return {video:{src,taskId:id,status,durationSeconds:j.duration,resolution:j.resolution,aspectRatio:j.ratio}};}
  if(status==='queued'||status==='running') return {task:{taskId:id,status,statusText:labels[status]}};
  if(['failed','expired','cancelled'].includes(status)) {const code=errorCode(j.error?.code);throw bad(422,`视频任务${labels[status]}${code?' ('+code+')':''}。${code==='OutputAudioSensitiveContentDetected.PolicyViolation'?'生成音频未通过渠道审核。':''}`);}
  throw bad(502,'视频渠道返回了未识别的任务状态，请保留任务 ID。');
}
function cacheKey(family,id,key) {
  return createHmac('sha256',salt).update(JSON.stringify([taskBase(family),key,id])).digest('hex');
}
async function poll(fetcher,family,id,key) {
  const k=cacheKey(family,id,key), now=Date.now();
  for(const [idx,v] of pollCache) if(v.until<=now) pollCache.delete(idx);
  if(pollCache.has(k)) return pollCache.get(k).promise;
  if(pollCache.size>=1024) throw bad(429,'本机查询过多，请稍后再试。');
  const promise=request(fetcher,taskBase(family)+'/'+encodeURIComponent(id),key)
    .then(async j=>family==='grok'?await grokResult(j,id,{fetcher,key}):normalize(j,id));
  pollCache.set(k,{until:now+30000,promise});return promise;
}
export async function videoRoute(req,res,sendJson,upstreamFetch=fetch) {
  const host=req.headers.host||'';
  try {
    if(req.method!=='POST') throw bad(405,'请使用 POST。');
    if(!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)||req.headers.origin!=='http://'+host) throw bad(403,'请从本机画布提交。');
    if(!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||'')) throw bad(415,'需要 JSON 请求。');
    if(Number(req.headers['content-length'])>requestLimit) throw bad(413,'图片编码后的整次请求上限为 32 MiB，请缩小参考图。');
    const b=await readJson(req,requestLimit,400,'视频请求格式错误或超过 32 MiB。');
    if(!b || typeof b!=='object') throw bad(400,'视频请求格式错误。');
    const key=b.videoApiKey?.trim?.(),model=b.videoModel?.trim?.();
    if(![origin,origin+'/v1',origin+'/v3',origin+'/api/v3'].includes(String(b.videoBaseUrl??'').trim().replace(/\/+$/,''))) throw bad(422,'视频渠道地址须为 https://api.one2api.top 或其 /v1、/v3、/api/v3 前缀。');
    const family=modelFamily(model);
    if(!key||key.length>4096||/[\r\n]/.test(key)) throw bad(422,'请设置视频渠道的 Key。');
    let result;
    switch(b.action) {
      case 'validate': {const j=await request(upstreamFetch,origin+'/v1/models',key);if(!Array.isArray(j?.data)||!j.data.some(x=>x?.id===model)) throw bad(422,'视频 Key 的模型列表中未列出所选型号，请核对视频渠道分组。'); result={ok:true};break;}
      case 'create': {
        const grok=family==='grok';
        const data=grok?grokBody(b,model,referenceUrl):createBody(b,model);
        const j=await request(upstreamFetch,grok?grokVideos+'/generations':tasks,key,'POST',data);
        const id=receiptId(j,family);
        result={task:{taskId:id,status:'queued',statusText:'已提交'}};break;}
      case 'poll': if(!validId(b.taskId)) throw bad(422,'视频任务 ID 格式错误。');result=await poll(upstreamFetch,family,b.taskId,key);break;
      case 'cancel': {
        if(family==='grok') throw bad(400,'Grok 不支持取消，原任务继续执行。');
        if(family==='minimax') throw bad(400,'MiniMaxH3 不支持取消，原任务继续执行，成功后按渠道规则计费。');
        if(!validId(b.taskId)) throw bad(422,'视频任务 ID 格式错误。');
        await request(upstreamFetch,tasks+'/'+encodeURIComponent(b.taskId),key,'DELETE');
        pollCache.delete(cacheKey(family,b.taskId,key));
        result={ok:true,task:{taskId:b.taskId,statusText:'取消请求已受理；请查询最终状态'}};break;
      }
      case 'capabilities': result={provider:{label:'One2API 视频生成',supports:{referenceImages:model!==textOnly,referenceVideos:family!=='grok' && model!==textOnly}}};break;
      default: throw bad(422,'未接入此视频操作。');
    }
    return sendJson(res,result,200);
  } catch(e) {return sendJson(res,{error:e.status?e.message:'本地视频请求处理失败。'},e.status||500);}
}
