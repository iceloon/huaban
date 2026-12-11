// Webpack 80882
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    UnknownDynamicStaleTime: function () {
      return o;
    },
    computeDynamicStaleAt: function () {
      return i;
    },
    invalidateBfCache: function () {
      return f;
    },
    readFromBFCache: function () {
      return h;
    },
    readFromBFCacheDuringRegularNavigation: function () {
      return y;
    },
    updateBFCacheEntryFromDynamicResponse: function () {
      return p;
    },
    writeToBFCache: function () {
      return d;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(15368),
    l = r(76849),
    o = -1;
  function i(e, t) {
    return t !== o ? e + 1e3 * t : e + u.DYNAMIC_STALETIME_MS;
  }
  let s = (0, l.createCacheMap)(),
    c = 0;
  function f() {
    c++;
  }
  function d(e, t, r, n) {
    let a = {
      rsc: r.rsc,
      prefetchRsc: r.prefetchRsc,
      varyParams: r.varyParams,
      bfcacheId: r.bfcacheId,
      ref: null,
      size: 100,
      navigatedAt: e,
      staleAt: n,
      version: c,
      status: l.EntryStatus.Fulfilled,
    };
    (0, l.setInCacheMap)(s, t, a, !1);
  }
  function p(e, t, r) {
    let n = (0, l.getFromCacheMap)(-1, c, s, e, !1, !1);
    null !== n && n.rsc === t.rsc && ((n.staleAt = r), (n.varyParams = t.varyParams));
  }
  function h(e) {
    return (0, l.getFromCacheMap)(-1, c, s, e, !1, !1);
  }
  function y(e, t) {
    return (0, l.getFromCacheMap)(e, c, s, t, !1, !1);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
