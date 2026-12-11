// Webpack 46574
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { P: () => a });
  var n = r(2834),
    i = new Set([
      "axisLine",
      "tickLine",
      "activeBar",
      "activeDot",
      "activeLabel",
      "activeShape",
      "allowEscapeViewBox",
      "background",
      "cursor",
      "dot",
      "label",
      "line",
      "margin",
      "padding",
      "position",
      "shape",
      "style",
      "tick",
      "wrapperStyle",
      "radius",
      "throttledEvents",
    ]);
  function a(e, t) {
    for (var r of new Set([...Object.keys(e), ...Object.keys(t)]))
      if (i.has(r)) {
        if (null == e[r] && null == t[r]) continue;
        if (!(0, n.bN)(e[r], t[r])) return !1;
      } else {
        var a, o;
        if (
          ((a = e[r]),
          (o = t[r]),
          (null != a || null != o) &&
            ("number" == typeof a && "number" == typeof o
              ? a !== o && (a == a || o == o)
              : a !== o))
        )
          return !1;
      }
    return !0;
  }
};
export default factory;
