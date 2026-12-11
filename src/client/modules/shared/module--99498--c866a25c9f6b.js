// Webpack 99498
const factory = (e, t, r) => {
  "use strict";
  function n(e) {
    return Number.isFinite(e);
  }
  function i(e) {
    return "number" == typeof e && e > 0 && Number.isFinite(e);
  }
  r.d(t, { F: () => i, H: () => n });
};
export default factory;
