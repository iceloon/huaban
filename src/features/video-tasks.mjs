/** Shared policy for canvas video generation and editing. */
export const VIDEO_POLL_INTERVAL_MS = 30_000;

/** Resume by ID if possible; a create with an ambiguous result is never retried. */
export async function monitorVideoTask({
  existingTaskId,
  createTask,
  pollTask,
  onTaskCreated,
  onProgress,
  maxPollAttempts = 240,
  wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  pollDelayMs = () => VIDEO_POLL_INTERVAL_MS,
}) {
  let taskId = existingTaskId?.trim();
  if (!taskId) {
    if (!createTask) throw new Error('缺少视频任务创建方法');
    taskId = (await createTask())?.taskId?.trim();
    if (!taskId) throw new Error('视频任务创建后未返回任务 ID');
    await onTaskCreated?.({ taskId });
  }

  const limit = Math.max(1, Math.round(maxPollAttempts));
  let last = {};
  for (let attempt = 1; attempt <= limit; attempt++) {
    await wait(Math.max(0, pollDelayMs(attempt)));
    let result;
    try {
      result = await pollTask(taskId);
    } catch (error) {
      const reason = error instanceof Error ? error.message : '网络连接暂时中断';
      await onProgress?.({ taskId, attempt, status: 'poll-retrying', statusText: `查询连接暂时中断，正在重试：${reason}` });
      continue;
    }
    if (result.state === 'failed') throw new Error(result.error || result.statusText || '视频生成失败');
    if (result.state === 'completed') return { state: 'completed', taskId, attempts: attempt, video: result.video };
    last = result;
    await onProgress?.({ taskId, attempt, status: last.status, statusText: last.statusText, progress: last.progress });
  }
  return {
    state: 'pending', taskId, attempts: limit,
    ...(last.status && { status: last.status }),
    ...(last.statusText && { statusText: last.statusText }),
    ...(last.progress !== undefined && { progress: last.progress }),
  };
}
