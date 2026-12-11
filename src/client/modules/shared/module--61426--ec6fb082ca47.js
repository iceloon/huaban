// Webpack 61426
const factory = (e, t, r) => {
  "use strict";
  var n = r(41463),
    a = Symbol.for("react.transitional.element"),
    u = Symbol.for("react.portal"),
    l = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    i = Symbol.for("react.profiler"),
    s = Symbol.for("react.consumer"),
    c = Symbol.for("react.context"),
    f = Symbol.for("react.forward_ref"),
    d = Symbol.for("react.suspense"),
    p = Symbol.for("react.memo"),
    h = Symbol.for("react.lazy"),
    y = Symbol.for("react.activity"),
    g = Symbol.for("react.view_transition"),
    _ = Symbol.iterator,
    v = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    m = Object.assign,
    b = {};
  function P(e, t, r) {
    ((this.props = e), (this.context = t), (this.refs = b), (this.updater = r || v));
  }
  function S() {}
  function R(e, t, r) {
    ((this.props = e), (this.context = t), (this.refs = b), (this.updater = r || v));
  }
  ((P.prototype.isReactComponent = {}),
    (P.prototype.setState = function (e, t) {
      if ("object" != typeof e && "function" != typeof e && null != e)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, e, t, "setState");
    }),
    (P.prototype.forceUpdate = function (e) {
      this.updater.enqueueForceUpdate(this, e, "forceUpdate");
    }),
    (S.prototype = P.prototype));
  var E = (R.prototype = new S());
  ((E.constructor = R), m(E, P.prototype), (E.isPureReactComponent = !0));
  var T = Array.isArray;
  function O() {}
  var j = { H: null, A: null, T: null, S: null },
    w = Object.prototype.hasOwnProperty;
  function A(e, t, r) {
    var n = r.ref;
    return { $$typeof: a, type: e, key: t, ref: void 0 !== n ? n : null, props: r };
  }
  function C(e) {
    return "object" == typeof e && null !== e && e.$$typeof === a;
  }
  var M = /\/+/g;
  function x(e, t) {
    var r, n;
    return "object" == typeof e && null !== e && null != e.key
      ? ((r = "" + e.key),
        (n = { "=": "=0", ":": "=2" }),
        "$" +
          r.replace(/[=:]/g, function (e) {
            return n[e];
          }))
      : t.toString(36);
  }
  function N(e, t, r) {
    if (null == e) return e;
    var n = [],
      l = 0;
    return (
      !(function e(t, r, n, l, o) {
        var i,
          s,
          c,
          f = typeof t;
        ("undefined" === f || "boolean" === f) && (t = null);
        var d = !1;
        if (null === t) d = !0;
        else
          switch (f) {
            case "bigint":
            case "string":
            case "number":
              d = !0;
              break;
            case "object":
              switch (t.$$typeof) {
                case a:
                case u:
                  d = !0;
                  break;
                case h:
                  return e((d = t._init)(t._payload), r, n, l, o);
              }
          }
        if (d)
          return (
            (o = o(t)),
            (d = "" === l ? "." + x(t, 0) : l),
            T(o)
              ? ((n = ""),
                null != d && (n = d.replace(M, "$&/") + "/"),
                e(o, r, n, "", function (e) {
                  return e;
                }))
              : null != o &&
                (C(o) &&
                  ((i = o),
                  (s =
                    n +
                    (null == o.key || (t && t.key === o.key)
                      ? ""
                      : ("" + o.key).replace(M, "$&/") + "/") +
                    d),
                  (o = A(i.type, s, i.props))),
                r.push(o)),
            1
          );
        d = 0;
        var p = "" === l ? "." : l + ":";
        if (T(t))
          for (var y = 0; y < t.length; y++) ((f = p + x((l = t[y]), y)), (d += e(l, r, n, f, o)));
        else if (
          "function" ==
          typeof (y =
            null === (c = t) || "object" != typeof c
              ? null
              : "function" == typeof (c = (_ && c[_]) || c["@@iterator"])
                ? c
                : null)
        )
          for (t = y.call(t), y = 0; !(l = t.next()).done; )
            ((f = p + x((l = l.value), y++)), (d += e(l, r, n, f, o)));
        else if ("object" === f) {
          if ("function" == typeof t.then)
            return e(
              (function (e) {
                switch (e.status) {
                  case "fulfilled":
                    return e.value;
                  case "rejected":
                    throw e.reason;
                  default:
                    switch (
                      ("string" == typeof e.status
                        ? e.then(O, O)
                        : ((e.status = "pending"),
                          e.then(
                            function (t) {
                              "pending" === e.status && ((e.status = "fulfilled"), (e.value = t));
                            },
                            function (t) {
                              "pending" === e.status && ((e.status = "rejected"), (e.reason = t));
                            },
                          )),
                      e.status)
                    ) {
                      case "fulfilled":
                        return e.value;
                      case "rejected":
                        throw e.reason;
                    }
                }
                throw e;
              })(t),
              r,
              n,
              l,
              o,
            );
          throw Error(
            "Objects are not valid as a React child (found: " +
              ("[object Object]" === (r = String(t))
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : r) +
              "). If you meant to render a collection of children, use an array instead.",
          );
        }
        return d;
      })(e, n, "", "", function (e) {
        return t.call(r, e, l++);
      }),
      n
    );
  }
  function I(e) {
    if (-1 === e._status) {
      var t = (0, e._result)();
      (t.then(
        function (r) {
          (0 === e._status || -1 === e._status) &&
            ((e._status = 1),
            (e._result = r),
            void 0 === t.status && ((t.status = "fulfilled"), (t.value = r)));
        },
        function (r) {
          (0 === e._status || -1 === e._status) &&
            ((e._status = 2),
            (e._result = r),
            void 0 === t.status && ((t.status = "rejected"), (t.reason = r)));
        },
      ),
        -1 === e._status && ((e._status = 0), (e._result = t)));
    }
    if (1 === e._status) return e._result.default;
    throw e._result;
  }
  var F =
    "function" == typeof reportError
      ? reportError
      : function (e) {
          if ("object" == typeof window && "function" == typeof window.ErrorEvent) {
            var t = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                "object" == typeof e && null !== e && "string" == typeof e.message
                  ? String(e.message)
                  : String(e),
              error: e,
            });
            if (!window.dispatchEvent(t)) return;
          } else if ("object" == typeof n && "function" == typeof n.emit)
            return void n.emit("uncaughtException", e);
          console.error(e);
        };
  function L(e) {
    var t = j.T,
      r = {};
    ((r.types = null !== t ? t.types : null), (j.T = r));
    try {
      var n = e(),
        a = j.S;
      (null !== a && a(r, n),
        "object" == typeof n && null !== n && "function" == typeof n.then && n.then(O, F));
    } catch (e) {
      F(e);
    } finally {
      (null !== t && null !== r.types && (t.types = r.types), (j.T = t));
    }
  }
  function D(e) {
    var t = j.T;
    if (null !== t) {
      var r = t.types;
      null === r ? (t.types = [e]) : -1 === r.indexOf(e) && r.push(e);
    } else L(D.bind(null, e));
  }
  ((t.Activity = y),
    (t.Children = {
      map: N,
      forEach: function (e, t, r) {
        N(
          e,
          function () {
            t.apply(this, arguments);
          },
          r,
        );
      },
      count: function (e) {
        var t = 0;
        return (
          N(e, function () {
            t++;
          }),
          t
        );
      },
      toArray: function (e) {
        return (
          N(e, function (e) {
            return e;
          }) || []
        );
      },
      only: function (e) {
        if (!C(e))
          throw Error("React.Children.only expected to receive a single React element child.");
        return e;
      },
    }),
    (t.Component = P),
    (t.Fragment = l),
    (t.Profiler = i),
    (t.PureComponent = R),
    (t.StrictMode = o),
    (t.Suspense = d),
    (t.ViewTransition = g),
    (t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = j),
    (t.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (e) {
        return j.H.useMemoCache(e);
      },
    }),
    (t.addTransitionType = D),
    (t.cache = function (e) {
      return function () {
        return e.apply(null, arguments);
      };
    }),
    (t.cacheSignal = function () {
      return null;
    }),
    (t.cloneElement = function (e, t, r) {
      if (null == e) throw Error("The argument must be a React element, but you passed " + e + ".");
      var n = m({}, e.props),
        a = e.key;
      if (null != t)
        for (u in (void 0 !== t.key && (a = "" + t.key), t))
          w.call(t, u) &&
            "key" !== u &&
            "__self" !== u &&
            "__source" !== u &&
            ("ref" !== u || void 0 !== t.ref) &&
            (n[u] = t[u]);
      var u = arguments.length - 2;
      if (1 === u) n.children = r;
      else if (1 < u) {
        for (var l = Array(u), o = 0; o < u; o++) l[o] = arguments[o + 2];
        n.children = l;
      }
      return A(e.type, a, n);
    }),
    (t.createContext = function (e) {
      return (
        ((e = {
          $$typeof: c,
          _currentValue: e,
          _currentValue2: e,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }).Provider = e),
        (e.Consumer = { $$typeof: s, _context: e }),
        e
      );
    }),
    (t.createElement = function (e, t, r) {
      var n,
        a = {},
        u = null;
      if (null != t)
        for (n in (void 0 !== t.key && (u = "" + t.key), t))
          w.call(t, n) && "key" !== n && "__self" !== n && "__source" !== n && (a[n] = t[n]);
      var l = arguments.length - 2;
      if (1 === l) a.children = r;
      else if (1 < l) {
        for (var o = Array(l), i = 0; i < l; i++) o[i] = arguments[i + 2];
        a.children = o;
      }
      if (e && e.defaultProps) for (n in (l = e.defaultProps)) void 0 === a[n] && (a[n] = l[n]);
      return A(e, u, a);
    }),
    (t.createRef = function () {
      return { current: null };
    }),
    (t.forwardRef = function (e) {
      return { $$typeof: f, render: e };
    }),
    (t.isValidElement = C),
    (t.lazy = function (e) {
      return { $$typeof: h, _payload: { _status: -1, _result: e }, _init: I };
    }),
    (t.memo = function (e, t) {
      return { $$typeof: p, type: e, compare: void 0 === t ? null : t };
    }),
    (t.startTransition = L),
    (t.unstable_useCacheRefresh = function () {
      return j.H.useCacheRefresh();
    }),
    (t.use = function (e) {
      return j.H.use(e);
    }),
    (t.useActionState = function (e, t, r) {
      return j.H.useActionState(e, t, r);
    }),
    (t.useCallback = function (e, t) {
      return j.H.useCallback(e, t);
    }),
    (t.useContext = function (e) {
      return j.H.useContext(e);
    }),
    (t.useDebugValue = function () {}),
    (t.useDeferredValue = function (e, t) {
      return j.H.useDeferredValue(e, t);
    }),
    (t.useEffect = function (e, t) {
      return j.H.useEffect(e, t);
    }),
    (t.useEffectEvent = function (e) {
      return j.H.useEffectEvent(e);
    }),
    (t.useId = function () {
      return j.H.useId();
    }),
    (t.useImperativeHandle = function (e, t, r) {
      return j.H.useImperativeHandle(e, t, r);
    }),
    (t.useInsertionEffect = function (e, t) {
      return j.H.useInsertionEffect(e, t);
    }),
    (t.useLayoutEffect = function (e, t) {
      return j.H.useLayoutEffect(e, t);
    }),
    (t.useMemo = function (e, t) {
      return j.H.useMemo(e, t);
    }),
    (t.useOptimistic = function (e, t) {
      return j.H.useOptimistic(e, t);
    }),
    (t.useReducer = function (e, t, r) {
      return j.H.useReducer(e, t, r);
    }),
    (t.useRef = function (e) {
      return j.H.useRef(e);
    }),
    (t.useState = function (e) {
      return j.H.useState(e);
    }),
    (t.useSyncExternalStore = function (e, t, r) {
      return j.H.useSyncExternalStore(e, t, r);
    }),
    (t.useTransition = function () {
      return j.H.useTransition();
    }),
    (t.version = "19.3.0-canary-278794d7-20261002"));
};
export default factory;
