// Webpack 26769 · AI slicing job state transition checks
const factory = (e, t, a) => {
  a.d(t, {
    CN: () => g,
    MR: () => l,
    OW: () => u,
    UW: () => x,
    Y6: () => p,
    cr: () => y,
    iB: () => o,
    kc: () => v,
    wc: () => h,
    xE: () => f,
  });
  var i = a(14569);
  let n = new Set(["running", "generating", "verifying", "awaiting-fallback"]),
    r = new Set(["completed", "completed-via-model", "skipped", "failed", "cancelled"]);
  function s(e) {
    return e ?? new Date().toISOString();
  }
  function o(e) {
    let t = s(e.now);
    return i.HZ.parse({
      id: e.id,
      sessionId: e.sessionId,
      sourceHolderId: e.sourceHolderId,
      sourceImageId: e.sourceImageId,
      sourceVersionId: e.sourceVersionId,
      sourceImageSize: e.sourceImageSize,
      status: "queued",
      tasks: e.tasks.map((t, a) => ({
        id: `${e.id}-element-${a + 1}`,
        ...t,
        status: "queued",
        attempts: 0,
        promptVersion: i.zU,
        attemptsLog: [],
      })),
      backgroundTask: {
        id: `${e.id}-background`,
        status: "queued",
        attempts: 0,
        promptVersion: i.Jy,
        attemptsLog: [],
        removalCandidateIds: e.tasks.map((e) => e.candidateId),
      },
      createdAt: t,
      updatedAt: t,
    });
  }
  function l(e) {
    if (
      ["paused", "completed", "partial", "failed", "cancelled"].includes(e.status) ||
      e.tasks.some((e) => n.has(e.status)) ||
      n.has(e.backgroundTask.status)
    )
      return null;
    let t = e.tasks.find((e) => "queued" === e.status);
    return (
      t ||
      (e.tasks.every((e) => r.has(e.status)) && "queued" === e.backgroundTask.status
        ? e.backgroundTask
        : null)
    );
  }
  function c(e, t) {
    let a = e.tasks.find((e) => e.id === t);
    if (a) return a;
    if (e.backgroundTask.id === t) return e.backgroundTask;
    throw Error(`未知 AI 切图任务：${t}`);
  }
  function d(e, t, a) {
    return e.backgroundTask.id === t
      ? { ...e, backgroundTask: a }
      : { ...e, tasks: e.tasks.map((e) => (e.id === t ? a : e)) };
  }
  function m(e, t) {
    if ("cancelled" === e.status) return { ...e, updatedAt: t };
    let a = [...e.tasks, e.backgroundTask];
    if (a.some((e) => "awaiting-fallback" === e.status))
      return { ...e, status: "paused", currentTaskId: void 0, updatedAt: t };
    if (a.some((e) => ["running", "generating", "verifying"].includes(e.status)))
      return { ...e, status: "running", updatedAt: t };
    if (a.every((e) => r.has(e.status))) {
      let i = a.some((e) => ["skipped", "failed", "cancelled"].includes(e.status));
      return { ...e, status: i ? "partial" : "completed", currentTaskId: void 0, updatedAt: t };
    }
    return { ...e, status: "queued", currentTaskId: void 0, updatedAt: t };
  }
  function p(e, t, a) {
    let i = c(e, t);
    if (i.attempts >= 2) throw Error("AI 切图单项最多尝试 2 次");
    if ("queued" !== i.status) throw Error("只有等待中的任务可以开始生成");
    if (l(e)?.id !== t) throw Error("AI 切图必须严格串行执行");
    let n = s(a),
      r = i.attempts + 1;
    return m(
      {
        ...d(e, t, {
          ...i,
          status: "generating",
          attempts: r,
          attemptsLog: [
            ...i.attemptsLog,
            { attempt: r, promptVersion: i.promptVersion, startedAt: n },
          ],
        }),
        status: "running",
        currentTaskId: t,
      },
      n,
    );
  }
  function u(e, t, a, i) {
    let r = c(e, t);
    if (!n.has(r.status) || "awaiting-fallback" === r.status)
      throw Error("当前任务不在可失败的执行状态");
    let o = s(i),
      l = r.attemptsLog.map((e, t) =>
        t === r.attemptsLog.length - 1 ? { ...e, quality: a, completedAt: o } : e,
      );
    return m(
      d(e, t, {
        ...r,
        status: r.attempts >= 2 ? "awaiting-fallback" : "queued",
        attemptsLog: l,
        lastQuality: a,
      }),
      o,
    );
  }
  function h(e, t, a, i) {
    let r = c(e, t);
    if (!n.has(r.status) || "awaiting-fallback" === r.status)
      throw Error("当前任务不在可暂停的执行状态");
    let o = s(i),
      l = { passed: !1, score: 0, codes: ["invalid-image"], summary: a, metrics: {} },
      p = r.attemptsLog.map((e, t) =>
        t === r.attemptsLog.length - 1 ? { ...e, quality: l, completedAt: o } : e,
      );
    return m(d(e, t, { ...r, status: "awaiting-fallback", attemptsLog: p, lastQuality: l }), o);
  }
  function g(e, t, a, i) {
    let n = c(e, t),
      r = s(i),
      o = n.attemptsLog.map((e, t) =>
        t === n.attemptsLog.length - 1 ? { ...e, artifact: a, completedAt: r } : e,
      );
    return m(d(e, t, { ...n, status: "completed", artifact: a, attemptsLog: o }), r);
  }
  function f(e, t, a, i, n) {
    let r = c(e, t);
    if ("awaiting-fallback" !== r.status) throw Error("只有两次失败后的任务可以选择回退");
    let o = s(n);
    return "cancel" === a
      ? y(e, o)
      : m(
          d(e, t, {
            ...r,
            fallbackDecision: a,
            ...("model" === a && i ? { artifact: i } : {}),
            status: "model" === a ? "completed-via-model" : "skipped",
          }),
          o,
        );
  }
  function x(e, t, a) {
    let i = c(e, t);
    if (!["awaiting-fallback", "failed"].includes(i.status))
      throw Error("只有失败或已暂停的任务可以重新生成");
    let n = s(a),
      r = {
        ...i,
        status: "queued",
        attempts: 0,
        attemptsLog: [],
        artifact: void 0,
        lastQuality: void 0,
        fallbackDecision: void 0,
      };
    return m(d({ ...e, status: "queued", currentTaskId: void 0 }, t, r), n);
  }
  function v(e, t) {
    if (["completed", "partial", "failed", "cancelled", "paused"].includes(e.status)) return e;
    let a = s(t),
      n = {
        passed: !1,
        score: 0,
        codes: ["invalid-image"],
        summary: "页面在生成或校验期间中断；为避免重复调用和重复扣费，任务已暂停",
        metrics: {},
      },
      r = (e) =>
        ["running", "generating", "verifying"].includes(e.status)
          ? {
              ...e,
              status: "awaiting-fallback",
              lastQuality: n,
              attemptsLog: e.attemptsLog.map((t, i) =>
                i !== e.attemptsLog.length - 1 || t.completedAt
                  ? t
                  : { ...t, quality: n, completedAt: a },
              ),
            }
          : e,
      o = e.tasks.map(r),
      l = r(e.backgroundTask),
      c = [...o, l].some((e) => "awaiting-fallback" === e.status);
    return i.HZ.parse({
      ...e,
      tasks: o,
      backgroundTask: l,
      status: c ? "paused" : "queued",
      currentTaskId: void 0,
      updatedAt: a,
    });
  }
  function y(e, t) {
    let a = s(t);
    return {
      ...e,
      status: "cancelled",
      currentTaskId: void 0,
      tasks: e.tasks.map((e) => (r.has(e.status) ? e : { ...e, status: "cancelled" })),
      backgroundTask: r.has(e.backgroundTask.status)
        ? e.backgroundTask
        : { ...e.backgroundTask, status: "cancelled" },
      updatedAt: a,
    };
  }
};
export default factory;
