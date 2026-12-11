// Webpack 58498
const factory = (e, t, a) => {
  function i() {
    return { nextToken: 0, currentByNode: {} };
  }
  function n(e, t, a) {
    let i = e.nextToken + 1;
    return {
      token: i,
      ledger: {
        nextToken: i,
        currentByNode: { ...e.currentByNode, [t]: { ...e.currentByNode[t], [a]: i } },
      },
    };
  }
  function r(e, t, a, i) {
    return e.currentByNode[t]?.[a] === i;
  }
  function s(e, t) {
    let a = Object.entries(e.currentByNode);
    return a.every(([e]) => t.has(e))
      ? e
      : { nextToken: e.nextToken, currentByNode: Object.fromEntries(a.filter(([e]) => t.has(e))) };
  }
  function o(e, t) {
    let a = Object.entries(e);
    return a.every(([e]) => t.has(e)) ? e : Object.fromEntries(a.filter(([e]) => t.has(e)));
  }
  function l(e, t) {
    return e.has(t);
  }
  function c(e, t) {
    return e === t ? null : t;
  }
  function d(e, t, a, i) {
    let n = { ...(e[t] ?? {}), [a]: i };
    if (!n.first && !n.last) {
      let a = { ...e };
      return (delete a[t], a);
    }
    return { ...e, [t]: n };
  }
  function m(e, t, a) {
    let i = e[t] ?? {};
    return {
      firstFrame: (function ({ automatic: e, manual: t }) {
        return t ?? e;
      })({ automatic: a, manual: i.first }),
      lastFrame: i.last,
      automaticFirstFrame: !!(a && !i.first),
    };
  }
  function p(e, t) {
    return e
      ? t
        ? { activePick: null, consumedPick: e, shouldConsumePointer: !0 }
        : { activePick: e, consumedPick: null, shouldConsumePointer: !0 }
      : { activePick: null, consumedPick: null, shouldConsumePointer: !1 };
  }
  function u(e, t, a = 0.01) {
    let i = e.width / e.height,
      n = t.width / t.height;
    return Math.abs(i - n) / Math.min(i, n) <= a + Number.EPSILON;
  }
  function h({ sourceKind: e, name: t, source: a }) {
    return {
      sourceKind: e,
      name: t,
      sourceHash: (function (e) {
        let t;
        for (let a of ((t = Math.imul(
          (t =
            Math.imul((t = 0x811c9dc5 ^ e.length), 0x1000193) ^ Math.floor(e.length / 0x100000000)),
          0x1000193,
        )),
        (function (e) {
          if (e <= 0) return [];
          let t = new Set(),
            a = Math.min(32, e);
          for (let i = 0; i < a; i += 1) (t.add(i), t.add(e - 1 - i));
          let i = Math.min(32, e);
          for (let a = 0; a < i; a += 1) t.add(1 === i ? 0 : Math.floor((a * (e - 1)) / (i - 1)));
          return [...t].sort((e, t) => e - t);
        })(e.length)))
          ((t ^= e.charCodeAt(a)), (t = Math.imul(t, 0x1000193)));
        return `fnv1a-${(t >>> 0).toString(16).padStart(8, "0")}`;
      })(a),
    };
  }
  function g({ requestId: e, latestRequestId: t }) {
    return e === t;
  }
  a.d(t, {
    H4: () => d,
    JY: () => o,
    Jw: () => n,
    KE: () => m,
    RG: () => s,
    bX: () => h,
    hF: () => u,
    i8: () => p,
    jk: () => i,
    jx: () => r,
    oR: () => l,
    vw: () => c,
    wu: () => g,
  });
};
export default factory;
