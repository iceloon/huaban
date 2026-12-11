// Webpack 30262
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { x: () => l });
  var s = r(38349),
    i = r(7016),
    n = r(12115),
    o = r(95155),
    a = r(70379);
  let l = (e, t, r = []) => {
    let l = (0, n.forwardRef)((e, n) => {
      let l,
        c = (0, i.c)(6),
        u = {},
        d = {};
      Object.keys(e).forEach((t) => {
        r.includes(t) ? (u[t] = e[t]) : (d[t] = e[t]);
      });
      let h = t(u) ?? void 0,
        p = s.s,
        g = d.disabled || !h,
        m = (0, a.mK)(d.onClick, h);
      return (
        c[0] !== n || c[1] !== d || c[2] !== p.button || c[3] !== g || c[4] !== m
          ? ((l = (0, o.jsx)(p.button, { ...d, type: "button", ref: n, disabled: g, onClick: m })),
            (c[0] = n),
            (c[1] = d),
            (c[2] = p.button),
            (c[3] = g),
            (c[4] = m),
            (c[5] = l))
          : (l = c[5]),
        l
      );
    });
    return ((l.displayName = e), l);
  };
};
export default factory;
