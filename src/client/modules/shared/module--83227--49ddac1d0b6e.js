// Webpack 83227
const factory = (e, t, n) => {
  n.d(t, { D: () => c });
  var r = n(12115),
    o = n(4258),
    u = n(39048),
    l = n(69938),
    a = n(62955),
    i = n(54068),
    s = n(2728);
  let c = r.forwardRef(function (e, t) {
    let {
        render: n,
        className: r,
        id: c,
        label: d,
        nativeButton: f = !1,
        disabled: p = !1,
        closeOnClick: g = !0,
        style: v,
        ...m
      } = e,
      y = (0, i.q)({ guess: !0, label: d }),
      h = (0, s.O)(!0),
      x = (0, a.e)(c),
      { store: R } = (0, u.Y)(),
      b = R.useState("disabled"),
      E = p || b,
      S = R.useState("isActive", y.index),
      C = R.useState("itemProps"),
      { getItemProps: M, itemRef: w } = (0, o.O)({
        closeOnClick: g,
        disabled: E,
        highlighted: S,
        id: x,
        store: R,
        nativeButton: f,
        nodeId: h?.context.nodeId,
        itemMetadata: o.z,
      });
    return (0, l.o)("div", e, {
      state: { disabled: E, highlighted: S },
      props: [C, m, M],
      ref: [w, t, y.ref],
    });
  });
};
export default factory;
