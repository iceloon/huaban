// Webpack 66941
const factory = (e, t, a) => {
  a.d(t, {
    Cf: () => h,
    Cp: () => n,
    E7: () => r,
    KT: () => p,
    Kg: () => m,
    N: () => l,
    Pc: () => g,
    Qu: () => x,
    SR: () => d,
    VV: () => v,
    Z5: () => f,
    ZE: () => b,
    dc: () => s,
    hk: () => i,
    ly: () => c,
    mt: () => u,
    tg: () => o,
    tp: () => y,
  });
  let i = "视频首帧准备失败，请重新选择图片";
  class n extends Error {
    constructor(e) {
      (super(i), (this.name = "AutomaticFramePreparationRetryError"), (this.attemptCount = e));
    }
  }
  async function r(
    e,
    {
      maxAttempts: t = 3,
      retryDelayMs: a = 150,
      sleep: i = (e) => new Promise((t) => setTimeout(t, e)),
    } = {},
  ) {
    let s = Math.min(5, Math.max(1, Math.floor(t)));
    for (let t = 1; t <= s; t += 1)
      try {
        return await e();
      } catch {
        if (t === s) throw new n(t);
        await i(Math.max(0, a));
      }
    throw new n(s);
  }
  function s(e) {
    return JSON.stringify([e.id, e.src]);
  }
  function o(e, t, a) {
    let i = e.get(t);
    if (i) return i;
    let n = a();
    return (
      e.set(t, n),
      n.catch(() => {
        e.get(t) === n && e.delete(t);
      }),
      n
    );
  }
  function l(e, t, a, i) {
    let n = e[t]?.[a];
    return void 0 !== n && n >= i ? e : { ...e, [t]: { ...e[t], [a]: i } };
  }
  function c(e, t, a, i) {
    if (e[t]?.[a] !== i) return e;
    let n = { ...e[t] };
    delete n[a];
    let r = { ...e };
    return (Object.keys(n).length > 0 ? (r[t] = n) : delete r[t], r);
  }
  function d(e, t, a) {
    if (e[t]?.[a] === void 0) return e;
    let i = { ...e[t] };
    delete i[a];
    let n = { ...e };
    return (Object.keys(i).length > 0 ? (n[t] = i) : delete n[t], n);
  }
  function m({
    manual: e,
    automatic: t,
    videoNodeId: a,
    automaticSource: i,
    hasManualFirstFrame: n,
  }) {
    let r = { first: e[a]?.first !== void 0, last: e[a]?.last !== void 0 },
      s = t[a],
      o = !!(!n && i && (!s || s.source !== i || "pending" === s.status));
    return { first: r.first || o, last: r.last };
  }
  function p({ automatic: e, videoNodeId: t, automaticSource: a, hasManualFirstFrame: i }) {
    if (i || !a) return;
    let n = e[t];
    return n?.source === a && "error" === n.status ? n.message : void 0;
  }
  function u(e, t = {}) {
    return { first: e.first || !!t.first, last: e.last || !!t.last };
  }
  function h(e, t) {
    return Object.fromEntries(Object.entries(e).filter(([e]) => t.has(e)));
  }
  function g(e, t, a) {
    return { ...e, [t]: { source: a, status: "pending" } };
  }
  function f(e, t, a, i) {
    return e[t]?.source !== a ? e : { ...e, [t]: { source: a, status: "ready", frame: i } };
  }
  function x(e, t, a, n) {
    return e[t]?.source !== a
      ? e
      : {
          ...e,
          [t]: { source: a, status: "error", message: i, attemptCount: Math.max(1, Math.floor(n)) },
        };
  }
  function v(e, t, a) {
    if (e[t]?.source !== a) return e;
    let i = { ...e };
    return (delete i[t], i);
  }
  function y(e, t, a) {
    let i = e[t];
    return i?.source !== a || "error" === i.status;
  }
  function b(e, t) {
    return Object.fromEntries(Object.entries(e).filter(([e]) => t.has(e)));
  }
};
export default factory;
