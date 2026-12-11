// Webpack 49131
const factory = (e, t, r) => {
  r.d(t, {
    tl: () => l,
    jd: () => n,
    Vz: () => u,
    Gu: () => a,
    DI: () => o,
    Ai: () => c,
    Q0: () => s,
  });
  let n = (e, t) => Object.is(e, t);
  function l(e, t, r) {
    return null == e || null == t ? Object.is(e, t) : r(e, t);
  }
  function o(e, t, r) {
    return Array.isArray(e) && Array.isArray(t)
      ? !(function (e, t, r = Object.is) {
          let { length: n } = e;
          if (n !== t.length) return !1;
          for (let l = 0; l < n; l += 1) if (!r(e[l], t[l])) return !1;
          return !0;
        })(e, t, (e, t) => l(e, t, r))
      : e !== t;
  }
  function i(e, t, r) {
    return !!e && e.some((e) => void 0 !== e && l(t, e, r));
  }
  function u(e, t, r) {
    return e ? e.findIndex((e) => void 0 !== e && l(e, t, r)) : -1;
  }
  function a(e, t, r, l) {
    let o =
      l && Array.isArray(t)
        ? e.findIndex(
            (function (e, t) {
              if (t !== n) return (r) => i(e, r, t);
              let r = new Set(e);
              return (
                r.delete(void 0),
                (t) => r.has(t) && (0 !== t || e.some((e) => Object.is(t, e)))
              );
            })(t, r),
          )
        : u(e, t, r);
    return -1 === o ? null : o;
  }
  function s(e, t, r, n, l, o) {
    return i(n, t, l)
      ? null != o && e > o && i(n, r[o], l)
        ? o
        : e
      : e === o
        ? a(r, n, l, !0)
        : o;
  }
  function c(e, t, r) {
    return e.filter((e) => !l(t, e, r));
  }
};
export default factory;
