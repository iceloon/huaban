// Webpack 12506
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    EntryStatus: function () {
      return y.EntryStatus;
    },
    MetadataOnlyRequestTree: function () {
      return M;
    },
    attemptToFulfillDynamicSegmentFromBFCache: function () {
      return er;
    },
    attemptToUpgradeSegmentFromBFCache: function () {
      return en;
    },
    bufferPrefetchResponseBody: function () {
      return eO;
    },
    canNewFetchStrategyProvideMoreContent: function () {
      return ej;
    },
    convertFlightRouterStateToRouteTree: function () {
      return ep;
    },
    convertRootFlightRouterStateToRouteTree: function () {
      return ed;
    },
    convertRouteTreeToFlightRouterState: function () {
      return function e(t) {
        let r = {},
          n = t.slots;
        if (null !== n) for (let [t, a] of n) r[t] = e(a);
        let a = [t.segment, r, null, null];
        return (0 !== t.prefetchHints && (a[4] = t.prefetchHints), a);
      };
    },
    createDetachedSegmentCacheEntry: function () {
      return ee;
    },
    createMetadataRouteTree: function () {
      return el;
    },
    createRootRouteTree: function () {
      return A;
    },
    deprecated_requestOptimisticRouteCacheEntry: function () {
      return Y;
    },
    doesRouteStructureMatch: function () {
      return C;
    },
    fetchRouteOnCacheMiss: function () {
      return eh;
    },
    fetchSegmentPrefetchesUsingRuntimeRequest: function () {
      return em;
    },
    fetchSegmentPrefetchesUsingStaticRequest: function () {
      return ey;
    },
    fulfillRouteCacheEntry: function () {
      return ei;
    },
    getCurrentRouteCacheVersion: function () {
      return D;
    },
    getCurrentSegmentCacheVersion: function () {
      return U;
    },
    getHeadRequestKey: function () {
      return eu;
    },
    getStaleTimeMs: function () {
      return j;
    },
    invalidateEntirePrefetchCache: function () {
      return k;
    },
    invalidateRouteCacheEntries: function () {
      return H;
    },
    invalidateSegmentCacheEntries: function () {
      return B;
    },
    overwriteRevalidatingSegmentCacheEntry: function () {
      return Q;
    },
    pingInvalidationListeners: function () {
      return V;
    },
    readOrCreateRevalidatingSegmentEntry: function () {
      return z;
    },
    readOrCreateRouteCacheEntry: function () {
      return X;
    },
    readOrCreateSegmentCacheEntry: function () {
      return W;
    },
    readRouteCacheEntry: function () {
      return $;
    },
    readSegmentCacheEntryForNavigation: function () {
      return K;
    },
    rebaseInactiveRouteTree: function () {
      return function e(t) {
        let r = null;
        if (null !== t.slots) for (let [n, a] of ((r = new Map()), t.slots)) r.set(n, e(a));
        return {
          requestKey: t.requestKey,
          segment: t.segment,
          varyPath: t.varyPath,
          shellVaryPath: t.shellVaryPath,
          refreshState: t.refreshState,
          data: null,
          slots: r,
          prefetchHints: t.prefetchHints,
        };
      };
    },
    resolveStaleAt: function () {
      return ew;
    },
    segmentCacheMap: function () {
      return N;
    },
    spawnStaticStageCacheWrite: function () {
      return eA;
    },
    stripIsPartialByte: function () {
      return eM;
    },
    upgradeToPendingSegment: function () {
      return et;
    },
    upsertSegmentEntry: function () {
      return Z;
    },
    waitForSegmentCacheEntry: function () {
      return q;
    },
    writeRouteIntoCache: function () {
      return es;
    },
    writeRuntimePrefetchStreamIntoCache: function () {
      return eC;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(76731),
    l = r(28854),
    o = r(95236),
    i = r(15563),
    s = r(28796),
    c = (r(11132), r(57705)),
    f = r(79620),
    d = r(29453),
    p = r(26452),
    h = r(84536),
    y = r(76849),
    g = r(63534),
    _ = r(4103),
    v = r(15368),
    m = r(24972),
    b = r(77565),
    P = r(4542),
    S = r(80882),
    R = r(68378),
    E = r(95134),
    T = r(97797),
    O = r(7103);
  function j(e) {
    return 1e3 * Math.max(e, 30);
  }
  function w(e) {
    return Date.now() + 1e4;
  }
  function A(e, t) {
    return { tree: e, head: t };
  }
  function C(e, t) {
    return (
      e.requestKey === t.requestKey &&
      (t.requestKey !== g.ROOT_SEGMENT_REQUEST_KEY || e.segment === t.segment)
    );
  }
  let M = ["", {}, null, "metadata-only"],
    x = (0, y.createCacheMap)(),
    N = (0, y.createCacheMap)(),
    I = null,
    F = 0,
    L = 0;
  function D() {
    return F;
  }
  function U() {
    return L;
  }
  function k(e, t) {
    (F++, L++, (0, m.pingVisibleLinks)(e, t), V(e, t));
  }
  function H(e, t) {
    (F++, (0, m.pingVisibleLinks)(e, t), V(e, t));
  }
  function B(e, t) {
    (L++, (0, m.pingVisibleLinks)(e, t), V(e, t));
  }
  function V(e, t) {
    if (null !== I) {
      let r = I;
      for (let n of ((I = null), r))
        (0, c.isPrefetchTaskDirty)(n, e, t) &&
          (function (e) {
            let t = e.onInvalidate;
            if (null !== t) {
              e.onInvalidate = null;
              try {
                t();
              } catch (e) {
                "function" == typeof reportError ? reportError(e) : console.error(e);
              }
            }
          })(n);
    }
  }
  function $(e, t) {
    let r = (0, f.getRouteVaryPath)(t.pathname, t.search, t.nextUrl),
      n = (0, y.getFromCacheMap)(e, F, x, r, !1, !1);
    return null !== n ? n : (0, R.matchKnownRoute)(e, t.pathname, t.search);
  }
  function K(e, t, r, n = !1) {
    let a = (0, y.getFromCacheMap)(e, L, t, r, !1, !0);
    return null !== a ? a : (0, y.getFromCacheMap)(e, L, t, r, !1, !1);
  }
  function q(e) {
    let t = e.promise;
    return (null === t && (t = e.promise = (0, P.createPromiseWithResolvers)()), t.promise);
  }
  function G() {
    return {
      canonicalUrl: null,
      status: y.EntryStatus.Empty,
      blockedTasks: null,
      root: null,
      couldBeIntercepted: !0,
      supportsPerSegmentPrefetching: !1,
      predictedFrom: null,
      renderedSearch: null,
      ref: null,
      size: 0,
      staleAt: 1 / 0,
      version: F,
    };
  }
  function X(e, t, r) {
    null !== t.onInvalidate && (null === I ? (I = new Set([t])) : I.add(t));
    let n = $(e, r);
    if (null !== n) return n;
    let a = G(),
      u = (0, f.getRouteVaryPath)(r.pathname, r.search, r.nextUrl);
    return ((0, y.setInCacheMap)(x, u, a, !1), a);
  }
  function Y(e, t, r) {
    let n = t.search;
    if ("" === n) return null;
    let a = new URL(t);
    a.search = "";
    let u = $(e, (0, p.createCacheKey)(a.href, r));
    if (null === u || u.status !== y.EntryStatus.Fulfilled) return null;
    let l = new URL(u.canonicalUrl, t.origin),
      o = "" !== l.search ? l.search : n,
      i = "" !== u.renderedSearch ? u.renderedSearch : (0, h.normalizeRenderedSearch)(n),
      s = new URL(u.canonicalUrl, location.origin);
    s.search = o;
    let c = (0, d.createHrefFromUrl)(s),
      g = (function e(t, r) {
        let n = null,
          a = t.slots;
        if (null !== a) for (let [t, u] of ((n = new Map()), a)) n.set(t, e(u, r));
        return {
          requestKey: t.requestKey,
          segment: t.segment,
          shellVaryPath: t.shellVaryPath,
          refreshState: t.refreshState,
          data: null,
          varyPath: (0, f.cloneVaryPathWithNewSearchParams)(t.varyPath, r),
          slots: n,
          prefetchHints: t.prefetchHints,
        };
      })(u.root.tree, i),
      _ = u.root.head,
      v = el((0, f.cloneVaryPathWithNewSearchParams)(_.varyPath, i), _.prefetchHints, null);
    return {
      canonicalUrl: c,
      status: y.EntryStatus.Fulfilled,
      blockedTasks: null,
      root: A(g, v),
      couldBeIntercepted: u.couldBeIntercepted,
      supportsPerSegmentPrefetching: u.supportsPerSegmentPrefetching,
      predictedFrom: null,
      renderedSearch: i,
      ref: null,
      size: 0,
      staleAt: u.staleAt,
      version: u.version,
    };
  }
  function W(e, t, r, n) {
    var a, u, l, o;
    let i,
      s,
      c = (0, y.getFromCacheMap)(e, L, t, n.varyPath, !1, !1);
    return null !== c
      ? c
      : ((a = e),
        (u = t),
        (l = r),
        (o = n),
        (i = (0, f.getSegmentVaryPathForRequest)(l, o)),
        (s = ee(a)),
        (0, y.setInCacheMap)(u, i, s, !1),
        s);
  }
  function z(e, t, r, n) {
    var a;
    let u = ((a = n.varyPath), (0, y.getFromCacheMap)(e, L, t, a, !0, !1));
    if (null !== u) return u;
    let l = (0, f.getSegmentVaryPathForRequest)(r, n),
      o = ee(e);
    return ((0, y.setInCacheMap)(t, l, o, !0), o);
  }
  function Q(e, t, r, n) {
    let a = (0, f.getSegmentVaryPathForRequest)(r, n),
      u = ee(e);
    return ((0, y.setInCacheMap)(t, a, u, !0), u);
  }
  function J(e, t) {
    var r;
    return (
      e.status !== y.EntryStatus.Empty &&
      ((t.fetchStrategy !== e.fetchStrategy && ((r = e.fetchStrategy), !(r < t.fetchStrategy))) ||
        (!e.isPartial && t.isPartial))
    );
  }
  function Z(e, t, r, n, a) {
    if ((0, y.isValueExpired)(e, L, n)) return null;
    let u = (0, y.getFromCacheMap)(e, L, t, r, !1, !1);
    if (null !== u) {
      if (J(u, n)) return null;
      (u.status === y.EntryStatus.Empty || u.status === y.EntryStatus.Pending) && ea(u);
    }
    return (
      (0, y.setInCacheMap)(t, r, n, !1),
      null !== a &&
        (function (e, t, r, n) {
          for (let a = 0; a < 32; a++) {
            let a = (0, y.getFromCacheMap)(e, L, t, r, !1, !1);
            if (null === a || a === n || a.status === y.EntryStatus.Pending || J(a, n)) return;
            (ea(a), (0, y.deleteFromCacheMap)(a));
          }
        })(e, t, a, n),
      n
    );
  }
  function ee(e) {
    return {
      status: y.EntryStatus.Empty,
      blockedTasks: null,
      fetchStrategy: b.FetchStrategy.PPR,
      rsc: null,
      isPartial: !0,
      isUpgradeableISRFallback: !1,
      promise: null,
      ref: null,
      size: 0,
      staleAt: e + 3e4,
      version: 0,
    };
  }
  function et(e, t) {
    return (
      (e.status = y.EntryStatus.Pending),
      (e.fetchStrategy = t),
      t === b.FetchStrategy.Full && (e.isPartial = !1),
      (e.version = L),
      e
    );
  }
  function er(e, t, r) {
    let n = r.varyPath,
      a = (0, S.readFromBFCache)(n);
    if (null !== a) {
      let r = a.navigatedAt + v.STATIC_STALETIME_MS;
      return e > r
        ? null
        : ec(et(t, b.FetchStrategy.Full), a.rsc, r, !1, a.varyParams, !1, b.FetchStrategy.Full);
    }
    return null;
  }
  function en(e, t, r) {
    let n = r.varyPath,
      a = (0, S.readFromBFCache)(n);
    if (null !== a) {
      let n = a.navigatedAt + v.STATIC_STALETIME_MS;
      if (e > n) return null;
      let u = ec(
          et(ee(e), b.FetchStrategy.Full),
          a.rsc,
          n,
          !1,
          a.varyParams,
          !1,
          b.FetchStrategy.Full,
        ),
        l = Z(e, t, (0, f.getSegmentVaryPathForRequest)(b.FetchStrategy.Full, r), u, r.varyPath);
      if (null !== l && l.status === y.EntryStatus.Fulfilled) return l;
    }
    return null;
  }
  function ea(e) {
    let t = e.blockedTasks;
    if (null !== t) {
      for (let e of t) (0, c.pingPrefetchTask)(e);
      e.blockedTasks = null;
    }
  }
  function eu(e) {
    return e + g.HEAD_REQUEST_KEY;
  }
  function el(e, t, r) {
    return {
      requestKey: e.value,
      segment: g.HEAD_REQUEST_KEY,
      shellVaryPath: (0, f.getShellSegmentVaryPath)(e),
      refreshState: null,
      data: r,
      varyPath: e,
      slots: null,
      prefetchHints: t & u.StaticAttemptHints,
    };
  }
  function eo(e) {
    let t = null,
      r = e.slots;
    if (null !== r)
      for (let [e, n] of r) {
        let a = eo(n);
        (a !== n && null === t && (t = new Map(r)), null !== t && t.set(e, a));
      }
    if (null === e.data && null === t) return e;
    let n = t ?? r;
    return {
      requestKey: e.requestKey,
      segment: e.segment,
      shellVaryPath: e.shellVaryPath,
      refreshState: e.refreshState,
      data: null,
      varyPath: e.varyPath,
      slots: n,
      prefetchHints: e.prefetchHints,
    };
  }
  function ei(e, t, r, n, a, l, o) {
    let i = r.tree;
    return (
      (t.status = y.EntryStatus.Fulfilled),
      (t.root = A(eo(i), eo(r.head))),
      i.prefetchHints & u.PrefetchHint.InliningHintsStale
        ? (t.staleAt = -1)
        : (t.staleAt = e + v.STATIC_STALETIME_MS),
      (t.couldBeIntercepted = n),
      (t.canonicalUrl = a),
      (t.renderedSearch = l),
      (t.supportsPerSegmentPrefetching = o),
      ea(t),
      t
    );
  }
  function es(e, t, r, n, a, u, l, o, i) {
    let s = ei(e, G(), a, u, l, o, i),
      c = (0, f.getFulfilledRouteVaryPath)(t, r, n, u);
    return ((0, y.setInCacheMap)(x, c, s, !1), s);
  }
  function ec(e, t, r, n, a, u, l) {
    return (
      (e.status = y.EntryStatus.Fulfilled),
      (e.rsc = t),
      (e.staleAt = r),
      (e.isPartial = n),
      (e.varyParams = a),
      (e.isUpgradeableISRFallback = u),
      (e.fetchStrategy = l),
      null !== e.promise && (e.promise.resolve(e), (e.promise = null)),
      ea(e),
      e
    );
  }
  function ef(e, t) {
    ((e.status = y.EntryStatus.Rejected), (e.staleAt = t), ea(e));
  }
  function ed(e, t, r) {
    return ep(e, g.ROOT_SEGMENT_REQUEST_KEY, null, t, r);
  }
  function ep(e, t, r, n, a) {
    let l = e[0],
      o = ((e[4] ?? 0) & u.PrefetchHint.IsRootLayoutOrAbove) != 0,
      i = e[2] ?? null,
      s = null !== i ? { canonicalUrl: i[0], renderedSearch: i[1] } : null,
      c = null !== s ? s.renderedSearch : n,
      d = (0, E.createRouteTreeNode)(l, o, t, r, c, s, a),
      p = (0, f.getPartialVaryPath)(d.varyPath),
      h = null,
      y = e[1];
    for (let e in y) {
      let r = y[e],
        n = r[0],
        u = (0, g.createSegmentRequestKeyPart)(n),
        l = ep(r, (0, g.appendSegmentRequestKeyPart)(t, e, u), p, c, a);
      (null === h && (h = new Map()), h.set(e, l));
    }
    return ((d.slots = h), (d.prefetchHints = e[4] ?? 0), d);
  }
  async function eh(e, t) {
    let r = t.pathname,
      n = t.search,
      a = t.nextUrl,
      u = {
        [i.RSC_HEADER]: "1",
        [i.NEXT_ROUTER_PREFETCH_HEADER]: "1",
        [i.NEXT_ROUTER_SEGMENT_PREFETCH_HEADER]: "/_tree",
      };
    null !== a && (u[i.NEXT_URL] = a);
    try {
      let t,
        l,
        o = new URL(r + n, location.origin);
      if (
        ((t = await eE(o, u)),
        (l = null !== t && t.redirected ? new URL(t.url) : o),
        !t || !t.ok || !t.body)
      )
        return (ef(e, Date.now() + 1e4), null);
      let c = (0, d.createHrefFromUrl)(l),
        p = t.headers.get("vary"),
        g = null !== p && p.includes(i.NEXT_URL),
        _ = (0, P.createPromiseWithResolvers)(),
        v = eT(t),
        m = await eO(t.body);
      (_.resolve(), (0, y.setSizeInCacheMap)(e, m.byteLength));
      let b = await (0, s.decodeBufferedStage)(m, u);
      if ((t.headers.get(O.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? b.b) !== (0, T.getNavigationBuildId)())
        return (ef(e, Date.now() + 1e4), null);
      let S = b.t;
      if (void 0 === S || void 0 !== b.n) return (ef(e, Date.now() + 1e4), null);
      let j = (0, h.getRenderedPathname)(t),
        w = (0, h.getRenderedSearch)(t),
        A = { metadataVaryPath: null, treeDivergedFromBase: !1 },
        C = (0, E.decodeTransportTreeIntoRouteTree)(S.t, null, null, !0, j, w, A),
        M = A.metadataVaryPath;
      if (null === M) return (ef(e, Date.now() + 1e4), null);
      if (
        ((0, R.discoverKnownRoute)(
          Date.now(),
          r,
          n,
          a,
          e,
          { tree: C, head: el(M, C.prefetchHints, null) },
          g,
          c,
          w,
          v,
          !1,
        ),
        !g)
      ) {
        let t = (0, f.getFulfilledRouteVaryPath)(r, n, a, g);
        (0, y.setInCacheMap)(x, t, e, !1);
      }
      return { value: null, closed: _.promise };
    } catch (t) {
      return (ef(e, w(t)), null);
    }
  }
  async function ey(e, t, r, n, a, u) {
    let l;
    try {
      l = await eg(e, t, r, n, a, u, !1);
    } catch (e) {
      return (eb(a, w(e)), null);
    }
    return null === l
      ? (eb(a, Date.now() + 1e4), null)
      : { value: null, closed: Promise.resolve() };
  }
  async function eg(e, t, r, n, a, u, l) {
    let c,
      f,
      d = new URL(t.canonicalUrl, location.origin),
      p = r.nextUrl;
    c =
      n.segment === g.HEAD_REQUEST_KEY
        ? g.HEAD_REQUEST_KEY
        : n.requestKey === g.ROOT_SEGMENT_REQUEST_KEY
          ? "/_index"
          : n.requestKey;
    let _ = {
      [i.RSC_HEADER]: "1",
      [i.NEXT_ROUTER_PREFETCH_HEADER]: "1",
      [i.NEXT_ROUTER_SEGMENT_PREFETCH_HEADER]: c,
    };
    null !== p && (_[i.NEXT_URL] = p);
    let m = await eE(d, _);
    if (!m || !m.ok || !eT(m) || !m.body) return null;
    let b = await eO(m.body),
      P = await (0, s.decodeBufferedStage)(b, _);
    if (
      void 0 === P.t ||
      (m.headers.get(O.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? P.b) !== (0, T.getNavigationBuildId)()
    )
      return null;
    let S = !0 === P.f;
    if (S) {
      if (l) return !0;
      e.fallbackRetryStatus !== y.EntryStatus.Empty ||
        e.isCanceled ||
        ((e.fallbackRetryStatus = y.EntryStatus.Pending), ev(e, t, r, n, a, u));
    }
    let R = void 0 !== P.a ? (0, o.readFulfilledValue)(P.a, 0) : 0;
    if (null === R) f = P;
    else if (0 === R) f = null;
    else
      try {
        f = await (0, s.decodeBufferedStage)(b.subarray(0, R), _);
      } catch {
        f = null;
      }
    let E = (0, h.getRenderedPathname)(m),
      j = Date.now(),
      w = t.root.head.varyPath;
    return (
      eP(
        j,
        u,
        P,
        f,
        null,
        null,
        E,
        t.renderedSearch,
        void 0,
        j + v.STATIC_STALETIME_MS,
        !0,
        w,
        a,
        b.byteLength,
        e.segmentCacheMap,
      ),
      S
    );
  }
  function e_(e, t) {
    if (void 0 === t) return e + v.STATIC_STALETIME_MS;
    let r = (0, E.readFulfilledStaleTimeSeconds)(t);
    return null === r ? e + v.STATIC_STALETIME_MS : e + j(r);
  }
  async function ev(e, t, r, n, a, u) {
    for (let l = 0; l < 3; l++) {
      let l;
      if ((await new Promise((e) => setTimeout(e, 2e3)), e.isCanceled)) break;
      try {
        l = await eg(e, t, r, n, a, u, !0);
      } catch {
        break;
      }
      if (e.isCanceled) break;
      if (null !== l && !l) {
        ((e.fallbackRetryStatus = y.EntryStatus.Fulfilled), (0, c.pingPrefetchTask)(e));
        return;
      }
    }
    e.fallbackRetryStatus = y.EntryStatus.Rejected;
  }
  async function em(e, t, r, n, a) {
    let u,
      l,
      o = e.key,
      c = new URL(t.canonicalUrl, location.origin),
      f = o.nextUrl;
    1 === a.size && a.has(t.root.head.requestKey)
      ? ((u = M), (l = null))
      : ((u = n), (l = t.predictedFrom));
    let d = {
      [i.RSC_HEADER]: "1",
      [i.NEXT_ROUTER_STATE_TREE_HEADER]: (0, _.prepareFlightRouterStateForRequest)(u),
    };
    switch ((null !== f && (d[i.NEXT_URL] = f), r)) {
      case b.FetchStrategy.Full:
        break;
      case b.FetchStrategy.PPRRuntime:
        d[i.NEXT_ROUTER_PREFETCH_HEADER] = "2";
        break;
      case b.FetchStrategy.RuntimeShell:
        d[i.NEXT_ROUTER_PREFETCH_HEADER] = "3";
        break;
      case b.FetchStrategy.LoadingBoundary:
        d[i.NEXT_ROUTER_PREFETCH_HEADER] = "1";
    }
    try {
      let n,
        o = await eE(c, d);
      if (!o || !o.ok || !o.body) return (eb(a, Date.now() + 1e4), null);
      let i = (0, h.getRenderedSearch)(o);
      if (i !== t.renderedSearch) return (eb(a, Date.now() + 1e4), null);
      let f = (0, P.createPromiseWithResolvers)(),
        _ = null,
        m = null;
      if (r === b.FetchStrategy.Full) {
        var p, g, v;
        let e,
          t,
          r =
            ((p = o.body),
            (g = f.resolve),
            (v = function (e) {
              if (null === _) return;
              let t = e / _.length;
              for (let e of _) (0, y.setSizeInCacheMap)(e, t);
            }),
            (e = 0),
            (t = p.getReader()),
            new ReadableStream({
              async pull(r) {
                for (;;) {
                  let { done: n, value: a } = await t.read();
                  if (!n) {
                    (r.enqueue(a), v((e += a.byteLength)));
                    continue;
                  }
                  (r.close(), g());
                  return;
                }
              },
            }));
        n = (0, s.createFromNextReadableStream)(r, d, { allowPartialStream: !0 });
      } else {
        let e = await eO(o.body);
        (f.resolve(), (m = e.byteLength), (n = (0, s.decodeBufferedStage)(e, d)));
      }
      let [S, R] = await Promise.all([n, o.cacheData]),
        E = Date.now(),
        T = await ew(E, S.s, o),
        j = o.headers.get(O.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? S.b,
        w = null !== R ? await (0, s.resolveShellStageResponse)(R, S, d) : null,
        A =
          (r === b.FetchStrategy.PPRRuntime || r === b.FetchStrategy.RuntimeShell) &&
          (R?.isResponsePartial ?? !1);
      return (
        (_ = eP(E, r, S, w, u, l, null, i, j, T, A, null, a, m, e.segmentCacheMap)),
        { value: null, closed: f.promise }
      );
    } catch (e) {
      return (eb(a, w(e)), null);
    }
  }
  function eb(e, t) {
    for (let r of e.values())
      r.status === y.EntryStatus.Pending &&
        ((r.status = y.EntryStatus.Rejected),
        (r.staleAt = t),
        null !== r.promise && (r.promise.resolve(null), (r.promise = null)),
        ea(r));
  }
  function eP(e, t, r, n, a, u, l, o, i, s, c, f, d, p, h) {
    let g;
    if (null === n || t === b.FetchStrategy.LoadingBoundary) {
      if (t === b.FetchStrategy.StaticShell)
        return (
          eS(e, b.FetchStrategy.PPR, r, a, u, l, o, i, s, c, f, null, null, h),
          null !== d && eb(d, e + 1e4),
          null
        );
      g = eS(e, t, r, a, u, l, o, i, s, c, f, d, null, h);
    } else if (n === r) {
      let n;
      switch (t) {
        case b.FetchStrategy.StaticShell:
          n = b.FetchStrategy.PPR;
          break;
        case b.FetchStrategy.RuntimeShell:
          n = b.FetchStrategy.PPRRuntime;
          break;
        case b.FetchStrategy.PPR:
        case b.FetchStrategy.PPRRuntime:
        case b.FetchStrategy.Full:
          n = null;
      }
      g = eS(e, t, r, a, u, l, o, i, s, c, f, d, n, h);
    } else {
      let p, y;
      switch (t) {
        case b.FetchStrategy.StaticShell:
        case b.FetchStrategy.PPR:
          ((p = b.FetchStrategy.PPR), (y = b.FetchStrategy.StaticShell));
          break;
        case b.FetchStrategy.RuntimeShell:
        case b.FetchStrategy.PPRRuntime:
          ((p = b.FetchStrategy.PPRRuntime), (y = b.FetchStrategy.RuntimeShell));
          break;
        case b.FetchStrategy.Full:
          ((p = b.FetchStrategy.Full), (y = b.FetchStrategy.StaticShell));
      }
      let _ = t === b.FetchStrategy.StaticShell || t === b.FetchStrategy.RuntimeShell,
        v = eS(e, p, r, a, u, l, o, i, s, c, f, _ ? null : d, null, h),
        m = eS(e, y, n, a, u, l, o, i, e_(e, n.s), !0, f, _ ? d : null, null, h);
      g = _ ? m : v;
    }
    if (null !== p && null !== g && g.length > 0) {
      let e = p / g.length;
      for (let t of g) (0, y.setSizeInCacheMap)(t, e);
    }
    return g;
  }
  function eS(e, t, r, n, a, l, i, s, c, f, d, p, h, y) {
    if (s && s !== (0, T.getNavigationBuildId)()) return (null !== p && eb(p, e + 1e4), null);
    let g = r.t;
    if (void 0 === g) return (null !== p && eb(p, e + 1e4), null);
    let _ = (0, E.createNavigationSeed)(
        e,
        n,
        g,
        r.r ?? null,
        f,
        l,
        i,
        d,
        S.UnknownDynamicStaleTime,
      ),
      v = (_.root.tree.prefetchHints & u.PrefetchHint.SubtreeHasPartialPrefetching) != 0,
      m = null !== a && _.treeDivergedFromBase;
    m && (a.hasDynamicRewrite = !0);
    let P = !0 === r.f,
      R = void 0 !== r.u ? (0, o.readFulfilledValue)(r.u, !1, !0) : null,
      O = _.root.tree,
      w = [];
    !(function e(t, r, n, a, u, l, o, i, s, c, f) {
      let d = a.data;
      if (null !== d && null !== d.rsc) {
        let e = null !== d.staleTimeSeconds ? t + j(d.staleTimeSeconds) : u,
          p = eR(t, r, n, d.rsc, d.isPartial, e, d.varyParams, a, l, o, i, s, c);
        null !== p && f.push(p);
      }
      let p = a.slots;
      if (null !== p) for (let a of p.values()) e(t, r, n, a, u, l, o, i, s, c, f);
    })(e, y, t, O, c, p, h, P, v, R, w);
    let A = _.root.head,
      C = A.data;
    if (null !== C && null !== C.rsc) {
      let r = null !== C.staleTimeSeconds ? e + j(C.staleTimeSeconds) : c,
        n = eR(
          e,
          y,
          t === b.FetchStrategy.LoadingBoundary ? b.FetchStrategy.Full : t,
          C.rsc,
          C.isPartial,
          r,
          C.varyParams,
          A,
          p,
          h,
          P,
          v,
          R,
        );
      null !== n && w.push(n);
    }
    return (null !== p && eb(p, m ? -1 : e + 1e4), w.length > 0 ? w : null);
  }
  function eR(e, t, r, n, a, u, o, i, s, c, d, p, h) {
    let g, _, v;
    if (null === h) g = c ?? r;
    else if (h && a) g = c ?? r;
    else {
      let e = c ?? r;
      g = p
        ? e === b.FetchStrategy.StaticShell
          ? b.FetchStrategy.RuntimeShell
          : e === b.FetchStrategy.PPR
            ? b.FetchStrategy.PPRRuntime
            : e
        : e;
    }
    let m = c ?? r,
      P = null,
      S = null;
    if (m !== b.FetchStrategy.Full && null !== o) {
      let e = (0, l.readVaryParams)(o);
      null !== e &&
        (m === b.FetchStrategy.RuntimeShell && e.has(l.SEARCH_PARAMS_VARY_ID)
          ? ((e = new Set(e)).delete(l.SEARCH_PARAMS_VARY_ID), (S = (0, l.createVaryParams)(e)))
          : (S = o),
        (P = (0, f.getFulfilledSegmentVaryPath)(i.varyPath, e)));
    }
    let R =
        null !== P
          ? P
          : m !== b.FetchStrategy.Full
            ? (0, f.getSegmentVaryPathForRequest)(m, i)
            : null,
      E = null !== s ? s.get(i.requestKey) : void 0,
      T = void 0 !== E && E.status === y.EntryStatus.Pending;
    return (T
      ? ((_ = ec(E, n, u, a, S, d, g)), (v = R))
      : ((_ = ec(et(ee(e), r), n, u, a, S, d, g)),
        (v = null !== R ? R : (0, f.getSegmentVaryPathForRequest)(r, i))),
    null === v || null !== Z(e, t, v, _, i.varyPath) || T)
      ? _
      : null;
  }
  async function eE(e, t) {
    let r = await (0, s.createFetch)(e, t, "low", !1);
    if (!r.ok) return null;
    {
      let e = r.headers.get("content-type");
      if (!(e && e.startsWith(i.RSC_CONTENT_TYPE_HEADER))) return null;
    }
    return r;
  }
  function eT(e) {
    return "2" === e.headers.get(i.NEXT_DID_POSTPONE_HEADER);
  }
  async function eO(e, t) {
    let r = e.getReader(),
      n = [],
      a = 0;
    for (;;) {
      let { done: e, value: u } = await r.read();
      if (e) break;
      if (void 0 !== t && a + u.byteLength >= t) {
        let e = t - a;
        (e > 0 && (n.push(u.byteLength > e ? u.subarray(0, e) : u), (a += e)), r.cancel());
        break;
      }
      (n.push(u), (a += u.byteLength));
    }
    if (1 === n.length) return n[0];
    if (!(n.length > 1)) return new Uint8Array(0);
    {
      let e = new Uint8Array(a),
        t = 0;
      for (let r of n) (e.set(r, t), (t += r.byteLength));
      return e;
    }
  }
  function ej(e, t) {
    return e < t;
  }
  async function ew(e, t, r) {
    if (void 0 !== t) {
      let r;
      for await (let e of t) r = e;
      if (void 0 !== r) return e + (isNaN(r) ? v.STATIC_STALETIME_MS : j(r));
    }
    if (void 0 !== r) {
      let t;
      return (
        e +
        (isNaN((t = parseInt(r.headers.get(i.NEXT_ROUTER_STALE_TIME_HEADER) ?? "", 10)))
          ? v.STATIC_STALETIME_MS
          : j(t))
      );
    }
    return e + v.STATIC_STALETIME_MS;
  }
  function eA(e, t, r, n, a, u, l) {
    let o = null !== n ? (n.get(O.NEXT_NAV_DEPLOYMENT_ID_HEADER) ?? t.b) : void 0;
    ew(e, t.s)
      .then((n) => {
        eS(e, b.FetchStrategy.PPR, t, a, null, null, u, o, n, r, null, null, null, l);
      })
      .catch(() => {});
  }
  async function eC(e, t, r, n, a) {
    let { stream: u, isPartial: l } = await eM(t),
      i = await eO(u),
      c = await (0, s.decodeBufferedStage)(i, void 0),
      f = null;
    if (void 0 !== c.a) {
      let e = (0, o.readFulfilledValue)(c.a, void 0);
      if (null === e) f = c;
      else if (void 0 !== e)
        try {
          f = await (0, s.decodeBufferedStage)(i.subarray(0, e), void 0);
        } catch {
          f = null;
        }
    }
    eP(
      e,
      b.FetchStrategy.PPRRuntime,
      c,
      f,
      r,
      null,
      null,
      n,
      c.b,
      e_(e, c.s),
      l,
      null,
      null,
      null,
      a,
    );
  }
  async function eM(e) {
    let t = e.getReader(),
      { done: r, value: n } = await t.read();
    if (r || !n || 0 === n.byteLength)
      return { stream: new ReadableStream({ start: (e) => e.close() }), isPartial: !1 };
    let a = n[0],
      u = 35 === a || 126 === a,
      l = u ? (n.byteLength > 1 ? n.subarray(1) : null) : n;
    return {
      isPartial: !!u && 126 === a,
      stream: new ReadableStream({
        start(e) {
          l && e.enqueue(l);
        },
        async pull(e) {
          let r = await t.read();
          r.done ? e.close() : e.enqueue(r.value);
        },
      }),
    };
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
