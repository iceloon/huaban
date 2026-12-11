// Webpack 2522
const factory = (e, t) => {
  "use strict";
  let r, n;
  Object.defineProperty(t, "__esModule", { value: !0 });
  var a = {
    useDynamicRouteParams: function () {
      return r;
    },
    useDynamicSearchParams: function () {
      return n;
    },
  };
  for (var u in a) Object.defineProperty(t, u, { enumerable: !0, get: a[u] });
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
