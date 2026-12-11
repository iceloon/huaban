// Webpack 97880
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "isNavigatingToNewRootLayout", {
      enumerable: !0,
      get: function () {
        return function e(t, r) {
          let a = (t.prefetchHints & n.PrefetchHint.IsRootLayoutOrAbove) != 0,
            u = (r.prefetchHints & n.PrefetchHint.IsRootLayoutOrAbove) != 0;
          if (!a && !u) return !1;
          if (a !== u) return !0;
          let l = t.segment,
            o = r.segment;
          if (Array.isArray(l) && Array.isArray(o)) {
            if (l[0] !== o[0] || l[2] !== o[2]) return !0;
          } else if (l !== o) return !0;
          let i = r.slots,
            s = t.slots;
          if (null !== i)
            for (let [t, r] of i) {
              let n = s?.get(t);
              if (void 0 === n || e(n, r)) return !0;
            }
          return !1;
        };
      },
    }));
  let n = r(76731);
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
