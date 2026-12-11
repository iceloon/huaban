// Webpack 11543
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "default", {
      enumerable: !0,
      get: function () {
        return i;
      },
    }));
  let n = r(73623),
    a = r(95155);
  r(12115);
  let u = n._(r(93350)),
    l = r(47600),
    o = (0, r(98080).isBot)(window.navigator.userAgent);
  function i({ children: e, errorComponent: t, errorStyles: r, errorScripts: n }) {
    return o
      ? (0, a.jsx)(u.default, { children: e })
      : (0, a.jsx)(l.ErrorBoundary, {
          errorComponent: t,
          errorStyles: r,
          errorScripts: n,
          children: e,
        });
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
