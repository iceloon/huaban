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

const grok = 'grok-imagine-video';
const grokVideos = `${gateway}/v1/videos`;
const grokCreateUrl = `${grokVideos}/generations`;
const grokCreate = { ...create, videoModel: grok };
const grokSrc = 'https://media.example.invalid/grok-offline.mp4';

function assertRejected(res, context) {
  assert.ok(!res.ok && res.status >= 400, context);
  assert.ok(res.body.error, context);
  assert.ok(!res.body.video?.src && !res.body.task?.taskId, context);
}

test('Grok creates with its own JSON schema and polls by the returned request_id', async t => {
  const id = 'mock-grok-request-1'; // Not an Ark task-id prefix.
  const { post, calls } = await fixture(t, call => Response.json(call.method === 'POST'
    ? { request_id: id } : { status: 'pending' }));
  const submitted = await post(grokCreate);
  assert.ok(submitted.ok, JSON.stringify(submitted.body));
  assert.equal(submitted.body.task.taskId, id);
  const req = onlyCall(calls, 'POST', grokCreateUrl);
  assert.match(req.headers['content-type'], /^application\/json\b/i);
  assert.deepEqual(JSON.parse(req.body), {
    model: grok, prompt: create.prompt, duration: create.durationSeconds,
    aspect_ratio: create.aspectRatio, resolution: create.resolution,
  });

  const polled = await post({ action: 'poll', videoModel: grok, taskId: submitted.body.task.taskId });
  assert.ok(polled.ok, JSON.stringify(polled.body));
  assert.equal(polled.body.task.taskId, id);
  assert.ok(['queued', 'running', 'pending'].includes(polled.body.task.status), 'a pending task remains in progress');
  assert.ok(!polled.body.video);
  assert.equal(onlyCall(calls.slice(1), 'GET', `${grokVideos}/${id}`).body, '');
});

test('the alternate Grok model is validated and submitted under its exact configured name', async t => {
  const videoModel = `${grok}-1.5`;
  const { post, calls } = await fixture(t, call => Response.json(call.method === 'GET'
    ? { data: [{ id: videoModel }] } : { request_id: 'mock-grok-alternate' }));
  const validated = await post({ action: 'validate', videoModel });
  assert.ok(validated.ok, JSON.stringify(validated.body));
  assert.equal(onlyCall(calls, 'GET', `${gateway}/v1/models`).body, '');
  const submitted = await post({ ...grokCreate, videoModel });
  assert.ok(submitted.ok, JSON.stringify(submitted.body));
  assert.equal(submitted.body.task.taskId, 'mock-grok-alternate');
  assert.equal(JSON.parse(onlyCall(calls.slice(1), 'POST', grokCreateUrl).body).model, videoModel);
});

test('near-match Grok names never dispatch to either protocol', async t => {
  const { post, calls } = await fixture(t, () => Response.json({ request_id: 'unexpected' }));
  const res = await post({ ...grokCreate, videoModel: `${grok}-unknown` });
  assertRejected(res, 'unlisted model');
  assert.ok(res.status < 500);
  assert.equal(calls.length, 0);
});

test('Grok accepts one inline PNG using image.url rather than Ark content', async t => {
  const { post, calls } = await fixture(t, () => Response.json({ request_id: 'mock-grok-img' }));
  const res = await post({ ...grokCreate, referenceAssets: [{ mediaType: 'image', src: pngData }] });
  assert.ok(res.ok, JSON.stringify(res.body));
  const body = JSON.parse(onlyCall(calls, 'POST', grokCreateUrl).body);
  assert.deepEqual(body.image, { url: pngData });
  assert.ok(!('content' in body));
});

test('Grok rejects multiple images and video references without a submission', async t => {
  const { post, calls } = await fixture(t, () => Response.json({ request_id: 'unexpected' }));
  const image = { mediaType: 'image', src: 'https://media.example.invalid/second.png' };
  const video = { mediaType: 'video', src: grokSrc };
  for (const refs of [
    { sourceImageSrc: pngData, referenceAssets: [image] },
    { referenceAssets: [video] },
    { sourceVideoSrc: grokSrc },
  ]) {
    const res = await post({ ...grokCreate, ...refs });
    assertRejected(res, JSON.stringify(refs));
    assert.ok(res.status < 500);
  }
  assert.equal(calls.length, 0);
});

test('Grok done reads video.url and duration; same-id Ark polls are independent', async t => {
  const id = 'mock-protocol-collision'; // Same key, same id: cache must also distinguish the API family.
  const { post, calls } = await fixture(t, call => Response.json(call.url === `${tasks}/${id}`
    ? { id, status: 'running' }
    : { status: 'done', video: { url: grokSrc, duration: 6, respect_moderation: true } }));
  const arkPoll = { action: 'poll', taskId: id };
  assert.equal((await post(arkPoll)).body.task?.status, 'running');
  onlyCall(calls, 'GET', `${tasks}/${id}`);
  const res = await post({ ...arkPoll, videoModel: grok });
  assert.ok(res.ok, JSON.stringify(res.body));
  assert.equal(res.body.video?.src, grokSrc);
  assert.equal(res.body.video.taskId, id);
  assert.equal(res.body.video.durationSeconds, 6);
  onlyCall(calls.slice(1), 'GET', `${grokVideos}/${id}`);
});

for (const [name, payload] of [
  ['failed', { status: 'failed', error: { code: 'generation_failed' } }],
  ['expired', { status: 'expired' }],
  ['error-envelope', { error: { code: 'generation_failed' } }],
  ['moderated', { status: 'done', video: { url: grokSrc, duration: 5, respect_moderation: false } }],
  ['missing-url', { status: 'done', video: { duration: 5, respect_moderation: true } }],
  ['ark-shaped', { status: 'succeeded', content: { video_url: grokSrc } }],
]) {
  test(`Grok poll treats ${name} as an error, not a playable result`, async t => {
    const id = `mock-grok-${name}`;
    const { post, calls } = await fixture(t, () => Response.json(payload));
    assertRejected(await post({ action: 'poll', videoModel: grok, taskId: id }), name);
    onlyCall(calls, 'GET', `${grokVideos}/${id}`);
  });
}

test('Grok cancel reports unsupported locally; Seedance still sends DELETE', async t => {
  const id = 'mock-cancel-protocols';
  const { post, calls } = await fixture(t, () => new Response(null, { status: 204 }));
  const cancel = { action: 'cancel', taskId: id };
  const res = await post({ ...cancel, videoModel: grok });
  assertRejected(res, 'Grok has no upstream cancellation');
  assert.ok(res.status < 500);
  assert.equal(calls.length, 0);
  assert.ok((await post(cancel)).ok);
  onlyCall(calls, 'DELETE', `${tasks}/${id}`);
});

for (const [name, reply] of [
  ['ambiguous connection reset', () => { throw new TypeError('mock connection reset', { cause: { code: 'ECONNRESET' } }); }],
  ['unreadable JSON', () => new Response('not JSON')],
  ['non-Grok receipt', () => Response.json({ id: 'mock-ark-receipt' })],
  ['error receipt with trace id', () => Response.json({ request_id: 'mock-trace-only', error: { code: 'invalid_request_error' } })],
  ['upstream HTTP 503', () => Response.json({ error: { code: 'server_error' } }, { status: 503 })],
]) {
  test(`Grok create does not retry or fall back to Ark on ${name}`, async t => {
    const { post, calls } = await fixture(t, reply);
    assertRejected(await post(grokCreate), name);
    onlyCall(calls, 'POST', grokCreateUrl);
  });
}
