// Webpack 74645
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    ReadonlyURLSearchParams: function () {
      return o.ReadonlyURLSearchParams;
    },
    RedirectType: function () {
      return d.RedirectType;
    },
    ServerInsertedHTMLContext: function () {
      return c.ServerInsertedHTMLContext;
    },
    forbidden: function () {
      return d.forbidden;
    },
    notFound: function () {
      return d.notFound;
    },
    permanentRedirect: function () {
      return d.permanentRedirect;
    },
    redirect: function () {
      return d.redirect;
    },
    unauthorized: function () {
      return d.unauthorized;
    },
    unstable_isUnrecognizedActionError: function () {
      return f.unstable_isUnrecognizedActionError;
    },
    unstable_rethrow: function () {
      return d.unstable_rethrow;
    },
    useParams: function () {
      return m;
    },
    usePathname: function () {
      return _;
    },
    useRouter: function () {
      return v;
    },
    useSearchParams: function () {
      return g;
    },
    useSelectedLayoutSegment: function () {
      return P;
    },
    useSelectedLayoutSegments: function () {
      return b;
    },
    useServerInsertedHTML: function () {
      return c.useServerInsertedHTML;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(66388)._(r(12115)),
    l = r(22909),
    o = r(37788),
    i = r(78237),
    s = r(2522),
    c = r(39862),
    f = r(94454),
    d = r(10208),
    {
      instrumentParamsForClientValidation: p,
      instrumentSearchParamsForClientValidation: h,
      expectCompleteParamsInClientValidation: y,
    } = {};
  function g() {
    s.useDynamicSearchParams?.("useSearchParams()");
    let e = (0, u.useContext)(o.SearchParamsContext);
    return (0, u.useMemo)(() => (e ? new o.ReadonlyURLSearchParams(e) : null), [e]);
  }
  function _() {
    return (s.useDynamicRouteParams?.("usePathname()"), (0, u.useContext)(o.PathnameContext));
  }
  function v() {
    let e = (0, u.useContext)(l.AppRouterContext);
    if (null === e) throw Error("invariant expected app router to be mounted");
    let t = (0, u.useContext)(l.LayoutRouterContext),
      r = t?.parentRenderTree.data.bfcacheId ?? 0;
    return (0, u.useMemo)(
      () => ({
        back: e.back,
        forward: e.forward,
        refresh: e.refresh,
        hmrRefresh: e.hmrRefresh,
        push: e.push,
        replace: e.replace,
        prefetch: e.prefetch,
        experimental_gesturePush: e.experimental_gesturePush,
        bfcacheId: "_b_" + r + "_",
      }),
      [e, r],
    );
  }
  function m() {
    return (s.useDynamicRouteParams?.("useParams()"), (0, u.useContext)(o.PathParamsContext));
  }
  function b(e = "children") {
    s.useDynamicRouteParams?.("useSelectedLayoutSegments()");
    let t = (0, u.useContext)(l.LayoutRouterContext);
    return t ? (0, i.getSelectedLayoutSegmentPath)(t.parentTree, e) : null;
  }
  function P(e = "children") {
    (s.useDynamicRouteParams?.("useSelectedLayoutSegment()"),
      (0, u.useContext)(o.NavigationPromisesContext));
    let t = b(e);
    return (0, i.computeSelectedLayoutSegment)(t, e);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
