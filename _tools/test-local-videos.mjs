import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import test from 'node:test';
import { videoRoute } from '../local-videos.mjs';

const model = 'doubao-seedance-2-0-fast-260128';
const gateway = 'https://api.one2api.top';
const tasks = `${gateway}/api/v3/contents/generations/tasks`;
const config = {
  videoBaseUrl: `${gateway}/v1`, videoModel: model, videoApiKey: 'mock-video-only',
  apiKey: 'mock-general-only', imageApiKey: 'mock-image-only', agentApiKey: 'mock-agent-only',
};
const create = {
  action: 'create', prompt: 'A paper sailboat on a pond',
  durationSeconds: 7, resolution: '480p', aspectRatio: '9:16',
};
const localFetch = globalThis.fetch;

async function fixture(t, respond) {
  // Only localFetch below may open a socket. Even an accidental global fetch in
  // the route fails the test instead of reaching a service or following a CDN URL.
  const unexpected = t.mock.method(globalThis, 'fetch', () => { throw Error('Unexpected network fetch'); });
  t.after(() => assert.equal(unexpected.mock.callCount(), 0, 'route bypassed the injected upstream'));
  const calls = [];
  const upstreamFetch = async (input, init) => {
    const req = new Request(input, init);
    const call = { url: req.url, method: req.method, headers: Object.fromEntries(req.headers), body: await req.text() };
    calls.push(call);
    return respond(call);
  };
  const sendJson = (res, body, status = 200) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  const server = createServer((req, res) => videoRoute(req, res, sendJson, upstreamFetch).catch(err => res.destroy(err)));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve())));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const post = async fields => {
    const res = await localFetch(`${origin}/api/videos/generate`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin },
      body: JSON.stringify({ ...config, ...fields }), redirect: 'error', signal: AbortSignal.timeout(5000),
    });
    return { status: res.status, ok: res.ok, body: await res.json() };
  };
  return { post, calls };
}

function onlyCall(calls, method, url) {
  assert.equal(calls.length, 1, 'exactly one upstream dispatch');
  const [call] = calls;
  assert.equal(call.url, url);
  assert.equal(call.method, method);
  assert.equal(call.headers.authorization, `Bearer ${config.videoApiKey}`);
  const wire = JSON.stringify(call);
  for (const key of [config.apiKey, config.imageApiKey, config.agentApiKey]) {
    assert.ok(!wire.includes(key), 'unrelated credentials reached the upstream');
  }
  assert.ok(!call.body.includes(config.videoApiKey), 'video key belongs in the authorization header');
  return call;
}

test('create maps canvas parameters to the canonical tasks API', async t => {
  const id = 'mock-create-1';
  const { post, calls } = await fixture(t, () => Response.json({ id }));
  const res = await post(create);
  assert.ok(res.ok, `create returned ${res.status}`);
  assert.equal(res.body.task.taskId, id);
  const call = onlyCall(calls, 'POST', tasks);
  assert.match(call.headers['content-type'], /^application\/json\b/i);
  const body = JSON.parse(call.body);
  assert.equal(body.model, model);
  assert.deepEqual(body.content, [{ type: 'text', text: create.prompt }]);
  assert.equal(body.duration, create.durationSeconds);
  assert.equal(body.resolution, create.resolution);
  assert.equal(body.ratio, create.aspectRatio);
});

test('validate checks the configured model with GET /v1/models and no task submission', async t => {
  const { post, calls } = await fixture(t, () => Response.json({ data: [{ id: model }] }));
  const res = await post({ action: 'validate' });
  assert.ok(res.ok, `validate returned ${res.status}`);
  assert.equal(onlyCall(calls, 'GET', `${gateway}/v1/models`).body, '');
});

test('the fast model rejects 1080p before upstream dispatch', async t => {
  const { post, calls } = await fixture(t, () => Response.json({ id: 'unexpected-create' }));
  const res = await post({ ...create, resolution: '1080p' });
  assert.ok(res.status >= 400 && res.status < 500, `expected client error, got ${res.status}`);
  assert.equal(calls.length, 0);
});

