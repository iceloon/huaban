// Webpack 92512
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    refreshDynamicData: function () {
      return p;
    },
    refreshReducer: function () {
      return d;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(74616),
    l = r(17144),
    o = r(95134),
    i = r(12506),
    s = r(60398),
    c = r(54522),
    f = r(80882);
  function d(e, t) {
    {
      let t = e.nextUrl,
        r = e.root;
      (0, i.invalidateSegmentCacheEntries)(t, r);
    }
    return p(e, c.FreshnessPolicy.RefreshAll, void 0);
  }
  function p(e, t, r) {
    (0, f.invalidateBfCache)();
    let n = e.nextUrl,
      a = (0, s.hasInterceptionRouteInCurrentTree)(e.tree) ? e.previousNextUrl || n : null,
      d = e.canonicalUrl,
      p = new URL(d, location.origin),
      h = e.renderedSearch,
      y = e.tree,
      g = u.ScrollBehavior.NoScroll,
      _ = (0, c.getCurrentNavigationLock)(),
      v = Date.now(),
      m = (0, o.createNavigationSeed)(
        v,
        y,
        null,
        null,
        !0,
        null,
        h,
        null,
        f.UnknownDynamicStaleTime,
      ),
      b = e.pushRef.pendingPush ? "push" : "replace";
    return (0, l.navigateToKnownRoute)(
      v,
      e,
      p,
      d,
      m,
      p,
      h,
      e.root,
      t,
      a,
      g,
      b,
      _,
      i.segmentCacheMap,
      null,
      null,
      r,
    );
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
