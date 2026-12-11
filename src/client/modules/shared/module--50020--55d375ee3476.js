// Webpack 50020
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "normalizePathTrailingSlash", {
      enumerable: !0,
      get: function () {
        return u;
      },
    }));
  let n = r(90603),
    a = r(52697),
    u = (e) => {
      if (47 !== e.charCodeAt(0)) return e;
      let { pathname: t, query: r, hash: u } = (0, a.parsePath)(e);
      return `${(0, n.removeTrailingSlash)(t)}${r}${u}`;
    };
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
