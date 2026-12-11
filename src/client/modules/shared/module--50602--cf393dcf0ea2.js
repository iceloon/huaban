// Webpack 50602
const factory = (e, t, n) => {
  n.d(t, { q: () => o });
  var r = n(12115);
  function o({ controlled: e, default: t, name: n, state: u = "value" }) {
    let { current: l } = r.useRef(void 0 !== e),
      [a, i] = r.useState(t),
      s = r.useCallback((e) => {
        l || i(e);
      }, []);
    return [l && void 0 !== e ? e : a, s];
  }
};
export default factory;
