// Webpack 42240
const factory = (e, t, n) => {
  n.d(t, { x: () => l });
  var r = n(12115),
    o = n(66652),
    u = n(23068);
  function l(e, t) {
    let n = r.useRef(e),
      l = (0, u.K)(t);
    (0, o.g)(() => {
      (n.current !== e && l(n.current), (n.current = e));
    }, [e, l]);
  }
};
export default factory;
