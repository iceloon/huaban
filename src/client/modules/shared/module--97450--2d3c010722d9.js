// Webpack 97450
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { h: () => l });
  var r = n(12115),
    i = n(31139),
    o = n(39048),
    s = n(37677),
    a = n(95155);
  function l(e) {
    let t = (0, o.Y)().store,
      n = r.useMemo(() => ({ parentMenu: t }), [t]);
    return (0, a.jsx)(s.E.Provider, { value: n, children: (0, a.jsx)(i.i, { ...e }) });
  }
};
export default factory;
