// Webpack 35684
const factory = (e, t, r) => {
  r.d(t, { $: () => i });
  var n = r(12115),
    o = r(27091),
    l = r(69938);
  let i = n.forwardRef(function (e, t) {
    let {
        render: r,
        className: n,
        disabled: i = !1,
        focusableWhenDisabled: s = !1,
        nativeButton: a = !0,
        style: u,
        ...c
      } = e,
      { getButtonProps: d, buttonRef: f } = (0, o.s)({
        disabled: i,
        focusableWhenDisabled: s,
        native: a,
      });
    return (0, l.o)("button", e, { state: { disabled: i }, ref: [t, f], props: [c, d] });
  });
};
export default factory;
