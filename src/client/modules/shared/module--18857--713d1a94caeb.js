// Webpack 18857
const factory = (e, t) => {
  function r(e, t) {
    let r = e || 75;
    return t?.qualities?.length
      ? t.qualities.reduce((e, t) => (Math.abs(t - r) < Math.abs(e - r) ? t : e), t.qualities[0])
      : r;
  }
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "findClosestQuality", {
      enumerable: !0,
      get: function () {
        return r;
      },
    }));
};
export default factory;
