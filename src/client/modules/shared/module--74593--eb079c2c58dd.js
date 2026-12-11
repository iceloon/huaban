// Webpack 74593
const factory = (e, t, n) => {
  n.d(t, {
    DG: () => v,
    E6: () => z,
    J: () => b,
    J_: () => l,
    Jk: () => c,
    KH: () => d,
    Kk: () => p,
    NI: () => g,
    QP: () => a,
    RM: () => h,
    Tt: () => _,
    Yk: () => f,
    kH: () => y,
    ql: () => m,
    sm: () => u,
    v$: () => w,
  });
  var r = n(55503),
    i = n(9459),
    o = n(68056);
  let a = r.xI("$ZodCheck", (e, t) => {
      var n;
      (e._zod ?? (e._zod = {}), (e._zod.def = t), (n = e._zod).onattach ?? (n.onattach = []));
    }),
    s = { number: "number", bigint: "bigint", object: "date" },
    u = r.xI("$ZodCheckLessThan", (e, t) => {
      a.init(e, t);
      let n = s[typeof t.value];
      (e._zod.onattach.push((e) => {
        let n = e._zod.bag,
          r = (t.inclusive ? n.maximum : n.exclusiveMaximum) ?? 1 / 0;
        t.value < r && (t.inclusive ? (n.maximum = t.value) : (n.exclusiveMaximum = t.value));
      }),
        (e._zod.check = (r) => {
          (t.inclusive ? r.value <= t.value : r.value < t.value) ||
            r.issues.push({
              origin: n,
              code: "too_big",
              maximum: "object" == typeof t.value ? t.value.getTime() : t.value,
              input: r.value,
              inclusive: t.inclusive,
              inst: e,
              continue: !t.abort,
            });
        }));
    }),
    l = r.xI("$ZodCheckGreaterThan", (e, t) => {
      a.init(e, t);
      let n = s[typeof t.value];
      (e._zod.onattach.push((e) => {
        let n = e._zod.bag,
          r = (t.inclusive ? n.minimum : n.exclusiveMinimum) ?? -1 / 0;
        t.value > r && (t.inclusive ? (n.minimum = t.value) : (n.exclusiveMinimum = t.value));
      }),
        (e._zod.check = (r) => {
          (t.inclusive ? r.value >= t.value : r.value > t.value) ||
            r.issues.push({
              origin: n,
              code: "too_small",
              minimum: "object" == typeof t.value ? t.value.getTime() : t.value,
              input: r.value,
              inclusive: t.inclusive,
              inst: e,
              continue: !t.abort,
            });
        }));
    }),
    c = r.xI("$ZodCheckMultipleOf", (e, t) => {
      (a.init(e, t),
        e._zod.onattach.push((e) => {
          var n;
          (n = e._zod.bag).multipleOf ?? (n.multipleOf = t.value);
        }),
        (e._zod.check = (n) => {
          if (typeof n.value != typeof t.value)
            throw Error("Cannot mix number and bigint in multiple_of check.");
          ("bigint" == typeof n.value
            ? n.value % t.value === BigInt(0)
            : 0 === o.LG(n.value, t.value)) ||
            n.issues.push({
              origin: typeof n.value,
              code: "not_multiple_of",
              divisor: t.value,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
        }));
    }),
    d = r.xI("$ZodCheckNumberFormat", (e, t) => {
      (a.init(e, t), (t.format = t.format || "float64"));
      let n = t.format?.includes("int"),
        r = n ? "int" : "number",
        [s, u] = o.zH[t.format];
      (e._zod.onattach.push((e) => {
        let r = e._zod.bag;
        ((r.format = t.format), (r.minimum = s), (r.maximum = u), n && (r.pattern = i.nd));
      }),
        (e._zod.check = (i) => {
          let o = i.value;
          if (n) {
            if (!Number.isInteger(o))
              return void i.issues.push({
                expected: r,
                format: t.format,
                code: "invalid_type",
                continue: !1,
                input: o,
                inst: e,
              });
            if (!Number.isSafeInteger(o))
              return void (o > 0
                ? i.issues.push({
                    input: o,
                    code: "too_big",
                    maximum: Number.MAX_SAFE_INTEGER,
                    note: "Integers must be within the safe integer range.",
                    inst: e,
                    origin: r,
                    inclusive: !0,
                    continue: !t.abort,
                  })
                : i.issues.push({
                    input: o,
                    code: "too_small",
                    minimum: Number.MIN_SAFE_INTEGER,
                    note: "Integers must be within the safe integer range.",
                    inst: e,
                    origin: r,
                    inclusive: !0,
                    continue: !t.abort,
                  }));
          }
          (o < s &&
            i.issues.push({
              origin: "number",
              input: o,
              code: "too_small",
              minimum: s,
              inclusive: !0,
              inst: e,
              continue: !t.abort,
            }),
            o > u &&
              i.issues.push({
                origin: "number",
                input: o,
                code: "too_big",
                maximum: u,
                inclusive: !0,
                inst: e,
                continue: !t.abort,
              }));
        }));
    }),
    f = r.xI("$ZodCheckMaxLength", (e, t) => {
      var n;
      (a.init(e, t),
        (n = e._zod.def).when ??
          (n.when = (e) => {
            let t = e.value;
            return !o.cl(t) && void 0 !== t.length;
          }),
        e._zod.onattach.push((e) => {
          let n = e._zod.bag.maximum ?? 1 / 0;
          t.maximum < n && (e._zod.bag.maximum = t.maximum);
        }),
        (e._zod.check = (n) => {
          let r = n.value;
          if (r.length <= t.maximum) return;
          let i = o.Rc(r);
          n.issues.push({
            origin: i,
            code: "too_big",
            maximum: t.maximum,
            inclusive: !0,
            input: r,
            inst: e,
            continue: !t.abort,
          });
        }));
    }),
    p = r.xI("$ZodCheckMinLength", (e, t) => {
      var n;
      (a.init(e, t),
        (n = e._zod.def).when ??
          (n.when = (e) => {
            let t = e.value;
            return !o.cl(t) && void 0 !== t.length;
          }),
        e._zod.onattach.push((e) => {
          let n = e._zod.bag.minimum ?? -1 / 0;
          t.minimum > n && (e._zod.bag.minimum = t.minimum);
        }),
        (e._zod.check = (n) => {
          let r = n.value;
          if (r.length >= t.minimum) return;
          let i = o.Rc(r);
          n.issues.push({
            origin: i,
            code: "too_small",
            minimum: t.minimum,
            inclusive: !0,
            input: r,
            inst: e,
            continue: !t.abort,
          });
        }));
    }),
    h = r.xI("$ZodCheckLengthEquals", (e, t) => {
      var n;
      (a.init(e, t),
        (n = e._zod.def).when ??
          (n.when = (e) => {
            let t = e.value;
            return !o.cl(t) && void 0 !== t.length;
          }),
        e._zod.onattach.push((e) => {
          let n = e._zod.bag;
          ((n.minimum = t.length), (n.maximum = t.length), (n.length = t.length));
        }),
        (e._zod.check = (n) => {
          let r = n.value,
            i = r.length;
          if (i === t.length) return;
          let a = o.Rc(r),
            s = i > t.length;
          n.issues.push({
            origin: a,
            ...(s
              ? { code: "too_big", maximum: t.length }
              : { code: "too_small", minimum: t.length }),
            inclusive: !0,
            exact: !0,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }));
    }),
    m = r.xI("$ZodCheckStringFormat", (e, t) => {
      var n, r;
      (a.init(e, t),
        e._zod.onattach.push((e) => {
          let n = e._zod.bag;
          ((n.format = t.format),
            t.pattern && (n.patterns ?? (n.patterns = new Set()), n.patterns.add(t.pattern)));
        }),
        t.pattern
          ? ((n = e._zod).check ??
            (n.check = (n) => {
              ((t.pattern.lastIndex = 0),
                t.pattern.test(n.value) ||
                  n.issues.push({
                    origin: "string",
                    code: "invalid_format",
                    format: t.format,
                    input: n.value,
                    ...(t.pattern ? { pattern: t.pattern.toString() } : {}),
                    inst: e,
                    continue: !t.abort,
                  }));
            }))
          : ((r = e._zod).check ?? (r.check = () => {})));
    }),
    v = r.xI("$ZodCheckRegex", (e, t) => {
      (m.init(e, t),
        (e._zod.check = (n) => {
          ((t.pattern.lastIndex = 0),
            t.pattern.test(n.value) ||
              n.issues.push({
                origin: "string",
                code: "invalid_format",
                format: "regex",
                input: n.value,
                pattern: t.pattern.toString(),
                inst: e,
                continue: !t.abort,
              }));
        }));
    }),
    g = r.xI("$ZodCheckLowerCase", (e, t) => {
      (t.pattern ?? (t.pattern = i.AC), m.init(e, t));
    }),
    y = r.xI("$ZodCheckUpperCase", (e, t) => {
      (t.pattern ?? (t.pattern = i.Zv), m.init(e, t));
    }),
    _ = r.xI("$ZodCheckIncludes", (e, t) => {
      a.init(e, t);
      let n = o.$f(t.includes),
        r = new RegExp("number" == typeof t.position ? `^.{${t.position}}${n}` : n);
      ((t.pattern = r),
        e._zod.onattach.push((e) => {
          let t = e._zod.bag;
          (t.patterns ?? (t.patterns = new Set()), t.patterns.add(r));
        }),
        (e._zod.check = (n) => {
          n.value.includes(t.includes, t.position) ||
            n.issues.push({
              origin: "string",
              code: "invalid_format",
              format: "includes",
              includes: t.includes,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
        }));
    }),
    b = r.xI("$ZodCheckStartsWith", (e, t) => {
      a.init(e, t);
      let n = RegExp(`^${o.$f(t.prefix)}.*`);
      (t.pattern ?? (t.pattern = n),
        e._zod.onattach.push((e) => {
          let t = e._zod.bag;
          (t.patterns ?? (t.patterns = new Set()), t.patterns.add(n));
        }),
        (e._zod.check = (n) => {
          n.value.startsWith(t.prefix) ||
            n.issues.push({
              origin: "string",
              code: "invalid_format",
              format: "starts_with",
              prefix: t.prefix,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
        }));
    }),
    z = r.xI("$ZodCheckEndsWith", (e, t) => {
      a.init(e, t);
      let n = RegExp(`.*${o.$f(t.suffix)}$`);
      (t.pattern ?? (t.pattern = n),
        e._zod.onattach.push((e) => {
          let t = e._zod.bag;
          (t.patterns ?? (t.patterns = new Set()), t.patterns.add(n));
        }),
        (e._zod.check = (n) => {
          n.value.endsWith(t.suffix) ||
            n.issues.push({
              origin: "string",
              code: "invalid_format",
              format: "ends_with",
              suffix: t.suffix,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
        }));
    }),
    w = r.xI("$ZodCheckOverwrite", (e, t) => {
      (a.init(e, t),
        (e._zod.check = (e) => {
          e.value = t.tx(e.value);
        }));
    });
};
export default factory;
