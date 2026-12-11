// Webpack 48512
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "hasBasePath", {
      enumerable: !0,
      get: function () {
        return a;
      },
    }));
  let n = r(63697);
  function a(e) {
    return (0, n.pathHasPrefix)(e, "");
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
