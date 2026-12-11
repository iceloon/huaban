// Webpack 52431
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }), r(59643));
  let n = r(53887),
    a = r(2451);
  if ((0, n.getAssetToken)()) {
    let e = (0, n.getAssetTokenQuery)(),
      t = r.u;
    r.u = (...r) => (0, a.encodeURIPath)(t(...r)) + e;
    let u = r.k;
    r.k = (...t) => u(...t) + e;
    let l = r.miniCssF;
    r.miniCssF = (...t) => l(...t) + e;
  } else {
    let e = r.u;
    r.u = (...t) => (0, a.encodeURIPath)(e(...t));
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
