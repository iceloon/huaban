// Webpack 82696
const factory = (e, t, a) => {
  a.d(t, { HY: () => n, IN: () => r, RY: () => s, eF: () => o });
  let i = (e) => Math.min(1, Math.max(0, e));
  function n(e, t) {
    return e.x < t.x + t.w && e.x + e.w > t.x && e.y < t.y + t.h && e.y + e.h > t.y;
  }
  function r(e, t) {
    return { x: e.x - t, y: e.y - t, w: e.w + 2 * t, h: e.h + 2 * t };
  }
  function s(e, t) {
    let a = i((t.x - e.x) / e.w),
      n = i((t.y - e.y) / e.h);
    return { x: a, y: n, w: i((t.x + t.w - e.x) / e.w) - a, h: i((t.y + t.h - e.y) / e.h) - n };
  }
  function o({
    anchor: e,
    width: t,
    height: a,
    obstacles: i,
    margin: s = 40,
    direction: l = "right",
    maxAttempts: c = 80,
  }) {
    let d = Math.max(0, s),
      m = Math.max(1, t),
      p = Math.max(1, a),
      u = e.x + e.w + d,
      h = e.y;
    ("left" === l && (u = e.x - m - d), "below" === l && ((u = e.x), (h = e.y + e.h + d)));
    let g = m + d,
      f = p + d;
    for (let e = 0; e < c; e += 1) {
      let e = { x: u, y: h, w: m, h: p };
      if (!i.some((t) => n(r(e, d / 2), t))) return e;
      "left" === l ? (u -= g) : "below" === l ? (h += f) : (u += g);
    }
    return { x: u, y: h, w: m, h: p };
  }
};
export default factory;
