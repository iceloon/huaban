// Webpack 32949
const factory = (e, t, r) => {
  r.d(t, { Z: () => c });
  var n = r(12115),
    o = r(96354),
    l = r(34934),
    i = r(85516),
    s = r(38220),
    a = r(53976),
    u = r(95155);
  let c = n.forwardRef(function (e, t) {
    let { keepMounted: r = !1, ...n } = e,
      c = (0, i.P)(),
      d = c.useState("mounted"),
      f = c.useState("modal"),
      p = c.useState("open");
    return d || r
      ? (0, u.jsx)(s.m.Provider, {
          value: r,
          children: (0, u.jsxs)(l.XF, {
            ref: t,
            ...n,
            children: [
              d &&
                !0 === f &&
                (0, u.jsx)(a.W, { ref: c.context.internalBackdropRef, inert: (0, o.Y)(!p) }),
              e.children,
            ],
          }),
        })
      : null;
  });
};
export default factory;
