// Webpack 28245
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { d: () => a });
  var s = r(6900),
    i = r(12115),
    n = r(24866),
    o = r(28819);
  function a(e) {
    let t = (0, o.M)(() => (0, s.OQ)(e)),
      { isStatic: r } = (0, i.useContext)(n.Q);
    if (r) {
      let [, r] = (0, i.useState)(e);
      (0, i.useEffect)(() => t.on("change", r), []);
    }
    return t;
  }
};
export default factory;
