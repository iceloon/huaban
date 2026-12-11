// Webpack 11132
const factory = (e, t, r) => {
  "use strict";
  function n(e, t) {
    return fetch(e, t);
  }
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "fetch", {
      enumerable: !0,
      get: function () {
        return n;
      },
    }),
    r(39197),
    ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
      void 0 === t.default.__esModule &&
      (Object.defineProperty(t.default, "__esModule", { value: !0 }),
      Object.assign(t.default, t),
      (e.exports = t.default)));
};
export default factory;
