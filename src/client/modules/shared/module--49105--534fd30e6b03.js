// Webpack 49105
const factory = (l, e, t) => {
  t.d(e, { A: () => a });
  let r = (l, e) => {
      if (e) return "row";
      switch (l) {
        case "horizontal":
          return "row";
        case "horizontal-reverse":
          return "row-reverse";
        case "vertical":
        default:
          return "column";
        case "vertical-reverse":
          return "column-reverse";
      }
    },
    o = (l) => ("number" == typeof l ? `${l}px` : l);
  var c = t(12115),
    i = t(95155),
    a = (0, c.memo)(
      ({
        visible: l,
        flex: e,
        gap: t,
        direction: c,
        horizontal: a,
        align: s,
        justify: h,
        distribution: n,
        height: v,
        width: f,
        allowShrink: x,
        padding: d,
        paddingInline: m,
        paddingBlock: p,
        prefixCls: g,
        as: u = "div",
        className: j,
        style: z,
        children: w,
        wrap: M,
        ref: C,
        ...y
      }) => {
        let V = h || n,
          H =
            "row" === r(c, a) &&
            !f &&
            ((l) => {
              if (l) return ["space-between", "space-around", "space-evenly"].includes(l);
            })(V)
              ? "100%"
              : o(f),
          A = {
            ...(void 0 !== e ? { "--lobe-flex": String(e) } : {}),
            ...(c || a ? { "--lobe-flex-direction": r(c, a) } : {}),
            ...(void 0 !== M ? { "--lobe-flex-wrap": M } : {}),
            ...(void 0 !== V ? { "--lobe-flex-justify": V } : {}),
            ...(void 0 !== s ? { "--lobe-flex-align": s } : {}),
            ...(void 0 !== H ? { "--lobe-flex-width": H } : {}),
            ...(void 0 !== v ? { "--lobe-flex-height": o(v) } : {}),
            ...(void 0 !== d ? { "--lobe-flex-padding": o(d) } : {}),
            ...(void 0 !== m ? { "--lobe-flex-padding-inline": o(m) } : {}),
            ...(void 0 !== p ? { "--lobe-flex-padding-block": o(p) } : {}),
            ...(void 0 !== t ? { "--lobe-flex-gap": o(t) } : {}),
            ...(x ? { minWidth: 0 } : {}),
            ...z,
          },
          F = "lobe-flex",
          b = [F, !1 === l ? `${F}--hidden` : void 0, g ? `${g}-flex` : void 0, j]
            .filter(Boolean)
            .join(" ");
        return (0, i.jsx)(u, { ref: C, ...y, className: b, style: A, children: w });
      },
    );
};
export default factory;
