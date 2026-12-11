// Webpack 58585
const factory = (e, t, r) => {
  r.d(t, { B: () => s });
  var n = r(12115),
    l = r(40716),
    o = r(76380),
    i = r(69938),
    u = r(28539),
    a = r(8202);
  let s = n.forwardRef(function (e, t) {
    let { render: r, className: n, style: s, ...c } = e,
      d = (0, l.ll)(),
      { multiple: f, readOnly: p } = (0, l.FC)(),
      { alignItemWithTriggerActive: m } = (0, o.H)(),
      g = d.useState("hasScrollArrows"),
      v = d.useState("openMethod"),
      h = d.useState("id"),
      x = {
        id: `${h}-list`,
        role: "listbox",
        "aria-multiselectable": f || void 0,
        "aria-readonly": p || void 0,
        onScroll(e) {
          d.context.scrollHandlerRef.current?.(e.currentTarget);
        },
        ...(m && { style: a.O }),
        className: g && "touch" !== v ? u.E.className : void 0,
      },
      b = d.useStateSetter("listElement");
    return (0, i.o)("div", e, { ref: [t, b], props: [x, c] });
  });
};
export default factory;
