// Webpack 99447
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { i: () => l });
  var r = n(12115),
    i = n(34934),
    o = n(45594),
    s = n(34574),
    a = n(95155);
  let l = r.forwardRef(function (e, t) {
    let { keepMounted: n = !1, ...r } = e;
    return (0, o.s)().useState("mounted") || n
      ? (0, a.jsx)(s.n.Provider, { value: n, children: (0, a.jsx)(i.XF, { ref: t, ...r }) })
      : null;
  });
};
export default factory;
