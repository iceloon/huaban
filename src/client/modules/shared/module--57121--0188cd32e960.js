// Webpack 57121
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    LoadingBoundaryProvider: function () {
      return R;
    },
    default: function () {
      return T;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(66388),
    l = r(95155),
    o = u._(r(12115)),
    i = r(22909),
    s = r(77584),
    c = r(47600),
    f = r(58465),
    d = r(64872),
    p = r(64777);
  r(35191);
  let h = r(63036),
    y = r(42429);
  r(89226);
  let g = r(37788),
    _ = r(84536),
    v = r(54522);
  function m(e, t, r) {
    let n = e.getClientRects();
    if (0 === n.length) return 0;
    let a = 1 / 0;
    for (let e = 0; e < n.length; e++) {
      let t = n[e];
      t.top < a && (a = t.top);
    }
    return a >= r() && a <= t ? 1 : 2;
  }
  function b(e) {
    let t = o.default.useRef(null);
    return (
      (0, o.useLayoutEffect)(
        () => {
          let { scrollRef: r, renderTree: n } = e,
            a = r.forceScroll ? r.scrollRef : n.data.scrollRef;
          if (null === a || !a.current) return;
          let u = null,
            l = r.hashFragment;
          if (l) {
            if (
              null ===
              (u =
                "top" === l
                  ? document.body
                  : (document.getElementById(l) ?? document.getElementsByName(l)[0] ?? null))
            ) {
              ((a.current = !1), (r.onlyHashChange = !1), (r.hashFragment = null));
              return;
            }
          } else u = t.current;
          if (null === u) return;
          let o = !1;
          ((0, f.disableSmoothScrollDuringRouteTransition)(
            () => {
              let e = document.documentElement,
                t = null,
                r = null,
                n = null,
                i = () => {
                  var r;
                  let a, u;
                  return (
                    null === n &&
                      ((r = t),
                      (n =
                        !Number.isFinite(
                          (u = Number.parseFloat((a = getComputedStyle(e).scrollPaddingTop))),
                        ) || u < 0
                          ? 0
                          : a.endsWith("px")
                            ? u
                            : a.endsWith("%")
                              ? (u / 100) * r
                              : 0)),
                    n
                  );
                };
              (l || ((t = e.clientHeight), 0 !== (r = m(u, t, i)))) &&
                (((o = !0), (a.current = !1), l)
                  ? u.scrollIntoView()
                  : 1 !== r && ((e.scrollTop = 0), 2 === m(u, t, i) && u.scrollIntoView()));
            },
            { dontForceLayout: !0, onlyHashChange: r.onlyHashChange },
          ),
            o && ((r.onlyHashChange = !1), (r.hashFragment = null)));
        },
        void 0,
      ),
      (0, l.jsx)(o.Fragment, { ref: t, children: e.children })
    );
  }
  function P({ children: e, renderTree: t }) {
    let r = (0, o.useContext)(i.GlobalLayoutRouterContext);
    if (!r) throw Error("invariant global layout router not mounted");
    return (0, l.jsx)(b, { scrollRef: r.scrollRef, renderTree: t, children: e });
  }
  function S({
    tree: e,
    segmentPath: t,
    debugNameContext: r,
    renderTree: n,
    params: a,
    url: u,
    isActive: c,
  }) {
    let f,
      d = (0, o.useContext)(i.GlobalLayoutRouterContext);
    if (((0, o.useContext)(g.NavigationPromisesContext), !d))
      throw Error("invariant global layout router not mounted");
    let p = null !== n.data.prefetchRsc ? n.data.prefetchRsc : n.data.rsc,
      h = (0, o.useDeferredValue)(n.data.rsc, p);
    if ((0, v.isDeferredRsc)(h)) {
      let e = (0, o.use)(h);
      (null === e && (0, o.use)(s.unresolvedThenable), (f = e));
    } else (null === h && (0, o.use)(s.unresolvedThenable), (f = h));
    let y = f;
    return (0, l.jsx)(i.LayoutRouterContext.Provider, {
      value: {
        parentTree: e,
        parentRenderTree: n,
        parentSegmentPath: t,
        parentParams: a,
        parentLoadingData: null,
        debugNameContext: r,
        url: u,
        isActive: c,
      },
      children: y,
    });
  }
  function R({ loading: e, children: t }) {
    let r = (0, o.use)(i.LayoutRouterContext);
    return null === r
      ? t
      : (0, l.jsx)(i.LayoutRouterContext.Provider, {
          value: {
            parentTree: r.parentTree,
            parentRenderTree: r.parentRenderTree,
            parentSegmentPath: r.parentSegmentPath,
            parentParams: r.parentParams,
            parentLoadingData: e,
            debugNameContext: r.debugNameContext,
            url: r.url,
            isActive: r.isActive,
          },
          children: t,
        });
  }
  function E({ name: e, loading: t, children: r }) {
    if (null !== t) {
      let n = t[0],
        a = t[1],
        u = t[2];
      return (0, l.jsx)(o.Suspense, {
        name: e,
        fallback: (0, l.jsxs)(l.Fragment, { children: [a, u, n] }),
        children: r,
      });
    }
    return (0, l.jsx)(l.Fragment, { children: r });
  }
  function T({
    parallelRouterKey: e,
    error: t,
    errorStyles: r,
    errorScripts: n,
    templateStyles: a,
    templateScripts: u,
    template: f,
    notFound: g,
    forbidden: v,
    unauthorized: m,
    segmentViewBoundaries: b,
  }) {
    let R = (0, o.useContext)(i.LayoutRouterContext);
    if (!R) throw Error("invariant expected layout router to be mounted");
    let {
        parentTree: O,
        parentRenderTree: j,
        parentSegmentPath: w,
        parentParams: A,
        parentLoadingData: C,
        url: M,
        isActive: x,
        debugNameContext: N,
      } = R,
      I = O[0],
      F = null === w ? [e] : w.concat([I, e]),
      L = O[1][e],
      D = j.slots?.get(e);
    (void 0 === L || void 0 === D) && (0, o.use)(s.unresolvedThenable);
    let U = L[0],
      k = (0, h.createSegmentKey)(U),
      H = (0, y.useRouterBFCache)(L, D, k),
      B = [];
    do {
      let e = H.tree,
        o = H.renderTree,
        s = H.stateKey,
        h = e[0],
        y = A;
      if (Array.isArray(h)) {
        let e = h[0],
          t = h[1],
          r = h[2],
          n = (0, _.getParamValueFromCacheKey)(t, r);
        null !== n && (y = { ...A, [e]: n });
      }
      let b = (function (e) {
          if ("/" === e) return "/";
          if ("string" == typeof e)
            if ("(__SLOT__)" === e) return;
            else return e + "/";
          return e[1] + "/";
        })(h),
        R = b ?? N,
        T = void 0 === b ? void 0 : N,
        O = (0, l.jsxs)(P, {
          renderTree: o,
          children: [
            (0, l.jsx)(c.ErrorBoundary, {
              errorComponent: t,
              errorStyles: r,
              errorScripts: n,
              children: (0, l.jsx)(E, {
                name: T,
                loading: C,
                children: (0, l.jsx)(p.HTTPAccessFallbackBoundary, {
                  notFound: g,
                  forbidden: v,
                  unauthorized: m,
                  children: (0, l.jsxs)(d.RedirectBoundary, {
                    children: [
                      (0, l.jsx)(S, {
                        url: M,
                        tree: e,
                        params: y,
                        renderTree: o,
                        segmentPath: F,
                        debugNameContext: R,
                        isActive: x && s === k,
                      }),
                      null,
                    ],
                  }),
                }),
              }),
            }),
            null,
          ],
        }),
        j = (0, l.jsxs)(i.TemplateContext.Provider, { value: O, children: [a, u, f] }, s);
      (B.push(j), (H = H.next));
    } while (null !== H);
    return B;
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
