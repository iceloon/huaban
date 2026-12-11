// Webpack 52579
const factory = (e, t, r) => {
  r.d(t, { H: () => u });
  var n = r(12115),
    o = r(85516),
    l = r(69938),
    i = r(27091),
    s = r(7049),
    a = r(76175);
  let u = n.forwardRef(function (e, t) {
    let { render: r, className: n, style: u, disabled: c = !1, nativeButton: d = !0, ...f } = e,
      p = (0, o.P)(),
      h = p.useState("open"),
      { getButtonProps: g, buttonRef: v } = (0, i.s)({ disabled: c, native: d });
    return (0, l.o)("button", e, {
      state: { disabled: c },
      ref: [t, v],
      props: [
        {
          onClick: function (e) {
            h && p.setOpen(!1, (0, s.d)(a.SR, e.nativeEvent));
          },
        },
        f,
        g,
      ],
    });
  });
};
export default factory;
