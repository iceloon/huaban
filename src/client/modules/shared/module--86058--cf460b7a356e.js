// Webpack 86058
const factory = (e, t, n) => {
  n.d(t, { BF: () => u, FP: () => s, J9: () => c, Zb: () => o, du: () => i, vB: () => l });
  var r = n(6791);
  function i(e, t) {
    return t < 0 || t >= e.length;
  }
  function o(e, t) {
    return u(e.current, { disabledIndices: t });
  }
  function l(e, t) {
    return u(e.current, { decrement: !0, startingIndex: e.current.length, disabledIndices: t });
  }
  function u(
    e,
    { startingIndex: t = -1, decrement: n = !1, disabledIndices: r, amount: i = 1 } = {},
  ) {
    let o = t;
    do o += n ? -i : i;
    while (o >= 0 && o <= e.length - 1 && s(e, o, r));
    return o;
  }
  function s(e, t, n) {
    if ("function" == typeof n ? n(t) : (n?.includes(t) ?? !1)) return !0;
    let r = e[t];
    return (
      !!r &&
      (!!(!c(r) || r.matches(":disabled")) ||
        (!n && (r.hasAttribute("disabled") || "true" === r.getAttribute("aria-disabled"))))
    );
  }
  function c(e, t = e ? (0, r.L9)(e) : null) {
    var n;
    return (
      !!e &&
      !!e.isConnected &&
      !!t &&
      "hidden" !== (n = t).visibility &&
      "collapse" !== n.visibility &&
      ("function" == typeof e.checkVisibility
        ? e.checkVisibility()
        : "none" !== t.display && "contents" !== t.display)
    );
  }
};
export default factory;
