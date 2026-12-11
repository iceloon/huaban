// Webpack 11699
const factory = (e, t, r) => {
  r.d(t, { w: () => u });
  var n = r(12115),
    l = r(69938),
    o = r(40716),
    i = r(84052);
  let u = n.forwardRef(function (e, t) {
    let { render: r, className: n, style: u, ...a } = e,
      s = (0, o.ll)().useState("open");
    return (0, l.o)("span", e, {
      state: { open: s },
      ref: t,
      props: [{ "aria-hidden": !0, children: "▼" }, a],
      stateAttributesMapping: i.qV,
    });
  });
};
export default factory;
