// Webpack 32025
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "createInitialRouterState", {
      enumerable: !0,
      get: function () {
        return d;
      },
    }));
  let n = r(29453),
    a = r(62496),
    u = r(95236),
    l = r(54522),
    o = r(12506),
    i = r(95134),
    s = r(80882),
    c = r(28796),
    f = r(68378);
  function d({
    navigatedAt: e,
    initialRSCPayload: t,
    initialFlightStreamForCache: r,
    location: p,
  }) {
    let { c: h, t: y, q: g, i: _, S: v, s: m, l: b, r: P, p: S, d: R } = t,
      E = h.join("/"),
      T = (0, u.transportNodeToFlightRouterState)(y.t, g),
      O = p ? (0, n.createHrefFromUrl)(p) : E,
      j = (0, i.createNavigationSeed)(
        e,
        null,
        y,
        null,
        !0,
        null,
        g,
        null,
        R ?? s.UnknownDynamicStaleTime,
      ),
      w = j.root,
      A = (0, l.createInitialRenderTreeForHydration)(e, w, j.dynamicStaleAt);
    return (
      null !== p &&
        ((0, f.discoverKnownRoute)(
          Date.now(),
          p.pathname,
          p.search,
          null,
          null,
          w,
          _,
          O,
          j.renderedSearch,
          v,
          !1,
        ),
        void 0 !== m
          ? void 0 !== b && null != r
            ? Promise.resolve(b)
                .then(async (e) => {
                  if (0 === e) return void r.cancel();
                  let t = await (0, c.decodeStageUntilBoundary)(r, e, void 0);
                  null !== t &&
                    (0, o.spawnStaticStageCacheWrite)(
                      Date.now(),
                      t,
                      !0,
                      null,
                      T,
                      g,
                      o.segmentCacheMap,
                    );
                })
                .catch(() => {})
            : ((0, o.spawnStaticStageCacheWrite)(
                Date.now(),
                { t: y, r: P, s: m },
                !1,
                null,
                T,
                g,
                o.segmentCacheMap,
              ),
              r?.cancel())
          : r?.cancel(),
        null != S &&
          (0, o.writeRuntimePrefetchStreamIntoCache)(Date.now(), S, T, g, o.segmentCacheMap).catch(
            () => {},
          )),
      {
        tree: A.tree.route,
        root: (0, o.createRootRouteTree)(A.tree.node, A.head.node),
        pushRef: { pendingPush: !1, mpaNavigation: !1, preserveCustomHistoryState: !0 },
        scrollRef: { scrollRef: null, forceScroll: !1, onlyHashChange: !1, hashFragment: null },
        canonicalUrl: O,
        renderedSearch: g,
        nextUrl: ((0, a.extractPathFromFlightRouterState)(T) || p?.pathname) ?? null,
        previousNextUrl: null,
        debugInfo: null,
      }
    );
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
