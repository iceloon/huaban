// Webpack 40899
const factory = (e, t) => {
  "use strict";
  function r(e) {
    return Array.isArray(e) ? `${e[0]}|${e[1]}|${e[2]}` : e;
  }
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "createRouterCacheKey", {
      enumerable: !0,
      get: function () {
        return r;
      },
    }),
    ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
      void 0 === t.default.__esModule &&
      (Object.defineProperty(t.default, "__esModule", { value: !0 }),
      Object.assign(t.default, t),
      (e.exports = t.default)));
};
export default factory;
