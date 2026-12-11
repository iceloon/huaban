// Webpack 90469
const factory = (e, t, n) => {
  n.d(t, { g: () => i });
  var r = n(12115),
    o = n(34934),
    u = n(39048),
    l = n(41948),
    a = n(95155);
  let i = r.forwardRef(function (e, t) {
    let { keepMounted: n = !1, ...r } = e,
      { store: i, parent: s } = (0, u.Y)();
    if (!(i.useState("mounted") || n)) return null;
    let c = "menu" === s.type || "menubar" === s.type ? "group" : void 0;
    return (0, a.jsx)(l.V.Provider, {
      value: n,
      children: (0, a.jsx)(o.XF, { ref: t, ...r, portalOwnerRole: c }),
    });
  });
};
export default factory;
