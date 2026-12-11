// Webpack 24972
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    IDLE_LINK_STATUS: function () {
      return f;
    },
    PENDING_LINK_STATUS: function () {
      return c;
    },
    getLinkForCurrentNavigation: function () {
      return h;
    },
    mountFormInstance: function () {
      return P;
    },
    mountLinkInstance: function () {
      return b;
    },
    onLinkVisibilityChanged: function () {
      return R;
    },
    onNavigationIntent: function () {
      return E;
    },
    pingVisibleLinks: function () {
      return O;
    },
    setLinkForCurrentNavigation: function () {
      return d;
    },
    unmountLinkForCurrentNavigation: function () {
      return p;
    },
    unmountPrefetchableInstance: function () {
      return S;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(77565),
    l = r(26452),
    o = r(57705),
    i = r(12115),
    s = null,
    c = { pending: !0 },
    f = { pending: !1 };
  function d(e) {
    (0, i.startTransition)(() => {
      (s?.setOptimisticLinkStatus(f), e?.setOptimisticLinkStatus(c), (s = e));
    });
  }
  function p(e) {
    s === e && (s = null);
  }
  function h() {
    return s;
  }
  let y = "function" == typeof WeakMap ? new WeakMap() : new Map(),
    g = new Set(),
    _ =
      "function" == typeof IntersectionObserver
        ? new IntersectionObserver(
            function (e) {
              for (let t = e.length - 1; t >= 0; t--) {
                let r = e[t],
                  n = r.intersectionRatio > 0;
                R(r.target, n);
              }
            },
            { rootMargin: "200px" },
          )
        : null;
  function v(e, t) {
    (void 0 !== y.get(e) && S(e), y.set(e, t), null !== _ && _.observe(e));
  }
  function m(e) {
    {
      let { createPrefetchURL: t } = r(28720);
      try {
        return t(e);
      } catch {
        return (
          ("function" == typeof reportError ? reportError : console.error)(
            `Cannot prefetch '${e}' because it cannot be converted to a URL.`,
          ),
          null
        );
      }
    }
  }
  function b(e, t, r, n, a, u, l) {
    if (a) {
      let a = m(t);
      if (null !== a) {
        let t = {
          router: r,
          fetchStrategy: n,
          isVisible: !1,
          prefetchTask: null,
          prefetchHref: a.href,
          setOptimisticLinkStatus: u,
          ownerStack: l,
        };
        return (v(e, t), t);
      }
    }
    return {
      router: r,
      fetchStrategy: n,
      isVisible: !1,
      prefetchTask: null,
      prefetchHref: null,
      setOptimisticLinkStatus: u,
      ownerStack: l,
    };
  }
  function P(e, t, r, n) {
    let a = m(t);
    null === a ||
      v(e, {
        router: r,
        fetchStrategy: n,
        isVisible: !1,
        prefetchTask: null,
        prefetchHref: a.href,
        setOptimisticLinkStatus: null,
      });
  }
  function S(e) {
    let t = y.get(e);
    if (void 0 !== t) {
      (y.delete(e), g.delete(t));
      let r = t.prefetchTask;
      null !== r && (0, o.cancelPrefetchTask)(r);
    }
    null !== _ && _.unobserve(e);
  }
  function R(e, t) {
    let r = y.get(e);
    void 0 !== r &&
      ((r.isVisible = t), t ? g.add(r) : g.delete(r), T(r, u.PrefetchPriority.Default));
  }
  function E(e, t) {
    let r = y.get(e);
    void 0 !== r && void 0 !== r && T(r, u.PrefetchPriority.Intent);
  }
  function T(e, t) {
    {
      let n = e.prefetchTask;
      if (!e.isVisible) {
        null !== n && (0, o.cancelPrefetchTask)(n);
        return;
      }
      let { getCurrentAppRouterState: a } = r(70156),
        u = a();
      if (null !== u)
        if (null === n) {
          let r = u.nextUrl,
            n = (0, l.createCacheKey)(e.prefetchHref, r);
          e.prefetchTask = (0, o.schedulePrefetchTask)(n, u.root, e.fetchStrategy, t, null, null);
        } else (0, o.reschedulePrefetchTask)(n, u.root, e.fetchStrategy, t);
    }
  }
  function O(e, t) {
    for (let r of g) {
      let n = r.prefetchTask;
      if (null !== n && !(0, o.isPrefetchTaskDirty)(n, e, t)) continue;
      null !== n && (0, o.cancelPrefetchTask)(n);
      let a = (0, l.createCacheKey)(r.prefetchHref, e);
      r.prefetchTask = (0, o.schedulePrefetchTask)(
        a,
        t,
        r.fetchStrategy,
        u.PrefetchPriority.Default,
        null,
        null,
      );
    }
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
