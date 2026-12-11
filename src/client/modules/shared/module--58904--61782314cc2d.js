// Webpack 58904
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "isNextRouterError", {
      enumerable: !0,
      get: function () {
        return u;
      },
    }));
  let n = r(87016),
    a = r(57080);
  function u(e) {
    return (0, a.isRedirectError)(e) || (0, n.isHTTPAccessFallbackError)(e);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
