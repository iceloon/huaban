// Webpack 4060
const factory = (e, t) => {
  "use strict";
  let r;
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "findSourceMapURL", {
      enumerable: !0,
      get: function () {
        return r;
      },
    }));
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
