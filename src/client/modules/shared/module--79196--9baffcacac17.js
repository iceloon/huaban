// Webpack 79196
const factory = (t, e, i) => {
  i.d(e, { xQ: () => r });
  var n = i(12115),
    s = i(15131);
  function r(t = !0) {
    let e = (0, n.useContext)(s.t);
    if (null === e) return [!0, null];
    let { isPresent: i, onExitComplete: o, register: a } = e,
      l = (0, n.useId)();
    (0, n.useEffect)(() => {
      if (t) return a(l);
    }, [t]);
    let h = (0, n.useCallback)(() => t && o && o(l), [l, o, t]);
    return !i && o ? [!1, h] : [!0];
  }
};
export default factory;
