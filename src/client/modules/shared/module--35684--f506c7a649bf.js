// Webpack 35684
const factory = (e, t, r) => {
  r.d(t, { $: () => l });
  var n = r(12115),
    o = r(27091),
    a = r(69938);
  let l = n.forwardRef(function (e, t) {
    let {
        render: r,
        className: n,
        disabled: l = !1,
        focusableWhenDisabled: u = !1,
        nativeButton: i = !0,
        style: s,
        ...c
      } = e,
      { getButtonProps: d, buttonRef: f } = (0, o.s)({
        disabled: l,
        focusableWhenDisabled: u,
        native: i,
      });
    return (0, a.o)("button", e, { state: { disabled: l }, ref: [t, f], props: [c, d] });
  });
};
export default factory;
