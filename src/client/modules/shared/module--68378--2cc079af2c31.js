// Webpack 68378
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    discoverKnownRoute: function () {
      return y;
    },
    matchKnownRoute: function () {
      return v;
    },
    resetKnownRoutes: function () {
      return m;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(76731),
    l = r(78237),
    o = r(12506),
    i = r(76849),
    s = r(84536),
    c = r(26452),
    f = r(79620);
  function d(e, t) {
    let r = t.pattern;
    return null === r
      ? null
      : (0, i.isValueExpired)(e, (0, o.getCurrentRouteCacheVersion)(), r)
        ? ((t.pattern = null), null)
        : r;
  }
  function p() {
    return {
      staticChildren: null,
      dynamicChild: null,
      dynamicChildParamName: null,
      dynamicChildParamType: null,
      pattern: null,
      hasConflictingDynamicChildren: !1,
      hasDynamicRewrite: !1,
    };
  }
  let h = p();
  function y(e, t, r, n, a, u, l, i, s, f, d) {
    let p = u.tree,
      y = (0, c.splitPathnameIntoParts)(t);
    if (null !== a) {
      let c = (0, o.fulfillRouteCacheEntry)(e, a, u, l, i, s, f);
      return (_(h, p, y, 0, c, e, t, r, n, u, l, i, s, f, d), c);
    }
    return _(h, p, y, 0, null, e, t, r, n, u, l, i, s, f, d);
  }
  function g(e, t, r, n, a, u, l, i, s, c) {
    return null !== e ? e : (0, o.writeRouteIntoCache)(t, r, n, a, u, l, i, s, c);
  }
  function _(e, t, r, n, a, u, l, i, c, f, h, y, v, m, b) {
    let P,
      S = t.segment,
      R = n < r.length ? r[n] : null,
      E = e,
      T = n;
    if ("string" == typeof S) {
      if ((0, s.doesStaticSegmentAppearInURL)(S)) {
        if (null === R || R !== S) return g(a, u, l, i, c, f, h, y, v, m);
        null === e.staticChildren && (e.staticChildren = new Map());
        let t = e.staticChildren.get(R);
        (void 0 === t && ((t = p()), e.staticChildren.set(R, t)), (E = t), (T = n + 1));
      }
    } else {
      let t = S[0],
        o = S[1],
        d = S[2],
        _ = S[3];
      if (("oc" !== d && null === R) || (null !== _ && null !== R && _.includes(R)))
        return g(a, u, l, i, c, f, h, y, v, m);
      switch (d) {
        case "d":
          if (null !== R && (0, s.canonicalizeURLPart)(R) !== o)
            return g(a, u, l, i, c, f, h, y, v, m);
          break;
        case "c":
        case "oc":
          if (r.slice(n).map(s.canonicalizeURLPart).join("/") !== o)
            return g(a, u, l, i, c, f, h, y, v, m);
      }
      if (
        e.hasConflictingDynamicChildren ||
        (null !== e.dynamicChild &&
          (e.dynamicChildParamName !== t || e.dynamicChildParamType !== d))
      )
        return ((e.hasConflictingDynamicChildren = !0), g(a, u, l, i, c, f, h, y, v, m));
      if (
        ((E = (function (e, t, r) {
          if (null !== e.dynamicChild) return e.dynamicChild;
          let n = p();
          return (
            (e.dynamicChild = n),
            (e.dynamicChildParamName = t),
            (e.dynamicChildParamType = r),
            n
          );
        })(e, t, d)),
        null !== _)
      )
        for (let t of (null === e.staticChildren && (e.staticChildren = new Map()), _))
          e.staticChildren.has(t) || e.staticChildren.set(t, p());
      T = "c" === d || "oc" === d ? r.length : n + 1;
    }
    let O = t.slots,
      j = null;
    if (null !== O) {
      for (let e of O.values())
        null === e.refreshState && (j = _(E, e, r, T, a, u, l, i, c, f, h, y, v, m, b));
      return null !== j ? j : g(a, u, l, i, c, f, h, y, v, m);
    }
    if (T < r.length) return g(a, u, l, i, c, f, h, y, v, m);
    b && (E.hasDynamicRewrite = !0);
    let w = d(u, E);
    return null !== w
      ? w
      : ((P = null !== a ? a : (0, o.writeRouteIntoCache)(u, l, i, c, f, h, y, v, m)),
        (E.pattern = P),
        P);
  }
  function v(e, t, r) {
    let n = (0, c.splitPathnameIntoParts)(t),
      a = new Map(),
      i = (function e(t, r, n, a, u) {
        let l = a < n.length ? n[a] : null;
        if (null === r.staticChildren) {
          if (null === l && !r.hasDynamicRewrite) {
            let e = d(t, r);
            if (null !== e) return { part: r, pattern: e };
          }
          return null;
        }
        if (null !== l) {
          let o = r.staticChildren.get(l);
          if (void 0 !== o) {
            if (null === o.pattern && null === o.dynamicChild && null === o.staticChildren)
              return null;
            let r = e(t, o, n, a + 1, u);
            return null !== r ? r : null;
          }
        }
        if (null !== r.dynamicChild && !r.hasConflictingDynamicChildren) {
          let o = r.dynamicChild,
            i = r.dynamicChildParamName,
            c = r.dynamicChildParamType,
            f = o.hasDynamicRewrite ? null : d(t, o);
          switch (c) {
            case "c":
              if (null !== f && null !== l)
                return (
                  u.set(i, n.slice(a).map(s.canonicalizeURLPart).join("/")),
                  { part: o, pattern: f }
                );
              break;
            case "oc":
              if (null !== f) {
                if (null !== l)
                  return (
                    u.set(i, n.slice(a).map(s.canonicalizeURLPart).join("/")),
                    { part: o, pattern: f }
                  );
                if (null === (r.hasDynamicRewrite ? null : d(t, r)))
                  return (u.set(i, ""), { part: o, pattern: f });
              }
              break;
            case "d":
              if (null !== l)
                return (u.set(i, (0, s.canonicalizeURLPart)(l)), e(t, o, n, a + 1, u));
              break;
            case "ci(..)(..)":
            case "ci(.)":
            case "ci(..)":
            case "ci(...)":
            case "di(..)(..)":
            case "di(.)":
            case "di(..)":
            case "di(...)":
              return null;
          }
        }
        if (null === l && !r.hasDynamicRewrite) {
          let e = d(t, r);
          if (null !== e) return { part: r, pattern: e };
        }
        return null;
      })(e, h, n, 0, a);
    if (null === i) return null;
    let p = i.part,
      y = i.pattern;
    if (
      y.couldBeIntercepted ||
      y.root.tree.prefetchHints &
        (u.PrefetchHint.IsClosedParam | u.PrefetchHint.SubtreeHasClosedParams)
    )
      return null;
    let g = (0, s.normalizeRenderedSearch)(r),
      _ = { metadataVaryPath: null },
      v = (function e(t, r, n, a, i) {
        let s,
          c,
          d = t.segment,
          p = (t.prefetchHints & u.PrefetchHint.IsRootLayoutOrAbove) != 0,
          h = d;
        if ("string" != typeof d) {
          let e = d[0],
            t = d[2],
            n = d[3],
            u = r.get(e);
          void 0 !== u
            ? ((h = [e, u, t, n]), (s = (0, f.appendLayoutVaryPath)(a, u, e, p)))
            : (s = a);
        } else s = a;
        let y = null,
          g = t.slots;
        if (null !== g) for (let [t, a] of ((y = new Map()), g)) y.set(t, e(a, r, n, s, i));
        return (
          d === l.PAGE_SEGMENT_KEY
            ? ((c = (0, f.finalizeVaryPath)(t.requestKey, n, s)),
              null === i.metadataVaryPath &&
                (i.metadataVaryPath = (0, f.finalizeVaryPath)(
                  (0, o.getHeadRequestKey)(t.requestKey),
                  n,
                  s,
                )))
            : (c = (0, f.finalizeVaryPath)(t.requestKey, null, s)),
          {
            requestKey: t.requestKey,
            segment: h,
            shellVaryPath: (0, f.getShellSegmentVaryPath)(c),
            refreshState: t.refreshState,
            data: null,
            varyPath: c,
            slots: y,
            prefetchHints: t.prefetchHints,
          }
        );
      })(y.root.tree, a, g, null, _),
      m = _.metadataVaryPath;
    if (null === m) return null;
    let b = (0, o.createMetadataRouteTree)(m, v.prefetchHints, null);
    return {
      canonicalUrl: t + r,
      status: o.EntryStatus.Fulfilled,
      blockedTasks: null,
      root: (0, o.createRootRouteTree)(v, b),
      couldBeIntercepted: y.couldBeIntercepted,
      supportsPerSegmentPrefetching: y.supportsPerSegmentPrefetching,
      predictedFrom: p,
      renderedSearch: g,
      ref: null,
      size: y.size,
      staleAt: y.staleAt,
      version: y.version,
    };
  }
  function m() {
    h = p();
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
