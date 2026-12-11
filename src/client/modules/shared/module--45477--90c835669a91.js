// Webpack 45477
const factory = (e, t, r) => {
  r.d(t, { X: () => s });
  var n = r(12115),
    o = r(85516),
    l = r(69938),
    i = r(84052);
  let s = n.forwardRef(function (e, t) {
    let { render: r, className: n, style: s, forceRender: a = !1, ...u } = e,
      c = (0, o.P)(),
      d = c.useState("open"),
      f = c.useState("nested"),
      p = c.useState("mounted"),
      h = c.useState("transitionStatus");
    return (0, l.o)("div", e, {
      state: { open: d, transitionStatus: h },
      ref: [c.context.backdropRef, t],
      stateAttributesMapping: i.LM,
      props: [
        {
          role: "presentation",
          hidden: !p,
          style: { userSelect: "none", WebkitUserSelect: "none" },
        },
        u,
      ],
      enabled: a || !f,
    });
  });
};
export default factory;
