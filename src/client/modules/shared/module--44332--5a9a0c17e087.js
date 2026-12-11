// Webpack 44332
const factory = (e, t, r) => {
  r.d(t, { q: () => n });
  function n(e, t = Number.MIN_SAFE_INTEGER, r = Number.MAX_SAFE_INTEGER) {
    return Math.max(t, Math.min(e, r));
  }
};
export default factory;
