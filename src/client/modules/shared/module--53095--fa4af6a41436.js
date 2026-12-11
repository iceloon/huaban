// Webpack 53095
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "useUntrackedPathname", {
      enumerable: !0,
      get: function () {
        return u;
      },
    }));
  let n = r(12115),
    a = r(37788);
  function u() {
    return (0, n.useContext)(a.PathnameContext);
  }
  (r(72051),
    ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
      void 0 === t.default.__esModule &&
      (Object.defineProperty(t.default, "__esModule", { value: !0 }),
      Object.assign(t.default, t),
      (e.exports = t.default)));
};
export default factory;
