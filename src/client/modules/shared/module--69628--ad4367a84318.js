// Webpack 69628
const factory = (t, e, i) => {
  i.d(e, { i: () => g });
  var n = i(25505);
  let s = (0, n.A)(0.42, 0, 1, 1),
    r = (0, n.A)(0, 0, 0.58, 1),
    o = (0, n.A)(0.42, 0, 0.58, 1);
  var a = i(5556),
    l = i(72025),
    h = i(25903),
    u = i(1406),
    d = i(89722),
    c = i(9331);
  let p = {
      linear: l.l,
      easeIn: s,
      easeInOut: o,
      easeOut: r,
      circIn: d.po,
      circInOut: d.tn,
      circOut: d.yT,
      backIn: u.dg,
      backInOut: u.ZZ,
      backOut: u.Sz,
      anticipate: h.b,
    },
    m = (t) => {
      if ((0, c.D)(t)) {
        (0, a.V)(
          4 === t.length,
          "Cubic bezier arrays must contain four numerical values.",
          "cubic-bezier-length",
        );
        let [e, i, s, r] = t;
        return (0, n.A)(e, i, s, r);
      }
      return "string" == typeof t
        ? ((0, a.V)(void 0 !== p[t], `Invalid easing type '${t}'`, "invalid-easing-type"), p[t])
        : t;
    };
  var f = i(21649),
    y = i(18844),
    v = i(56260);
  function g({ duration: t = 300, keyframes: e, times: i, ease: n = "easeInOut" }) {
    var s;
    let r,
      a = Array.isArray(n) && "number" != typeof n[0] ? n.map(m) : m(n),
      l = { done: !1, value: e[0] },
      h =
        ((s =
          i && i.length === e.length
            ? i
            : (!(function (t, e) {
                let i = t[t.length - 1];
                for (let n = 1; n <= e; n++) {
                  let s = (0, y.q)(0, e, n);
                  t.push((0, v.k)(i, 1, s));
                }
              })((r = [0]), e.length - 1),
              r)),
        s.map((e) => e * t)),
      u = (0, f.G)(h, e, {
        ease: Array.isArray(a) ? a : e.map(() => a || o).splice(0, e.length - 1),
      });
    return { calculatedDuration: t, next: (e) => ((l.value = u(e)), (l.done = e >= t), l) };
  }
};
export default factory;
