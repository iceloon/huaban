// Webpack 53970
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { S: () => o });
  var n = r(53177),
    i = r(92191);
  function a(e, t, r) {
    if ("function" == typeof e) return e.copy().domain(t).range(r);
    if (null != e) {
      var a = (function (e) {
        if (e in n && "function" == typeof n[e]) return n[e]();
        var t = "scale".concat((0, i.Zb)(e));
        if (t in n && "function" == typeof n[t]) return n[t]();
      })(e);
      if (null != a) return (a.domain(t).range(r), a);
    }
  }
  function o(e, t, r, n) {
    if (null != r && null != n) return "function" == typeof e.scale ? a(e.scale, r, n) : a(t, r, n);
  }
};
export default factory;
