// Webpack 94907
const factory = (e, t, n) => {
  "use strict";
  function r(e, t) {
    if (Object.is(e, t)) return !0;
    if ("object" != typeof e || null === e || "object" != typeof t || null === t) return !1;
    if (e instanceof Map && t instanceof Map) {
      if (e.size !== t.size) return !1;
      for (let [n, r] of e) if (!Object.is(r, t.get(n))) return !1;
      return !0;
    }
    if (e instanceof Set && t instanceof Set) {
      if (e.size !== t.size) return !1;
      for (let n of e) if (!t.has(n)) return !1;
      return !0;
    }
    let n = Object.keys(e);
    if (n.length !== Object.keys(t).length) return !1;
    for (let r of n)
      if (!Object.prototype.hasOwnProperty.call(t, r) || !Object.is(e[r], t[r])) return !1;
    return !0;
  }
  n.d(t, { x: () => r });
};
export default factory;
