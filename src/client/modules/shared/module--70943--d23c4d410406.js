// Webpack 70943
const factory = (e, t, r) => {
  r.d(t, { y: () => a });
  var n = r(12115),
    l = r(69938),
    o = r(40716),
    i = r(15483);
  let u = { value: () => null },
    a = n.forwardRef(function (e, t) {
      let { className: r, render: n, children: a, placeholder: s, style: c, ...d } = e,
        f = (0, o.ll)(),
        p = f.useState("value"),
        m = f.useState("items"),
        g = f.useState("itemToStringLabel"),
        v = f.useState("hasSelectedValue"),
        h = !v && null != s && null == a,
        x = f.useState("hasNullItemLabel", h),
        b = null;
      return (
        (b =
          "function" == typeof a
            ? a(p)
            : null != a
              ? a
              : h && !x
                ? s
                : Array.isArray(p)
                  ? (0, i.u)(p, m, g)
                  : (0, i.Md)(p, m, g)),
        (0, l.o)("span", e, {
          state: { value: p, placeholder: !v },
          ref: [t, f.context.valueRef],
          props: [{ children: b }, d],
          stateAttributesMapping: u,
        })
      );
    });
};
export default factory;
