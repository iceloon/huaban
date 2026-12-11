import test from 'node:test';
import assert from 'node:assert/strict';
import { applyStylePrompt, mergeStyleReferences } from '../src/features/style-prompt.mjs';
import { monitorVideoTask, VIDEO_POLL_INTERVAL_MS } from '../src/features/video-tasks.mjs';

 test('styles append the full prompt once and do not destroy user input', () => {
  const style = { prompt: '轮廓清楚\n画面光线柔和', promptPreview: '轮廓…' };
  const applied = applyStylePrompt('春天 ', style);
  assert.equal(applied, '春天\n\n' + style.prompt);
  assert.equal(applyStylePrompt(applied, style), applied);
  assert.equal(applyStylePrompt('', { prompt: ' ', promptPreview: '预览' }), '预览');
});

test('style references keep occupied slots and suppress duplicate input', () => {
  const photo = { id: 'A', src: '/sample.png', name: 'A', mediaType: 'image' };
  const extra = { ...photo, id: 'B', src: '/other.png' };
  assert.deepEqual(mergeStyleReferences([photo], [photo, extra, {...extra,id:'C'}], 18), [photo, extra]);
  assert.deepEqual(mergeStyleReferences([photo], [extra], 19), [photo]);
});

test('pending jobs wait 30 seconds per read, including the first; resume never creates', async () => {
  const calls = [], notices = [];
  let reads = 0;
  const result = await monitorVideoTask({
    existingTaskId: 'saved', createTask: assert.fail,
    wait: async ms => calls.push(ms),
    pollTask: async id => { assert.equal(id, 'saved'); if (!reads++) throw Error('offline'); return reads === 2 ? { state: 'pending', status: 'running' } : { state: 'completed', video: { src: '/demo.mp4' } }; },
    onProgress: e => notices.push(e.status),
  });
  assert.equal(VIDEO_POLL_INTERVAL_MS, 30000);
  assert.deepEqual(calls, [30000,30000,30000]);
  assert.deepEqual(notices, ['poll-retrying', 'running']);
  assert.equal(result.attempts, 3);
});

test('ambiguous create is attempted once and never polled', async () => {
  let creates = 0;
  await assert.rejects(monitorVideoTask({ createTask: () => { creates++; throw Error('no receipt'); }, pollTask: assert.fail, wait: assert.fail }), /no receipt/);
  assert.equal(creates, 1);
});

test('new task ID is recorded before polling; a failed task stops immediately', async () => {
  const seq = [];
  await assert.rejects(monitorVideoTask({createTask: () => ({taskId:'id'}), onTaskCreated: ({taskId}) => seq.push(taskId), wait: async () => seq.push('wait'), pollTask: () => ({state:'failed', error:'failed task'})}), /failed task/);
  assert.deepEqual(seq, ['id','wait']);
});
