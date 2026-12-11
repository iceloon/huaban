// Webpack 47169
const factory = (l, e, t) => {
  t.d(e, { D: () => s });
  var r = t(12115),
    o = t(69938),
    c = t(85516),
    i = t(38220),
    a = t(15475);
  let s = r.forwardRef(function (l, e) {
    let { render: t, className: r, style: s, children: h, ...n } = l,
      v = (0, i.p)(),
      f = (0, c.P)(),
      x = f.useState("open"),
      d = f.useState("nested"),
      m = f.useState("transitionStatus"),
      p = f.useState("nestedOpenDialogCount"),
      g = f.useState("mounted"),
      u = f.useStateSetter("viewportElement");
    return (0, o.o)("div", l, {
      enabled: v || g,
      state: { open: x, nested: d, transitionStatus: m, nestedDialogOpen: p > 0 },
      ref: [e, u],
      stateAttributesMapping: a.v,
      props: [
        {
          role: "presentation",
          hidden: !g,
          style: { pointerEvents: x ? void 0 : "none" },
          children: h,
        },
        n,
      ],
    });
  });
};
export default factory;
