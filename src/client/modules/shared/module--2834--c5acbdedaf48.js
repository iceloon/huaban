// Webpack 2834
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Kq: () => h, bN: () => c });
  var n = r(12115);
  r(30789);
  var i = { notify() {}, get: () => [] },
    a =
      "u" > typeof window && void 0 !== window.document && void 0 !== window.document.createElement,
    o = "u" > typeof navigator && "ReactNative" === navigator.product,
    l = a || o ? n.useLayoutEffect : n.useEffect;
  function u(e, t) {
    return e === t ? 0 !== e || 0 !== t || 1 / e == 1 / t : e != e && t != t;
  }
  function c(e, t) {
    if (u(e, t)) return !0;
    if ("object" != typeof e || null === e || "object" != typeof t || null === t) return !1;
    let r = Object.keys(e),
      n = Object.keys(t);
    if (r.length !== n.length) return !1;
    for (let n = 0; n < r.length; n++)
      if (!Object.prototype.hasOwnProperty.call(t, r[n]) || !u(e[r[n]], t[r[n]])) return !1;
    return !0;
  }
  var s = Symbol.for("react-redux-context"),
    f = "u" > typeof globalThis ? globalThis : {},
    d = (function () {
      if (!n.createContext) return {};
      let e = (f[s] ??= new Map()),
        t = e.get(n.createContext);
      return (t || ((t = n.createContext(null)), e.set(n.createContext, t)), t);
    })(),
    h = function (e) {
      let { children: t, context: r, serverState: a, store: o } = e,
        u = n.useMemo(() => {
          let e = (function (e) {
            let t,
              r = i,
              n = 0,
              a = !1;
            function o() {
              c.onStateChange && c.onStateChange();
            }
            function l() {
              if ((n++, !t)) {
                let n, i;
                ((t = e.subscribe(o)),
                  (n = null),
                  (i = null),
                  (r = {
                    clear() {
                      ((n = null), (i = null));
                    },
                    notify() {
                      let e = n;
                      for (; e; ) (e.callback(), (e = e.next));
                    },
                    get() {
                      let e = [],
                        t = n;
                      for (; t; ) (e.push(t), (t = t.next));
                      return e;
                    },
                    subscribe(e) {
                      let t = !0,
                        r = (i = { callback: e, next: null, prev: i });
                      return (
                        r.prev ? (r.prev.next = r) : (n = r),
                        function () {
                          t &&
                            null !== n &&
                            ((t = !1),
                            r.next ? (r.next.prev = r.prev) : (i = r.prev),
                            r.prev ? (r.prev.next = r.next) : (n = r.next));
                        }
                      );
                    },
                  }));
              }
            }
            function u() {
              (n--, t && 0 === n && (t(), (t = void 0), r.clear(), (r = i)));
            }
            let c = {
              addNestedSub: function (e) {
                l();
                let t = r.subscribe(e),
                  n = !1;
                return () => {
                  n || ((n = !0), t(), u());
                };
              },
              notifyNestedSubs: function () {
                r.notify();
              },
              handleChangeWrapper: o,
              isSubscribed: function () {
                return a;
              },
              trySubscribe: function () {
                a || ((a = !0), l());
              },
              tryUnsubscribe: function () {
                a && ((a = !1), u());
              },
              getListeners: () => r,
            };
            return c;
          })(o);
          return { store: o, subscription: e, getServerState: a ? () => a : void 0 };
        }, [o, a]),
        c = n.useMemo(() => o.getState(), [o]);
      return (
        l(() => {
          let { subscription: e } = u;
          return (
            (e.onStateChange = e.notifyNestedSubs),
            e.trySubscribe(),
            c !== o.getState() && e.notifyNestedSubs(),
            () => {
              (e.tryUnsubscribe(), (e.onStateChange = void 0));
            }
          );
        }, [u, c]),
        n.createElement((r || d).Provider, { value: u }, t)
      );
    };
};
export default factory;
