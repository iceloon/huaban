// Webpack 57353
const factory = (e, t, n) => {
  n.d(t, { P: () => a });
  var r = n(12115),
    o = n(55270),
    u = n(84052),
    s = n(69938),
    l = n(4390);
  let a = r.forwardRef(function (e, t) {
    let { render: n, className: r, style: a, ...i } = e,
      c = (0, l.g)(),
      { arrowRef: d, side: p, align: f, arrowUncentered: g, arrowStyles: v } = (0, o.s)(),
      h = c.useState("open"),
      x = c.useState("instantType");
    return (0, s.o)("div", e, {
      state: { open: h, side: p, align: f, uncentered: g, instant: x },
      ref: [t, d],
      props: [{ style: v, "aria-hidden": !0 }, i],
      stateAttributesMapping: u.GW,
    });
  });
};
export default factory;
