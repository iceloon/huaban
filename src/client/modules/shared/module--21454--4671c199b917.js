// Webpack 21454
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { x: () => i });
  var n = r(23651);
  function i(e) {
    var t = (0, n.ic)(e);
    if (null != t) {
      var r = t.r,
        i = t.strokeWidth,
        a = Number(r),
        o = Number(i);
      return (
        (Number.isNaN(a) || a < 0) && (a = 3),
        (Number.isNaN(o) || o < 0) && (o = 2),
        { r: a, strokeWidth: o }
      );
    }
    return { r: 3, strokeWidth: 2 };
  }
};
export default factory;
