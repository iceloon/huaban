// Webpack 73729
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { n: () => i });
  let n = /^(?:0|[1-9]\d*)$/;
  function i(e, t = Number.MAX_SAFE_INTEGER) {
    switch (typeof e) {
      case "number":
        return Number.isInteger(e) && e >= 0 && e < t;
      case "symbol":
        return !1;
      case "string":
        return n.test(e);
    }
  }
};
export default factory;
