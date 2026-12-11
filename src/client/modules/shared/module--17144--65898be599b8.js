// Webpack 17144
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    completeHardNavigation: function () {
      return b;
    },
    completeSoftNavigation: function () {
      return P;
    },
    completeTraverseNavigation: function () {
      return S;
    },
    navigate: function () {
      return g;
    },
    navigateToKnownRoute: function () {
      return _;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  r(76731);
  let u = r(28796),
    l = r(54522),
    o = r(29453),
    i = r(12506),
    s = r(68378),
    c = r(26452);
  (r(57705), r(77565), r(24972));
  let f = r(74616),
    d = r(62496),
    p = r(145),
    h = r(80882);
  r(77324);
  let y = r(95134);
  function g(e, t, r, n, a, u, l, o, s, f) {
    var d, p, y, g, v, b, P, S, R, E, T, O, j, w, A, C, M, x, N, I, F, L, D, U;
    let k, H, B, V, $, K;
    return (
      (d = e),
      (p = t),
      (y = r),
      (g = n),
      (v = a),
      (b = u),
      (P = l),
      (S = o),
      (R = s),
      (E = f),
      (T = i.segmentCacheMap),
      (k = Date.now()),
      (H = p.href),
      (B = (0, c.createCacheKey)(H, P)),
      null !== (V = (0, i.readRouteCacheEntry)(k, B)) && V.status === i.EntryStatus.Fulfilled
        ? ((O = k),
          (j = d),
          (w = p),
          (A = y),
          (C = g),
          (M = P),
          (x = v),
          (N = S),
          (I = R),
          (F = E),
          (L = V),
          (D = null),
          (U = T),
          ($ = L.canonicalUrl + w.hash),
          (K = {
            renderedSearch: L.renderedSearch,
            root: L.root,
            dynamicStaleAt: (0, h.computeDynamicStaleAt)(O, h.UnknownDynamicStaleTime),
            treeDivergedFromBase: !1,
          }),
          _(O, j, w, $, K, A, C, x, N, M, I, F, D, U, null, L, void 0))
        : m(k, d, p, y, g, P, v, b, S, R, E, null, T).catch(() => d)
    );
  }
  function _(e, t, r, n, a, u, o, i, s, c, f, d, p, h, y, g, _) {
    let v = { separateRefreshUrls: null, scrollRef: null },
      m = r.href === u.href,
      S = (0, l.startPPRNavigation)(e, u, o, i, a.root, s, a.dynamicStaleAt, m, v, h, !1);
    return null !== S
      ? (s !== l.FreshnessPolicy.Gesture &&
          (0, l.spawnDynamicRequests)(S, r, c, s, v, g, d, p, h, _),
        P(t, r, c, S, a.renderedSearch, n, d, f, v.scrollRef, y))
      : b(t, r, d);
  }
  let v = ["", {}, null, "refetch"];
  async function m(e, t, r, n, a, c, f, d, p, h, g, m, P) {
    let S;
    switch (p) {
      case l.FreshnessPolicy.Default:
      case l.FreshnessPolicy.HistoryTraversal:
      case l.FreshnessPolicy.Gesture:
        S = d;
        break;
      case l.FreshnessPolicy.Hydration:
      case l.FreshnessPolicy.RefreshAll:
      case l.FreshnessPolicy.HMRRefresh:
        S = v;
        break;
      default:
        S = d;
    }
    let R = (0, u.fetchServerResponse)(r, { flightRouterState: S, nextUrl: c }),
      E = await R;
    if ("string" == typeof E) return b(t, new URL(E, location.origin), g);
    let {
        transportData: T,
        canonicalUrl: O,
        renderedSearch: j,
        couldBeIntercepted: w,
        supportsPerSegmentPrefetching: A,
        dynamicStaleTime: C,
        isResponsePartial: M,
        staticStageResponse: x,
        runtimePrefetchStream: N,
        responseHeaders: I,
        debugInfo: F,
      } = E,
      L = (0, y.createNavigationSeed)(e, d, T, null, M, null, j, null, C);
    return (
      (0, s.discoverKnownRoute)(
        e,
        r.pathname,
        r.search,
        c,
        null,
        L.root,
        w,
        (0, o.createHrefFromUrl)(O, !1),
        L.renderedSearch,
        A,
        !1,
      ),
      null !== x && (0, i.spawnStaticStageCacheWrite)(e, x, M, I, d, j, P),
      null !== N && (0, i.writeRuntimePrefetchStreamIntoCache)(e, N, d, j, P).catch(() => {}),
      null !== E.revealAfter && (await E.revealAfter),
      _(e, t, r, (0, o.createHrefFromUrl)(O), L, n, a, f, p, c, h, g, m, P, F, null, void 0)
    );
  }
  function b(e, t, r) {
    return (0, p.isJavaScriptURLString)(t.href)
      ? (console.error("Next.js has blocked a javascript: URL as a security precaution."), e)
      : {
          canonicalUrl: t.origin === location.origin ? (0, o.createHrefFromUrl)(t) : t.href,
          pushRef: { pendingPush: "push" === r, mpaNavigation: !0, preserveCustomHistoryState: !1 },
          renderedSearch: e.renderedSearch,
          scrollRef: e.scrollRef,
          root: e.root,
          tree: e.tree,
          nextUrl: e.nextUrl,
          previousNextUrl: e.previousNextUrl,
          debugInfo: null,
        };
  }
  function P(e, t, r, n, a, u, l, o, s, c) {
    let p,
      h,
      y = n.tree.route,
      g = (0, d.computeChangedPath)(e.tree, y) || e.nextUrl,
      _ = new URL(e.canonicalUrl, t),
      v = t.pathname === _.pathname && t.search === _.search && t.hash !== _.hash;
    if (o === f.ScrollBehavior.NoScroll)
      (null !== s && (s.current = !1), (p = e.scrollRef.scrollRef), (h = !1));
    else if (v) {
      let t = e.scrollRef.scrollRef;
      (null !== t && (t.current = !1),
        null !== s && (s.current = !1),
        (p = { current: !0 }),
        (h = !0));
    } else {
      if (((p = s), null !== s)) {
        let t = e.scrollRef.scrollRef;
        null !== t && (t.current = !1);
      }
      h = !1;
    }
    return {
      canonicalUrl: u,
      renderedSearch: a,
      pushRef: { pendingPush: "push" === l, mpaNavigation: !1, preserveCustomHistoryState: !1 },
      scrollRef: {
        scrollRef: p,
        forceScroll: h,
        onlyHashChange: v,
        hashFragment:
          o !== f.ScrollBehavior.NoScroll && "" !== t.hash
            ? decodeURIComponent(t.hash.slice(1))
            : e.scrollRef.hashFragment,
      },
      root: (0, i.createRootRouteTree)(n.tree.node, n.head.node),
      tree: y,
      nextUrl: g,
      previousNextUrl: r,
      debugInfo: c,
    };
  }
  function S(e, t, r, n, a) {
    return {
      canonicalUrl: (0, o.createHrefFromUrl)(t),
      renderedSearch: r,
      pushRef: { pendingPush: !1, mpaNavigation: !1, preserveCustomHistoryState: !0 },
      scrollRef: e.scrollRef,
      root: (0, i.createRootRouteTree)(n.tree.node, n.head.node),
      tree: n.tree.route,
      nextUrl: a,
      previousNextUrl: null,
      debugInfo: null,
    };
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
