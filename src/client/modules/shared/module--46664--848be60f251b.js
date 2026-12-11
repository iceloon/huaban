// Webpack 46664
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { W: () => g });
  var n = r(12115),
    i = r(18387),
    a = r(72858),
    o = r(11058),
    l = r(10365),
    u = r(541),
    c = r(57747),
    s = r(92191),
    f = r(23651),
    d = r(10483),
    h = r(51531);
  function p(e, t) {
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
  function v(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? p(Object(r), !0).forEach(function (t) {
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
          : p(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  var y = (e) => {
    var t,
      r = e.point,
      l = e.childIndex,
      u = e.mainColor,
      c = e.activeDot,
      s = e.dataKey,
      d = e.clipPath;
    if (!1 === c || null == r.x || null == r.y) return null;
    var h = v(
      v(
        v(
          {},
          {
            index: l,
            dataKey: s,
            cx: r.x,
            cy: r.y,
            r: 4,
            fill: null != u ? u : "none",
            strokeWidth: 2,
            stroke: "#fff",
            payload: r.payload,
            value: r.value,
          },
        ),
        (0, f.ic)(c),
      ),
      (0, i._U)(c),
    );
    return (
      (t = (0, n.isValidElement)(c)
        ? (0, n.cloneElement)(c, h)
        : "function" == typeof c
          ? c(h)
          : n.createElement(a.c, h)),
      n.createElement(o.W, { className: "recharts-active-dot", clipPath: d }, t)
    );
  };
  function g(e) {
    var t = e.points,
      r = e.mainColor,
      i = e.activeDot,
      a = e.itemDataKey,
      o = e.clipPath,
      f = e.zIndex,
      p = void 0 === f ? h.I.activeDot : f,
      v = (0, l.G)(u.A2),
      g = (0, c.EI)();
    if (null == t || null == g) return null;
    var m = t.find((e) => g.includes(e.payload));
    return (0, s.uy)(m)
      ? null
      : n.createElement(
          d.g,
          { zIndex: p },
          n.createElement(y, {
            point: m,
            childIndex: Number(v),
            mainColor: r,
            dataKey: a,
            activeDot: i,
            clipPath: o,
          }),
        );
  }
};
export default factory;
