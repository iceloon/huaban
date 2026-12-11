// Webpack 96836
const factory = (e, t, n) => {
  n.d(t, { GI: () => l, h$: () => u, hq: () => o, uf: () => i });
  var r = n(17947);
  function i(e, t, n) {
    let i = null == n || (0, r.Go)(n) ? ("function" == typeof e ? e() : e) : 0;
    return "number" == typeof i ? i : i?.[t];
  }
  function o(e) {
    return "function" == typeof e ? e() : e;
  }
  function l(e, t) {
    return t || "click" === e || "mousedown" === e;
  }
  function u(e) {
    return e?.includes("mouse") && "mousedown" !== e;
  }
};
export default factory;
