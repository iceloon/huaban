// Webpack 85489
const factory = (e, t, r) => {
  r.d(t, { p: () => l });
  var n = r(8994);
  let o = 0;
  function l(e, t = {}) {
    let { preventScroll: r = !1, sync: i = !1, shouldFocus: s } = t;
    function a() {
      (!s || s()) && e?.focus({ preventScroll: r });
    }
    if ((cancelAnimationFrame(o), i)) return (a(), n.tE);
    let u = requestAnimationFrame(a);
    return (
      (o = u),
      () => {
        o === u && (cancelAnimationFrame(u), (o = 0));
      }
    );
  }
};
export default factory;
