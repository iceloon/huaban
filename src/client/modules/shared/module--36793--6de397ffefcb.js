// Webpack 36793
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Q: () => u, l: () => l });
  var n = r(12115),
    i = r(10365),
    a = r(73252),
    o = r(57747);
  function l(e, t) {
    var r,
      n,
      o = (0, i.G)((t) => (0, a.Rl)(t, e)),
      l = (0, i.G)((e) => (0, a.sf)(e, t)),
      u = null != (r = null == o ? void 0 : o.allowDataOverflow) ? r : a.PU.allowDataOverflow,
      c = null != (n = null == l ? void 0 : l.allowDataOverflow) ? n : a.cd.allowDataOverflow;
    return { needClip: u || c, needClipX: u, needClipY: c };
  }
  function u(e) {
    var t = e.xAxisId,
      r = e.yAxisId,
      u = e.clipPathId,
      c = (0, o.oM)(),
      s = l(t, r),
      f = s.needClipX,
      d = s.needClipY,
      h = s.needClip,
      p = (0, i.G)((e) => (0, a.Vj)(e, t, !1)),
      v = (0, i.G)((e) => (0, a.Sl)(e, r, !1));
    if (!h || !c) return null;
    var y = c.x,
      g = c.y,
      m = c.width,
      b = c.height,
      x = f && p ? Math.min(p[0], p[1]) : y - m / 2,
      w = d && v ? Math.min(v[0], v[1]) : g - b / 2,
      O = f && p ? Math.abs(p[1] - p[0]) : 2 * m,
      A = d && v ? Math.abs(v[1] - v[0]) : 2 * b;
    return n.createElement(
      "clipPath",
      { id: "clipPath-".concat(u) },
      n.createElement("rect", { x: x, y: w, width: O, height: A }),
    );
  }
};
export default factory;
