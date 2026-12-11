// Webpack 29570
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { g: () => l });
  var n = r(53501),
    i = r(9101),
    a = r(87517),
    o = r(73729);
  function l(e, t, r) {
    return (
      !!(0, a.G)(r) &&
      ((!!("number" == typeof t && (0, i.X)(r) && (0, o.n)(t)) && t < r.length) ||
        ("string" == typeof t && t in r)) &&
      (0, n.eq)(r[t], e)
    );
  }
};
export default factory;
