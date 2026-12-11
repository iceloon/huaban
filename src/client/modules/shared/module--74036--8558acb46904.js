// Webpack 74036
const factory = (e, t, r) => {
  "use strict";
  let n, a;
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "default", {
      enumerable: !0,
      get: function () {
        return H;
      },
    }));
  let u = r(73623),
    l = r(66388),
    o = r(95155),
    i = l._(r(12115)),
    s = r(22909),
    c = r(29453),
    f = r(63036),
    d = r(37788),
    p = r(55437),
    h = r(54728),
    y = r(70894),
    g = r(64872),
    _ = r(77584),
    v = r(95888),
    m = r(48512),
    b = r(62496),
    P = r(70530),
    S = r(70156),
    R = r(77668),
    E = r(23159),
    T = r(57080),
    O = r(24972),
    j = u._(r(11543)),
    w = u._(r(27123)),
    A = r(90484),
    C = r(53887),
    M = {};
  function x() {
    if (void 0 === window.navigation) return !1;
    let e = window.navigation.activation?.entry,
      t = window.navigation.currentEntry;
    return null != e && null != t && e.key !== t.key && window.history.state?.__NA === !0;
  }
  let N = !1,
    I = !1;
  function F(e) {
    if (e) {
      if (!e.__NA) return void window.location.reload();
      (0, R.traverse)(window.location.href, e.__PRIVATE_NEXTJS_INTERNALS_TREE);
    }
  }
  function L({ appRouterState: e }) {
    return (
      (0, i.useInsertionEffect)(() => {
        let { tree: t, pushRef: r, canonicalUrl: n, renderedSearch: a } = e;
        if (!N && ((N = !0), x())) return void (0, h.setLastCommittedTree)(t);
        let u = {
          ...(r.preserveCustomHistoryState ? window.history.state : {}),
          __NA: !0,
          __PRIVATE_NEXTJS_INTERNALS_TREE: { tree: t, renderedSearch: a },
        };
        (r.pendingPush && (0, c.createHrefFromUrl)(new URL(window.location.href)) !== n
          ? ((r.pendingPush = !1), window.history.pushState(u, "", n))
          : window.history.replaceState(u, "", n),
          (0, h.setLastCommittedTree)(t));
      }, [e]),
      (0, i.useEffect)(() => {
        (0, O.pingVisibleLinks)(e.nextUrl, e.root);
      }, [e.nextUrl, e.root]),
      null
    );
  }
  function D(e) {
    null == e && (e = {});
    let t = window.history.state,
      r = t?.__NA;
    r && (e.__NA = r);
    let n = t?.__PRIVATE_NEXTJS_INTERNALS_TREE;
    return (n && (e.__PRIVATE_NEXTJS_INTERNALS_TREE = n), e);
  }
  function U({ headRenderTree: e }) {
    let t = e.data.rsc,
      r = e.data.prefetchRsc,
      n = null !== r ? r : t;
    return (0, i.useDeferredValue)(t, n);
  }
  function k({ actionQueue: e, globalError: t, webSocket: r, staticIndicatorState: n }) {
    let a = (0, p.useActionQueue)(e),
      { canonicalUrl: u } = a,
      { searchParams: l, pathname: c } = (0, i.useMemo)(() => {
        let e = new URL(u, window.location.href);
        return {
          searchParams: e.searchParams,
          pathname: (0, m.hasBasePath)(e.pathname) ? (0, v.removeBasePath)(e.pathname) : e.pathname,
        };
      }, [u]);
    ((0, i.useEffect)(() => {
      let e = (0, b.extractSourcePageFromFlightRouterState)(a.tree);
      void 0 !== e ? (window.next.__internal_src_page = e) : delete window.next.__internal_src_page;
    }, [a.tree]),
      (0, i.useEffect)(() => {
        function e(e) {
          e.persisted &&
            window.history.state?.__PRIVATE_NEXTJS_INTERNALS_TREE &&
            ((M.pendingMpaPath = void 0),
            (0, R.restore)(
              new URL(window.location.href),
              window.history.state.__PRIVATE_NEXTJS_INTERNALS_TREE,
            ));
        }
        return (
          window.addEventListener("pageshow", e),
          () => {
            window.removeEventListener("pageshow", e);
          }
        );
      }, []),
      (0, i.useEffect)(() => {
        function e(e) {
          let t = "reason" in e ? e.reason : e.error;
          if ((0, T.isRedirectError)(t)) {
            e.preventDefault();
            let r = (0, E.getURLFromRedirectError)(t);
            "push" === (0, E.getRedirectTypeFromError)(t)
              ? S.publicAppRouterInstance.push(r, {})
              : S.publicAppRouterInstance.replace(r, {});
          }
        }
        return (
          window.addEventListener("error", e),
          window.addEventListener("unhandledrejection", e),
          () => {
            (window.removeEventListener("error", e),
              window.removeEventListener("unhandledrejection", e));
          }
        );
      }, []));
    let { pushRef: h } = a;
    if (h.mpaNavigation) {
      if (M.pendingMpaPath !== u) {
        let e = window.location;
        (h.pendingPush ? e.assign(u) : e.replace(u), (M.pendingMpaPath = u));
      }
      throw _.unresolvedThenable;
    }
    (0, i.useEffect)(() => {
      let e = window.history.pushState.bind(window.history),
        t = window.history.replaceState.bind(window.history),
        r = (e) => {
          let t = window.location.href,
            r = window.history.state?.__PRIVATE_NEXTJS_INTERNALS_TREE;
          (0, R.restore)(new URL(e ?? t, t), r);
        };
      ((window.history.pushState = function (t, n, a) {
        return (t?.__NA || t?._N || ((t = D(t)), a && r(a)), e(t, n, a));
      }),
        (window.history.replaceState = function (e, n, a) {
          return (e?.__NA || e?._N || ((e = D(e)), a && r(a)), t(e, n, a));
        }));
      let n = (e) => F(e.state);
      return (
        window.addEventListener("popstate", n),
        !I && ((I = !0), x() && F(window.history.state)),
        () => {
          ((window.history.pushState = e),
            (window.history.replaceState = t),
            window.removeEventListener("popstate", n));
        }
      );
    }, []);
    let { root: P, tree: O, nextUrl: w, scrollRef: C, previousNextUrl: N } = a,
      H = (0, i.useMemo)(() => (0, b.getSelectedParams)(O), [O]),
      V = (0, i.useMemo)(
        () => ({
          parentTree: O,
          parentRenderTree: P.tree,
          parentSegmentPath: null,
          parentParams: {},
          parentLoadingData: null,
          debugNameContext: "/",
          url: u,
          isActive: !0,
        }),
        [O, P, u],
      ),
      $ = (0, i.useMemo)(
        () => ({ tree: O, scrollRef: C, nextUrl: w, previousNextUrl: N }),
        [O, C, w, N],
      ),
      K = (0, o.jsx)(U, { headRenderTree: P.head }, (0, f.createHeadKey)(P.head.varyPath)),
      q = (0, o.jsxs)(g.RedirectBoundary, {
        children: [
          K,
          (0, o.jsx)(A.RootLayoutBoundary, { children: P.tree.data.rsc }),
          (0, o.jsx)(y.AppRouterAnnouncer, { tree: O }),
        ],
      });
    return (
      (q = (0, o.jsx)(j.default, { errorComponent: t[0], errorStyles: t[1], children: q })),
      (0, o.jsxs)(o.Fragment, {
        children: [
          (0, o.jsx)(L, { appRouterState: a }),
          (0, o.jsx)(B, {}),
          (0, o.jsx)(d.NavigationPromisesContext.Provider, {
            value: null,
            children: (0, o.jsx)(d.PathParamsContext.Provider, {
              value: H,
              children: (0, o.jsx)(d.PathnameContext.Provider, {
                value: c,
                children: (0, o.jsx)(d.SearchParamsContext.Provider, {
                  value: l,
                  children: (0, o.jsx)(s.GlobalLayoutRouterContext.Provider, {
                    value: $,
                    children: (0, o.jsx)(s.AppRouterContext.Provider, {
                      value: S.publicAppRouterInstance,
                      children: (0, o.jsx)(s.LayoutRouterContext.Provider, {
                        value: V,
                        children: q,
                      }),
                    }),
                  }),
                }),
              }),
            }),
          }),
        ],
      })
    );
  }
  function H({ actionQueue: e, globalErrorState: t, webSocket: r, staticIndicatorState: n }) {
    (0, P.useNavFailureHandler)();
    let a = (0, o.jsx)(k, {
      actionQueue: e,
      globalError: t,
      webSocket: r,
      staticIndicatorState: n,
    });
    return (0, o.jsx)(j.default, { errorComponent: w.default, children: a });
  }
  function B() {
    let [, e] = i.default.useState(0),
      t = n?.size ?? 0;
    (0, i.useEffect)(() => {
      if (!n || !a) return;
      let r = () => e((e) => e + 1);
      return (
        a.add(r),
        t !== n.size && r(),
        () => {
          a.delete(r);
        }
      );
    }, [t, e]);
    let r = (0, C.getAssetTokenQuery)();
    return [...(n || [])].map((e, t) =>
      (0, o.jsx)("link", { rel: "stylesheet", href: `${e}${r}`, precedence: "next" }, t),
    );
  }
  ((n = new Set()),
    (a = new Set()),
    (globalThis._N_E_STYLE_LOAD = function (e) {
      if (!n || !a) return Promise.resolve();
      let t = n.size;
      return (n.add(e), n.size !== t && a.forEach((e) => e()), Promise.resolve());
    }),
    ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
      void 0 === t.default.__esModule &&
      (Object.defineProperty(t.default, "__esModule", { value: !0 }),
      Object.assign(t.default, t),
      (e.exports = t.default)));
};
export default factory;
