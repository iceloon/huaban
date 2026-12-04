import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { imageRoute } from '../local-images.mjs';

const baseUrl = 'https://api.one2api.top/v1';
const v4 = 'gpt-image-seedream-4-0', v5 = 'gpt-image-seedream-5-0-pro';
// Complete 9x7 grayscale images; JPEG uses progressive SOF2 after APP0 and DQT.
const jpg = '/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wgALCAAHAAkBAREA/8QAFQABAQAAAAAAAAAAAAAAAAAAAAf/2gAIAQEAAAABn7//xAAUEAEAAAAAAAAAAAAAAAAAAAAQ/9oACAEBAAEFAj//xAAUEAEAAAAAAAAAAAAAAAAAAAAQ/9oACAEBAAY/Aj//xAAUEAEAAAAAAAAAAAAAAAAAAAAQ/9oACAEBAAE/IT//2gAIAQEAAAAQP//EABQQAQAAAAAAAAAAAAAAAAAAABD/2gAIAQEAAT8QP//Z';
const png = 'iVBORw0KGgoAAAANSUhEUgAAAAkAAAAHCAAAAAD/8Di8AAAADElEQVR4nGNgoAYAAABGAAEXyV8TAAAAAElFTkSuQmCC';

async function invoke(t, input, item) {
  const root = await mkdtemp(path.join(tmpdir(), 'seedream-test-'));
  t.after(() => rm(root, {recursive:true, force:true}));
  const req = Readable.from([Buffer.from(JSON.stringify({baseUrl, apiKey:'test-only', model:v4, prompt:'draw', background:'transparent', ...input}))]);
  Object.assign(req, {method:'POST', headers:{host:'localhost', origin:'http://localhost', 'content-type':'application/json'}});
  const calls = [];
  let output;
  await imageRoute(req, {}, (_, body, status) => {output = {body, status};}, root, async (url, options) => {
    calls.push({url, options});
    return Response.json({data:[item]});
  });
  assert.equal(calls.length, 1);
  const [{url, options}] = calls;
  assert.equal(url, (input.baseUrl || baseUrl) + '/images/generations');
  assert.equal(options.method, 'POST');
  assert.equal(options.redirect, 'error');
  return {...output, fields:JSON.parse(options.body), root};
}

for (const [model, input, size, ext, bytes] of [
  [v4, {width:1280,height:720}, '1280x720', 'jpg', jpg],
  [v5, {width:1279,height:720}, '2K', 'png', png],
  [v5, {size:'4K',watermark:true}, '4K', 'jpg', jpg],
]) test(`${model}: ${size}, ${ext}`, async t => {
  const {status, fields, body, root} = await invoke(t, {model,...input}, {b64_json:bytes});
  assert.equal(status, 200);
  assert.deepEqual(fields, {model, prompt:'draw', size, response_format:'b64_json', watermark:input.watermark === true});
  const {src,width,height,pixelWidth,pixelHeight} = body.version;
  assert.deepEqual([width,height,pixelWidth,pixelHeight], [9,7,9,7]);
  assert.equal(path.extname(src), '.' + ext);
  assert.deepEqual(await readFile(path.join(root,src)), Buffer.from(bytes,'base64'));
});

for (const [name, item] of [
  ['URL-only response', {url:'https://example.invalid/image.jpg'}],
  ['truncated JPEG segment', {b64_json:Buffer.from('ffd8ffe00010ff','hex').toString('base64')}],
]) test(name, async t => assert.equal((await invoke(t, {}, item)).status, 502));

for (const input of [{model:v4+'-other'}, {model:v5, baseUrl:'https://api.openai.com/v1'}])
  test(`legacy PNG path for ${input.baseUrl || baseUrl} ${input.model}`, async t => {
    const {fields,status} = await invoke(t, input, {b64_json:jpg});
    assert.deepEqual(fields, {model:input.model,prompt:'draw',size:'1024x1024',n:1,output_format:'png',background:'transparent'});
    assert.equal(status, 502);
  });
