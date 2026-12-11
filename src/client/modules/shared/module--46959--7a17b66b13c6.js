// Webpack 46959
const factory = (e, t, r) => {
  "use strict";
  r.d(t, {
    MZ: () => S,
    PD: () => p,
    Qj: () => b,
    SY: () => v,
    Sp: () => u,
    VI: () => y,
    pk: () => c,
    uv: () => m,
    xT: () => l,
  });
  var s = r(15398),
    i = r(1772);
  let n = Symbol("tap.Context.defaultValue"),
    o = new Map(),
    a = new Set(),
    l = () => new Map(o),
    c = (e, t) => {
      let r = o;
      o = e;
      try {
        return t();
      } finally {
        o = r;
      }
    },
    u = (e, t) => {
      e[n] = t;
    },
    d = (e) => "object" == typeof e && null !== e && n in e,
    h = (e) =>
      "object" == typeof e &&
      null !== e &&
      "$$typeof" in e &&
      e.$$typeof === Symbol.for("react.context"),
    p = (e) => d(e) || h(e),
    g = (e) => {
      if (!d(e)) {
        if (h(e)) return void u(e, e._currentValue ?? e._currentValue2);
        throw Error("A tap resource's `use()` only accepts a tap context.");
      }
    },
    m = (e, t, r) => {
      if ("object" != typeof e || null === e)
        throw Error("useContextProvider only accepts a React context.");
      g(e);
      let n = (0, s.wY)(),
        a = (0, i.li)(void 0),
        l = void 0 === a.current || !Object.is(a.current.value, t);
      (0, i.vJ)(() => {
        a.current = { value: t };
      }, [t]);
      let c = o.get(e),
        u = void 0 !== c || o.has(e);
      o.set(e, { value: t, source: n });
      try {
        return f(e, l, r);
      } finally {
        u ? o.set(e, c) : o.delete(e);
      }
    },
    f = (e, t, r) => {
      let s = a.has(e);
      t ? a.add(e) : a.delete(e);
      try {
        return r();
      } finally {
        s ? a.add(e) : a.delete(e);
      }
    },
    b = (e) => {
      g(e);
      let t = _(e, e),
        r = (0, s.wY)();
      return ((r.wipContextDeps ??= new Map()).set(e, t.source), t.value);
    },
    _ = (e, t) => o.get(e) ?? { value: t[n], source: null },
    v = (e, t = e.wipContextDeps) => {
      let r = (0, s.c5)();
      r &&
        t &&
        (r.wipContextDeps = ((e, t, r, s) => {
          if (!s) return r;
          let i = r;
          for (let [r, n] of s) n !== t && n !== e && (i ??= new Map()).set(r, n);
          return i;
        })(r, e, r.wipContextDeps, t));
    },
    y = () => a.size > 0,
    S = (e) => {
      if (!e.contextDeps || !y()) return !1;
      for (let t of a.keys()) if (e.contextDeps.has(t)) return !0;
      return !1;
    };
};
export default factory;
