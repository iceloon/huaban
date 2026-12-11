// Webpack 54522
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n,
    a = {
      FreshnessPolicy: function () {
        return P;
      },
      beginLockedNavigation: function () {
        return G;
      },
      createInitialRenderTreeForHydration: function () {
        return R;
      },
      createRootNavigationTask: function () {
        return b;
      },
      getCurrentNavigationLock: function () {
        return q;
      },
      isDeferredRsc: function () {
        return K;
      },
      resetNavigationLockToPending: function () {
        return X;
      },
      spawnDynamicRequests: function () {
        return D;
      },
      startPPRNavigation: function () {
        return E;
      },
    };
  for (var u in a) Object.defineProperty(t, u, { enumerable: !0, get: a[u] });
  let l = r(76731),
    o = r(78237),
    i = r(63534),
    s = r(29453),
    c = r(28796),
    f = r(55437),
    d = r(74616),
    p = r(97880),
    h = r(54728),
    y = r(95134),
    g = r(12506),
    _ = r(68378),
    v = r(79620),
    m = r(80882);
  function b(e, t) {
    return { tree: e, head: t };
  }
  var P =
    (((n = {})[(n.Default = 0)] = "Default"),
    (n[(n.Hydration = 1)] = "Hydration"),
    (n[(n.HistoryTraversal = 2)] = "HistoryTraversal"),
    (n[(n.RefreshAll = 3)] = "RefreshAll"),
    (n[(n.HMRRefresh = 4)] = "HMRRefresh"),
    (n[(n.Gesture = 5)] = "Gesture"),
    n);
  let S = () => {};
  function R(e, t, r) {
    let n = { separateRefreshUrls: null, scrollRef: null },
      a = g.segmentCacheMap;
    return b(w(e, t.tree, 1, r, !1, n, a, !1), w(e, t.head, 1, r, !1, n, a, !1));
  }
  function E(e, t, r, n, a, u, l, o, i, c, f) {
    let d = { canonicalUrl: (0, s.createHrefFromUrl)(t), renderedSearch: r },
      p = O(e, n.tree, a.tree, u, l, o, !1, d, null, i, c, f);
    if (null === p) return null;
    let h = O(e, n.head, a.head, u, l, o, !1, d, null, i, c, f);
    return null === h ? null : b(p, h);
  }
  function T(e, t, r, n, a) {
    return { status: e, route: t, node: r, dynamicRequestTree: n, children: a };
  }
  function O(e, t, r, n, a, u, i, s, c, f, d, h) {
    var y;
    let _,
      b,
      P,
      S,
      R = r.segment;
    if (!(0, g.doesRouteStructureMatch)(t, r))
      return ((r.prefetchHints & l.PrefetchHint.IsRootLayoutOrAbove) != 0 &&
        (0, p.isNavigatingToNewRootLayout)(t, r)) ||
        R === o.NOT_FOUND_SEGMENT_KEY
        ? null
        : w(e, r, n, a, i, f, d, h);
    let E = r.slots,
      C = !1;
    switch (n) {
      case 0:
      case 2:
      case 1:
      case 5:
        C = !1;
        break;
      case 3:
      case 4:
        C = !0;
    }
    let L = null === E,
      D = (0, v.compareParams)(t.varyPath, r.varyPath);
    if (D !== v.ParamsChange.None) {
      let u;
      switch (
        ((u =
          D === v.ParamsChange.PathParam
            ? (function (e) {
                return 1 === e ? 0 : ++F;
              })(n)
            : t.data.bfcacheId),
        n)
      ) {
        case 0:
        case 5: {
          let l = t.data;
          if (!(0, v.didReadChangedParam)(t.varyPath, r.varyPath, l.varyParams)) {
            let t = I(l.rsc, l.prefetchRsc, l.varyParams, u);
            (5 !== n && (0, m.writeToBFCache)(e, r.varyPath, t, a), (P = x(r, t)), (S = !1));
            break;
          }
        }
        case 1:
        case 2:
        case 3:
        case 4: {
          let t = N(e, r, n, a, u, d, h);
          ((P = t.node), (S = t.needsDynamicRequest));
        }
      }
      L && j(n, P.data, f);
    } else if (C || (L && u)) {
      let u = N(e, r, n, a, t.data.bfcacheId, d, h);
      ((P = u.node), (S = u.needsDynamicRequest), (P.data.scrollRef = t.data.scrollRef));
    } else ((P = x(r, t.data)), (S = !1));
    let U = r.refreshState,
      k = null != U ? U : c;
    ((P.refreshState = k),
      S &&
        null !== k &&
        ((y = f),
        (_ = k.canonicalUrl),
        null === (b = y.separateRefreshUrls) ? (y.separateRefreshUrls = new Set([_])) : b.add(_)));
    let H = {},
      B = null,
      V = !1,
      $ = {};
    if (null !== E) {
      let r = t.slots,
        l = new Map();
      for (let [t, c] of ((P.slots = l), (B = new Map()), E)) {
        let p = r?.get(t);
        if (void 0 === p) return null;
        let y = p.segment,
          _ = c.segment;
        2 !== n &&
          _ === o.DEFAULT_SEGMENT_KEY &&
          y !== o.DEFAULT_SEGMENT_KEY &&
          D !== v.ParamsChange.PathParam &&
          (c = (function (e, t) {
            let r,
              n,
              a = t.refreshState;
            null !== a
              ? ((r = a.canonicalUrl), (n = a.renderedSearch))
              : ((r = e.canonicalUrl), (n = e.renderedSearch));
            let u = (0, g.rebaseInactiveRouteTree)(t);
            return ((u.refreshState = { canonicalUrl: r, renderedSearch: n }), u);
          })(s, p));
        let m = O(e, p, c, n, a, u, i || S, s, k, f, d, h);
        if (null === m) return null;
        (B.set(t, m), l.set(t, m.node));
        let b = m.route;
        H[t] = b;
        let P = m.dynamicRequestTree;
        null !== P ? ((V = !0), ($[t] = P)) : ($[t] = b);
      }
    }
    let K = A(r, H, k);
    return T(+!S, K, P, M(K, $, S, V, i), B);
  }
  function j(e, t, r) {
    switch (e) {
      case 0:
      case 5:
      case 3:
      case 4:
        (null === r.scrollRef && (r.scrollRef = { current: !0 }), (t.scrollRef = r.scrollRef));
    }
  }
  function w(e, t, r, n, a, u, l, o) {
    let i = t.slots,
      s = N(
        e,
        t,
        r,
        n,
        (function (e) {
          return 1 === e ? 0 : ++F;
        })(r),
        l,
        o,
      ),
      c = s.node,
      f = s.needsDynamicRequest;
    null === i && j(r, c.data, u);
    let d = {},
      p = null,
      h = !1,
      y = {};
    if (null !== i) {
      let t = new Map();
      for (let [s, g] of ((c.slots = t), (p = new Map()), i)) {
        let i = w(e, g, r, n, a || f, u, l, o);
        (p.set(s, i), t.set(s, i.node));
        let c = i.route;
        d[s] = c;
        let _ = i.dynamicRequestTree;
        null !== _ ? ((h = !0), (y[s] = _)) : (y[s] = c);
      }
    }
    let g = A(t, d, null);
    return T(+!f, g, c, M(g, y, f, h, a), p);
  }
  function A(e, t, r) {
    let n = [
      e.segment,
      t,
      null !== r ? [r.canonicalUrl, r.renderedSearch] : null,
      null,
      e.prefetchHints,
    ];
    if (e.segment === o.PAGE_SEGMENT_KEY) {
      let t = (0, v.getRenderedSearchFromVaryPath)(e.varyPath);
      null !== t && (n[5] = t);
    }
    return n;
  }
  function C(e, t) {
    let r = [e[0], t];
    return (
      2 in e && (r[2] = e[2]),
      3 in e && (r[3] = e[3]),
      4 in e && (r[4] = e[4]),
      5 in e && (r[5] = e[5]),
      r
    );
  }
  function M(e, t, r, n, a) {
    let u = null;
    return (r ? ((u = C(e, t)), a || (u[3] = "refetch")) : (u = n ? C(e, t) : null), u);
  }
  function x(e, t) {
    return {
      requestKey: e.requestKey,
      segment: e.segment,
      shellVaryPath: e.shellVaryPath,
      refreshState: null,
      data: t,
      varyPath: e.varyPath,
      slots: null,
      prefetchHints: e.prefetchHints,
    };
  }
  function N(e, t, r, n, a, u, l) {
    let o,
      s,
      c,
      f,
      d,
      p,
      h,
      y,
      _ = t.data,
      v = null !== _ ? _.rsc : null,
      b = null !== _ ? _.varyParams : null;
    switch (r) {
      case 0: {
        let r = (0, m.readFromBFCacheDuringRegularNavigation)(e, t.varyPath);
        if (null !== r)
          return { node: x(t, I(r.rsc, r.prefetchRsc, r.varyParams, a)), needsDynamicRequest: !1 };
        break;
      }
      case 1: {
        let r = I(v, null, b, a);
        return (
          (0, m.writeToBFCache)(e, t.varyPath, r, n),
          { node: x(t, r), needsDynamicRequest: !1 }
        );
      }
      case 2:
        let P = (0, m.readFromBFCache)(t.varyPath);
        if (null !== P) {
          let e = P.rsc,
            r = !K(e) || "pending" !== e.status;
          return {
            node: x(t, I(P.rsc, r ? null : P.prefetchRsc, P.varyParams, P.bfcacheId)),
            needsDynamicRequest: !1,
          };
        }
    }
    let S = null,
      R = !0,
      E = null,
      T = (0, g.readSegmentCacheEntryForNavigation)(e, u, t.varyPath, l);
    if (null !== T)
      switch (T.status) {
        case g.EntryStatus.Fulfilled:
          ((S = T.rsc), (R = T.isPartial), (E = T.varyParams));
          break;
        case g.EntryStatus.Pending:
          ((S = (0, g.waitForSegmentCacheEntry)(T).then((e) => (null !== e ? e.rsc : null))),
            (R = T.isPartial));
        case g.EntryStatus.Empty:
        case g.EntryStatus.Rejected:
      }
    (t.segment === i.HEAD_REQUEST_KEY && R && (S = ""),
      null !== v
        ? (R ? ((d = S), (p = v), (h = b)) : ((d = null), (p = S), (h = E)), (y = !1))
        : (R
            ? ((d = S),
              (c = []),
              ((f = new Promise((e, t) => {
                ((o = e), (s = t));
              })).status = "pending"),
              (f.resolve = (e, t) => {
                "pending" === f.status &&
                  ((f.status = "fulfilled"), (f.value = e), null !== t && c.push.apply(c, t), o(e));
              }),
              (f.reject = (e, t) => {
                "pending" === f.status &&
                  ((f.status = "rejected"), (f.reason = e), null !== t && c.push.apply(c, t), s(e));
              }),
              (f.tag = $),
              (f._debugInfo = c),
              (p = f),
              (h = null))
            : ((d = null), (p = S), (h = E)),
          (y = R)));
    let O = I(p, d, h, a);
    return (
      5 !== r && (0, m.writeToBFCache)(e, t.varyPath, O, n),
      { node: x(t, O), needsDynamicRequest: y }
    );
  }
  function I(e, t, r, n, a = null) {
    return { rsc: e, prefetchRsc: t, varyParams: r, scrollRef: a, bfcacheId: n };
  }
  let F = 0,
    L = !1;
  function D(e, t, r, n, a, u, l, o, i, c) {
    let f = e.tree.dynamicRequestTree;
    if (null === f)
      if (0 === e.head.status) f = g.MetadataOnlyRequestTree;
      else {
        L = !1;
        return;
      }
    let d = H(e.tree, e.head, f, t, r, n, u, o, i, c),
      p = a.separateRefreshUrls,
      h = null;
    if (null !== p) {
      h = [];
      let a = (0, s.createHrefFromUrl)(t);
      for (let t of p) {
        if (t === a) continue;
        let l = f;
        null !== l && h.push(H(e.tree, null, l, new URL(t, location.origin), r, n, u, o, i, c));
      }
    }
    U(e, r, d, h, u, l).then(S, S);
  }
  async function U(e, t, r, n, a, u) {
    var l, o;
    let i = await ((l = r),
    (o = n),
    new Promise((e) => {
      let t = (t) => {
          0 === t.exitStatus ? 0 == --n && e(0) : e(t.exitStatus);
        },
        r = () => e(2),
        n = 1;
      (l.then(t, r), null !== o && ((n += o.length), o.forEach((e) => e.then(t, r))));
    }));
    if (0 === i) {
      i = V(e.tree, null, null);
      let t = V(e.head, null, null);
      t > i && (i = t);
    }
    switch (i) {
      case -1:
        return;
      case 0:
        L = !1;
        return;
      case 1: {
        let n = await r;
        k(!1, n.url, t, n.seed, e, a, u, 3);
        return;
      }
      case 3: {
        let n = await r;
        k(!1, n.url, t, n.seed, e, a, u, 2);
        return;
      }
      case 2: {
        let n = await r;
        k(!0, n.url, t, n.seed, e, a, u, 3);
        return;
      }
      default:
        return i;
    }
  }
  function k(e, t, r, n, a, u, l, o) {
    if (null !== u) {
      let e = u.predictedFrom;
      null !== e && (e.hasDynamicRewrite = !0);
    } else if (null !== n) {
      let e = Date.now();
      (0, _.discoverKnownRoute)(
        e,
        t.pathname,
        t.search,
        r,
        null,
        n.root,
        !1,
        (0, s.createHrefFromUrl)(t),
        n.renderedSearch,
        !1,
        !0,
      );
    }
    ((0, g.invalidateRouteCacheEntries)(r, { tree: a.tree.node, head: a.head.node }),
      (e = e || L),
      (L = !0));
    let i = a.tree.route,
      c = (0, h.getLastCommittedTree)(),
      p = {
        type: d.ACTION_SERVER_PATCH,
        previousTree: i,
        url: t,
        nextUrl: r,
        seed: n,
        mpa: e,
        navigateType: null !== c && i !== c ? l : "replace",
        freshnessPolicy: o,
      };
    (0, f.dispatchAppRouterAction)(p);
  }
  async function H(e, t, r, n, a, u, l, o, i, s) {
    try {
      let o = await (0, c.fetchServerResponse)(n, {
        flightRouterState: r,
        nextUrl: a,
        isHmrRefresh: 4 === u,
        signal: s,
      });
      if ("string" == typeof o)
        return { exitStatus: 2, url: new URL(o, location.origin), seed: null };
      let f = Date.now(),
        d = (0, y.createNavigationSeed)(
          f,
          e.route,
          o.transportData,
          null,
          o.isResponsePartial,
          null,
          o.renderedSearch,
          null,
          o.dynamicStaleTime,
        );
      (null !== l &&
        null !== o.staticStageResponse &&
        (0, g.spawnStaticStageCacheWrite)(
          f,
          o.staticStageResponse,
          o.isResponsePartial,
          o.responseHeaders,
          r,
          o.renderedSearch,
          i,
        ),
        null !== l &&
          null !== o.runtimePrefetchStream &&
          (0, g.writeRuntimePrefetchStreamIntoCache)(
            f,
            o.runtimePrefetchStream,
            r,
            o.renderedSearch,
            i,
          ).catch(() => {}));
      let p = (0, m.computeDynamicStaleAt)(f, o.dynamicStaleTime),
        h = B(e, d.root.tree, p, o.debugInfo, o.revealAfter);
      null !== t && B(t, d.root.head, p, o.debugInfo, o.revealAfter);
      let _ = new URL(o.canonicalUrl, location.origin),
        v = !1;
      if (null !== l) {
        let e = new URL(l.canonicalUrl, location.origin);
        v = e.pathname !== _.pathname || e.search !== _.search;
      }
      return { exitStatus: h ? 1 : 3 * !!v, url: _, seed: d };
    } catch {
      if (s?.aborted) return { exitStatus: -1, url: n, seed: null };
      return { exitStatus: 2, url: n, seed: null };
    }
  }
  function B(e, t, r, n, a) {
    let u = t.data;
    if (0 === e.status && null !== u) {
      e.status = 1;
      let l = e.node.data;
      ((function (e, t, r, n) {
        let a = e.rsc,
          u = t.rsc;
        if (null !== u) {
          if (null === a) ((e.rsc = u), (e.varyParams = t.varyParams));
          else if (K(a) && "pending" === a.status)
            if (((e.varyParams = t.varyParams), null !== n)) {
              let e = () => a.resolve(u, r);
              n.then(e, e);
            } else a.resolve(u, r);
        }
      })(l, u, n, a),
        (0, m.updateBFCacheEntryFromDynamicResponse)(t.varyPath, l, r));
    }
    let l = e.children,
      o = t.slots,
      i = !1;
    if (null !== l)
      if (null !== o)
        for (let [e, t] of o) {
          let u = l.get(e);
          void 0 === u
            ? (i = !0)
            : (0, g.doesRouteStructureMatch)(u.node, t) &&
              null !== t.data &&
              (0, v.compareParams)(u.node.varyPath, t.varyPath) === v.ParamsChange.None &&
              B(u, t, r, n, a) &&
              (i = !0);
        }
      else null !== o && (i = !0);
    return i;
  }
  function V(e, t, r) {
    var n, a, u;
    let l, o;
    0 === e.status
      ? ((e.status = 2),
        (n = e.node.data),
        (a = t),
        (u = r),
        K((o = n.rsc)) && (null === a ? o.resolve(null, u) : o.reject(a, u)),
        (l = null === e.node.refreshState ? 1 : 2))
      : (l = 0);
    let i = e.children;
    if (null !== i)
      for (let [, e] of i) {
        let n = V(e, t, r);
        n > l && (l = n);
      }
    return l;
  }
  let $ = Symbol();
  function K(e) {
    return e && "object" == typeof e && e.tag === $;
  }
  function q() {
    return null;
  }
  function G() {
    return null;
  }
  function X() {}
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
