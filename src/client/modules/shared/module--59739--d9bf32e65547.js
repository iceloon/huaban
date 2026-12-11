// Webpack 59739
const factory = (e, t, r) => {
  r.d(t, { s: () => u });
  var n = r(12115),
    l = r(66098),
    o = r(69938),
    i = r(95155);
  let u = n.forwardRef(function (e, t) {
    let { render: r, className: u, style: a, ...s } = e,
      [c, d] = n.useState(),
      f = n.useMemo(() => ({ labelId: c, setLabelId: d }), [c, d]),
      p = (0, o.o)("div", e, { ref: t, props: [{ role: "group", "aria-labelledby": c }, s] });
    return (0, i.jsx)(l.z.Provider, { value: f, children: p });
  });
};
export default factory;
