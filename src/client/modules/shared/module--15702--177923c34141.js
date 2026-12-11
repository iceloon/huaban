// Webpack 15702
const factory = (e, t, n) => {
  n.d(t, { G: () => a });
  var r = n(12115),
    o = n(81456),
    u = n(31814),
    l = n(66652);
  function a(e, t, n, a) {
    let [i, s] = r.useState(!1);
    ((0, l.g)(() => {
      if (!e || !t || null == n) return void s(!1);
      let r = (0, o.R)(n).documentElement.clientWidth,
        u = n.offsetWidth;
      s(r > 0 && u > 0 && u >= r - 20);
    }, [e, t, n]),
      (0, u.K)(e && (!t || i), a));
  }
};
export default factory;
