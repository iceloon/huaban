// Webpack 1095
const factory = (l, e, t) => {
  t.d(e, { A: () => i });
  var r = t(12115),
    o = t(49105),
    c = t(95155);
  let i = (0, r.memo)(
    ({
      Icon: l,
      style: e,
      Text: t,
      color: r,
      size: i = 24,
      spaceMultiple: a = 1,
      textMultiple: s = 1,
      extra: h,
      extraStyle: n,
      showText: v = !0,
      showLogo: f = !0,
      extraClassName: x,
      iconProps: d,
      inverse: m,
      ...p
    }) => {
      let g =
          l &&
          f &&
          (0, c.jsx)(l, {
            size: i,
            ...d,
            style: m ? { marginLeft: i * a, ...d?.style } : { marginRight: i * a, ...d?.style },
          }),
        u = v && t && (0, c.jsx)(t, { size: i * s });
      return (0, c.jsxs)(o.A, {
        align: "center",
        flex: "none",
        horizontal: !0,
        justify: "flex-start",
        style: { color: r, ...e },
        ...p,
        children: [
          m
            ? (0, c.jsxs)(c.Fragment, { children: [u, g] })
            : (0, c.jsxs)(c.Fragment, { children: [g, u] }),
          h &&
            (0, c.jsx)("span", {
              className: x,
              style: { fontSize: i * s * 0.95, lineHeight: 1, ...n },
              children: h,
            }),
        ],
      });
    },
  );
};
export default factory;
