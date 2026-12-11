// Webpack 7049
const factory = (e, t, n) => {
  n.d(t, { d: () => i });
  var r = n(8994);
  function i(e, t, n, i) {
    let o = !1,
      l = !1,
      u = i ?? r.t0;
    return {
      reason: e,
      event: t ?? new Event("base-ui"),
      cancel() {
        o = !0;
      },
      allowPropagation() {
        l = !0;
      },
      get isCanceled() {
        return o;
      },
      get isPropagationAllowed() {
        return l;
      },
      trigger: n,
      ...u,
    };
  }
};
export default factory;
