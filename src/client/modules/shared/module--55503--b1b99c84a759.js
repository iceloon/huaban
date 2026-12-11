// Webpack 55503
const factory = (e, t, n) => {
  var r;
  function i(e, t, n) {
    function r(n, r) {
      if (
        (n._zod ||
          Object.defineProperty(n, "_zod", {
            value: { def: r, constr: a, traits: new Set() },
            enumerable: !1,
          }),
        n._zod.traits.has(e))
      )
        return;
      (n._zod.traits.add(e), t(n, r));
      let i = a.prototype,
        o = Object.keys(i);
      for (let e = 0; e < o.length; e++) {
        let t = o[e];
        t in n || (n[t] = i[t].bind(n));
      }
    }
    let i = n?.Parent ?? Object;
    class o extends i {}
    function a(e) {
      var t;
      let i = n?.Parent ? new o() : this;
      for (let n of (r(i, e), (t = i._zod).deferred ?? (t.deferred = []), i._zod.deferred)) n();
      return i;
    }
    return (
      Object.defineProperty(o, "name", { value: e }),
      Object.defineProperty(a, "init", { value: r }),
      Object.defineProperty(a, Symbol.hasInstance, {
        value: (t) => (!!n?.Parent && t instanceof n.Parent) || t?._zod?.traits?.has(e),
      }),
      Object.defineProperty(a, "name", { value: e }),
      a
    );
  }
  (n.d(t, { $W: () => u, GT: () => o, cV: () => a, cr: () => s, xI: () => i }),
    Symbol("zod_brand"));
  class o extends Error {
    constructor() {
      super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
    }
  }
  class a extends Error {
    constructor(e) {
      (super(`Encountered unidirectional transform during encode: ${e}`),
        (this.name = "ZodEncodeError"));
    }
  }
  (r = globalThis).__zod_globalConfig ?? (r.__zod_globalConfig = {});
  let s = globalThis.__zod_globalConfig;
  function u(e) {
    return (e && Object.assign(s, e), s);
  }
};
export default factory;
