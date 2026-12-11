// Webpack 50585
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { Bb: () => c, Jf: () => u, ls: () => h });
  var r = n(95155),
    i = n(24167),
    o = n(12115),
    s = n(87767),
    a = n(67863),
    l = n(18314);
  let d = (0, o.createContext)(null);
  function c({ context: e, editor: t, children: n }) {
    let i = t.options.exportProvider;
    return (0, r.jsx)(a.zz, {
      editor: t,
      children: (0, r.jsx)(s.ts, {
        container: t.getContainer(),
        children: (0, r.jsx)(d.Provider, { value: e, children: (0, r.jsx)(i, { children: n }) }),
      }),
    });
  }
  function u() {
    return (0, o.useContext)(d);
  }
  function h() {
    let e = (0, o.useContext)(d),
      [t] = (0, o.useState)(i.il);
    return (
      (0, o.useEffect)(
        () => (
          e?.waitUntil(t),
          () => {
            t.resolve();
          }
        ),
        [t, e],
      ),
      (0, l._)(() => {
        t.resolve();
      })
    );
  }
};
export default factory;
