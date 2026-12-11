// Webpack 79620
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n,
    a = {
      ParamsChange: function () {
        return _;
      },
      appendLayoutVaryPath: function () {
        return f;
      },
      cloneVaryPathWithNewSearchParams: function () {
        return y;
      },
      compareParams: function () {
        return v;
      },
      didReadChangedParam: function () {
        return m;
      },
      finalizeVaryPath: function () {
        return d;
      },
      getFulfilledRouteVaryPath: function () {
        return c;
      },
      getFulfilledSegmentVaryPath: function () {
        return function e(t, r) {
          return {
            id: t.id,
            value: null === t.id || r.has(t.id) ? t.value : o.Fallback,
            isRootParam: t.isRootParam,
            parent: null === t.parent ? null : e(t.parent, r),
          };
        };
      },
      getPartialVaryPath: function () {
        return p;
      },
      getRenderedSearchFromVaryPath: function () {
        return g;
      },
      getRouteVaryPath: function () {
        return s;
      },
      getSegmentVaryPathForRequest: function () {
        return h;
      },
      getShellSegmentVaryPath: function () {
        return function e(t) {
          return {
            id: t.id,
            value: null === t.id || !0 === t.isRootParam ? t.value : o.Fallback,
            isRootParam: t.isRootParam,
            parent: null === t.parent ? null : e(t.parent),
          };
        };
      },
    };
  for (var u in a) Object.defineProperty(t, u, { enumerable: !0, get: a[u] });
  let l = r(77565),
    o = r(76849),
    i = r(28854);
  function s(e, t, r) {
    return {
      id: null,
      value: e,
      isRootParam: !1,
      parent: {
        id: i.SEARCH_PARAMS_VARY_ID,
        value: t,
        isRootParam: !1,
        parent: { id: null, value: r, isRootParam: !1, parent: null },
      },
    };
  }
  function c(e, t, r, n) {
    return {
      id: null,
      value: e,
      isRootParam: !1,
      parent: {
        id: i.SEARCH_PARAMS_VARY_ID,
        value: t,
        isRootParam: !1,
        parent: { id: null, value: n ? r : o.Fallback, isRootParam: !1, parent: null },
      },
    };
  }
  function f(e, t, r, n) {
    return { id: r, value: t, isRootParam: n, parent: e };
  }
  function d(e, t, r) {
    let n = r;
    return (
      null !== t && (n = { id: i.SEARCH_PARAMS_VARY_ID, value: t, isRootParam: !1, parent: r }),
      { id: null, value: e, isRootParam: !1, parent: n }
    );
  }
  function p(e) {
    let t = e.parent;
    return null !== t && t.id === i.SEARCH_PARAMS_VARY_ID ? t.parent : t;
  }
  function h(e, t) {
    let r = t.varyPath;
    if (e === l.FetchStrategy.RuntimeShell || e === l.FetchStrategy.StaticShell)
      return t.shellVaryPath;
    let n = r.parent;
    return null !== n &&
      n.id === i.SEARCH_PARAMS_VARY_ID &&
      e !== l.FetchStrategy.Full &&
      e !== l.FetchStrategy.PPRRuntime
      ? d(r.value, o.Fallback, p(r))
      : r;
  }
  function y(e, t) {
    let r = e.parent;
    return null === r || r.id !== i.SEARCH_PARAMS_VARY_ID ? e : d(e.value, t, p(e));
  }
  function g(e) {
    let t = e;
    for (; null !== t; ) {
      if (t.id === i.SEARCH_PARAMS_VARY_ID) {
        let e = t.value;
        if ("string" == typeof e) return e;
        break;
      }
      t = t.parent;
    }
    return null;
  }
  var _ =
    (((n = {})[(n.None = 0)] = "None"),
    (n[(n.SearchParams = 1)] = "SearchParams"),
    (n[(n.PathParam = 2)] = "PathParam"),
    n);
  function v(e, t) {
    let r = e,
      n = t,
      a = 0;
    for (; null !== r && null !== n; ) {
      if (r.value !== n.value) {
        let e = r.id;
        if (null === e);
        else {
          if (e !== i.SEARCH_PARAMS_VARY_ID) return 2;
          a = 1;
        }
      }
      ((r = r.parent), (n = n.parent));
    }
    return a;
  }
  function m(e, t, r) {
    let n = e,
      a = t,
      u = null;
    for (; null !== n && null !== a; ) {
      if (n.value !== a.value) {
        let e = n.id;
        if (null === e);
        else if (
          (null === u && (null === r || null === (u = (0, i.readVaryParams)(r)))) ||
          u.has(e)
        )
          return !0;
      }
      ((n = n.parent), (a = a.parent));
    }
    return !1;
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
