// Webpack 21739
const factory = (e, t, r) => {
  "use strict";
  function n(e, t) {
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
  function i(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? n(Object(r), !0).forEach(function (t) {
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
          : n(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  r.d(t, { IZ: () => o, Kg: () => a, lY: () => l, yy: () => u });
  var a = Math.PI / 180,
    o = (e, t, r, n) => ({ x: e + Math.cos(-a * n) * r, y: t + Math.sin(-a * n) * r }),
    l = function (e, t) {
      var r =
        arguments.length > 2 && void 0 !== arguments[2]
          ? arguments[2]
          : { top: 0, right: 0, bottom: 0, left: 0, width: 0, height: 0, brushBottom: 0 };
      return (
        Math.min(
          Math.abs(e - (r.left || 0) - (r.right || 0)),
          Math.abs(t - (r.top || 0) - (r.bottom || 0)),
        ) / 2
      );
    },
    u = (e, t) => {
      var r,
        n,
        a,
        o,
        l = ((e, t) => {
          var r,
            n,
            i,
            a,
            o = e.x,
            l = e.y,
            u = t.cx,
            c = t.cy,
            s =
              ((r = { x: o, y: l }),
              (n = { x: u, y: c }),
              (i = r.x),
              (a = r.y),
              Math.sqrt((i - n.x) ** 2 + (a - n.y) ** 2));
          if (s <= 0) return { radius: s, angle: 0 };
          var f = Math.acos((o - u) / s);
          return (
            l > c && (f = 2 * Math.PI - f),
            { radius: s, angle: (180 * f) / Math.PI, angleInRadian: f }
          );
        })({ x: e.relativeX, y: e.relativeY }, t),
        u = l.radius,
        c = l.angle,
        s = t.innerRadius,
        f = t.outerRadius;
      if (u < s || u > f || 0 === u) return null;
      var d =
          ((a = Math.min(Math.floor((r = t.startAngle) / 360), Math.floor((n = t.endAngle) / 360))),
          { startAngle: r - 360 * a, endAngle: n - 360 * a }),
        h = d.startAngle,
        p = d.endAngle,
        v = c;
      if (h <= p) {
        for (; v > p; ) v -= 360;
        for (; v < h; ) v += 360;
        o = v >= h && v <= p;
      } else {
        for (; v > h; ) v -= 360;
        for (; v < p; ) v += 360;
        o = v >= p && v <= h;
      }
      return o
        ? i(
            i({}, t),
            {},
            {
              radius: u,
              angle:
                v + 360 * Math.min(Math.floor(t.startAngle / 360), Math.floor(t.endAngle / 360)),
            },
          )
        : null;
    };
};
export default factory;
