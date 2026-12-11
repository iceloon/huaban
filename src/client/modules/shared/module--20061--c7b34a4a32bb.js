// Webpack 20061
const factory = (e, t, n) => {
  n.d(t, { d: () => r });
  function r() {
    let e = new Map();
    return {
      emit(t, n) {
        e.get(t)?.forEach((e) => e(n));
      },
      on(t, n) {
        (e.has(t) || e.set(t, new Set()), e.get(t).add(n));
      },
      off(t, n) {
        e.get(t)?.delete(n);
      },
    };
  }
};
export default factory;
