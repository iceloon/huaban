// Webpack 12046
const factory = (e, t, n) => {
  n.d(t, { g: () => r });
  function r(...e) {
    return () => {
      for (let t = 0; t < e.length; t += 1) {
        let n = e[t];
        n && n();
      }
    };
  }
};
export default factory;
