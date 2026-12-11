// Webpack 22690
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { T: () => r });
  var r = {};
  (n.r(r),
    n.d(r, {
      ArrayOfValidator: () => d,
      DictValidator: () => h,
      ObjectValidator: () => c,
      UnionValidator: () => u,
      ValidationError: () => o,
      Validator: () => l,
      any: () => g,
      array: () => _,
      arrayOf: () => I,
      bigint: () => P,
      boolean: () => T,
      dict: () => L,
      httpUrl: () => X,
      indexKey: () => q,
      integer: () => S,
      jsonDict: () => z,
      jsonValue: () => O,
      linkUrl: () => Y,
      literal: () => E,
      literalEnum: () => H,
      model: () => F,
      nonZeroFiniteNumber: () => v,
      nonZeroInteger: () => C,
      nonZeroNumber: () => x,
      nullable: () => B,
      number: () => y,
      numberUnion: () => $,
      object: () => A,
      optional: () => N,
      or: () => G,
      positiveInteger: () => k,
      positiveNumber: () => b,
      setEnum: () => R,
      srcUrl: () => V,
      string: () => m,
      union: () => D,
      unitInterval: () => w,
      unknown: () => f,
      unknownObject: () => M,
    }));
  var i = n(24167);
  class o extends Error {
    constructor(e, t = []) {
      let n = (function (e) {
          if (!e.length) return null;
          let t = "";
          for (let n of e)
            "number" == typeof n
              ? (t += `.${n}`)
              : n.startsWith("(")
                ? t.endsWith(")")
                  ? (t = `${t.slice(0, -1)}, ${n.slice(1)}`)
                  : (t += n)
                : (t += `.${n}`);
          return (t = t.replace(/id = [^,]+, /, "").replace(/id = [^)]+/, "")).startsWith(".")
            ? t.slice(1)
            : t;
        })(t),
        r = e
          .split("\n")
          .map((e, t) => (0 === t ? e : `  ${e}`))
          .join("\n");
      (super(n ? `At ${n}: ${r}` : r), (this.rawMessage = e), (this.path = t));
    }
    rawMessage;
    path;
    name = "ValidationError";
  }
  function s(e, t) {
    if (t instanceof o) throw new o(t.rawMessage, [e, ...t.path]);
    throw new o(t.toString(), [e]);
  }
  function a(e) {
    if (null === e) return "null";
    if (Array.isArray(e)) return "an array";
    let t = typeof e;
    switch (t) {
      case "bigint":
      case "boolean":
      case "function":
      case "number":
      case "string":
      case "symbol":
        return `a ${t}`;
      case "object":
        return `an ${t}`;
      case "undefined":
        return "undefined";
      default:
        (0, i.h6)(t);
    }
  }
  class l {
    constructor(e, t, n = !1) {
      ((this.validationFn = e),
        (this.validateUsingKnownGoodVersionFn = t),
        (this.skipSameValueCheck = n));
    }
    validationFn;
    validateUsingKnownGoodVersionFn;
    skipSameValueCheck;
    validate(e) {
      let t = this.validationFn(e);
      return t;
    }
    validateUsingKnownGoodVersion(e, t) {
      return Object.is(e, t)
        ? e
        : this.validateUsingKnownGoodVersionFn
          ? this.validateUsingKnownGoodVersionFn(e, t)
          : this.validate(t);
    }
    isValid(e) {
      try {
        return (this.validate(e), !0);
      } catch {
        return !1;
      }
    }
    nullable() {
      return B(this);
    }
    optional() {
      return N(this);
    }
    refine(e) {
      return new l(
        (t) => e(this.validate(t)),
        (t, n) => {
          let r = this.validateUsingKnownGoodVersion(t, n);
          return Object.is(t, r) ? t : e(r);
        },
        !0,
      );
    }
    check(e, t) {
      return "string" == typeof e
        ? this.refine((n) => {
            try {
              t(n);
            } catch (t) {
              s(`(check ${e})`, t);
            }
            return n;
          })
        : this.refine((t) => (e(t), t));
    }
  }
  class d extends l {
    constructor(e) {
      (super(
        (t) => {
          let n = _.validate(t);
          for (let t = 0; t < n.length; t++)
            try {
              e.validate(n[t]);
            } catch (e) {
              s(t, e);
            }
          return n;
        },
        (t, n) => {
          if (Object.is(t, n)) return t;
          if (!e.validateUsingKnownGoodVersion) return this.validate(n);
          let r = _.validate(n),
            i = t.length !== r.length;
          for (let n = 0; n < r.length; n++) {
            let o = r[n];
            if (n >= t.length) {
              i = !0;
              try {
                e.validate(o);
              } catch (e) {
                s(n, e);
              }
              continue;
            }
            if (!Object.is(t[n], o))
              try {
                let r = e.validateUsingKnownGoodVersion(t[n], o);
                Object.is(r, t[n]) || (i = !0);
              } catch (e) {
                s(n, e);
              }
          }
          return i ? n : t;
        },
      ),
        (this.itemValidator = e));
    }
    itemValidator;
    nonEmpty() {
      return this.check((e) => {
        if (0 === e.length) throw new o("Expected a non-empty array");
      });
    }
    lengthGreaterThan1() {
      return this.check((e) => {
        if (e.length <= 1) throw new o("Expected an array with length greater than 1");
      });
    }
  }
  class c extends l {
    constructor(e, t = !1) {
      let n = [],
        r = [];
      for (let [t, i] of Object.entries(e)) (n.push(t), r.push(i));
      (super(
        (l) => {
          if ("object" != typeof l || null === l) throw new o(`Expected object, got ${a(l)}`);
          for (let e = 0; e < n.length; e++) {
            let t = n[e];
            try {
              r[e].validate((0, i.g5)(l, t));
            } catch (e) {
              s(t, e);
            }
          }
          if (!t) {
            for (let t in l)
              if ((0, i.mQ)(l, t) && !(0, i.mQ)(e, t)) throw new o("Unexpected property", [t]);
          }
          return l;
        },
        (l, d) => {
          if (Object.is(l, d)) return l;
          if ("object" != typeof d || null === d) throw new o(`Expected object, got ${a(d)}`);
          let c = !1;
          for (let e = 0; e < n.length; e++) {
            let t = n[e],
              o = (0, i.g5)(l, t),
              a = (0, i.g5)(d, t);
            if (!Object.is(o, a))
              try {
                let t = r[e],
                  n = t.validateUsingKnownGoodVersion
                    ? t.validateUsingKnownGoodVersion(o, a)
                    : t.validate(a);
                Object.is(n, o) || (c = !0);
              } catch (e) {
                s(t, e);
              }
          }
          if (t) {
            if (!c) {
              for (let t of Object.keys(d))
                if (!(0, i.mQ)(e, t) && !Object.is((0, i.g5)(l, t), (0, i.g5)(d, t))) {
                  c = !0;
                  break;
                }
            }
          } else
            for (let t in d)
              if ((0, i.mQ)(d, t) && !(0, i.mQ)(e, t)) throw new o("Unexpected property", [t]);
          if (!c) {
            for (let e in l)
              if ((0, i.mQ)(l, e) && !(0, i.mQ)(d, e)) {
                c = !0;
                break;
              }
          }
          return c ? d : l;
        },
      ),
        (this.config = e),
        (this.shouldAllowUnknownProperties = t));
    }
    config;
    shouldAllowUnknownProperties;
    allowUnknownProperties() {
      return new c(this.config, !0);
    }
    extend(e) {
      return new c({ ...this.config, ...e });
    }
  }
  class u extends l {
    constructor(e, t, n, r) {
      (super(
        (t) => {
          this.expectObject(t);
          let n = this.getMatchingSchema(t);
          if (void 0 === n) return this.unknownValueValidation(t, this.getVariant(t));
          try {
            return n.validate(t);
          } catch (n) {
            s(`(${e} = ${this.getVariant(t)})`, n);
          }
        },
        (t, n) => {
          (this.expectObject(n), this.expectObject(t));
          let r = this.getMatchingSchema(n);
          if (void 0 === r) return this.unknownValueValidation(n, this.getVariant(n));
          try {
            if ((0, i.g5)(t, e) !== (0, i.g5)(n, e)) return r.validate(n);
            if (r.validateUsingKnownGoodVersion) return r.validateUsingKnownGoodVersion(t, n);
            return r.validate(n);
          } catch (t) {
            s(`(${e} = ${this.getVariant(n)})`, t);
          }
        },
      ),
        (this.key = e),
        (this.config = t),
        (this.unknownValueValidation = n),
        (this.useNumberKeys = r));
    }
    key;
    config;
    unknownValueValidation;
    useNumberKeys;
    expectObject(e) {
      if ("object" != typeof e || null === e) throw new o(`Expected an object, got ${a(e)}`, []);
    }
    getVariant(e) {
      return (0, i.g5)(e, this.key);
    }
    getMatchingSchema(e) {
      let t = (0, i.g5)(e, this.key);
      if (this.useNumberKeys || "string" == typeof t) {
        if (this.useNumberKeys) {
          let e = Number(t);
          if (e - e != 0) throw new o(`Expected a number for key "${this.key}", got "${t}"`);
        }
      } else throw new o(`Expected a string for key "${this.key}", got ${a(t)}`);
      return (0, i.mQ)(this.config, t) ? this.config[t] : void 0;
    }
    validateUnknownVariants(e) {
      return new u(this.key, this.config, e, this.useNumberKeys);
    }
  }
  class h extends l {
    constructor(e, t) {
      (super(
        (n) => {
          if ("object" != typeof n || null === n) throw new o(`Expected object, got ${a(n)}`);
          for (let r in n)
            if ((0, i.mQ)(n, r))
              try {
                (e.validate(r), t.validate(n[r]));
              } catch (e) {
                s(r, e);
              }
          return n;
        },
        (n, r) => {
          if ("object" != typeof r || null === r) throw new o(`Expected object, got ${a(r)}`);
          let l = !1,
            d = 0;
          for (let o in r) {
            if (!(0, i.mQ)(r, o)) continue;
            d++;
            let a = r[o];
            if (!(0, i.mQ)(n, o)) {
              l = !0;
              try {
                (e.validate(o), t.validate(a));
              } catch (e) {
                s(o, e);
              }
              continue;
            }
            let c = n[o];
            if (!Object.is(c, a))
              try {
                let e = t.validateUsingKnownGoodVersion
                  ? t.validateUsingKnownGoodVersion(c, a)
                  : t.validate(a);
                Object.is(e, c) || (l = !0);
              } catch (e) {
                s(o, e);
              }
          }
          if (!l) {
            let e = 0;
            for (let t in n) (0, i.mQ)(n, t) && e++;
            e !== d && (l = !0);
          }
          return l ? r : n;
        },
      ),
        (this.keyValidator = e),
        (this.valueValidator = t));
    }
    keyValidator;
    valueValidator;
  }
  function p(e) {
    return new l((t) => {
      if (typeof t !== e) throw new o(`Expected ${e}, got ${a(t)}`);
      return t;
    });
  }
  let f = new l((e) => e),
    g = new l((e) => e),
    m = p("string"),
    y = new l((e) => {
      if (Number.isFinite(e)) return e;
      if ("number" != typeof e) throw new o(`Expected number, got ${a(e)}`);
      if (e != e) throw new o("Expected a number, got NaN");
      throw new o(`Expected a finite number, got ${e}`);
    }),
    b = new l((e) => {
      if (Number.isFinite(e) && e >= 0) return e;
      if ("number" != typeof e) throw new o(`Expected number, got ${a(e)}`);
      if (e != e) throw new o("Expected a number, got NaN");
      if (e < 0) throw new o(`Expected a positive number, got ${e}`);
      throw new o(`Expected a finite number, got ${e}`);
    }),
    x = new l((e) => {
      if (Number.isFinite(e) && e > 0) return e;
      if ("number" != typeof e) throw new o(`Expected number, got ${a(e)}`);
      if (e != e) throw new o("Expected a number, got NaN");
      if (e <= 0) throw new o(`Expected a non-zero positive number, got ${e}`);
      throw new o(`Expected a finite number, got ${e}`);
    }),
    v = new l((e) => {
      if (Number.isFinite(e) && 0 !== e) return e;
      if ("number" != typeof e) throw new o(`Expected number, got ${a(e)}`);
      if (e != e) throw new o("Expected a number, got NaN");
      if (0 === e) throw new o("Expected a non-zero number, got 0");
      throw new o(`Expected a finite number, got ${e}`);
    }),
    w = new l((e) => {
      if (Number.isFinite(e) && e >= 0 && e <= 1) return e;
      if ("number" != typeof e) throw new o(`Expected number, got ${a(e)}`);
      if (e != e) throw new o("Expected a number, got NaN");
      throw new o(`Expected a number between 0 and 1, got ${e}`);
    }),
    S = new l((e) => {
      if (Number.isInteger(e)) return e;
      if ("number" != typeof e) throw new o(`Expected number, got ${a(e)}`);
      if (e != e) throw new o("Expected a number, got NaN");
      if (e - e != 0) throw new o(`Expected a finite number, got ${e}`);
      throw new o(`Expected an integer, got ${e}`);
    }),
    k = new l((e) => {
      if (Number.isInteger(e) && e >= 0) return e;
      if ("number" != typeof e) throw new o(`Expected number, got ${a(e)}`);
      if (e != e) throw new o("Expected a number, got NaN");
      if (e - e != 0) throw new o(`Expected a finite number, got ${e}`);
      if (e < 0) throw new o(`Expected a positive integer, got ${e}`);
      throw new o(`Expected an integer, got ${e}`);
    }),
    C = new l((e) => {
      if (Number.isInteger(e) && e > 0) return e;
      if ("number" != typeof e) throw new o(`Expected number, got ${a(e)}`);
      if (e != e) throw new o("Expected a number, got NaN");
      if (e - e != 0) throw new o(`Expected a finite number, got ${e}`);
      if (e <= 0) throw new o(`Expected a non-zero positive integer, got ${e}`);
      throw new o(`Expected an integer, got ${e}`);
    }),
    T = p("boolean"),
    P = p("bigint");
  function E(e) {
    return new l((t) => {
      if (t !== e) throw new o(`Expected ${e}, got ${JSON.stringify(t)}`);
      return e;
    });
  }
  let _ = new l((e) => {
    if (!Array.isArray(e)) throw new o(`Expected an array, got ${a(e)}`);
    return e;
  });
  function I(e) {
    return new d(e);
  }
  let M = new l((e) => {
    if ("object" != typeof e || null === e) throw new o(`Expected object, got ${a(e)}`);
    return e;
  });
  function A(e) {
    return new c(e);
  }
  function j(e) {
    return (
      "object" == typeof e &&
      null !== e &&
      (Object.getPrototypeOf(e) === Object.prototype ||
        null === Object.getPrototypeOf(e) ||
        Object.getPrototypeOf(e) === i.DM)
    );
  }
  let O = new l(
    (e) => {
      if (
        (function e(t) {
          if (null === t || "number" == typeof t || "string" == typeof t || "boolean" == typeof t)
            return !0;
          if (Array.isArray(t)) {
            for (let n = 0; n < t.length; n++) if (!e(t[n])) return !1;
            return !0;
          }
          if (j(t)) {
            for (let n in t) if ((0, i.mQ)(t, n) && !e(t[n])) return !1;
            return !0;
          }
          return !1;
        })(e)
      )
        return e;
      throw new o(`Expected json serializable value, got ${typeof e}`);
    },
    (e, t) => {
      if (Array.isArray(e) && Array.isArray(t)) {
        let n = e.length !== t.length;
        for (let r = 0; r < t.length; r++) {
          if (r >= e.length) {
            ((n = !0), O.validate(t[r]));
            continue;
          }
          let i = e[r],
            o = t[r];
          !Object.is(i, o) && (Object.is(O.validateUsingKnownGoodVersion(i, o), i) || (n = !0));
        }
        return n ? t : e;
      }
      if (!(j(e) && j(t))) return O.validate(t);
      {
        let n = !1;
        for (let r in t) {
          if (!(0, i.mQ)(t, r)) continue;
          if (!(0, i.mQ)(e, r)) {
            ((n = !0), O.validate(t[r]));
            continue;
          }
          let o = e[r],
            s = t[r];
          !Object.is(o, s) && (Object.is(O.validateUsingKnownGoodVersion(o, s), o) || (n = !0));
        }
        if (!n) {
          for (let r in e)
            if ((0, i.mQ)(e, r) && !(0, i.mQ)(t, r)) {
              n = !0;
              break;
            }
        }
        return n ? t : e;
      }
    },
  );
  function z() {
    return L(m, O);
  }
  function L(e, t) {
    return new h(e, t);
  }
  function D(e, t) {
    return new u(
      e,
      t,
      (n, r) => {
        throw new o(
          `Expected one of ${Object.keys(t)
            .map((e) => JSON.stringify(e))
            .join(" or ")}, got ${JSON.stringify(r)}`,
          [e],
        );
      },
      !1,
    );
  }
  function $(e, t) {
    return new u(
      e,
      t,
      (n, r) => {
        throw new o(
          `Expected one of ${Object.keys(t)
            .map((e) => JSON.stringify(e))
            .join(" or ")}, got ${JSON.stringify(r)}`,
          [e],
        );
      },
      !0,
    );
  }
  function F(e, t) {
    return new l(
      (n) => {
        try {
          return t.validate(n);
        } catch (t) {
          s(e, t);
        }
      },
      (n, r) => {
        try {
          if (t.validateUsingKnownGoodVersion) return t.validateUsingKnownGoodVersion(n, r);
          return t.validate(r);
        } catch (t) {
          s(e, t);
        }
      },
    );
  }
  function R(e) {
    return new l((t) => {
      if (!e.has(t)) {
        let n = Array.from(e, (e) => JSON.stringify(e)).join(" or ");
        throw new o(`Expected ${n}, got ${t}`);
      }
      return t;
    });
  }
  function N(e) {
    return new l(
      (t) => {
        if (void 0 !== t) return e.validate(t);
      },
      (t, n) => {
        if (void 0 !== n)
          return e.validateUsingKnownGoodVersion && void 0 !== t
            ? e.validateUsingKnownGoodVersion(t, n)
            : e.validate(n);
      },
      e instanceof l && e.skipSameValueCheck,
    );
  }
  function B(e) {
    return new l(
      (t) => (null === t ? null : e.validate(t)),
      (t, n) =>
        null === n
          ? null
          : e.validateUsingKnownGoodVersion && null !== t
            ? e.validateUsingKnownGoodVersion(t, n)
            : e.validate(n),
      e instanceof l && e.skipSameValueCheck,
    );
  }
  function H(...e) {
    return R(new Set(e));
  }
  function U(e) {
    try {
      return new URL(e);
    } catch {
      if (e.startsWith("/") || e.startsWith("./"))
        try {
          return new URL(e, "http://example.com");
        } catch {
          throw new o(`Expected a valid url, got ${JSON.stringify(e)}`);
        }
      throw new o(`Expected a valid url, got ${JSON.stringify(e)}`);
    }
  }
  let W = new Set(["http:", "https:", "mailto:"]),
    Y = m.check((e) => {
      if ("" === e) return;
      let t = U(e);
      if (!W.has(t.protocol.toLowerCase()))
        throw new o(`Expected a valid url, got ${JSON.stringify(e)} (invalid protocol)`);
    }),
    K = new Set(["http:", "https:", "data:", "asset:"]),
    V = m.check((e) => {
      if ("" === e) return;
      let t = U(e);
      if (!K.has(t.protocol.toLowerCase()))
        throw new o(`Expected a valid url, got ${JSON.stringify(e)} (invalid protocol)`);
    }),
    X = m.check((e) => {
      if (
        "" !== e &&
        !U(e)
          .protocol.toLowerCase()
          .match(/^https?:$/)
      )
        throw new o(`Expected a valid url, got ${JSON.stringify(e)} (invalid protocol)`);
    }),
    q = m.refine((e) => {
      try {
        return ((0, i.fb)(e), e);
      } catch {
        throw new o(`Expected an index key, got ${JSON.stringify(e)}`);
      }
    });
  function G(e, t) {
    return new l((n) => {
      try {
        return e.validate(n);
      } catch {
        return t.validate(n);
      }
    });
  }
  (0, i.lF)("@tldraw/validate", "5.5.2", "esm");
};
export default factory;
