// Webpack 82282
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { h: () => u, n: () => d });
  var r = n(12115),
    i = n(94577);
  let o = (e) => {
      let t,
        n = new Set(),
        r = (e, r) => {
          let i = "function" == typeof e ? e(t) : e;
          if (!Object.is(i, t)) {
            let e = t;
            ((t = (null != r ? r : "object" != typeof i || null === i)
              ? i
              : Object.assign({}, t, i)),
              n.forEach((n) => n(t, e)));
          }
        },
        i = () => t,
        o = {
          setState: r,
          getState: i,
          getInitialState: () => s,
          subscribe: (e) => (n.add(e), () => n.delete(e)),
          destroy: () => {
            (console.warn(
              "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected.",
            ),
              n.clear());
          },
        },
        s = (t = e(r, i, o));
      return o;
    },
    { useDebugValue: s } = r,
    { useSyncExternalStoreWithSelector: a } = i,
    l = (e) => e;
  function d(e, t = l, n) {
    let r = a(e.subscribe, e.getState, e.getServerState || e.getInitialState, t, n);
    return (s(r), r);
  }
  let c = (e, t) => {
      let n = e ? o(e) : o,
        r = (e, r = t) => d(n, e, r);
      return (Object.assign(r, n), r);
    },
    u = (e, t) => (e ? c(e, t) : c);
};
export default factory;
