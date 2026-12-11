// Webpack 11844
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { IM: () => C, Fs: () => I, Z8: () => T, bu: () => E });
  var s = r(15398),
    i = r(46959);
  let n = [0, 1, 2, 3];
  function o(e) {
    let t = [];
    for (let r of n) {
      let s = e[r];
      if (void 0 !== s)
        for (let e = 0; e < s.length; e++)
          try {
            s[e]();
          } catch (e) {
            t.push(e);
          }
    }
    if (t.length > 0)
      if (1 === t.length) throw t[0];
      else {
        for (let e of t) console.error(e);
        throw AggregateError(t, "Errors during commit");
      }
  }
  function a(e) {
    let t = [];
    for (let r of e.cells)
      if (r?.type === "effect" && ((r.deps = null), r.cleanup))
        try {
          r.cleanup?.();
        } catch (e) {
          t.push(e);
        } finally {
          r.cleanup = void 0;
        }
    if (t.length > 0)
      if (1 === t.length) throw t[0];
      else {
        for (let e of t) console.error(e);
        throw AggregateError(t, "Errors during cleanup");
      }
  }
  var l = r(46173),
    c = r(68246),
    u = r(10702),
    d = r(22163),
    h = r(95720),
    p = r(63187),
    g = r(10957),
    m = r(207),
    f = r(90757),
    b = r(47226),
    _ = r(69647),
    v = r(90990),
    y = r(12115);
  let S = {
      useState: d.J,
      useReducer: u.W,
      useRef: p.l,
      useMemo: h.K,
      useCallback: g.h,
      useEffect: m.v,
      useLayoutEffect: m.v,
      useInsertionEffect: m.v,
      useEffectEvent: f.J,
      useContext: b.Y,
      use: b.Y,
      useSyncExternalStore: _.r,
      useDebugValue: v.M,
    },
    w =
      y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE ??
      y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    x =
      null == w
        ? null
        : "H" in w
          ? {
              get current() {
                return w.H;
              },
              set current(e) {
                w.H = e;
              },
            }
          : "ReactCurrentDispatcher" in w
            ? {
                get current() {
                  return w.ReactCurrentDispatcher.current;
                },
                set current(e) {
                  w.ReactCurrentDispatcher.current = e;
                },
              }
            : null;
  function I(e, t, r, s) {
    return {
      hook: e,
      root: t,
      markDirty: r,
      devStrictMode: s,
      cells: [],
      contextDeps: null,
      wipContextDeps: null,
      commitCallbacks: null,
      wipCommitCallbacks: null,
      memoCache: { current: null, workInProgress: null, index: 0 },
      renderPendingCells: null,
      currentIndex: 0,
      isFirstRender: !0,
      isMounted: !1,
      isNeverMounted: !0,
    };
  }
  function E(e) {
    if (!e.isMounted) throw Error("Tried to unmount a fiber that is already unmounted");
    ((e.isMounted = !1), a(e));
  }
  function T(e, t) {
    let r;
    if (((e.memoCache.workInProgress = null), null !== e.renderPendingCells)) {
      for (let t of e.renderPendingCells) t.renderQueue = null;
      e.renderPendingCells.clear();
    }
    let n = 0;
    do {
      if (++n > 25)
        throw Error(
          "Too many re-renders. tap limits the number of renders to prevent an infinite loop.",
        );
      ((e.memoCache.index = 0),
        (0, s.zT)(e, () => {
          r = (function (e) {
            if (!x) return e();
            let t = x.current;
            x.current = S;
            try {
              return e();
            } finally {
              x.current = t;
            }
          })(() => e.hook(...t));
        }));
    } while ((e.renderPendingCells?.size ?? 0) > 0);
    return ((0, i.SY)(e), r);
  }
  function C(e) {
    let t = e.wipCommitCallbacks ?? e.commitCallbacks ?? [];
    ((e.wipCommitCallbacks = null),
      (e.commitCallbacks = t),
      (e.isMounted = !0),
      (e.contextDeps = e.wipContextDeps),
      (0, c.Yd)(e.root),
      null !== e.memoCache.workInProgress &&
        ((e.memoCache.current = e.memoCache.workInProgress), (e.memoCache.workInProgress = null)),
      l.y &&
        e.isNeverMounted &&
        "root" === e.devStrictMode &&
        ((e.isNeverMounted = !1), o(t), a(e)),
      (e.isNeverMounted = !1),
      o(t));
  }
};
export default factory;
