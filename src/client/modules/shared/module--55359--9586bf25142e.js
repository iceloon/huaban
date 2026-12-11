// Webpack 55359
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { a: () => o, y: () => l });
  var n = r(12115),
    i = r(86954),
    a = r(23651);
  function o(e) {
    var t = {};
    for (var r in e)
      Object.prototype.hasOwnProperty.call(e, r) &&
        ((0, a.Rw)(r) || (0, a.Xc)(r) || (0, i.q)(r)) &&
        (t[r] = e[r]);
    return t;
  }
  function l(e) {
    return null == e
      ? null
      : (0, n.isValidElement)(e)
        ? o(e.props)
        : "object" != typeof e || Array.isArray(e)
          ? null
          : o(e);
  }
};
export default factory;
