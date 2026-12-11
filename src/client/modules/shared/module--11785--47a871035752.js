// Webpack 11785
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { CF: () => v, U1: () => y, VP: () => u, Nc: () => Y, Z0: () => b, aA: () => h });
  var n = r(61754),
    i = r(99050);
  function a(e) {
    return ({ dispatch: t, getState: r }) =>
      (n) =>
      (i) =>
        "function" == typeof i ? i(t, r, e) : n(i);
  }
  var o = a();
  r(41463);
  let l =
    "u" > typeof window && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
      ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
      : function () {
          if (0 != arguments.length)
            return "object" == typeof arguments[0] ? n.Zz : n.Zz.apply(null, arguments);
        };
  function u(e, t) {
    function r(...n) {
      if (t) {
        let r = t(...n);
        if (!r) throw Error(X(0));
        return {
          type: e,
          payload: r.payload,
          ...("meta" in r && { meta: r.meta }),
          ...("error" in r && { error: r.error }),
        };
      }
      return { type: e, payload: n[0] };
    }
    return (
      (r.toString = () => `${e}`),
      (r.type = e),
      (r.match = (t) => (0, n.ve)(t) && t.type === e),
      r
    );
  }
  "u" > typeof window && window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__;
  var c = class e extends Array {
    constructor(...t) {
      (super(...t), Object.setPrototypeOf(this, e.prototype));
    }
    static get [Symbol.species]() {
      return e;
    }
    concat(...e) {
      return super.concat.apply(this, e);
    }
    prepend(...t) {
      return 1 === t.length && Array.isArray(t[0])
        ? new e(...t[0].concat(this))
        : new e(...t.concat(this));
    }
  };
  function s(e) {
    return (0, i.a6)(e) ? (0, i.jM)(e, () => {}) : e;
  }
  function f(e, t, r) {
    return e.has(t) ? e.get(t) : e.set(t, r(t)).get(t);
  }
  let d = "RTK_autoBatch",
    h = () => (e) => ({ payload: e, meta: { [d]: !0 } }),
    p = (e) => (t) => {
      setTimeout(t, e);
    },
    v =
      (e = { type: "raf" }) =>
      (t) =>
      (...r) => {
        let n,
          i = t(...r),
          a = !0,
          o = !1,
          l = !1,
          u = new Set(),
          c =
            "tick" === e.type
              ? queueMicrotask
              : "raf" === e.type
                ? "u" > typeof window && window.requestAnimationFrame
                  ? ((n = window.requestAnimationFrame),
                    (e) => {
                      let t,
                        r,
                        i = !1,
                        a = () => {
                          i || ((i = !0), cancelAnimationFrame(t), clearTimeout(r), e());
                        };
                      ((t = n(a)), (r = setTimeout(a, 100)));
                    })
                  : p(10)
                : "callback" === e.type
                  ? e.queueNotification
                  : p(e.timeout),
          s = () => {
            ((l = !1), o && ((o = !1), u.forEach((e) => e())));
          };
        return Object.assign({}, i, {
          subscribe(e) {
            let t = i.subscribe(() => a && e());
            return (
              u.add(e),
              () => {
                (t(), u.delete(e));
              }
            );
          },
          dispatch(e) {
            try {
              return ((o = !(a = !e?.meta?.[d])) && !l && ((l = !0), c(s)), i.dispatch(e));
            } finally {
              a = !0;
            }
          },
        });
      };
  function y(e) {
    let t,
      r,
      i,
      u = function (e) {
        let {
            thunk: t = !0,
            immutableCheck: r = !0,
            serializableCheck: n = !0,
            actionCreatorCheck: i = !0,
          } = e ?? {},
          l = new c();
        return (t && ("boolean" == typeof t ? l.push(o) : l.push(a(t.extraArgument))), l);
      },
      {
        reducer: s,
        middleware: f,
        devTools: d = !0,
        duplicateMiddlewareCheck: h = !0,
        preloadedState: p,
        enhancers: y,
      } = e || {};
    if ("function" == typeof s) t = s;
    else if ((0, n.Qd)(s)) t = (0, n.HY)(s);
    else throw Error(X(1));
    r = "function" == typeof f ? f(u) : u();
    let g = n.Zz;
    d && (g = l({ trace: !1, ...("object" == typeof d && d) }));
    let m =
        ((i = (0, n.Tw)(...r)),
        function (e) {
          let { autoBatch: t = !0 } = e ?? {},
            r = new c(i);
          return (t && r.push(v("object" == typeof t ? t : void 0)), r);
        }),
      b = g(...("function" == typeof y ? y(m) : m()));
    return (0, n.y$)(t, p, b);
  }
  function g(e) {
    let t,
      r = {},
      n = [],
      i = {
        addCase(e, t) {
          let n = "string" == typeof e ? e : e.type;
          if (!n) throw Error(X(28));
          if (n in r) throw Error(X(29));
          return ((r[n] = t), i);
        },
        addAsyncThunk: (e, t) => (
          t.pending && (r[e.pending.type] = t.pending),
          t.rejected && (r[e.rejected.type] = t.rejected),
          t.fulfilled && (r[e.fulfilled.type] = t.fulfilled),
          t.settled && n.push({ matcher: e.settled, reducer: t.settled }),
          i
        ),
        addMatcher: (e, t) => (n.push({ matcher: e, reducer: t }), i),
        addDefaultCase: (e) => ((t = e), i),
      };
    return (e(i), [r, n, t]);
  }
  let m = Symbol.for("rtk-slice-createasyncthunk"),
    b = (function ({ creators: e } = {}) {
      let t = e?.asyncThunk?.[m];
      return function (e) {
        let r,
          { name: n, reducerPath: a = n } = e;
        if (!n) throw Error(X(11));
        let o =
            ("function" == typeof e.reducers
              ? e.reducers(
                  (function () {
                    function e(e, t) {
                      return { _reducerDefinitionType: "asyncThunk", payloadCreator: e, ...t };
                    }
                    return (
                      (e.withTypes = () => e),
                      {
                        reducer: (e) =>
                          Object.assign({ [e.name]: (...t) => e(...t) }[e.name], {
                            _reducerDefinitionType: "reducer",
                          }),
                        preparedReducer: (e, t) => ({
                          _reducerDefinitionType: "reducerWithPrepare",
                          prepare: e,
                          reducer: t,
                        }),
                        asyncThunk: e,
                      }
                    );
                  })(),
                )
              : e.reducers) || {},
          l = Object.keys(o),
          c = {},
          d = {},
          h = {},
          p = [],
          v = {
            addCase(e, t) {
              let r = "string" == typeof e ? e : e.type;
              if (!r) throw Error(X(12));
              if (r in d) throw Error(X(13));
              return ((d[r] = t), v);
            },
            addMatcher: (e, t) => (p.push({ matcher: e, reducer: t }), v),
            exposeAction: (e, t) => ((h[e] = t), v),
            exposeCaseReducer: (e, t) => ((c[e] = t), v),
          };
        function y() {
          let [t = {}, r = [], n] =
              "function" == typeof e.extraReducers ? g(e.extraReducers) : [e.extraReducers],
            a = { ...t, ...d };
          return (function (e, t) {
            let r,
              [n, a, o] = g(t);
            if ("function" == typeof e) r = () => s(e());
            else {
              let t = s(e);
              r = () => t;
            }
            function l(e = r(), t) {
              let u = [n[t.type], ...a.filter(({ matcher: e }) => e(t)).map(({ reducer: e }) => e)];
              return (
                0 === u.filter((e) => !!e).length && (u = [o]),
                u.reduce((e, r) => {
                  if (r)
                    if ((0, i.Qx)(e)) {
                      let n = r(e, t);
                      return void 0 === n ? e : n;
                    } else {
                      if ((0, i.a6)(e)) return (0, i.jM)(e, (e) => r(e, t));
                      let n = r(e, t);
                      if (void 0 === n) {
                        if (null === e) return e;
                        throw Error(X(9));
                      }
                      return n;
                    }
                  return e;
                }, e)
              );
            }
            return ((l.getInitialState = r), l);
          })(e.initialState, (e) => {
            for (let t in a) e.addCase(t, a[t]);
            for (let t of p) e.addMatcher(t.matcher, t.reducer);
            for (let t of r) e.addMatcher(t.matcher, t.reducer);
            n && e.addDefaultCase(n);
          });
        }
        l.forEach((r) => {
          let i = o[r],
            a = {
              reducerName: r,
              type: `${n}/${r}`,
              createNotation: "function" == typeof e.reducers,
            };
          "asyncThunk" === i._reducerDefinitionType
            ? (function ({ type: e, reducerName: t }, r, n, i) {
                if (!i) throw Error(X(18));
                let {
                    payloadCreator: a,
                    fulfilled: o,
                    pending: l,
                    rejected: u,
                    settled: c,
                    options: s,
                  } = r,
                  f = i(e, a, s);
                (n.exposeAction(t, f),
                  o && n.addCase(f.fulfilled, o),
                  l && n.addCase(f.pending, l),
                  u && n.addCase(f.rejected, u),
                  c && n.addMatcher(f.settled, c),
                  n.exposeCaseReducer(t, {
                    fulfilled: o || x,
                    pending: l || x,
                    rejected: u || x,
                    settled: c || x,
                  }));
              })(a, i, v, t)
            : (function ({ type: e, reducerName: t, createNotation: r }, n, i) {
                let a, o;
                if ("reducer" in n) {
                  if (r && "reducerWithPrepare" !== n._reducerDefinitionType) throw Error(X(17));
                  ((a = n.reducer), (o = n.prepare));
                } else a = n;
                i.addCase(e, a)
                  .exposeCaseReducer(t, a)
                  .exposeAction(t, o ? u(e, o) : u(e));
              })(a, i, v);
        });
        let m = (e) => e,
          b = new Map(),
          w = new WeakMap();
        function O(e, t) {
          return (r || (r = y()), r(e, t));
        }
        function A() {
          return (r || (r = y()), r.getInitialState());
        }
        function j(t, r = !1) {
          function n(e) {
            let i = e[t];
            return (void 0 === i && r && (i = f(w, n, A)), i);
          }
          function i(t = m) {
            return f(
              f(b, r, () => new WeakMap()),
              t,
              () => {
                let n = {};
                for (let [i, a] of Object.entries(e.selectors ?? {}))
                  n[i] = (function (e, t, r, n) {
                    function i(a, ...o) {
                      let l = t(a);
                      return (void 0 === l && n && (l = r()), e(l, ...o));
                    }
                    return ((i.unwrapped = e), i);
                  })(a, t, () => f(w, t, A), r);
                return n;
              },
            );
          }
          return {
            reducerPath: t,
            getSelectors: i,
            get selectors() {
              return i(n);
            },
            selectSlice: n,
          };
        }
        let E = {
          name: n,
          reducer: O,
          actions: h,
          caseReducers: c,
          getInitialState: A,
          ...j(a),
          injectInto(e, { reducerPath: t, ...r } = {}) {
            let n = t ?? a;
            return (e.inject({ reducerPath: n, reducer: O }, r), { ...E, ...j(n, !0) });
          },
        };
        return E;
      };
    })();
  function x() {}
  let w = "listener",
    O = "completed",
    A = "cancelled",
    j = `task-${A}`,
    E = `task-${O}`,
    M = `${w}-${A}`,
    S = `${w}-${O}`;
  var P = class {
    code;
    name = "TaskAbortError";
    message;
    constructor(e) {
      ((this.code = e), (this.message = `task ${A} (reason: ${e})`));
    }
  };
  let k = (e, t) => {
      if ("function" != typeof e) throw TypeError(X(32));
    },
    _ = () => {},
    I = (e, t = _) => (e.catch(t), e),
    C = (e, t) => (
      e.addEventListener("abort", t, { once: !0 }),
      () => e.removeEventListener("abort", t)
    ),
    D = (e) => {
      if (e.aborted) throw new P(e.reason);
    };
  function T(e, t) {
    let r = _;
    return new Promise((n, i) => {
      let a = () => i(new P(e.reason));
      e.aborted ? a() : ((r = C(e, a)), t.finally(() => r()).then(n, i));
    }).finally(() => {
      r = _;
    });
  }
  let z = async (e, t) => {
      try {
        return (await Promise.resolve(), { status: "ok", value: await e() });
      } catch (e) {
        return { status: e instanceof P ? "cancelled" : "rejected", error: e };
      } finally {
        t?.();
      }
    },
    N = (e) => (t) => I(T(e, t).then((t) => (D(e), t))),
    L = (e) => {
      let t = N(e);
      return (e) => t(new Promise((t) => setTimeout(t, e)));
    },
    { assign: R } = Object,
    U = {},
    $ = "listenerMiddleware",
    F = (e) => {
      let { type: t, actionCreator: r, matcher: n, predicate: i, effect: a } = e;
      if (t) i = u(t).match;
      else if (r) ((t = r.type), (i = r.match));
      else if (n) i = n;
      else if (i);
      else throw Error(X(21));
      return (k(a, "options.listener"), { predicate: i, type: t, effect: a });
    },
    B = R(
      (e) => {
        let { type: t, predicate: r, effect: n } = F(e);
        return {
          id: ((e = 21) => {
            let t = "",
              r = e;
            for (; r--; )
              t += "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[
                (64 * Math.random()) | 0
              ];
            return t;
          })(),
          effect: n,
          type: t,
          predicate: r,
          pending: new Set(),
          unsubscribe: () => {
            throw Error(X(22));
          },
        };
      },
      { withTypes: () => B },
    ),
    H = (e, t) => {
      let { type: r, effect: n, predicate: i } = F(t);
      return Array.from(e.values()).find(
        (e) => ("string" == typeof r ? e.type === r : e.predicate === i) && e.effect === n,
      );
    },
    G = (e) => {
      e.pending.forEach((e) => {
        e.abort(M);
      });
    },
    Z = (e, t, r) => {
      try {
        e(t, r);
      } catch (e) {
        setTimeout(() => {
          throw e;
        }, 0);
      }
    },
    W = R(u(`${$}/add`), { withTypes: () => W }),
    K = u(`${$}/removeAll`),
    V = R(u(`${$}/remove`), { withTypes: () => V }),
    q = (...e) => {
      console.error(`${$}/error`, ...e);
    },
    Y = (e = {}) => {
      let t = new Map(),
        r = new Map(),
        { extra: i, onError: a = q } = e;
      k(a, "onError");
      let o = (e) => {
        var r;
        return (
          ((r = H(t, e) ?? B(e)).unsubscribe = () => t.delete(r.id)),
          t.set(r.id, r),
          (e) => {
            (r.unsubscribe(), e?.cancelActive && G(r));
          }
        );
      };
      R(o, { withTypes: () => o });
      let l = (e) => {
        let r = H(t, e);
        return (r && (r.unsubscribe(), e.cancelActive && G(r)), !!r);
      };
      R(l, { withTypes: () => l });
      let u = async (e, n, l, u) => {
          var c, s;
          let f,
            d = new AbortController(),
            h =
              ((c = d.signal),
              (f = async (e, t) => {
                D(c);
                let r = () => {},
                  n = [
                    new Promise((t, n) => {
                      let i = o({
                        predicate: e,
                        effect: (e, r) => {
                          (r.unsubscribe(), t([e, r.getState(), r.getOriginalState()]));
                        },
                      });
                      r = () => {
                        (i(), n());
                      };
                    }),
                  ];
                null != t && n.push(new Promise((e) => setTimeout(e, t, null)));
                try {
                  let e = await T(c, Promise.race(n));
                  return (D(c), e);
                } finally {
                  r();
                }
              }),
              (e, t) => I(f(e, t))),
            p = [];
          try {
            let a;
            (e.pending.add(d),
              (a = r.get(e) ?? 0),
              r.set(e, a + 1),
              await Promise.resolve(
                e.effect(
                  n,
                  R({}, l, {
                    getOriginalState: u,
                    condition: (e, t) => h(e, t).then(Boolean),
                    take: h,
                    delay: L(d.signal),
                    pause: N(d.signal),
                    extra: i,
                    signal: d.signal,
                    fork:
                      ((s = d.signal),
                      (e, t) => {
                        k(e, "taskExecutor");
                        let r = new AbortController();
                        C(s, () => r.abort(s.reason));
                        let n = z(
                          async () => {
                            (D(s), D(r.signal));
                            let t = await e({
                              pause: N(r.signal),
                              delay: L(r.signal),
                              signal: r.signal,
                            });
                            return (D(r.signal), t);
                          },
                          () => r.abort(E),
                        );
                        return (
                          t?.autoJoin && p.push(n.catch(_)),
                          {
                            result: N(s)(n),
                            cancel() {
                              r.abort(j);
                            },
                          }
                        );
                      }),
                    unsubscribe: e.unsubscribe,
                    subscribe: () => {
                      t.set(e.id, e);
                    },
                    cancelActiveListeners: () => {
                      e.pending.forEach((e, t, r) => {
                        e !== d && (e.abort(M), r.delete(e));
                      });
                    },
                    cancel: () => {
                      (d.abort(M), e.pending.delete(d));
                    },
                    throwIfCancelled: () => {
                      D(d.signal);
                    },
                  }),
                ),
              ));
          } catch (e) {
            e instanceof P || Z(a, e, { raisedBy: "effect" });
          } finally {
            let t;
            (await Promise.all(p),
              d.abort(S),
              1 === (t = r.get(e) ?? 1) ? r.delete(e) : r.set(e, t - 1),
              e.pending.delete(d));
          }
        },
        c = () => {
          for (let e of r.keys()) G(e);
          t.clear();
        };
      return {
        middleware: (e) => (r) => (i) => {
          let s;
          if (!(0, n.ve)(i)) return r(i);
          if (W.match(i)) return o(i.payload);
          if (K.match(i)) return void c();
          if (V.match(i)) return l(i.payload);
          let f = e.getState(),
            d = () => {
              if (f === U) throw Error(X(23));
              return f;
            };
          try {
            if (((s = r(i)), t.size > 0)) {
              let r = e.getState();
              for (let n of Array.from(t.values())) {
                let t = !1;
                try {
                  t = n.predicate(i, r, f);
                } catch (e) {
                  ((t = !1), Z(a, e, { raisedBy: "predicate" }));
                }
                t && u(n, i, e, d);
              }
            }
          } finally {
            f = U;
          }
          return s;
        },
        startListening: o,
        stopListening: l,
        clearListeners: c,
      };
    };
  function X(e) {
    return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
  }
  Symbol.for("rtk-state-proxy-original");
};
export default factory;
