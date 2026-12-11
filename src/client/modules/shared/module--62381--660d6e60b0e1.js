// Webpack 62381
const factory = (e, t, r) => {
  "use strict";
  function n(e) {
    return "string" == typeof e || "symbol" == typeof e
      ? e
      : Object.is(e?.valueOf?.(), -0)
        ? "-0"
        : String(e);
  }
  r.d(t, { f: () => n });
};
export default factory;
