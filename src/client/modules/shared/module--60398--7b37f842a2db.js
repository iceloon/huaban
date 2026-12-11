// Webpack 60398
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "hasInterceptionRouteInCurrentTree", {
      enumerable: !0,
      get: function () {
        return function e([t, r]) {
          if (
            (Array.isArray(t) &&
              ("di(..)(..)" === t[2] ||
                "ci(..)(..)" === t[2] ||
                "di(.)" === t[2] ||
                "ci(.)" === t[2] ||
                "di(..)" === t[2] ||
                "ci(..)" === t[2] ||
                "di(...)" === t[2] ||
                "ci(...)" === t[2])) ||
            ("string" == typeof t && (0, n.isInterceptionRouteAppPath)(t))
          )
            return !0;
          if (r) {
            for (let t in r) if (e(r[t])) return !0;
          }
          return !1;
        };
      },
    }));
  let n = r(56469);
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
