// Webpack 14718
const factory = (e, t, n) => {
  n.d(t, { q: () => r });
  function r(e, t, n, r) {
    return (
      e.addEventListener(t, n, r),
      () => {
        e.removeEventListener(t, n, r);
      }
    );
  }
};
export default factory;
