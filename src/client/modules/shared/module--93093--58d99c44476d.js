// Webpack 93093
const factory = (e, t, n) => {
  n.d(t, { EW: () => l, RS: () => i, gR: () => o });
  var r = n(6791);
  function i(e) {
    let t = e.activeElement;
    for (; t?.shadowRoot?.activeElement != null; ) t = t.shadowRoot.activeElement;
    return t;
  }
  function o(e, t) {
    if (!e || !t) return !1;
    let n = t.getRootNode?.();
    if (e.contains(t)) return !0;
    if (n && (0, r.Ng)(n)) {
      let n = t;
      for (; n; ) {
        if (e === n) return !0;
        n = n.parentNode || n.host;
      }
    }
    return !1;
  }
  function l(e) {
    return "composedPath" in e ? (e.composedPath()[0] ?? e.target) : e.target;
  }
};
export default factory;
