// Webpack 2378
const factory = (e, t, r) => {
  r.d(t, { Pv: () => l, Qw: () => i, XF: () => o });
  var n = r(44332);
  let l = 1;
  function o(e, t) {
    return Math.max(0, e - t);
  }
  function i(e, t) {
    if (t <= 0) return 0;
    let r = (0, n.q)(e, 0, t),
      o = t - r,
      i = r <= l,
      u = o <= l;
    return i && u ? (r <= o ? 0 : t) : i ? 0 : u ? t : r;
  }
};
export default factory;
