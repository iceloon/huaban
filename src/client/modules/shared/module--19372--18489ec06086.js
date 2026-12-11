// Webpack 19372
const factory = (e, t, r) => {
  "use strict";
  function s(e) {
    return (...t) => ({ hook: e, args: t });
  }
  r.d(t, { Z: () => s });
};
export default factory;
