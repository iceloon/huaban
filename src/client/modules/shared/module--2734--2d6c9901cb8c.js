// Webpack 2734
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { A: () => i });
  let n = /\.|(\[(?:[^[\]]*|(["'])(?:(?!\2)[^\\]|\\.)*?\2)\])/;
  function i(e) {
    switch (typeof e) {
      case "number":
      case "symbol":
      default:
        return !1;
      case "string":
        if ("" === e || e.startsWith(".") || e.endsWith(".")) return !1;
        return n.test(e);
    }
  }
};
export default factory;
