// Webpack 47527
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { s: () => l });
  var r = n(12115),
    i = Object.defineProperty,
    o = (e, t) => i(e, "name", { value: t, configurable: !0 });
  function s(e, t) {
    if ("function" == typeof e) return e(t);
    null != e && (e.current = t);
  }
  function a(...e) {
    return (t) => {
      let n = !1,
        r = e.map((e) => {
          let r = s(e, t);
          return (n || "function" != typeof r || (n = !0), r);
        });
      if (n)
        return () => {
          for (let t = 0; t < r.length; t++) {
            let n = r[t];
            "function" == typeof n ? n() : s(e[t], null);
          }
        };
    };
  }
  function l(...e) {
    return r.useCallback(a(...e), e);
  }
  (o(s, "setRef"), o(a, "composeRefs"), o(l, "useComposedRefs"));
};
export default factory;
