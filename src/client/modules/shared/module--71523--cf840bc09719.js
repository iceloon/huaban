// Webpack 71523
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Ek: () => i, qZ: () => n, D0: () => o });
  var s = r(1772);
  let i = (0, s.q6)(null),
    { useThreadViewport: n, useThreadViewportStore: o } = (function (e, t) {
      function r(r) {
        let s = e(r);
        return s ? s[t] : null;
      }
      return {
        [t]: function (e) {
          let t,
            s = !1;
          "function" == typeof e
            ? (t = e)
            : e && "object" == typeof e && ((s = !!e.optional), (t = e.selector));
          let i = r({ optional: s });
          return i ? (t ? i(t) : i()) : null;
        },
        [`${t}Store`]: r,
      };
    })(function (e) {
      let t = (0, s.NT)(i);
      if (!e?.optional && !t)
        throw Error("This component must be used within ThreadPrimitive.Viewport.");
      return t;
    }, "useThreadViewport");
};
export default factory;
