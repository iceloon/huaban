// Webpack 43311
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { _: () => l, x: () => c });
  var n = r(92191),
    i = r(79069);
  function a(e, t) {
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
  function o(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? a(Object(r), !0).forEach(function (t) {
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
          : a(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  var l = (e) => {
      var t = e.viewBox,
        r = e.position,
        a = e.offset,
        l = void 0 === a ? 0 : a,
        u = e.parentViewBox,
        c = e.clamp,
        s = (0, i.q)(t),
        f = s.x,
        d = s.y,
        h = s.height,
        p = s.upperWidth,
        v = s.lowerWidth,
        y = f + (p - v) / 2,
        g = (f + y) / 2,
        m = (p + v) / 2,
        b = h >= 0 ? 1 : -1,
        x = b * l,
        w = b > 0 ? "end" : "start",
        O = b > 0 ? "start" : "end",
        A = p >= 0 ? 1 : -1,
        j = A * l,
        E = A > 0 ? "end" : "start",
        M = A > 0 ? "start" : "end";
      if ("top" === r) {
        var S = { x: f + p / 2, y: d - x, horizontalAnchor: "middle", verticalAnchor: w };
        return (c && u && ((S.height = Math.max(d - u.y, 0)), (S.width = p)), S);
      }
      if ("bottom" === r) {
        var P = { x: y + v / 2, y: d + h + x, horizontalAnchor: "middle", verticalAnchor: O };
        return (c && u && ((P.height = Math.max(u.y + u.height - (d + h), 0)), (P.width = v)), P);
      }
      if ("left" === r) {
        var k = { x: g - j, y: d + h / 2, horizontalAnchor: E, verticalAnchor: "middle" };
        return (c && u && ((k.width = Math.max(k.x - u.x, 0)), (k.height = h)), k);
      }
      if ("right" === r) {
        var _ = { x: g + m + j, y: d + h / 2, horizontalAnchor: M, verticalAnchor: "middle" };
        return (c && u && ((_.width = Math.max(u.x + u.width - _.x, 0)), (_.height = h)), _);
      }
      var I = c && u ? { width: m, height: h } : {};
      return "insideLeft" === r
        ? o({ x: g + j, y: d + h / 2, horizontalAnchor: M, verticalAnchor: "middle" }, I)
        : "insideRight" === r
          ? o({ x: g + m - j, y: d + h / 2, horizontalAnchor: E, verticalAnchor: "middle" }, I)
          : "insideTop" === r
            ? o({ x: f + p / 2, y: d + x, horizontalAnchor: "middle", verticalAnchor: O }, I)
            : "insideBottom" === r
              ? o({ x: y + v / 2, y: d + h - x, horizontalAnchor: "middle", verticalAnchor: w }, I)
              : "insideTopLeft" === r
                ? o({ x: f + j, y: d + x, horizontalAnchor: M, verticalAnchor: O }, I)
                : "insideTopRight" === r
                  ? o({ x: f + p - j, y: d + x, horizontalAnchor: E, verticalAnchor: O }, I)
                  : "insideBottomLeft" === r
                    ? o({ x: y + j, y: d + h - x, horizontalAnchor: M, verticalAnchor: w }, I)
                    : "insideBottomRight" === r
                      ? o({ x: y + v - j, y: d + h - x, horizontalAnchor: E, verticalAnchor: w }, I)
                      : r &&
                          "object" == typeof r &&
                          ((0, n.Et)(r.x) || (0, n._3)(r.x)) &&
                          ((0, n.Et)(r.y) || (0, n._3)(r.y))
                        ? o(
                            {
                              x: f + (0, n.F4)(r.x, m),
                              y: d + (0, n.F4)(r.y, h),
                              horizontalAnchor: "end",
                              verticalAnchor: "end",
                            },
                            I,
                          )
                        : o(
                            {
                              x: f + p / 2,
                              y: d + h / 2,
                              horizontalAnchor: "middle",
                              verticalAnchor: "middle",
                            },
                            I,
                          );
    },
    u = ["top", "left", "right", "bottom"];
  function c(e) {
    return null != e && ("object" == typeof e || u.includes(e));
  }
};
export default factory;
