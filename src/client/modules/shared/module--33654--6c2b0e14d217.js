// Webpack 33654
const factory = (e, t, n) => {
  n.d(t, { q: () => r });
  function r(e) {
    return null == e ? e : "current" in e ? e.current : e;
  }
};
export default factory;