test('create never resubmits on an ambiguous transport failure', async t => {
  const { post, calls } = await fixture(t, () => { throw new TypeError('mock: connection reset after submit'); });
  const res = await post(create);
  assert.equal(res.ok, false);
  assert.ok(res.body.error);
  onlyCall(calls, 'POST', tasks);
});

test('alternate task id is accepted but a trace id is not',async t=>{
  const {post,calls}=await fixture(t,call=>Response.json(calls.length===1?{task_id:'cgt-alias'}:{request_id:'trace-only'}));
  assert.equal((await post(create)).body.task.taskId,'cgt-alias');
  assert.match((await post(create)).body.error,/没有可用于查询的任务 ID/); assert.equal(calls.length,2);
});
test('unreadable receipt is distinguished from a transport failure',async t=>{
  const {post,calls}=await fixture(t,()=>new Response('not JSON',{status:200}));
  assert.match((await post(create)).body.error,/HTTP 200.*JSON/);assert.equal(calls.length,1);
});
test('network cause code survives without leaking raw exception text',async t=>{
  const {post,calls}=await fixture(t,()=>{throw new TypeError('private-message',{cause:{code:'ECONNRESET'}})});
  const {error}= (await post(create)).body;assert.match(error,/ECONNRESET/);assert.doesNotMatch(error,/private-message/);assert.equal(calls.length,1);
});
const pngData='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jXiMAAAAASUVORK5CYII=';
for (const [field,role] of [['firstFrameSrc','first_frame'],['lastFrameSrc','last_frame'],['sourceImageSrc','reference_image'],['referenceAssets','reference_image']]) {
  test(`local PNG: ${field} reaches Seedance once as ${role}`,async t=>{
    const {post,calls}=await fixture(t,()=>Response.json({id:'cgt-local-image'}));
    assert.ok((await post({...create,[field]:field==='referenceAssets'?[{mediaType:'image',src:pngData}]:pngData})).ok);
    assert.deepEqual(JSON.parse(onlyCall(calls,'POST',tasks).body).content[1],{type:'image_url',image_url:{url:pngData},role});
  });
}
test('malformed data and unsupported One2API MiniMax inline images stay local',async t=>{
  const {post,calls}=await fixture(t,()=>Response.json({id:'unexpected'}));
  for(const props of [{sourceImageSrc:'data:image/png;base64,AAAA'},{sourceImageSrc:pngData,videoModel:'MiniMaxH3-480p-realistic'}]) assert.equal((await post({...create,...props})).status,422);
  assert.equal(calls.length,0);
});
// A different id per outcome avoids sharing the route's 30-second poll cache.
for (const status of ['queued', 'running', 'failed', 'cancelled', 'expired', 'succeeded']) {
  test(`poll handles upstream HTTP 200 with task status ${status}`, async t => {
    const id = `mock-poll-${status}`;
    const src = 'https://media.example.invalid/generated.mp4';
    const result = { id, status };
    if (status === 'succeeded') result.content = { video_url: src };
    if (status === 'failed') result.error = { code: 'MockRenderFailed', message: 'Fixture render failed' };
    const { post, calls } = await fixture(t, () => Response.json(result));
    const res = await post({ action: 'poll', taskId: id });
    assert.equal(onlyCall(calls, 'GET', `${tasks}/${id}`).body, '');
    if (status === 'succeeded') {
      assert.ok(res.ok);
      assert.equal(res.body.video.src, src);
    } else if (status === 'queued' || status === 'running') {
      assert.ok(res.ok);
      assert.equal(res.body.task.status, status);
      assert.equal(res.body.task.taskId, id);
    } else {
      assert.equal(res.ok, false, `${status} must stop the canvas poller`);
      assert.ok(res.body.error);
      assert.ok(!res.body.video?.src);
    }
  });
}
