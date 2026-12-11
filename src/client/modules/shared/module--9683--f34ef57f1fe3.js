// Webpack 9683
const factory = (e, t, n) => {
  n.d(t, {
    BN: () => p,
    ER: () => g,
    Ej: () => m,
    UE: () => y,
    UU: () => h,
    cY: () => d,
    jD: () => v,
    we: () => f,
  });
  var r = n(79538),
    i = n(12115),
    o = n(47650),
    l = "u" > typeof document ? i.useLayoutEffect : function () {};
  function u(e, t) {
    let n, r, i;
    if (e === t) return !0;
    if (typeof e != typeof t) return !1;
    if ("function" == typeof e && e.toString() === t.toString()) return !0;
    if (e && t && "object" == typeof e) {
      if (Array.isArray(e)) {
        if ((n = e.length) !== t.length) return !1;
        for (r = n; 0 != r--; ) if (!u(e[r], t[r])) return !1;
        return !0;
      }
      if ((n = (i = Object.keys(e)).length) !== Object.keys(t).length) return !1;
      for (r = n; 0 != r--; ) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
      for (r = n; 0 != r--; ) {
        let n = i[r];
        if (("_owner" !== n || !e.$$typeof) && !u(e[n], t[n])) return !1;
      }
      return !0;
    }
    return e != e && t != t;
  }
  function s(e) {
    return "u" < typeof window ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
  }
  function c(e, t) {
    let n = s(e);
    return Math.round(t * n) / n;
  }
  function a(e) {
    let t = i.useRef(e);
    return (
      l(() => {
        t.current = e;
      }),
      t
    );
  }
  function f(e) {
    void 0 === e && (e = {});
    let {
        placement: t = "bottom",
        strategy: n = "absolute",
        middleware: f = [],
        platform: d,
        elements: { reference: p, floating: g } = {},
        transform: h = !0,
        whileElementsMounted: m,
        open: v,
      } = e,
      [y, b] = i.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1,
      }),
      [E, x] = i.useState(f);
    u(E, f) || x(f);
    let [w, R] = i.useState(null),
      [T, S] = i.useState(null),
      C = i.useCallback((e) => {
        e !== I.current && ((I.current = e), R(e));
      }, []),
      P = i.useCallback((e) => {
        e !== q.current && ((q.current = e), S(e));
      }, []),
      O = p || w,
      k = g || T,
      I = i.useRef(null),
      q = i.useRef(null),
      M = i.useRef(y),
      A = null != m,
      L = a(m),
      D = a(d),
      j = a(v),
      V = i.useCallback(() => {
        if (!I.current || !q.current) return;
        let e = { placement: t, strategy: n, middleware: E };
        (D.current && (e.platform = D.current),
          (0, r.rD)(I.current, q.current, e).then((e) => {
            let t = { ...e, isPositioned: !1 !== j.current };
            B.current &&
              !u(M.current, t) &&
              ((M.current = t),
              o.flushSync(() => {
                b(t);
              }));
          }));
      }, [E, t, n, D, j]);
    l(() => {
      !1 === v &&
        M.current.isPositioned &&
        ((M.current.isPositioned = !1), b((e) => ({ ...e, isPositioned: !1 })));
    }, [v]);
    let B = i.useRef(!1);
    (l(
      () => (
        (B.current = !0),
        () => {
          B.current = !1;
        }
      ),
      [],
    ),
      l(() => {
        if ((O && (I.current = O), k && (q.current = k), O && k)) {
          if (L.current) return L.current(O, k, V);
          V();
        }
      }, [O, k, V, L, A]));
    let F = i.useMemo(
        () => ({ reference: I, floating: q, setReference: C, setFloating: P }),
        [C, P],
      ),
      K = i.useMemo(() => ({ reference: O, floating: k }), [O, k]),
      _ = i.useMemo(() => {
        let e = { position: n, left: 0, top: 0 };
        if (!K.floating) return e;
        let t = c(K.floating, y.x),
          r = c(K.floating, y.y);
        return h
          ? {
              ...e,
              transform: "translate(" + t + "px, " + r + "px)",
              ...(s(K.floating) >= 1.5 && { willChange: "transform" }),
            }
          : { position: n, left: t, top: r };
      }, [n, h, K.floating, y.x, y.y]);
    return i.useMemo(
      () => ({ ...y, update: V, refs: F, elements: K, floatingStyles: _ }),
      [y, V, F, K, _],
    );
  }
  let d = (e, t) => {
      let n = (0, r.cY)(e);
      return { name: n.name, fn: n.fn, options: [e, t] };
    },
    p = (e, t) => {
      let n = (0, r.BN)(e);
      return { name: n.name, fn: n.fn, options: [e, t] };
    },
    g = (e, t) => ({ fn: (0, r.ER)(e).fn, options: [e, t] }),
    h = (e, t) => {
      let n = (0, r.UU)(e);
      return { name: n.name, fn: n.fn, options: [e, t] };
    },
    m = (e, t) => {
      let n = (0, r.Ej)(e);
      return { name: n.name, fn: n.fn, options: [e, t] };
    },
    v = (e, t) => {
      let n = (0, r.jD)(e);
      return { name: n.name, fn: n.fn, options: [e, t] };
    },
    y = (e, t) => {
      let n = {
        name: "arrow",
        options: e,
        fn(t) {
          let { element: n, padding: i } = "function" == typeof e ? e(t) : e;
          return n && {}.hasOwnProperty.call(n, "current")
            ? null != n.current
              ? (0, r.UE)({ element: n.current, padding: i }).fn(t)
              : {}
            : n
              ? (0, r.UE)({ element: n, padding: i }).fn(t)
              : {};
        },
      };
      return { name: n.name, fn: n.fn, options: [e, t] };
    };
};
export default factory;
