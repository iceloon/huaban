// Webpack 70156
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    createMutableActionQueue: function () {
      return h;
    },
    getCurrentAppRouterState: function () {
      return y;
    },
    publicAppRouterInstance: function () {
      return g;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(74616),
    l = r(1280),
    o = r(12115),
    i = r(38108);
  (r(17144), r(55437), r(54522), r(70127), r(28720), r(145));
  let s = r(77668),
    c = r(91032);
  function f(e, t, r) {
    e.pending === t && ((e.pending = t.next), null !== e.pending)
      ? d({ actionQueue: e, action: e.pending, setState: r })
      : null === e.pending &&
        (e.wasPreempted && ((e.wasPreempted = !1), (0, o.startTransition)(() => r(e.state))),
        e.needsRefresh && ((e.needsRefresh = !1), e.dispatch({ type: u.ACTION_REFRESH }, r)));
  }
  function d({ actionQueue: e, action: t, setState: r }) {
    let n,
      a = e.state;
    e.pending = t;
    let l = t.payload;
    function o(n) {
      (f(e, t, r), t.reject(n));
    }
    function s(n) {
      if (t.discarded) {
        (t.payload.type === u.ACTION_SERVER_ACTION &&
          t.payload.didRevalidate &&
          (e.needsRefresh = !0),
          f(e, t, r));
        return;
      }
      ((e.state = n), f(e, t, r), t.resolve(n));
    }
    try {
      n = e.action(a, l);
    } catch (e) {
      o(e);
      return;
    }
    (0, i.isThenable)(n) ? n.then(s, o) : s(n);
  }
  let p = null;
  function h(e) {
    let t = {
      state: e,
      dispatch: (e, r) =>
        (function (e, t, r) {
          let n = { resolve: r, reject: () => {} };
          if (t.type !== u.ACTION_RESTORE) {
            let e = new Promise((e, t) => {
              n = { resolve: e, reject: t };
            });
            (0, o.startTransition)(() => {
              r(e);
            });
          }
          let a = { payload: t, next: null, resolve: n.resolve, reject: n.reject };
          null === e.pending
            ? ((e.last = a), d({ actionQueue: e, action: a, setState: r }))
            : t.type === u.ACTION_NAVIGATE || t.type === u.ACTION_RESTORE
              ? ((e.pending.discarded = !0),
                (e.wasPreempted = !0),
                (a.next = e.pending.next),
                e.last === e.pending && (e.last = a),
                d({ actionQueue: e, action: a, setState: r }))
              : (null !== e.last && (e.last.next = a), (e.last = a));
        })(t, e, r),
      action: l.reducer,
      pending: null,
      last: null,
    };
    if (null !== p)
      throw Error("Internal Next.js Error: createMutableActionQueue was called more than once");
    return ((p = t), t);
  }
  function y() {
    return null !== p ? p.state : null;
  }
  let g = {
    back: () => window.history.back(),
    forward: () => window.history.forward(),
    prefetch: c.prefetchRoute,
    replace: s.replace,
    push: s.push,
    refresh: s.refresh,
    hmrRefresh: s.hmrRefresh,
    bfcacheId: "0",
  };
  (window.next && (window.next.router = g),
    ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
      void 0 === t.default.__esModule &&
      (Object.defineProperty(t.default, "__esModule", { value: !0 }),
      Object.assign(t.default, t),
      (e.exports = t.default)));
};
export default factory;
