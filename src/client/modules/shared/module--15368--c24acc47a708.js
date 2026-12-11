// Webpack 15368
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    DYNAMIC_STALETIME_MS: function () {
      return i;
    },
    STATIC_STALETIME_MS: function () {
      return s;
    },
    navigateReducer: function () {
      return c;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(17144),
    l = r(12506),
    o = r(54522),
    i = 1e3 * Number("0"),
    s = (0, l.getStaleTimeMs)(Number("300"));
  function c(e, t) {
    let { url: r, isExternalUrl: n, navigateType: a, scrollBehavior: l } = t;
    if (n || document.getElementById("__next-page-redirect"))
      return (0, u.completeHardNavigation)(e, r, a);
    let i = new URL(e.canonicalUrl, location.origin),
      s = e.renderedSearch;
    return (0, u.navigate)(e, r, i, s, e.root, e.tree, e.nextUrl, o.FreshnessPolicy.Default, l, a);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
