// Webpack 21877
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { c2: () => p, HZ: () => d, Ds: () => h });
  var n = r(23742),
    i = r(25129),
    a = (e) => e.legend.settings;
  (0, n.Mz)([(e) => e.legend.payload, a], (e, t) => {
    var r = t.itemSorter,
      n = e.flat(1);
    return r ? (0, i.U)(n, r) : n;
  });
  var o = r(39168),
    l = r(30451),
    u = r(16322),
    c = r(71615);
  function s(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var n = Object.getOwnPropertySymbols(e);
      (t &&
        (n = n.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        r.push.apply(r, n));
    }
    return r;
  }
  function f(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? s(Object(r), !0).forEach(function (t) {
            var n, i, a;
            ((n = e),
              (i = t),
              (a = r[t]),
              (i = (function (e) {
                var t = (function (e, t) {
                  if ("object" != typeof e || !e) return e;
                  var r = e[Symbol.toPrimitive];
                  if (void 0 !== r) {
                    var n = r.call(e, t || "default");
                    if ("object" != typeof n) return n;
                    throw TypeError("@@toPrimitive must return a primitive value.");
                  }
                  return ("string" === t ? String : Number)(e);
                })(e, "string");
                return "symbol" == typeof t ? t : t + "";
              })(i)) in n
                ? Object.defineProperty(n, i, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                  })
                : (n[i] = a));
          })
        : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
          : s(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  var d = (0, n.Mz)(
      [
        l.Lp,
        l.A$,
        l.HK,
        (e) => e.brush.height,
        function (e) {
          return (0, u.W)(e).reduce(
            (e, t) =>
              "left" !== t.orientation || t.mirror || t.hide
                ? e
                : e + ("number" == typeof t.width ? t.width : c.tQ),
            0,
          );
        },
        function (e) {
          return (0, u.W)(e).reduce(
            (e, t) =>
              "right" !== t.orientation || t.mirror || t.hide
                ? e
                : e + ("number" == typeof t.width ? t.width : c.tQ),
            0,
          );
        },
        function (e) {
          return (0, u.h)(e).reduce(
            (e, t) =>
              "top" !== t.orientation || t.mirror || t.hide
                ? e
                : e + ("number" == typeof t.height ? t.height : c.LA),
            0,
          );
        },
        function (e) {
          return (0, u.h)(e).reduce(
            (e, t) =>
              "bottom" !== t.orientation || t.mirror || t.hide
                ? e
                : e + ("number" == typeof t.height ? t.height : c.LA),
            0,
          );
        },
        a,
        (e) => e.legend.size,
      ],
      (e, t, r, n, i, a, l, u, c, s) => {
        var d = { left: (r.left || 0) + i, right: (r.right || 0) + a },
          h = f(f({}, { top: (r.top || 0) + l, bottom: (r.bottom || 0) + u }), d),
          p = h.bottom;
        h.bottom += n;
        var v = e - (h = (0, o.s0)(h, c, s)).left - h.right,
          y = t - h.top - h.bottom;
        return f(f({ brushBottom: p }, h), {}, { width: Math.max(v, 0), height: Math.max(y, 0) });
      },
    ),
    h = (0, n.Mz)(d, (e) => ({ x: e.left, y: e.top, width: e.width, height: e.height })),
    p = (0, n.Mz)(l.Lp, l.A$, (e, t) => ({ x: 0, y: 0, width: e, height: t }));
};
export default factory;
