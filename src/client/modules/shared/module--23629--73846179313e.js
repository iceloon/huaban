// Webpack 23629
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "restoreReducer", {
      enumerable: !0,
      get: function () {
        return s;
      },
    }));
  let n = r(62496),
    a = r(54522),
    u = r(17144),
    l = r(95134),
    o = r(12506),
    i = r(80882);
  function s(e, t) {
    let r,
      s,
      c = t.historyState;
    c ? ((r = c.tree), (s = c.renderedSearch)) : ((r = e.tree), (s = e.renderedSearch));
    let f = new URL(e.canonicalUrl, location.origin),
      d = t.url,
      p = (0, n.extractPathFromFlightRouterState)(r) ?? d.pathname,
      h = Date.now(),
      y = { separateRefreshUrls: null, scrollRef: null },
      g = (0, l.createNavigationSeed)(
        h,
        r,
        null,
        null,
        !0,
        null,
        s,
        null,
        i.UnknownDynamicStaleTime,
      ),
      _ = (0, a.startPPRNavigation)(
        h,
        f,
        e.renderedSearch,
        e.root,
        g.root,
        a.FreshnessPolicy.HistoryTraversal,
        g.dynamicStaleAt,
        !1,
        y,
        o.segmentCacheMap,
        !1,
      );
    return null === _
      ? (0, u.completeHardNavigation)(e, d, "replace")
      : ((0, a.spawnDynamicRequests)(
          _,
          d,
          p,
          a.FreshnessPolicy.HistoryTraversal,
          y,
          null,
          "replace",
          null,
          o.segmentCacheMap,
          void 0,
        ),
        (0, a.resetNavigationLockToPending)(),
        (0, u.completeTraverseNavigation)(e, d, s, _, p));
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
