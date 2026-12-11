// Webpack 63036
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    createHeadKey: function () {
      return l;
    },
    createSegmentKey: function () {
      return u.createRouterCacheKey;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(40899);
  function l(e) {
    let t = [e.value],
      r = e.parent;
    for (; null !== r; ) {
      let e = r.value;
      ("string" == typeof e && t.push(e), (r = r.parent));
    }
    return JSON.stringify(t);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
