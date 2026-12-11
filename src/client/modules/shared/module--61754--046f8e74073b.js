// Webpack 61754
const factory = (e, t, r) => {
  "use strict";
  function n(e) {
    return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
  }
  r.d(t, { HY: () => c, Qd: () => l, Tw: () => f, Zz: () => s, ve: () => d, y$: () => u });
  var i = ("function" == typeof Symbol && Symbol.observable) || "@@observable",
    a = () => Math.random().toString(36).substring(7).split("").join("."),
    o = {
      INIT: `@@redux/INIT${a()}`,
      REPLACE: `@@redux/REPLACE${a()}`,
      PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${a()}`,
    };
  function l(e) {
    if ("object" != typeof e || null === e) return !1;
    let t = e;
    for (; null !== Object.getPrototypeOf(t); ) t = Object.getPrototypeOf(t);
    return Object.getPrototypeOf(e) === t || null === Object.getPrototypeOf(e);
  }
  function u(e, t, r) {
    if ("function" != typeof e) throw Error(n(2));
    if (
      ("function" == typeof t && "function" == typeof r) ||
      ("function" == typeof r && "function" == typeof arguments[3])
    )
      throw Error(n(0));
    if (("function" == typeof t && void 0 === r && ((r = t), (t = void 0)), void 0 !== r)) {
      if ("function" != typeof r) throw Error(n(1));
      return r(u)(e, t);
    }
    let a = e,
      c = t,
      s = new Map(),
      f = s,
      d = 0,
      h = !1;
    function p() {
      f === s &&
        ((f = new Map()),
        s.forEach((e, t) => {
          f.set(t, e);
        }));
    }
    function v() {
      if (h) throw Error(n(3));
      return c;
    }
    function y(e) {
      if ("function" != typeof e) throw Error(n(4));
      if (h) throw Error(n(5));
      let t = !0;
      p();
      let r = d++;
      return (
        f.set(r, e),
        function () {
          if (t) {
            if (h) throw Error(n(6));
            ((t = !1), p(), f.delete(r), (s = null));
          }
        }
      );
    }
    function g(e) {
      if (!l(e)) throw Error(n(7));
      if (void 0 === e.type) throw Error(n(8));
      if ("string" != typeof e.type) throw Error(n(17));
      if (h) throw Error(n(9));
      try {
        ((h = !0), (c = a(c, e)));
      } finally {
        h = !1;
      }
      return (
        (s = f).forEach((e) => {
          e();
        }),
        e
      );
    }
    return (
      g({ type: o.INIT }),
      {
        dispatch: g,
        subscribe: y,
        getState: v,
        replaceReducer: function (e) {
          if ("function" != typeof e) throw Error(n(10));
          ((a = e), g({ type: o.REPLACE }));
        },
        [i]: function () {
          return {
            subscribe(e) {
              if ("object" != typeof e || null === e) throw Error(n(11));
              function t() {
                e.next && e.next(v());
              }
              return (t(), { unsubscribe: y(t) });
            },
            [i]() {
              return this;
            },
          };
        },
      }
    );
  }
  function c(e) {
    let t,
      r = Object.keys(e),
      i = {};
    for (let t = 0; t < r.length; t++) {
      let n = r[t];
      "function" == typeof e[n] && (i[n] = e[n]);
    }
    let a = Object.keys(i);
    try {
      Object.keys(i).forEach((e) => {
        let t = i[e];
        if (void 0 === t(void 0, { type: o.INIT })) throw Error(n(12));
        if (void 0 === t(void 0, { type: o.PROBE_UNKNOWN_ACTION() })) throw Error(n(13));
      });
    } catch (e) {
      t = e;
    }
    return function (e = {}, r) {
      if (t) throw t;
      let o = !1,
        l = {};
      for (let t = 0; t < a.length; t++) {
        let u = a[t],
          c = i[u],
          s = e[u],
          f = c(s, r);
        if (void 0 === f) throw (r && r.type, Error(n(14)));
        ((l[u] = f), (o = o || f !== s));
      }
      return (o = o || a.length !== Object.keys(e).length) ? l : e;
    };
  }
  function s(...e) {
    return 0 === e.length
      ? (e) => e
      : 1 === e.length
        ? e[0]
        : e.reduce(
            (e, t) =>
              (...r) =>
                e(t(...r)),
          );
  }
  function f(...e) {
    return (t) => (r, i) => {
      let a = t(r, i),
        o = () => {
          throw Error(n(15));
        },
        l = { getState: a.getState, dispatch: (e, ...t) => o(e, ...t) };
      return ((o = s(...e.map((e) => e(l)))(a.dispatch)), { ...a, dispatch: o });
    };
  }
  function d(e) {
    return l(e) && "type" in e && "string" == typeof e.type;
  }
};
export default factory;
