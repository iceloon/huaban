// Webpack 26452
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    createCacheKey: function () {
      return a;
    },
    splitPathnameIntoParts: function () {
      return u;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  function a(e, t) {
    let r = new URL(e);
    return { pathname: r.pathname, search: r.search, nextUrl: t };
  }
  function u(e) {
    let t = [],
      r = 0;
    for (let n = 0; n < e.length; n++)
      47 === e.charCodeAt(n) && (n > r && t.push(e.slice(r, n)), (r = n + 1));
    return (r < e.length && t.push(e.slice(r)), t);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
