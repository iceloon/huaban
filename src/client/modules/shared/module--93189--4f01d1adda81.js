// Webpack 93189
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Q: () => u });
  var n = r(46574),
    i = ["domain", "range"],
    a = ["domain", "range"];
  function o(e, t) {
    if (null == e) return {};
    var r,
      n,
      i = (function (e, t) {
        if (null == e) return {};
        var r = {};
        for (var n in e)
          if ({}.hasOwnProperty.call(e, n)) {
            if (-1 !== t.indexOf(n)) continue;
            r[n] = e[n];
          }
        return r;
      })(e, t);
    if (Object.getOwnPropertySymbols) {
      var a = Object.getOwnPropertySymbols(e);
      for (n = 0; n < a.length; n++)
        ((r = a[n]), -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]));
    }
    return i;
  }
  function l(e, t) {
    return (
      e === t ||
      (!!(Array.isArray(e) && 2 === e.length && Array.isArray(t)) &&
        2 === t.length &&
        e[0] === t[0] &&
        e[1] === t[1])
    );
  }
  function u(e, t) {
    if (e === t) return !0;
    var r = e.domain,
      u = e.range,
      c = o(e, i),
      s = t.domain,
      f = t.range,
      d = o(t, a);
    return !!l(r, s) && !!l(u, f) && (0, n.P)(c, d);
  }
};
export default factory;
