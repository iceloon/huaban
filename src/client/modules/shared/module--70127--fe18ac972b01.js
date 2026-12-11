// Webpack 70127
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "addBasePath", {
      enumerable: !0,
      get: function () {
        return u;
      },
    }));
  let n = r(29940),
    a = r(50020);
  function u(e, t) {
    return (0, a.normalizePathTrailingSlash)((0, n.addPathPrefix)(e, ""));
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
