// Webpack 75314
const factory = (e, t, n) => {
  n.d(t, { K: () => c });
  var r = n(12115),
    o = n(4390),
    u = n(96206),
    s = n(47650),
    l = n(34934),
    a = n(95155);
  let i = r.forwardRef(function (e, t) {
      let { children: n, container: o, className: u, render: i, style: c, ...d } = e,
        { node: p, subtree: f } = (0, l.CK)({
          container: o,
          ref: t,
          componentProps: e,
          elementProps: d,
        });
      return f || p ? (0, a.jsxs)(r.Fragment, { children: [f, p && s.createPortal(n, p)] }) : null;
    }),
    c = r.forwardRef(function (e, t) {
      let { keepMounted: n = !1, ...r } = e;
      return (0, o.g)().useState("mounted") || n
        ? (0, a.jsx)(u.$.Provider, { value: n, children: (0, a.jsx)(i, { ref: t, ...r }) })
        : null;
    });
};
export default factory;
