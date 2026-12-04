import { randomUUID } from 'node:crypto';

// Local text adapter. Keep bounded, short-lived task state; never store credentials.
const tasks = new Map();
const maxAge = 2 * 3600_000;
const endpoint = 'https://api.one2api.top/v1';
const configHint = '请在设置 → 通用 → Agent 对话，选择 one2api 渠道的对话模型。';
async function jsonBody(req) {
  const parts = []; let size = 0;
  for await (const part of req) {
    if ((size += part.length) > 2_000_000) throw new Error('请求过大，请发送纯文本。');
    parts.push(part);
  }
  return JSON.parse(Buffer.concat(parts).toString('utf8'));
}
export async function agentRoute(req, url, res, send) {
  const reply = (obj, status) => send(res, obj, status);
  const host = req.headers.host;
  if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host || '') || (req.headers.origin && req.headers.origin !== `http://${host}`)) return reply({error:'仅支持本机同源对话。'},403);
  const cookie = (req.headers.cookie || '').match(/(?:^|; *)canvas_chat_sid=([a-f0-9-]{36})(?:;|$)/)?.[1];
  const sid = cookie || randomUUID();
  if (!cookie) res.setHeader('Set-Cookie', `canvas_chat_sid=${sid}; HttpOnly; SameSite=Strict; Path=/api/agent`);
  let scope = ''; try { scope = new URL(req.headers.referer).pathname; } catch {}
  for (const [id, row] of tasks) if (Date.now()-row.time > maxAge) tasks.delete(id);
  const own = r => r && r.sid === sid && r.scope === scope;
  const root = url.pathname === '/api/agent/tasks';
  if (req.method === 'GET' && root) return reply({tasks:[...tasks.values()].filter(own).map(r=>r.task)});
  if (req.method !== 'POST') return reply({error:'此操作需要 POST。'},405);
  if (!req.headers['content-type']?.startsWith('application/json') && !url.pathname.endsWith('/cancel')) return reply({error:'需要 JSON 请求。'},415);
  let b = {}; if (!url.pathname.endsWith('/cancel')) try { b = await jsonBody(req); if (!b || typeof b !== 'object') throw 0; } catch {return reply({error:'请求格式不正确或内容过大。'},400);}
  const now = new Date().toISOString();
  if (root) {
    const text = b.userInstruction; if (typeof text !== 'string' || !text.trim() || text.length>32000) return reply({error:'请输入 1 到 32000 个字符的消息。'},400);
    if (b.skillId || b.prdDocument || b.contextSnapshot?.sourceNode || b.contextSnapshot?.references?.length) return reply({error:'本地对话目前只支持文字，请取消 Skill 或画布引用后发送。'},422);
    if (tasks.size >= 500) return reply({error:'本地任务已满，请稍后再试。'},429);
    const task={id:randomUUID(), userInstruction:text, createdAt:now, updatedAt:now, status:'queued', revision:1,resultNodeIds:[],artifacts:{},events:[],history:[{status:'queued',createdAt:now}],contextSnapshot:{references:[]}};
    tasks.set(task.id,{task,time:Date.now(),sid,scope}); return reply({task},201);
  }
  const [,id,action] = url.pathname.match(/^\/api\/agent\/tasks\/([a-f0-9-]+)\/(run|cancel)$/) || [];
  const row = tasks.get(id); if (!own(row)) return reply({error:'对话任务已过期或不属于此项目，请重新发送。'},404);
  const task = row.task;
  if (action==='cancel') { if (task.status==='queued') { task.status='cancelled'; row.abort?.abort(); } return reply({task}); }
  if (task.status !== 'queued') return reply({task});
  if (!row.running) row.running = (async()=>{
    const c=b.agentCredentials || {};
    try {
      if (!c.apiKey || !c.model) throw Error(configHint);
      if (String(c.baseUrl).replace(/\/+$/,'') !== endpoint) throw Error('本地对话已接入 One2API。'+configHint);
      const history=(Array.isArray(b.conversationHistory)?b.conversationHistory:[]).slice(-12).filter(m=>['user','assistant'].includes(m?.role)&&typeof m.content==='string').map(m=>({role:m.role,content:m.content.slice(0,4000)}));
      row.abort = new AbortController();
      const up=await fetch(endpoint+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${c.apiKey}`},redirect:'error',signal:AbortSignal.any([row.abort.signal,AbortSignal.timeout(60000)]),body:JSON.stringify({model:c.model,stream:false,messages:[{role:'system',content:'你是画布中的文字助手。只回答文字，不要声称已经操作画布、读取附件或生成媒体。'},...history,{role:'user',content:task.userInstruction}]})});
      if (!up.ok) {await up.body?.cancel();throw Error(`渠道返回 HTTP ${up.status}。`+({401:'请检查渠道密钥。',403:'请检查该模型的访问权限。',429:'请检查额度或稍后再试。'}[up.status]||'请检查所选模型和渠道状态。'));}
      const content=(await up.json()).choices?.[0]?.message?.content;
      if (typeof content!=='string'||!content.trim()) throw Error('渠道返回了空回复。');
      if (task.status!=='cancelled') Object.assign(task,{status:'completed',interpretation:{intent:'conversation',message:content.slice(0,64000)}});
    } catch(e) {if(task.status!=='cancelled') Object.assign(task,{status:'failed',error:{message:/^(请在设置|本地对话|渠道返回)/.test(e.message)?e.message:'渠道连接失败或超时，请稍后再发一次。',retryable:false}});}
    finally {row.abort=null;task.updatedAt=task.completedAt=new Date().toISOString();task.revision++;}
  })();
  await row.running; return reply({task});
}
