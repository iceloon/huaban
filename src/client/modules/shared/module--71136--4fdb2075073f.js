// Webpack 71136
const factory = (e, t, n) => {
  "use strict";
  function r(e, t, n = {}) {
    let {
        closed: i = !1,
        snap: o = 1,
        start: s = "outset",
        end: a = "outset",
        lengthRatio: l = 2,
        style: d = "dashed",
        forceSolid: c = !1,
      } = n,
      u = 0,
      h = 0,
      p = 1,
      f = 0,
      g = 0;
    if (c || "none" === d) return { strokeDasharray: "none", strokeDashoffset: "none" };
    switch (d) {
      case "dashed":
        ((p = 1), (u = Math.min(t * l, e / 4)));
        break;
      case "dotted":
        u = t / (p = 100);
        break;
      default:
        return { strokeDasharray: "none", strokeDashoffset: "none" };
    }
    return (
      i ||
        ("outset" === s ? ((e += u / 2), (g += u / 2)) : "skip" === s && ((e -= u), (g -= u)),
        "outset" === a ? (e += u / 2) : "skip" === a && (e -= u)),
      (h = Math.floor(e / u / (2 * p))),
      (h -= h % o) >= 1 || (h = 1),
      h < 3 && "dashed" === d
        ? e / t < 4
          ? ((u = e), (h = 1), (f = 0))
          : ((u = (1 / 3) * e), (f = (1 / 3) * e))
        : ((u = e / h / (2 * p)),
          i ? ((g = u / 2), (f = (e - h * u) / h)) : (f = (e - h * u) / Math.max(1, h - 1))),
      { strokeDasharray: [u, f].join(" "), strokeDashoffset: g.toString() }
    );
  }
  n.d(t, { E: () => r });
};
export default factory;
