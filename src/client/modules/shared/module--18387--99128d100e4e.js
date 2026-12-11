// Webpack 18387
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { TT: () => a, XC: () => l, _U: () => o });
  var n = r(12115),
    i = r(86954),
    a = (e) => "radius" in e && "startAngle" in e && "endAngle" in e,
    o = (e, t) => {
      if (!e || "function" == typeof e || "boolean" == typeof e) return null;
      var r = e;
      if (
        ((0, n.isValidElement)(e) && (r = e.props), "object" != typeof r && "function" != typeof r)
      )
        return null;
      var a = {};
      return (
        Object.keys(r).forEach((e) => {
          (0, i.q)(e) && "function" == typeof r[e] && (a[e] = t || ((t) => r[e](r, t)));
        }),
        a
      );
    },
    l = (e, t, r) => {
      if (null === e || ("object" != typeof e && "function" != typeof e)) return null;
      var n = null;
      return (
        Object.keys(e).forEach((a) => {
          var o = e[a];
          (0, i.q)(a) &&
            "function" == typeof o &&
            (n || (n = {}), (n[a] = (e) => (o(t, r, e), null)));
        }),
        n
      );
    };
};
export default factory;
