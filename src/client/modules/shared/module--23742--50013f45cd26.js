// Webpack 23742
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Mz: () => x });
  var n = (e) => (Array.isArray(e) ? e : [e]),
    i = 0,
    a = class {
      constructor(e, t = o) {
        ((this.revision = i),
          (this._isEqual = o),
          (this._value = this._lastValue = e),
          (this._isEqual = t));
      }
      get value() {
        return this._value;
      }
      set value(e) {
        this.value !== e && ((this._value = e), (this.revision = ++i));
      }
    };
  function o(e, t) {
    return e === t;
  }
  function l(e) {
    return (e instanceof a || console.warn("Not a valid cell! ", e), e.value);
  }
  var u = (e, t) => !1;
  function c() {
    return (function (e = o) {
      return new a(null, e);
    })(u);
  }
  var s = (e) => {
      let t = e.collectionTag;
      (null === t && (t = e.collectionTag = c()), l(t));
    },
    f = 0,
    d = Object.getPrototypeOf({}),
    h = class {
      constructor(e) {
        ((this.proxy = new Proxy(this, p)),
          (this.tag = c()),
          (this.tags = {}),
          (this.children = {}),
          (this.collectionTag = null),
          (this.id = f++),
          (this.value = e),
          (this.value = e),
          (this.tag.value = e));
      }
    },
    p = {
      get: (e, t) =>
        (function () {
          let { value: r } = e,
            n = Reflect.get(r, t);
          if ("symbol" == typeof t || t in d) return n;
          if ("object" == typeof n && null !== n) {
            var i;
            let r = e.children[t];
            return (
              void 0 === r && (r = e.children[t] = Array.isArray((i = n)) ? new v(i) : new h(i)),
              r.tag && l(r.tag),
              r.proxy
            );
          }
          {
            let r = e.tags[t];
            return (void 0 === r && ((r = e.tags[t] = c()).value = n), l(r), n);
          }
        })(),
      ownKeys: (e) => (s(e), Reflect.ownKeys(e.value)),
      getOwnPropertyDescriptor: (e, t) => Reflect.getOwnPropertyDescriptor(e.value, t),
      has: (e, t) => Reflect.has(e.value, t),
    },
    v = class {
      constructor(e) {
        ((this.proxy = new Proxy([this], y)),
          (this.tag = c()),
          (this.tags = {}),
          (this.children = {}),
          (this.collectionTag = null),
          (this.id = f++),
          (this.value = e),
          (this.value = e),
          (this.tag.value = e));
      }
    },
    y = {
      get: ([e], t) => ("length" === t && s(e), p.get(e, t)),
      ownKeys: ([e]) => p.ownKeys(e),
      getOwnPropertyDescriptor: ([e], t) => p.getOwnPropertyDescriptor(e, t),
      has: ([e], t) => p.has(e, t),
    },
    g =
      "u" < typeof WeakRef
        ? class {
            constructor(e) {
              this.value = e;
            }
            deref() {
              return this.value;
            }
          }
        : WeakRef;
  function m() {
    return { s: 0, v: void 0, o: null, p: null };
  }
  function b(e, t = {}) {
    let r,
      n = m(),
      { resultEqualityCheck: i } = t,
      a = 0;
    function o() {
      let t,
        o = n,
        { length: l } = arguments;
      for (let e = 0; e < l; e++) {
        let t = arguments[e];
        if ("function" == typeof t || ("object" == typeof t && null !== t)) {
          let e = o.o;
          null === e && (o.o = e = new WeakMap());
          let r = e.get(t);
          void 0 === r ? ((o = m()), e.set(t, o)) : (o = r);
        } else {
          let e = o.p;
          null === e && (o.p = e = new Map());
          let r = e.get(t);
          void 0 === r ? ((o = m()), e.set(t, o)) : (o = r);
        }
      }
      let u = o;
      if (1 === o.s) t = o.v;
      else if (((t = e.apply(null, arguments)), a++, i)) {
        var c;
        let e = (c = r) instanceof g ? c.deref() : c;
        (null != e && i(e, t) && ((t = e), 0 !== a && a--),
          (r = ("object" == typeof t && null !== t) || "function" == typeof t ? new g(t) : t));
      }
      return ((u.s = 1), (u.v = t), t);
    }
    return (
      (o.clearCache = () => {
        ((n = m()), o.resetResultsCount());
      }),
      (o.resultsCount = () => a),
      (o.resetResultsCount = () => {
        a = 0;
      }),
      o
    );
  }
  var x = (function (e, ...t) {
      let r = "function" == typeof e ? { memoize: e, memoizeOptions: t } : e,
        i = (...e) => {
          let t,
            i,
            a = 0,
            o = 0,
            l = {},
            u = e.pop();
          ("object" == typeof u && ((l = u), (u = e.pop())),
            (function (e, t = `expected a function, instead received ${typeof e}`) {
              if ("function" != typeof e) throw TypeError(t);
            })(
              u,
              `createSelector expects an output function after the inputs, but received: [${typeof u}]`,
            ));
          let {
              memoize: c,
              memoizeOptions: s = [],
              argsMemoize: f = b,
              argsMemoizeOptions: d = [],
            } = { ...r, ...l },
            h = n(s),
            p = n(d),
            v =
              (!(function (
                e,
                t = "expected all items to be functions, instead received the following types: ",
              ) {
                if (!e.every((e) => "function" == typeof e)) {
                  let r = e
                    .map((e) =>
                      "function" == typeof e ? `function ${e.name || "unnamed"}()` : typeof e,
                    )
                    .join(", ");
                  throw TypeError(`${t}[${r}]`);
                }
              })(
                (t = Array.isArray(e[0]) ? e[0] : e),
                "createSelector expects all input-selectors to be functions, but received the following types: ",
              ),
              t),
            y = c(
              function () {
                return (a++, u.apply(null, arguments));
              },
              ...h,
            );
          return Object.assign(
            f(
              function () {
                o++;
                let e = (function (e, t) {
                  let r = [],
                    { length: n } = e;
                  for (let i = 0; i < n; i++) r.push(e[i].apply(null, t));
                  return r;
                })(v, arguments);
                return (i = y.apply(null, e));
              },
              ...p,
            ),
            {
              resultFunc: u,
              memoizedResultFunc: y,
              dependencies: v,
              dependencyRecomputations: () => o,
              resetDependencyRecomputations: () => {
                o = 0;
              },
              lastResult: () => i,
              recomputations: () => a,
              resetRecomputations: () => {
                a = 0;
              },
              memoize: c,
              argsMemoize: f,
            },
          );
        };
      return (Object.assign(i, { withTypes: () => i }), i);
    })(b),
    w = Object.assign(
      (e, t = x) => {
        !(function (e, t = `expected an object, instead received ${typeof e}`) {
          if ("object" != typeof e) throw TypeError(t);
        })(
          e,
          `createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof e}`,
        );
        let r = Object.keys(e);
        return t(
          r.map((t) => e[t]),
          (...e) => e.reduce((e, t, n) => ((e[r[n]] = t), e), {}),
        );
      },
      { withTypes: () => w },
    );
};
export default factory;
