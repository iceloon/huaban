import test from 'node:test';
import assert from 'node:assert/strict';
import * as types from '../src/features/model-types.mjs';
import classify from '../src/client/modules/shared/module--33088--b64d7daea52e.js';
import config from '../src/client/modules/shared/module--69581--1e8814a78065.js';
import canvas from '../src/client/modules/shared/module--78233--16bce59dabdc.js';

// Exercise the same exported functions the settings drawer and canvas use.
function load(factory, deps) {
  const req = id => { assert.ok(Object.hasOwn(deps, id), `missing dependency: ${id}`); return deps[id]; };
  req.d = (exports, getters) => Object.entries(getters).forEach(([name, get]) => Object.defineProperty(exports, name, { get }));
  const exports = {}; factory({}, exports, req); return exports;
}
const classifyApi = load(classify, { '@huaban/model-types': types });
const provider = { dr: () => 'custom', ik: () => ({ id: 'custom' }) };
const configApi = load(config, { 75272: provider, 64388: { fH: () => 'custom' }, 33088: classifyApi });
const canvasApi = load(canvas, { 69581: configApi, 75272: provider, 33088: classifyApi });

test('auto recognizes Grok video despite cached image hint, without reclassifying Grok image or chat', () => {
  for (const name of ['grok-imagine-video', 'xai/grok-imagine-video-preview', 'grok-imagine-1.0-video']) {
    assert.equal(types.effectiveModelType({name, capabilities:['生图']}), 'video');
  }
  assert.equal(types.effectiveModelType({name:'grok-imagine-image'}), 'image');
  assert.equal(types.effectiveModelType({name:'grok-4'}), 'text');
  assert.equal(types.effectiveModelType({name:'alias',architecture:{output_modalities:['video']}}), 'video');
});

test('manual choice wins over every detection hint; refreshing metadata preserves it, auto releases it', () => {
  const base = {id:'stable', name:'grok-imagine-video', capabilities:['生图']};
  for (const [choice, allowed] of [['image',['image']],['video',['video']],['text',['text','agent']],['audio',['audio']]]) {
    const edited = types.withModelType(base, choice);
    const [saved] = classifyApi.oD([JSON.parse(JSON.stringify(edited))], [{name:base.name,capabilities:['视频']}]);
    assert.equal(saved.id,base.id); assert.deepEqual(saved.capabilities,['视频']);
    for (const slot of ['agent','text','image','video','audio']) assert.equal(types.supportsModel(saved,slot),allowed.includes(slot));
    const reset = types.withModelType(saved,'auto');
    assert.equal(Object.hasOwn(reset,'typeOverride'),false); assert.equal(types.effectiveModelType(reset),'video');
    assert.equal(base.typeOverride,undefined);
  }
});

test('canvas and defaults route same-named models by channel, and discard stale defaults', t => {
  const model = {id:'model', name:'fixture-image', capabilities:['生图']};
  const channels = [
    {id:'a',name:'A',endpoint:'https://a.invalid',models:[types.withModelType(model,'video')]},
    {id:'b',name:'B',endpoint:'https://b.invalid',models:[model]},
  ];
  const general = {image:'A / fixture-image',text:'A / fixture-image',agent:'',video:'A / fixture-image'};
  const storage = new Map([['asui-workspace-v23-settings-general',JSON.stringify(general)],['asui-workspace-v23-settings-channels',JSON.stringify(channels)]]);
  const original = Object.getOwnPropertyDescriptor(globalThis, 'window');
  Object.defineProperty(globalThis, 'window', {configurable:true,value:{localStorage:{getItem:k=>storage.get(k),removeItem:()=>{}},sessionStorage:{getItem:()=>null}}});
  t.after(()=> original ? Object.defineProperty(globalThis,'window',original) : delete globalThis.window);
  assert.deepEqual(canvasApi.YQ('video').map(m=>m.channelName),['A']);
  assert.deepEqual(canvasApi.YQ('image').map(m=>m.channelName),['B']);
  assert.deepEqual(configApi.Vi(general,channels),{image:'',text:'',agent:'',video:'A / fixture-image'});
  const defaults = configApi.HU(); assert.equal(defaults.videoBaseUrl,channels[0].endpoint);
  assert.equal(defaults.videoModel,model.name); assert.equal(defaults.baseUrl,''); assert.equal(defaults.textBaseUrl,'');
});
