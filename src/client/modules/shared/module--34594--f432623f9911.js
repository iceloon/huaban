// Webpack 34594
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { _q: () => u, eC: () => a, mz: () => o, n7: () => c });
  var s = r(7016),
    i = r(1772),
    n = r(46959);
  let o = Symbol("assistant-ui.store.clientIndex"),
    a = (e) => e[o],
    l = (0, i.q6)([]),
    c = () => (0, i.Yx)(l),
    u = (e, t) => {
      let r,
        i = (0, s.c)(3),
        o = c();
      return (
        i[0] !== e || i[1] !== o
          ? ((r = [...o, e]), (i[0] = e), (i[1] = o), (i[2] = r))
          : (r = i[2]),
        (0, n.uv)(l, r, t)
      );
    };
};
export default factory;
