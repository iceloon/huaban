// Webpack 95134
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    createNavigationSeed: function () {
      return g;
    },
    createRouteTreeNode: function () {
      return _;
    },
    decodeTransportTreeIntoRouteTree: function () {
      return v;
    },
    readFulfilledIsPartial: function () {
      return P;
    },
    readFulfilledStaleTimeSeconds: function () {
      return S;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(76731),
    l = r(95236),
    o = r(28854),
    i = r(63534),
    s = r(78237),
    c = r(72299),
    f = r(84536),
    d = r(26452),
    p = r(79620),
    h = r(12506),
    y = r(80882);
  function g(e, t, r, n, a, u, l, i, s) {
    let f,
      d = { metadataVaryPath: null, treeDivergedFromBase: !1 },
      p = null;
    if (null !== r) {
      f = v(r.t, t, n, a, u, l, d);
      let e = r.h;
      void 0 !== e &&
        (p = {
          rsc: e.r,
          isPartial: "boolean" == typeof e.p ? e.p : P(e.p),
          varyParams: (0, o.decodeVaryParams)(e.v, n),
          staleTimeSeconds: void 0 !== e.s ? S(e.s) : null,
        });
    } else {
      if (null === t)
        throw new c.InvariantError(
          "Cannot convert a server response with no transport data and no base tree.",
        );
      f = (0, h.convertRootFlightRouterStateToRouteTree)(t, l, d);
    }
    if (null === i && null === (i = d.metadataVaryPath))
      throw new c.InvariantError(
        "Cannot key the head of a server response: its tree has no page segment.",
      );
    return {
      root: (0, h.createRootRouteTree)(f, (0, h.createMetadataRouteTree)(i, f.prefetchHints, p)),
      renderedSearch: l,
      dynamicStaleAt: (0, y.computeDynamicStaleAt)(e, s),
      treeDivergedFromBase: d.treeDivergedFromBase,
    };
  }
  function _(e, t, r, n, a, u, l) {
    let o, i, c;
    if (Array.isArray(e)) {
      let a = e[1],
        u = e[0];
      ((i = (0, p.appendLayoutVaryPath)(n, a, u, t)),
        (c = (0, p.finalizeVaryPath)(r, null, i)),
        (o = e));
    } else
      ((i = n),
        r.endsWith(s.PAGE_SEGMENT_KEY)
          ? ((o = s.PAGE_SEGMENT_KEY),
            (c = (0, p.finalizeVaryPath)(r, a, i)),
            null === u &&
              null === l.metadataVaryPath &&
              (l.metadataVaryPath = (0, p.finalizeVaryPath)((0, h.getHeadRequestKey)(r), a, i)))
          : ((o = e), (c = (0, p.finalizeVaryPath)(r, null, i))));
    return {
      requestKey: r,
      segment: o,
      shellVaryPath: (0, p.getShellSegmentVaryPath)(c),
      refreshState: u,
      data: null,
      varyPath: c,
      slots: null,
      prefetchHints: 0,
    };
  }
  function v(e, t, r, n, a, l, c) {
    let y = null !== a ? (0, d.splitPathnameIntoParts)(a) : null;
    return (function e(t, r, n, a, l, c, d, y, g, v, b, R) {
      let E = t.d,
        T = void 0 !== E && null === E.r,
        O = T ? n : void 0;
      if (void 0 !== a && !R.treeDivergedFromBase) {
        let e = t.s;
        if ("string" != typeof e && null == e.k);
        else {
          let e = a[0];
          r === s.DEFAULT_SEGMENT_KEY ||
            (!(function (e, t) {
              if ("string" == typeof e || "string" == typeof t) return e === t;
              let [r, n, a] = e,
                [u, l, o] = t;
              return r === u && a === o && n === l;
            })(e, r) &&
              (R.treeDivergedFromBase = !0));
        }
      }
      let j = void 0 !== O ? (O[4] ?? 0) : 0,
        w = t.h ?? j,
        A = (w & u.PrefetchHint.IsRootLayoutOrAbove) != 0,
        C = void 0 !== O ? (O[2] ?? null) : null,
        M = null !== C ? { canonicalUrl: C[0], renderedSearch: g } : null,
        x = null !== M ? M.renderedSearch : g,
        N = _(r, A, d, y, x, M, R),
        I = (0, p.getPartialVaryPath)(N.varyPath),
        F = null,
        L = t.c,
        D = void 0 !== O ? O[1] : void 0;
      if (void 0 !== L)
        for (let [t, r] of L) {
          let n,
            u = void 0 !== D ? D[t] : void 0,
            o = m(r.s, v, b);
          if (void 0 !== a && !R.treeDivergedFromBase) {
            let e = a[1][t];
            void 0 === e
              ? o !== s.DEFAULT_SEGMENT_KEY && (R.treeDivergedFromBase = !0)
              : (e[2] ?? null) !== null || (n = e);
          }
          let p = "string" != typeof o || (0, f.doesStaticSegmentAppearInURL)(o) ? b + 1 : b,
            h = (0, i.appendSegmentRequestKeyPart)(d, t, (0, i.createSegmentRequestKeyPart)(o)),
            y = e(r, o, u, n, l, c, h, I, x, v, p, R);
          (null === F && (F = new Map()), F.set(t, y));
        }
      if (void 0 !== D)
        for (let e in D) {
          if (void 0 !== L && L.has(e)) continue;
          let t = D[e],
            r = (0, i.appendSegmentRequestKeyPart)(d, e, (0, i.createSegmentRequestKeyPart)(t[0])),
            n = (0, h.convertFlightRouterStateToRouteTree)(t, r, I, x, R);
          (null === F && (F = new Map()), F.set(e, n));
        }
      if (T) {
        let e = w & ~u.SubtreePrefetchHints;
        if (null !== F)
          for (let t of F.values()) e = (0, u.propagateSubtreeBits)(e, t.prefetchHints);
        w = e;
      }
      return (
        void 0 !== E &&
          (N.data = {
            rsc: E.r,
            isPartial: "boolean" == typeof E.p ? c : P(E.p),
            varyParams: (0, o.decodeVaryParams)(E.v, l),
            staleTimeSeconds: void 0 !== E.s ? S(E.s) : null,
          }),
        (N.slots = F),
        (N.prefetchHints = w),
        N
      );
    })(
      e,
      m(e.s, y, 0),
      t ?? void 0,
      t ?? void 0,
      r,
      n,
      i.ROOT_SEGMENT_REQUEST_KEY,
      null,
      l,
      y,
      0,
      c,
    );
  }
  function m(e, t, r) {
    if ("string" == typeof e) return e;
    let n = e.k;
    if (null !== n) return [e.n, n, e.t, e.s];
    if (null === t)
      throw new c.InvariantError(
        "Cannot resolve a dynamic segment that has no param value: the response provides no rendered pathname to parse it from.",
      );
    let a = (0, f.parseDynamicParamFromURLPart)(e.t, t, r);
    return [e.n, (0, f.getCacheKeyForDynamicParam)(a), e.t, e.s];
  }
  let b = Symbol();
  function P(e) {
    return (0, l.readFulfilledValue)(e, b) === b;
  }
  function S(e) {
    let t,
      r = e[Symbol.asyncIterator]();
    for (;;) {
      let e = (0, l.readFulfilledValue)(r.next(), void 0);
      if (void 0 === e || e.done) break;
      t = e.value;
    }
    return void 0 === t || isNaN(t) ? null : t;
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
