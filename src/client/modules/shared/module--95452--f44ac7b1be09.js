// Webpack 95452
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Di: () => h, Yy: () => p, dE: () => c });
  var s = r(34594),
    i = r(24019),
    n = r(1772),
    o = r(66676),
    a = r(19372);
  let l = Symbol("assistant-ui.store.getValue"),
    c = (e) => {
      let t = e[l];
      if (!t)
        throw Error(
          "Client scope contains a non-client resource. Ensure your Derived get() returns a client created with useClientResource(), not a plain resource.",
        );
      return t.getState?.();
    },
    u = new Map();
  var d = class extends i.w {
    outputRef;
    index;
    boundFns;
    cachedReceiver;
    constructor(e, t) {
      (super(), (this.outputRef = e), (this.index = t));
    }
    get(e, t, r) {
      if (t === l) return this.outputRef.current;
      if (t === s.mz) return this.index;
      let n = (0, i.J)(t, "ClientProxy");
      if (!1 !== n) return n;
      let o = this.outputRef.current[t];
      if ("function" == typeof o) {
        this.cachedReceiver !== r && ((this.boundFns = new Map()), (this.cachedReceiver = r));
        let e = this.boundFns.get(t);
        if (!e) {
          let s;
          ((e = (!(s = u.get(t)) &&
            ((s = function (...e) {
              if (!this || "object" != typeof this)
                throw Error(
                  `Method "${String(t)}" called without proper context. This may indicate the function was called incorrectly.`,
                );
              let r = this[l];
              if (!r)
                throw Error(
                  `Method "${String(t)}" called on invalid client proxy. Ensure you are calling this method on a valid client instance.`,
                );
              let s = r[t];
              if (!s) throw Error(`Method "${String(t)}" is not implemented.`);
              if ("function" != typeof s) throw Error(`"${String(t)}" is not a function.`);
              return s(...e);
            }),
            u.set(t, s)),
          s).bind(r)),
            this.boundFns.set(t, e));
        }
        return e;
      }
      return o;
    }
    ownKeys() {
      return Object.keys(this.outputRef.current);
    }
    has(e, t) {
      return t === l || t === s.mz || t in this.outputRef.current;
    }
  };
  let h = (e) => {
      let t = (0, n.li)(null),
        r = (0, s.n7)().length,
        i = (0, n.Kr)(() => new Proxy({}, new d(t, r)), [r]),
        a = (0, s._q)(i, function () {
          return (0, o.q)(e);
        });
      return (
        t.current || (t.current = a),
        (0, n.vJ)(() => {
          t.current = a;
        }),
        { methods: i, state: a.getState?.(), key: e.key }
      );
    },
    p = (0, a.Z)(h);
};
export default factory;
