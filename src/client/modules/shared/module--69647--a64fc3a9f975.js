// Webpack 69647
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { r: () => a });
  var s = r(22163),
    i = r(63187),
    n = r(207),
    o = r(90757);
  let a = (e, t, r = t) => {
    let a = (0, i.l)(!0),
      l = a.current ? r() : t();
    a.current = !1;
    let [, c] = (0, s.J)(0),
      u = (0, o.J)(() => {
        Object.is(l, t()) || c((e) => e + 1);
      });
    return ((0, n.v)(() => (u(), e(u)), [e]), l);
  };
};
export default factory;
