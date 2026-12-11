// Webpack 57705
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    cancelPrefetchTask: function () {
      return b;
    },
    isPrefetchTaskDirty: function () {
      return S;
    },
    needsSpeculativePrefetch: function () {
      return H;
    },
    pingPrefetchScheduler: function () {
      return E;
    },
    pingPrefetchTask: function () {
      return w;
    },
    reschedulePrefetchTask: function () {
      return P;
    },
    schedulePrefetchTask: function () {
      return m;
    },
    startRevalidationCooldown: function () {
      return v;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(79620),
    l = r(76731),
    o = r(12506),
    i = r(26452),
    s = r(77565),
    c = r(42777),
    f =
      "function" == typeof queueMicrotask
        ? queueMicrotask
        : (e) =>
            Promise.resolve()
              .then(e)
              .catch((e) =>
                setTimeout(() => {
                  throw e;
                }),
              ),
    d = [],
    p = 0,
    h = 0,
    y = !1,
    g = null,
    _ = null;
  function v() {
    (null !== _ && clearTimeout(_),
      (_ = setTimeout(() => {
        ((_ = null), E());
      }, 300)));
  }
  function m(e, t, r, n, a, u) {
    let l = o.segmentCacheMap,
      i = {
        key: e,
        renderTreeAtTimeOfPrefetch: t,
        routeCacheVersion: (0, o.getCurrentRouteCacheVersion)(),
        segmentCacheVersion: (0, o.getCurrentSegmentCacheVersion)(),
        segmentCacheMap: l,
        priority: n,
        phase: 2,
        hasBackgroundWork: !1,
        hasPendingResponses: !1,
        spawnedRuntimePrefetches: null,
        fetchStrategy: r,
        sortId: h++,
        isCanceled: !1,
        fallbackRetryStatus: o.EntryStatus.Empty,
        onInvalidate: a,
        _heapIndex: -1,
      };
    return (R(i), V(d, i), E(), i);
  }
  function b(e) {
    ((e.isCanceled = !0),
      (function (e, t) {
        let r = t._heapIndex;
        if (-1 !== r && ((t._heapIndex = -1), 0 !== e.length)) {
          let n = e.pop();
          n !== t && ((e[r] = n), (n._heapIndex = r), X(e, n, r));
        }
      })(d, e));
  }
  function P(e, t, r, n) {
    ((e.isCanceled = !1),
      (e.phase = 2),
      (e.sortId = h++),
      (e.priority = e === g ? s.PrefetchPriority.Intent : n),
      (e.renderTreeAtTimeOfPrefetch = t),
      (e.fetchStrategy = r),
      R(e),
      -1 !== e._heapIndex ? q(d, e) : V(d, e),
      E());
  }
  function S(e, t, r) {
    return (
      e.routeCacheVersion !== (0, o.getCurrentRouteCacheVersion)() ||
      e.segmentCacheVersion !== (0, o.getCurrentSegmentCacheVersion)() ||
      e.renderTreeAtTimeOfPrefetch !== r ||
      e.key.nextUrl !== t
    );
  }
  function R(e) {
    e.priority === s.PrefetchPriority.Intent &&
      e !== g &&
      (null !== g &&
        g.priority !== s.PrefetchPriority.Background &&
        ((g.priority = s.PrefetchPriority.Default), q(d, g)),
      (g = e));
  }
  function E() {
    y || ((y = !0), f(A));
  }
  function T(e) {
    return null === _ && (e.priority === s.PrefetchPriority.Intent ? p < 12 : p < 4);
  }
  function O(e) {
    return (p++, e.then((e) => (null === e ? (j(), null) : (e.closed.then(j), e.value))));
  }
  function j() {
    (p--, E());
  }
  function w(e) {
    e.isCanceled || -1 !== e._heapIndex || (V(d, e), E());
  }
  function A() {
    y = !1;
    let e = Date.now(),
      t = $(d);
    for (; null !== t && T(t); ) {
      ((t.routeCacheVersion = (0, o.getCurrentRouteCacheVersion)()),
        (t.segmentCacheVersion = (0, o.getCurrentSegmentCacheVersion)()));
      let r = (function (e, t) {
          let r = t.key,
            n = (0, o.readOrCreateRouteCacheEntry)(e, t, r),
            a = (function (e, t, r) {
              switch (r.status) {
                case o.EntryStatus.Empty:
                  (O((0, o.fetchRouteOnCacheMiss)(r, t.key)),
                    (r.staleAt = e + 6e4),
                    (r.status = o.EntryStatus.Pending));
                case o.EntryStatus.Pending: {
                  let e = r.blockedTasks;
                  return (null === e ? (r.blockedTasks = new Set([t])) : e.add(t), 1);
                }
                case o.EntryStatus.Rejected:
                  break;
                case o.EntryStatus.Fulfilled: {
                  let n;
                  if (2 === t.phase) return 2;
                  if (!T(t)) return 0;
                  let a = r.root.tree;
                  switch (
                    (n =
                      a.prefetchHints & l.PrefetchHint.SubtreeHasPartialPrefetching
                        ? s.FetchStrategy.PPR
                        : t.fetchStrategy === s.FetchStrategy.PPR
                          ? r.supportsPerSegmentPrefetching
                            ? s.FetchStrategy.PPR
                            : s.FetchStrategy.LoadingBoundary
                          : t.fetchStrategy)
                  ) {
                    case s.FetchStrategy.PPR: {
                      let n = 1 === t.phase ? s.FetchStrategy.StaticShell : s.FetchStrategy.PPR;
                      if (
                        n === s.FetchStrategy.PPR &&
                        !H(t.fetchStrategy, r.root.tree.prefetchHints)
                      )
                        return 2;
                      let i = r.root.head;
                      if (
                        (((r.root.tree.prefetchHints & l.PrefetchHint.HeadOutlined) != 0 ||
                          (C(n, r) && !M(n, i))) &&
                          0 === F(e, t, r, i, null, n)) ||
                        0 ===
                          (function e(t, r, n, a, i, c, f) {
                            if (
                              !(0, o.doesRouteStructureMatch)(a, i) ||
                              (0, u.compareParams)(a.varyPath, i.varyPath) !== u.ParamsChange.None
                            )
                              return F(t, r, n, i, f === s.FetchStrategy.StaticShell ? null : c, f);
                            let d = U(t, r, n, i, c, s.FetchStrategy.PPR, !0).bundle,
                              p = i.slots;
                            if (null !== p) {
                              let u = a.slots;
                              for (let [a, o] of p) {
                                let i;
                                if (!T(r)) return 0;
                                let c =
                                  null !== d &&
                                  o.prefetchHints & l.PrefetchHint.ParentInlinedIntoSelf
                                    ? d
                                    : null;
                                if (
                                  (null !== u && (i = u.get(a)),
                                  0 ===
                                    (void 0 !== i
                                      ? e(t, r, n, i, o, c, f)
                                      : F(
                                          t,
                                          r,
                                          n,
                                          o,
                                          f === s.FetchStrategy.StaticShell ? null : c,
                                          f,
                                        )))
                                )
                                  return 0;
                              }
                            }
                            return 2;
                          })(e, t, r, t.renderTreeAtTimeOfPrefetch.tree, a, null, n)
                      )
                        return 0;
                      if (C(n, r)) {
                        let u =
                            n === s.FetchStrategy.StaticShell
                              ? s.FetchStrategy.RuntimeShell
                              : s.FetchStrategy.PPRRuntime,
                          l = t.spawnedRuntimePrefetches;
                        if (null !== l) {
                          let n = new Map();
                          D(e, t, r, i, !1, n, u);
                          let s = (function e(t, r, n, a, u, l, o) {
                            if (u.has(a.requestKey)) return D(t, r, n, a, !1, l, o);
                            let i = {},
                              s = a.slots;
                            if (null !== s) for (let [a, c] of s) i[a] = e(t, r, n, c, u, l, o);
                            let c = [a.segment, i, null, null];
                            return (0 !== a.prefetchHints && (c[4] = a.prefetchHints), c);
                          })(e, t, r, a, l, n, u);
                          n.size > 0 &&
                            O((0, o.fetchSegmentPrefetchesUsingRuntimeRequest)(t, r, u, s, n));
                        }
                      }
                      return 2;
                    }
                    case s.FetchStrategy.Full:
                    case s.FetchStrategy.PPRRuntime:
                    case s.FetchStrategy.LoadingBoundary: {
                      if (1 === t.phase) return 2;
                      let i = new Map(),
                        c = r.root.head;
                      D(
                        e,
                        t,
                        r,
                        c,
                        !1,
                        i,
                        n === s.FetchStrategy.LoadingBoundary ? s.FetchStrategy.Full : n,
                      );
                      let f = (function e(t, r, n, a, i, c, f) {
                        let d = a.slots,
                          p = i.slots,
                          h = {};
                        if (null !== p)
                          for (let [a, i] of p) {
                            let p = d?.get(a);
                            h[a] = (function (t, r, n, a, i, c, f) {
                              if (
                                void 0 !== a &&
                                (0, o.doesRouteStructureMatch)(a, i) &&
                                (0, u.compareParams)(a.varyPath, i.varyPath) === u.ParamsChange.None
                              )
                                return e(t, r, n, a, i, c, f);
                              switch (f) {
                                case s.FetchStrategy.LoadingBoundary:
                                  if (
                                    (i.prefetchHints &
                                      (l.PrefetchHint.SegmentHasLoadingBoundary |
                                        l.PrefetchHint.SubtreeHasLoadingBoundary)) !=
                                    0
                                  )
                                    return (function e(t, r, n, a, u, i) {
                                      let c = null === u ? "inside-shared-layout" : null,
                                        f = (0, o.readOrCreateSegmentCacheEntry)(
                                          t,
                                          r.segmentCacheMap,
                                          r.fetchStrategy,
                                          a,
                                        );
                                      switch (f.status) {
                                        case o.EntryStatus.Empty: {
                                          let e = (0, o.upgradeToPendingSegment)(
                                            f,
                                            s.FetchStrategy.LoadingBoundary,
                                          );
                                          (i.set(a.requestKey, e),
                                            L(r, e),
                                            "refetch" !== u && (c = u = "refetch"));
                                          break;
                                        }
                                        case o.EntryStatus.Fulfilled:
                                          if (
                                            (a.prefetchHints &
                                              l.PrefetchHint.SegmentHasLoadingBoundary) !=
                                            0
                                          )
                                            return (0, o.convertRouteTreeToFlightRouterState)(a);
                                          break;
                                        case o.EntryStatus.Pending:
                                          L(r, f);
                                        case o.EntryStatus.Rejected:
                                      }
                                      let d = {};
                                      if (null !== a.slots)
                                        for (let [l, o] of a.slots) d[l] = e(t, r, n, o, u, i);
                                      let p = [a.segment, d, null, c];
                                      return (0 !== a.prefetchHints && (p[4] = a.prefetchHints), p);
                                    })(t, r, n, i, null, c);
                                  return (0, o.convertRouteTreeToFlightRouterState)(i);
                                case s.FetchStrategy.PPRRuntime:
                                case s.FetchStrategy.Full:
                                  return D(t, r, n, i, !1, c, f);
                              }
                            })(t, r, n, p, i, c, f);
                          }
                        let y = [i.segment, h, null, null];
                        return (0 !== i.prefetchHints && (y[4] = i.prefetchHints), y);
                      })(e, t, r, t.renderTreeAtTimeOfPrefetch.tree, a, i, n);
                      return (
                        i.size > 0 &&
                          O((0, o.fetchSegmentPrefetchesUsingRuntimeRequest)(t, r, n, f, i)),
                        2
                      );
                    }
                  }
                }
              }
              return 2;
            })(e, t, n);
          if (0 !== a && "" !== r.search) {
            let n = new URL(r.pathname, location.origin),
              a = (0, i.createCacheKey)(n.href, r.nextUrl),
              u = (0, o.readOrCreateRouteCacheEntry)(e, t, a);
            switch (u.status) {
              case o.EntryStatus.Empty:
                (t.priority === s.PrefetchPriority.Background || ((t.hasBackgroundWork = !0), 0)) &&
                  ((u.status = o.EntryStatus.Pending), O((0, o.fetchRouteOnCacheMiss)(u, a)));
              case o.EntryStatus.Pending:
              case o.EntryStatus.Fulfilled:
              case o.EntryStatus.Rejected:
            }
          }
          return 2 === a && t.hasPendingResponses ? 1 : a;
        })(e, t),
        n = t.hasBackgroundWork;
      switch (
        ((t.hasBackgroundWork = !1),
        (t.hasPendingResponses = !1),
        (t.spawnedRuntimePrefetches = null),
        r)
      ) {
        case 0:
          return;
        case 1:
          (K(d), (t = $(d)));
          continue;
        case 2:
          if (2 === t.phase) {
            let r = (0, o.readRouteCacheEntry)(e, t.key),
              n =
                null !== r &&
                r.status === o.EntryStatus.Fulfilled &&
                (r.root.tree.prefetchHints & l.PrefetchHint.SubtreeHasPartialPrefetching) != 0;
            ((t.phase = +!!n), q(d, t));
          } else
            1 === t.phase
              ? ((t.phase = 0), q(d, t))
              : n
                ? ((t.priority = s.PrefetchPriority.Background), q(d, t))
                : K(d);
          t = $(d);
          continue;
      }
    }
    null === t && 0 === p && (0, c.cleanup)();
  }
  function C(e, t) {
    return (
      e === s.FetchStrategy.StaticShell ||
      (t.root.tree.prefetchHints & l.PrefetchHint.SubtreeHasPartialPrefetching) != 0
    );
  }
  function M(e, t) {
    let { prefetchHints: r } = t;
    switch (e) {
      case s.FetchStrategy.StaticShell:
        return (r & l.PrefetchHint.ShouldAttemptStaticShell) != 0;
      case s.FetchStrategy.PPR:
        return (r & l.PrefetchHint.ShouldAttemptStaticPrefetch) != 0;
      default:
        return !1;
    }
  }
  function x(e, t) {
    return (0, o.canNewFetchStrategyProvideMoreContent)(
      e.fetchStrategy,
      t === s.FetchStrategy.StaticShell ? s.FetchStrategy.RuntimeShell : s.FetchStrategy.PPRRuntime,
    );
  }
  function N(e, t, r, n, a) {
    if (
      !(
        (r.fetchStrategy === s.FetchStrategy.StaticShell ||
          r.fetchStrategy === s.FetchStrategy.RuntimeShell) &&
        M(a, n) &&
        (0, o.canNewFetchStrategyProvideMoreContent)(r.fetchStrategy, a)
      )
    )
      return !1;
    let u = (0, o.readOrCreateRevalidatingSegmentEntry)(e, t, a, n);
    return u.status === o.EntryStatus.Empty || u.status === o.EntryStatus.Pending;
  }
  function I(e, t) {
    null === e.spawnedRuntimePrefetches
      ? (e.spawnedRuntimePrefetches = new Set([t]))
      : e.spawnedRuntimePrefetches.add(t);
  }
  function F(e, t, r, n, a, u) {
    let o = (function (e, t, r, n, a, u) {
      if (u === s.FetchStrategy.PPR && !H(t.fetchStrategy, r.root.tree.prefetchHints)) return null;
      let o = C(u, r);
      if (o && !M(u, n))
        return (
          I(t, n.requestKey),
          null !== a &&
            (function e(t, r, n, a, u, o) {
              let i = U(t, r, n, a, u, o, !1).bundle;
              if (null !== i && null !== a.slots) {
                for (let u of a.slots.values())
                  if (u.prefetchHints & l.PrefetchHint.ParentInlinedIntoSelf)
                    return void e(t, r, n, u, i, o);
              }
            })(e, t, r, n, a, u),
          null
        );
      let i = U(e, t, r, n, a, u, !0);
      return o && i.needsRuntimeRequest ? (I(t, n.requestKey), null) : i;
    })(e, t, r, n, a, u);
    if (null === o) return 2;
    let i = o.bundle,
      c = n.slots;
    if (null !== c)
      for (let n of c.values()) {
        if (!T(t)) return 0;
        let a = null !== i && n.prefetchHints & l.PrefetchHint.ParentInlinedIntoSelf ? i : null;
        if (0 === F(e, t, r, n, a, u)) return 0;
      }
    return 2;
  }
  function L(e, t) {
    ((e.hasPendingResponses = !0),
      null === t.blockedTasks ? (t.blockedTasks = new Set([e])) : t.blockedTasks.add(e));
  }
  function D(e, t, r, n, a, u, l) {
    let i = (0, o.readOrCreateSegmentCacheEntry)(e, t.segmentCacheMap, l, n),
      c = null;
    switch (i.status) {
      case o.EntryStatus.Empty:
        if (
          l === s.FetchStrategy.Full &&
          null !== (0, o.attemptToFulfillDynamicSegmentFromBFCache)(e, i, n)
        )
          break;
        c = (0, o.upgradeToPendingSegment)(i, l);
        break;
      case o.EntryStatus.Fulfilled:
        if (i.isPartial && (0, o.canNewFetchStrategyProvideMoreContent)(i.fetchStrategy, l)) {
          if (
            l === s.FetchStrategy.Full &&
            null !== (0, o.attemptToUpgradeSegmentFromBFCache)(e, t.segmentCacheMap, n)
          )
            break;
          c = k(e, t, n, l);
        }
        break;
      case o.EntryStatus.Pending:
      case o.EntryStatus.Rejected:
        ((0, o.canNewFetchStrategyProvideMoreContent)(i.fetchStrategy, l) && (c = k(e, t, n, l)),
          i.status === o.EntryStatus.Pending && L(t, i));
    }
    null !== c && L(t, c);
    let f = {};
    if (null !== n.slots) for (let [o, i] of n.slots) f[o] = D(e, t, r, i, a || null !== c, u, l);
    null !== c && u.set(n.requestKey, c);
    let d = a || null === c ? null : "refetch",
      p = [n.segment, f, null, d];
    return (0 !== n.prefetchHints && (p[4] = n.prefetchHints), p);
  }
  function U(e, t, r, n, a, u, i) {
    if (n.prefetchHints & l.StaticPrefetchDisabled)
      return { bundle: { tree: null, entry: null, parent: a }, needsRuntimeRequest: !1 };
    let c = (0, o.readOrCreateSegmentCacheEntry)(e, t.segmentCacheMap, u, n);
    if (n.prefetchHints & l.PrefetchHint.InlinedIntoChild)
      return (
        c.status === o.EntryStatus.Pending && L(t, c),
        {
          bundle: { tree: n, entry: c, parent: a },
          needsRuntimeRequest:
            c.status === o.EntryStatus.Fulfilled && x(c, u) && !N(e, t.segmentCacheMap, c, n, u),
        }
      );
    let f = a;
    n.prefetchHints & l.PrefetchHint.HeadInlinedIntoSelf &&
      (f = {
        tree: r.root.head,
        entry: (0, o.readOrCreateSegmentCacheEntry)(e, t.segmentCacheMap, u, r.root.head),
        parent: a,
      });
    let d = { tree: n, entry: c, parent: f };
    return {
      bundle: null,
      needsRuntimeRequest: (function (e, t, r, n, a, u, l, i) {
        let c = !1,
          f = null,
          d = u;
        for (; null !== d; ) {
          let n = d.entry,
            a = d.tree;
          if (null === n || null === a) {
            d = d.parent;
            continue;
          }
          switch (n.status) {
            case o.EntryStatus.Empty: {
              let e = (0, o.upgradeToPendingSegment)(n, l);
              (null === f && (f = new Map()), f.set(a.requestKey, e), L(t, e));
              break;
            }
            case o.EntryStatus.Pending:
              if (
                i &&
                l === s.FetchStrategy.PPR &&
                (0, o.canNewFetchStrategyProvideMoreContent)(n.fetchStrategy, l)
              ) {
                let r = (0, o.readOrCreateRevalidatingSegmentEntry)(e, t.segmentCacheMap, l, a);
                if (r.status === o.EntryStatus.Empty) {
                  let e = (0, o.upgradeToPendingSegment)(r, l);
                  (null === f && (f = new Map()), f.set(a.requestKey, e), L(t, e));
                }
              }
              L(t, n);
              break;
            case o.EntryStatus.Rejected:
              if (
                i &&
                l === s.FetchStrategy.PPR &&
                (0, o.canNewFetchStrategyProvideMoreContent)(n.fetchStrategy, l)
              ) {
                let r = (0, o.readOrCreateRevalidatingSegmentEntry)(e, t.segmentCacheMap, l, a);
                if (r.status === o.EntryStatus.Empty) {
                  let e = (0, o.upgradeToPendingSegment)(r, l);
                  (null === f && (f = new Map()), f.set(a.requestKey, e), L(t, e));
                }
              }
              break;
            case o.EntryStatus.Fulfilled: {
              let u = !1;
              if (C(l, r)) {
                let r = x(n, l),
                  o = N(e, t.segmentCacheMap, n, a, l);
                r && !o && ((c = !0), (u = !0));
              }
              let d =
                l === s.FetchStrategy.PPR &&
                n.isUpgradeableISRFallback &&
                (t.fallbackRetryStatus === o.EntryStatus.Empty ||
                  t.fallbackRetryStatus === o.EntryStatus.Fulfilled);
              if (
                i &&
                !u &&
                ((n.isPartial &&
                  (0, o.canNewFetchStrategyProvideMoreContent)(n.fetchStrategy, l)) ||
                  d)
              ) {
                let r = (0, o.readOrCreateRevalidatingSegmentEntry)(e, t.segmentCacheMap, l, a);
                if (r.status === o.EntryStatus.Empty) {
                  let e = (0, o.upgradeToPendingSegment)(r, l);
                  (null === f && (f = new Map()), f.set(a.requestKey, e), L(t, e));
                } else r.status === o.EntryStatus.Pending && L(t, r);
              }
            }
          }
          d = d.parent;
        }
        return (
          null !== f && O((0, o.fetchSegmentPrefetchesUsingStaticRequest)(t, r, n, a, f, l)),
          c
        );
      })(e, t, r, t.key, n, d, u, i),
    };
  }
  function k(e, t, r, n) {
    let a = (0, o.readOrCreateRevalidatingSegmentEntry)(e, t.segmentCacheMap, n, r);
    if (a.status === o.EntryStatus.Empty) return (0, o.upgradeToPendingSegment)(a, n);
    if ((0, o.canNewFetchStrategyProvideMoreContent)(a.fetchStrategy, n)) {
      let a = (0, o.overwriteRevalidatingSegmentCacheEntry)(e, t.segmentCacheMap, n, r);
      return (0, o.upgradeToPendingSegment)(a, n);
    }
    switch (a.status) {
      case o.EntryStatus.Pending:
        return (L(t, a), null);
      case o.EntryStatus.Fulfilled:
      case o.EntryStatus.Rejected:
      default:
        return null;
    }
  }
  function H(e, t) {
    return (t & l.PrefetchHint.SubtreeHasPartialPrefetching) == 0 || e === s.FetchStrategy.Full;
  }
  function B(e, t) {
    let r = t.priority - e.priority;
    if (0 !== r) return r;
    let n = t.phase - e.phase;
    return 0 !== n ? n : t.sortId - e.sortId;
  }
  function V(e, t) {
    let r = e.length;
    (e.push(t), (t._heapIndex = r), G(e, t, r));
  }
  function $(e) {
    return 0 === e.length ? null : e[0];
  }
  function K(e) {
    if (0 === e.length) return null;
    let t = e[0];
    t._heapIndex = -1;
    let r = e.pop();
    return (r !== t && ((e[0] = r), (r._heapIndex = 0), X(e, r, 0)), t);
  }
  function q(e, t) {
    let r = t._heapIndex;
    -1 !== r && (0 === r ? X(e, t, 0) : B(e[(r - 1) >>> 1], t) > 0 ? G(e, t, r) : X(e, t, r));
  }
  function G(e, t, r) {
    let n = r;
    for (; n > 0; ) {
      let r = (n - 1) >>> 1,
        a = e[r];
      if (!(B(a, t) > 0)) return;
      ((e[r] = t), (t._heapIndex = r), (e[n] = a), (a._heapIndex = n), (n = r));
    }
  }
  function X(e, t, r) {
    let n = r,
      a = e.length,
      u = a >>> 1;
    for (; n < u; ) {
      let r = (n + 1) * 2 - 1,
        u = e[r],
        l = r + 1,
        o = e[l];
      if (0 > B(u, t))
        l < a && 0 > B(o, u)
          ? ((e[n] = o), (o._heapIndex = n), (e[l] = t), (t._heapIndex = l), (n = l))
          : ((e[n] = u), (u._heapIndex = n), (e[r] = t), (t._heapIndex = r), (n = r));
      else {
        if (!(l < a && 0 > B(o, t))) return;
        ((e[n] = o), (o._heapIndex = n), (e[l] = t), (t._heapIndex = l), (n = l));
      }
    }
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
