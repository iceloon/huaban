// Webpack 38731
const factory = (e, t, n) => {
  n.d(t, {
    EB: () => R,
    YO: () => eh,
    zM: () => eu,
    gM: () => eb,
    k5: () => eO,
    eu: () => eA,
    Zm: () => ef,
    ai: () => eo,
    Ik: () => ev,
    vk: () => eK,
    g1: () => e$,
    Yj: () => J,
    PV: () => ek,
    KC: () => ey,
    L5: () => ec,
    uR: () => M,
  });
  var r = n(55503),
    i = n(69506),
    o = n(68056),
    a = n(31711),
    s = n(65880);
  function u(e) {
    let t = e?.target ?? "draft-2020-12";
    return (
      "draft-4" === t && (t = "draft-04"),
      "draft-7" === t && (t = "draft-07"),
      {
        processors: e.processors ?? {},
        metadataRegistry: e?.metadata ?? a.fd,
        target: t,
        unrepresentable: e?.unrepresentable ?? "throw",
        override: e?.override ?? (() => {}),
        io: e?.io ?? "output",
        counter: 0,
        seen: new Map(),
        cycles: e?.cycles ?? "ref",
        reused: e?.reused ?? "inline",
        external: e?.external ?? void 0,
      }
    );
  }
  function l(e, t, n = { path: [], schemaPath: [] }) {
    var r;
    let i = e._zod.def,
      o = t.seen.get(e);
    if (o) return (o.count++, n.schemaPath.includes(e) && (o.cycle = n.path), o.schema);
    let a = { schema: {}, count: 1, cycle: void 0, path: n.path };
    t.seen.set(e, a);
    let s = e._zod.toJSONSchema?.();
    if (s) a.schema = s;
    else {
      let r = { ...n, schemaPath: [...n.schemaPath, e], path: n.path };
      if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, a.schema, r);
      else {
        let n = a.schema,
          o = t.processors[i.type];
        if (!o) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
        o(e, t, n, r);
      }
      let o = e._zod.parent;
      o && (a.ref || (a.ref = o), l(o, t, r), (t.seen.get(o).isParent = !0));
    }
    let u = t.metadataRegistry.get(e);
    return (
      u && Object.assign(a.schema, u),
      "input" === t.io &&
        (function e(t, n) {
          let r = n ?? { seen: new Set() };
          if (r.seen.has(t)) return !1;
          r.seen.add(t);
          let i = t._zod.def;
          if ("transform" === i.type) return !0;
          if ("array" === i.type) return e(i.element, r);
          if ("set" === i.type) return e(i.valueType, r);
          if ("lazy" === i.type) return e(i.getter(), r);
          if (
            "promise" === i.type ||
            "optional" === i.type ||
            "nonoptional" === i.type ||
            "nullable" === i.type ||
            "readonly" === i.type ||
            "default" === i.type ||
            "prefault" === i.type
          )
            return e(i.innerType, r);
          if ("intersection" === i.type) return e(i.left, r) || e(i.right, r);
          if ("record" === i.type || "map" === i.type) return e(i.keyType, r) || e(i.valueType, r);
          if ("pipe" === i.type)
            return !!t._zod.traits.has("$ZodCodec") || e(i.in, r) || e(i.out, r);
          if ("object" === i.type) {
            for (let t in i.shape) if (e(i.shape[t], r)) return !0;
            return !1;
          }
          if ("union" === i.type) {
            for (let t of i.options) if (e(t, r)) return !0;
            return !1;
          }
          if ("tuple" === i.type) {
            for (let t of i.items) if (e(t, r)) return !0;
            if (i.rest && e(i.rest, r)) return !0;
          }
          return !1;
        })(e) &&
        (delete a.schema.examples, delete a.schema.default),
      "input" === t.io &&
        "_prefault" in a.schema &&
        ((r = a.schema).default ?? (r.default = a.schema._prefault)),
      delete a.schema._prefault,
      t.seen.get(e).schema
    );
  }
  function c(e, t) {
    let n = e.seen.get(t);
    if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
    let r = new Map();
    for (let t of e.seen.entries()) {
      let n = e.metadataRegistry.get(t[0])?.id;
      if (n) {
        let e = r.get(n);
        if (e && e !== t[0])
          throw Error(
            `Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
          );
        r.set(n, t[0]);
      }
    }
    let i = (t) => {
      if (t[1].schema.$ref) return;
      let r = t[1],
        { ref: i, defId: o } = ((t) => {
          let r = "draft-2020-12" === e.target ? "$defs" : "definitions";
          if (e.external) {
            let n = e.external.registry.get(t[0])?.id,
              i = e.external.uri ?? ((e) => e);
            if (n) return { ref: i(n) };
            let o = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
            return ((t[1].defId = o), { defId: o, ref: `${i("__shared")}#/${r}/${o}` });
          }
          if (t[1] === n) return { ref: "#" };
          let i = `#/${r}/`,
            o = t[1].schema.id ?? `__schema${e.counter++}`;
          return { defId: o, ref: i + o };
        })(t);
      ((r.def = { ...r.schema }), o && (r.defId = o));
      let a = r.schema;
      for (let e in a) delete a[e];
      a.$ref = i;
    };
    if ("throw" === e.cycles)
      for (let t of e.seen.entries()) {
        let e = t[1];
        if (e.cycle)
          throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
      }
    for (let n of e.seen.entries()) {
      let r = n[1];
      if (t === n[0]) {
        i(n);
        continue;
      }
      if (e.external) {
        let r = e.external.registry.get(n[0])?.id;
        if (t !== n[0] && r) {
          i(n);
          continue;
        }
      }
      if (e.metadataRegistry.get(n[0])?.id || r.cycle || (r.count > 1 && "ref" === e.reused)) {
        i(n);
        continue;
      }
    }
  }
  function d(e, t) {
    let n = e.seen.get(t);
    if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
    let r = (t) => {
      let n = e.seen.get(t);
      if (null === n.ref) return;
      let i = n.def ?? n.schema,
        o = { ...i },
        a = n.ref;
      if (((n.ref = null), a)) {
        r(a);
        let n = e.seen.get(a),
          s = n.schema;
        if (
          (s.$ref &&
          ("draft-07" === e.target || "draft-04" === e.target || "openapi-3.0" === e.target)
            ? ((i.allOf = i.allOf ?? []), i.allOf.push(s))
            : Object.assign(i, s),
          Object.assign(i, o),
          t._zod.parent === a)
        )
          for (let e in i) "$ref" !== e && "allOf" !== e && (e in o || delete i[e]);
        if (s.$ref && n.def)
          for (let e in i)
            "$ref" !== e &&
              "allOf" !== e &&
              e in n.def &&
              JSON.stringify(i[e]) === JSON.stringify(n.def[e]) &&
              delete i[e];
      }
      let s = t._zod.parent;
      if (s && s !== a) {
        r(s);
        let t = e.seen.get(s);
        if (t?.schema.$ref && ((i.$ref = t.schema.$ref), t.def))
          for (let e in i)
            "$ref" !== e &&
              "allOf" !== e &&
              e in t.def &&
              JSON.stringify(i[e]) === JSON.stringify(t.def[e]) &&
              delete i[e];
      }
      e.override({ zodSchema: t, jsonSchema: i, path: n.path ?? [] });
    };
    for (let t of [...e.seen.entries()].reverse()) r(t[0]);
    let i = {};
    if (
      ("draft-2020-12" === e.target
        ? (i.$schema = "https://json-schema.org/draft/2020-12/schema")
        : "draft-07" === e.target
          ? (i.$schema = "http://json-schema.org/draft-07/schema#")
          : "draft-04" === e.target
            ? (i.$schema = "http://json-schema.org/draft-04/schema#")
            : e.target,
      e.external?.uri)
    ) {
      let n = e.external.registry.get(t)?.id;
      if (!n) throw Error("Schema is missing an `id` property");
      i.$id = e.external.uri(n);
    }
    Object.assign(i, n.def ?? n.schema);
    let o = e.metadataRegistry.get(t)?.id;
    void 0 !== o && i.id === o && delete i.id;
    let a = e.external?.defs ?? {};
    for (let t of e.seen.entries()) {
      let e = t[1];
      e.def && e.defId && (e.def.id === e.defId && delete e.def.id, (a[e.defId] = e.def));
    }
    e.external ||
      (Object.keys(a).length > 0 &&
        ("draft-2020-12" === e.target ? (i.$defs = a) : (i.definitions = a)));
    try {
      let n = JSON.parse(JSON.stringify(i));
      return (
        Object.defineProperty(n, "~standard", {
          value: {
            ...t["~standard"],
            jsonSchema: {
              input: f(t, "input", e.processors),
              output: f(t, "output", e.processors),
            },
          },
          enumerable: !1,
          writable: !1,
        }),
        n
      );
    } catch (e) {
      throw Error("Error converting schema to JSON.");
    }
  }
  let f =
      (e, t, n = {}) =>
      (r) => {
        let { libraryOptions: i, target: o } = r ?? {},
          a = u({ ...(i ?? {}), target: o, io: t, processors: n });
        return (l(e, a), c(a, e), d(a, e));
      },
    p = { guid: "uuid", url: "uri", datetime: "date-time", json_string: "json-string", regex: "" },
    h = (e, t, n, r) => {
      let i = e._zod.def;
      (l(i.innerType, t, r), (t.seen.get(e).ref = i.innerType));
    };
  var m = n(56002),
    v = n(55711),
    g = n(27855);
  let y = r.xI(
      "ZodError",
      (e, t) => {
        (g.a$.init(e, t),
          (e.name = "ZodError"),
          Object.defineProperties(e, {
            format: { value: (t) => g.Wk(e, t) },
            flatten: { value: (t) => g.JM(e, t) },
            addIssue: {
              value: (t) => {
                (e.issues.push(t), (e.message = JSON.stringify(e.issues, o.k8, 2)));
              },
            },
            addIssues: {
              value: (t) => {
                (e.issues.push(...t), (e.message = JSON.stringify(e.issues, o.k8, 2)));
              },
            },
            isEmpty: { get: () => 0 === e.issues.length },
          }));
      },
      { Parent: Error },
    ),
    _ = v.Tj(y),
    b = v.Rb(y),
    z = v.Od(y),
    w = v.wG(y),
    k = v.Mv(y),
    x = v.e2(y),
    $ = v.GW(y),
    I = v.or(y),
    O = v.rh(y),
    S = v.VS(y),
    A = v.v_(y),
    Z = v.R3(y),
    E = new WeakMap();
  function T(e, t, n) {
    let r = Object.getPrototypeOf(e),
      i = E.get(r);
    if ((i || ((i = new Set()), E.set(r, i)), !i.has(t)))
      for (let e in (i.add(t), n)) {
        let t = n[e];
        Object.defineProperty(r, e, {
          configurable: !0,
          enumerable: !1,
          get() {
            let n = t.bind(this);
            return (
              Object.defineProperty(this, e, {
                configurable: !0,
                writable: !0,
                enumerable: !0,
                value: n,
              }),
              n
            );
          },
          set(t) {
            Object.defineProperty(this, e, {
              configurable: !0,
              writable: !0,
              enumerable: !0,
              value: t,
            });
          },
        });
      }
  }
  let P = r.xI(
      "ZodType",
      (e, t) => (
        i.W4.init(e, t),
        Object.assign(e["~standard"], {
          jsonSchema: { input: f(e, "input"), output: f(e, "output") },
        }),
        (e.toJSONSchema = (
          (e, t = {}) =>
          (n) => {
            let r = u({ ...n, processors: t });
            return (l(e, r), c(r, e), d(r, e));
          }
        )(e, {})),
        (e.def = t),
        (e.type = t.type),
        Object.defineProperty(e, "_def", { value: t }),
        (e.parse = (t, n) => _(e, t, n, { callee: e.parse })),
        (e.safeParse = (t, n) => z(e, t, n)),
        (e.parseAsync = async (t, n) => b(e, t, n, { callee: e.parseAsync })),
        (e.safeParseAsync = async (t, n) => w(e, t, n)),
        (e.spa = e.safeParseAsync),
        (e.encode = (t, n) => k(e, t, n)),
        (e.decode = (t, n) => x(e, t, n)),
        (e.encodeAsync = async (t, n) => $(e, t, n)),
        (e.decodeAsync = async (t, n) => I(e, t, n)),
        (e.safeEncode = (t, n) => O(e, t, n)),
        (e.safeDecode = (t, n) => S(e, t, n)),
        (e.safeEncodeAsync = async (t, n) => A(e, t, n)),
        (e.safeDecodeAsync = async (t, n) => Z(e, t, n)),
        T(e, "ZodType", {
          check(...e) {
            let t = this.def;
            return this.clone(
              o.zM(t, {
                checks: [
                  ...(t.checks ?? []),
                  ...e.map((e) =>
                    "function" == typeof e
                      ? { _zod: { check: e, def: { check: "custom" }, onattach: [] } }
                      : e,
                  ),
                ],
              }),
              { parent: !0 },
            );
          },
          with(...e) {
            return this.check(...e);
          },
          clone(e, t) {
            return o.o8(this, e, t);
          },
          brand() {
            return this;
          },
          register(e, t) {
            return (e.add(this, t), this);
          },
          refine(e, t) {
            return this.check(
              (function (e, t = {}) {
                return s.fU(eV, e, t);
              })(e, t),
            );
          },
          superRefine(e, t) {
            var n, r;
            return this.check(((n = e), (r = t), s.MB(n, r)));
          },
          overwrite(e) {
            return this.check(s.bS(e));
          },
          optional() {
            return eP(this);
          },
          exactOptional() {
            var e;
            return ((e = this), new eN({ type: "optional", innerType: e }));
          },
          nullable() {
            return eJ(this);
          },
          nullish() {
            return eP(eJ(this));
          },
          nonoptional(e) {
            var t, n;
            return ((t = this), (n = e), new eF({ type: "nonoptional", innerType: t, ...o.A2(n) }));
          },
          array() {
            return eh(this);
          },
          or(e) {
            return ey([this, e]);
          },
          and(e) {
            var t;
            return ((t = this), new ez({ type: "intersection", left: t, right: e }));
          },
          transform(e) {
            return eL(this, eE(e));
          },
          default(e) {
            var t, n;
            return (
              (t = this),
              (n = e),
              new eR({
                type: "default",
                innerType: t,
                get defaultValue() {
                  return "function" == typeof n ? n() : o.yG(n);
                },
              })
            );
          },
          prefault(e) {
            var t, n;
            return (
              (t = this),
              (n = e),
              new eC({
                type: "prefault",
                innerType: t,
                get defaultValue() {
                  return "function" == typeof n ? n() : o.yG(n);
                },
              })
            );
          },
          catch(e) {
            var t, n;
            return (
              (t = this),
              new eU({
                type: "catch",
                innerType: t,
                catchValue: "function" == typeof (n = e) ? n : () => n,
              })
            );
          },
          pipe(e) {
            return eL(this, e);
          },
          readonly() {
            var e;
            return ((e = this), new eG({ type: "readonly", innerType: e }));
          },
          describe(e) {
            let t = this.clone();
            return (a.fd.add(t, { description: e }), t);
          },
          meta(...e) {
            if (0 === e.length) return a.fd.get(this);
            let t = this.clone();
            return (a.fd.add(t, e[0]), t);
          },
          isOptional() {
            return this.safeParse(void 0).success;
          },
          isNullable() {
            return this.safeParse(null).success;
          },
          apply(e) {
            return e(this);
          },
        }),
        Object.defineProperty(e, "description", {
          get: () => a.fd.get(e)?.description,
          configurable: !0,
        }),
        e
      ),
    ),
    N = r.xI("_ZodString", (e, t) => {
      (i.$v.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) =>
          ((e, t, n) => {
            n.type = "string";
            let { minimum: r, maximum: i, format: o, patterns: a, contentEncoding: s } = e._zod.bag;
            if (
              ("number" == typeof r && (n.minLength = r),
              "number" == typeof i && (n.maxLength = i),
              o &&
                ((n.format = p[o] ?? o),
                "" === n.format && delete n.format,
                "time" === o && delete n.format),
              s && (n.contentEncoding = s),
              a && a.size > 0)
            ) {
              let e = [...a];
              1 === e.length
                ? (n.pattern = e[0].source)
                : e.length > 1 &&
                  (n.allOf = [
                    ...e.map((e) => ({
                      ...("draft-07" === t.target ||
                      "draft-04" === t.target ||
                      "openapi-3.0" === t.target
                        ? { type: "string" }
                        : {}),
                      pattern: e.source,
                    })),
                  ]);
            }
          })(e, t, n)));
      let n = e._zod.bag;
      ((e.format = n.format ?? null),
        (e.minLength = n.minimum ?? null),
        (e.maxLength = n.maximum ?? null),
        T(e, "_ZodString", {
          regex(...e) {
            return this.check(s.Fk(...e));
          },
          includes(...e) {
            return this.check(s.dR(...e));
          },
          startsWith(...e) {
            return this.check(s.$S(...e));
          },
          endsWith(...e) {
            return this.check(s.ER(...e));
          },
          min(...e) {
            return this.check(s.m9(...e));
          },
          max(...e) {
            return this.check(s.Eb(...e));
          },
          length(...e) {
            return this.check(s.YA(...e));
          },
          nonempty(...e) {
            return this.check(s.m9(1, ...e));
          },
          lowercase(e) {
            return this.check(s.hH(e));
          },
          uppercase(e) {
            return this.check(s.qF(e));
          },
          trim() {
            return this.check(s.WN());
          },
          normalize(...e) {
            return this.check(s.lo(...e));
          },
          toLowerCase() {
            return this.check(s.Il());
          },
          toUpperCase() {
            return this.check(s.xY());
          },
          slugify() {
            return this.check(s.TL());
          },
        }));
    }),
    j = r.xI("ZodString", (e, t) => {
      (i.$v.init(e, t),
        N.init(e, t),
        (e.email = (t) => e.check(s.Mu(C, t))),
        (e.url = (t) => e.check(s.Fn(L, t))),
        (e.jwt = (t) => e.check(s.rk(er, t))),
        (e.emoji = (t) => e.check(s.aC(D, t))),
        (e.guid = (t) => e.check(s.tB(F, t))),
        (e.uuid = (t) => e.check(s.Be(U, t))),
        (e.uuidv4 = (t) => e.check(s.nA(U, t))),
        (e.uuidv6 = (t) => e.check(s.pY(U, t))),
        (e.uuidv7 = (t) => e.check(s.wA(U, t))),
        (e.nanoid = (t) => e.check(s.Dl(G, t))),
        (e.guid = (t) => e.check(s.tB(F, t))),
        (e.cuid = (t) => e.check(s.fs(V, t))),
        (e.cuid2 = (t) => e.check(s.Bj(K, t))),
        (e.ulid = (t) => e.check(s.Ct(W, t))),
        (e.base64 = (t) => e.check(s.rt(ee, t))),
        (e.base64url = (t) => e.check(s.cU(et, t))),
        (e.xid = (t) => e.check(s.Pw(Q, t))),
        (e.ksuid = (t) => e.check(s._z(B, t))),
        (e.ipv4 = (t) => e.check(s.Ny(H, t))),
        (e.ipv6 = (t) => e.check(s.$O(q, t))),
        (e.cidrv4 = (t) => e.check(s.Uy(Y, t))),
        (e.cidrv6 = (t) => e.check(s.gP(X, t))),
        (e.e164 = (t) => e.check(s.KB(en, t))),
        (e.datetime = (t) => e.check(m.w$(t))),
        (e.date = (t) => e.check(m.p6(t))),
        (e.time = (t) => e.check(m.kB(t))),
        (e.duration = (t) => e.check(m.p0(t))));
    });
  function J(e) {
    return s.Rl(j, e);
  }
  let R = r.xI("ZodStringFormat", (e, t) => {
      (i.EY.init(e, t), N.init(e, t));
    }),
    C = r.xI("ZodEmail", (e, t) => {
      (i.qG.init(e, t), R.init(e, t));
    }),
    F = r.xI("ZodGUID", (e, t) => {
      (i.Zc.init(e, t), R.init(e, t));
    }),
    U = r.xI("ZodUUID", (e, t) => {
      (i.Zn.init(e, t), R.init(e, t));
    });
  function M(e) {
    return s.Be(U, e);
  }
  let L = r.xI("ZodURL", (e, t) => {
      (i.VY.init(e, t), R.init(e, t));
    }),
    D = r.xI("ZodEmoji", (e, t) => {
      (i.cG.init(e, t), R.init(e, t));
    }),
    G = r.xI("ZodNanoID", (e, t) => {
      (i.Py.init(e, t), R.init(e, t));
    }),
    V = r.xI("ZodCUID", (e, t) => {
      (i.bl.init(e, t), R.init(e, t));
    }),
    K = r.xI("ZodCUID2", (e, t) => {
      (i.Zu.init(e, t), R.init(e, t));
    }),
    W = r.xI("ZodULID", (e, t) => {
      (i.g5.init(e, t), R.init(e, t));
    }),
    Q = r.xI("ZodXID", (e, t) => {
      (i.TF.init(e, t), R.init(e, t));
    }),
    B = r.xI("ZodKSUID", (e, t) => {
      (i.GY.init(e, t), R.init(e, t));
    }),
    H = r.xI("ZodIPv4", (e, t) => {
      (i.Lc.init(e, t), R.init(e, t));
    }),
    q = r.xI("ZodIPv6", (e, t) => {
      (i.Zy.init(e, t), R.init(e, t));
    }),
    Y = r.xI("ZodCIDRv4", (e, t) => {
      (i.CI.init(e, t), R.init(e, t));
    }),
    X = r.xI("ZodCIDRv6", (e, t) => {
      (i.Cn.init(e, t), R.init(e, t));
    }),
    ee = r.xI("ZodBase64", (e, t) => {
      (i.Dq.init(e, t), R.init(e, t));
    }),
    et = r.xI("ZodBase64URL", (e, t) => {
      (i.CQ.init(e, t), R.init(e, t));
    }),
    en = r.xI("ZodE164", (e, t) => {
      (i.Oy.init(e, t), R.init(e, t));
    }),
    er = r.xI("ZodJWT", (e, t) => {
      (i.h8.init(e, t), R.init(e, t));
    }),
    ei = r.xI("ZodNumber", (e, t) => {
      (i.vz.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) =>
          ((e, t, n) => {
            let {
              minimum: r,
              maximum: i,
              format: o,
              multipleOf: a,
              exclusiveMaximum: s,
              exclusiveMinimum: u,
            } = e._zod.bag;
            "string" == typeof o && o.includes("int") ? (n.type = "integer") : (n.type = "number");
            let l = "number" == typeof u && u >= (r ?? -1 / 0),
              c = "number" == typeof s && s <= (i ?? 1 / 0),
              d = "draft-04" === t.target || "openapi-3.0" === t.target;
            (l
              ? d
                ? ((n.minimum = u), (n.exclusiveMinimum = !0))
                : (n.exclusiveMinimum = u)
              : "number" == typeof r && (n.minimum = r),
              c
                ? d
                  ? ((n.maximum = s), (n.exclusiveMaximum = !0))
                  : (n.exclusiveMaximum = s)
                : "number" == typeof i && (n.maximum = i),
              "number" == typeof a && (n.multipleOf = a));
          })(e, t, n)),
        T(e, "ZodNumber", {
          gt(e, t) {
            return this.check(s.Tx(e, t));
          },
          gte(e, t) {
            return this.check(s.qm(e, t));
          },
          min(e, t) {
            return this.check(s.qm(e, t));
          },
          lt(e, t) {
            return this.check(s.Au(e, t));
          },
          lte(e, t) {
            return this.check(s.Zm(e, t));
          },
          max(e, t) {
            return this.check(s.Zm(e, t));
          },
          int(e) {
            var t;
            return this.check(((t = e), s.LK(ea, t)));
          },
          safe(e) {
            var t;
            return this.check(((t = e), s.LK(ea, t)));
          },
          positive(e) {
            return this.check(s.Tx(0, e));
          },
          nonnegative(e) {
            return this.check(s.qm(0, e));
          },
          negative(e) {
            return this.check(s.Au(0, e));
          },
          nonpositive(e) {
            return this.check(s.Zm(0, e));
          },
          multipleOf(e, t) {
            return this.check(s.Hi(e, t));
          },
          step(e, t) {
            return this.check(s.Hi(e, t));
          },
          finite() {
            return this;
          },
        }));
      let n = e._zod.bag;
      ((e.minValue = Math.max(n.minimum ?? -1 / 0, n.exclusiveMinimum ?? -1 / 0) ?? null),
        (e.maxValue = Math.min(n.maximum ?? 1 / 0, n.exclusiveMaximum ?? 1 / 0) ?? null),
        (e.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? 0.5)),
        (e.isFinite = !0),
        (e.format = n.format ?? null));
    });
  function eo(e) {
    return s.F7(ei, e);
  }
  let ea = r.xI("ZodNumberFormat", (e, t) => {
      (i.I.init(e, t), ei.init(e, t));
    }),
    es = r.xI("ZodBoolean", (e, t) => {
      (i.sF.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (e, t, n) => {
          t.type = "boolean";
        }));
    });
  function eu(e) {
    return s._L(es, e);
  }
  let el = r.xI("ZodUnknown", (e, t) => {
    (i.GP.init(e, t), P.init(e, t), (e._zod.processJSONSchema = (e, t, n) => void 0));
  });
  function ec() {
    return s.em(el);
  }
  let ed = r.xI("ZodNever", (e, t) => {
    (i.Um.init(e, t),
      P.init(e, t),
      (e._zod.processJSONSchema = (e, t, n) => {
        t.not = {};
      }));
  });
  function ef(e) {
    return s.G8(ed, e);
  }
  let ep = r.xI("ZodArray", (e, t) => {
    (i.$p.init(e, t),
      P.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) =>
        ((e, t, n, r) => {
          let i = e._zod.def,
            { minimum: o, maximum: a } = e._zod.bag;
          ("number" == typeof o && (n.minItems = o),
            "number" == typeof a && (n.maxItems = a),
            (n.type = "array"),
            (n.items = l(i.element, t, { ...r, path: [...r.path, "items"] })));
        })(e, t, n, r)),
      (e.element = t.element),
      T(e, "ZodArray", {
        min(e, t) {
          return this.check(s.m9(e, t));
        },
        nonempty(e) {
          return this.check(s.m9(1, e));
        },
        max(e, t) {
          return this.check(s.Eb(e, t));
        },
        length(e, t) {
          return this.check(s.YA(e, t));
        },
        unwrap() {
          return this.element;
        },
      }));
  });
  function eh(e, t) {
    return s.dZ(ep, e, t);
  }
  let em = r.xI("ZodObject", (e, t) => {
    (i.w.init(e, t),
      P.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) =>
        ((e, t, n, r) => {
          let i = e._zod.def;
          ((n.type = "object"), (n.properties = {}));
          let o = i.shape;
          for (let e in o)
            n.properties[e] = l(o[e], t, { ...r, path: [...r.path, "properties", e] });
          let a = new Set(
            [...new Set(Object.keys(o))].filter((e) => {
              let n = i.shape[e]._zod;
              return "input" === t.io ? void 0 === n.optin : void 0 === n.optout;
            }),
          );
          (a.size > 0 && (n.required = Array.from(a)),
            i.catchall?._zod.def.type === "never"
              ? (n.additionalProperties = !1)
              : i.catchall
                ? i.catchall &&
                  (n.additionalProperties = l(i.catchall, t, {
                    ...r,
                    path: [...r.path, "additionalProperties"],
                  }))
                : "output" === t.io && (n.additionalProperties = !1));
        })(e, t, n, r)),
      o.gJ(e, "shape", () => t.shape),
      T(e, "ZodObject", {
        keyof() {
          return eO(Object.keys(this._zod.def.shape));
        },
        catchall(e) {
          return this.clone({ ...this._zod.def, catchall: e });
        },
        passthrough() {
          return this.clone({ ...this._zod.def, catchall: ec() });
        },
        loose() {
          return this.clone({ ...this._zod.def, catchall: ec() });
        },
        strict() {
          return this.clone({ ...this._zod.def, catchall: ef() });
        },
        strip() {
          return this.clone({ ...this._zod.def, catchall: void 0 });
        },
        extend(e) {
          return o.X$(this, e);
        },
        safeExtend(e) {
          return o.W0(this, e);
        },
        merge(e) {
          return o.h1(this, e);
        },
        pick(e) {
          return o.Up(this, e);
        },
        omit(e) {
          return o.cJ(this, e);
        },
        partial(...e) {
          return o.OH(eT, this, e[0]);
        },
        required(...e) {
          return o.mw(eF, this, e[0]);
        },
      }));
  });
  function ev(e, t) {
    return new em({ type: "object", shape: e ?? {}, ...o.A2(t) });
  }
  let eg = r.xI("ZodUnion", (e, t) => {
    (i.cu.init(e, t),
      P.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => {
        let i, o, a;
        return (
          (o = !1 === (i = e._zod.def).inclusive),
          (a = i.options.map((e, n) =>
            l(e, t, { ...r, path: [...r.path, o ? "oneOf" : "anyOf", n] }),
          )),
          void (o ? (n.oneOf = a) : (n.anyOf = a))
        );
      }),
      (e.options = t.options));
  });
  function ey(e, t) {
    return new eg({ type: "union", options: e, ...o.A2(t) });
  }
  let e_ = r.xI("ZodDiscriminatedUnion", (e, t) => {
    (eg.init(e, t), i.P0.init(e, t));
  });
  function eb(e, t, n) {
    return new e_({ type: "union", options: t, discriminator: e, ...o.A2(n) });
  }
  let ez = r.xI("ZodIntersection", (e, t) => {
      (i.LJ.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => {
          let i, o, a, s;
          return (
            (o = l((i = e._zod.def).left, t, { ...r, path: [...r.path, "allOf", 0] })),
            (a = l(i.right, t, { ...r, path: [...r.path, "allOf", 1] })),
            void (n.allOf = [
              ...((s = (e) => "allOf" in e && 1 === Object.keys(e).length)(o) ? o.allOf : [o]),
              ...(s(a) ? a.allOf : [a]),
            ])
          );
        }));
    }),
    ew = r.xI("ZodTuple", (e, t) => {
      (i.G3.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) =>
          ((e, t, n, r) => {
            let i = e._zod.def;
            n.type = "array";
            let o = "draft-2020-12" === t.target ? "prefixItems" : "items",
              a =
                "draft-2020-12" === t.target || "openapi-3.0" === t.target
                  ? "items"
                  : "additionalItems",
              s = i.items.map((e, n) => l(e, t, { ...r, path: [...r.path, o, n] })),
              u = i.rest
                ? l(i.rest, t, {
                    ...r,
                    path: [...r.path, a, ...("openapi-3.0" === t.target ? [i.items.length] : [])],
                  })
                : null;
            "draft-2020-12" === t.target
              ? ((n.prefixItems = s), u && (n.items = u))
              : "openapi-3.0" === t.target
                ? ((n.items = { anyOf: s }),
                  u && n.items.anyOf.push(u),
                  (n.minItems = s.length),
                  u || (n.maxItems = s.length))
                : ((n.items = s), u && (n.additionalItems = u));
            let { minimum: c, maximum: d } = e._zod.bag;
            ("number" == typeof c && (n.minItems = c), "number" == typeof d && (n.maxItems = d));
          })(e, t, n, r)),
        (e.rest = (t) => e.clone({ ...e._zod.def, rest: t })));
    });
  function ek(e, t, n) {
    let r = t instanceof i.W4,
      a = r ? n : t;
    return new ew({ type: "tuple", items: e, rest: r ? t : null, ...o.A2(a) });
  }
  let ex = r.xI("ZodRecord", (e, t) => {
    (i.h.init(e, t),
      P.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) =>
        ((e, t, n, r) => {
          let i = e._zod.def;
          n.type = "object";
          let o = i.keyType,
            a = o._zod.bag,
            s = a?.patterns;
          if ("loose" === i.mode && s && s.size > 0) {
            let e = l(i.valueType, t, { ...r, path: [...r.path, "patternProperties", "*"] });
            for (let t of ((n.patternProperties = {}), s)) n.patternProperties[t.source] = e;
          } else
            (("draft-07" === t.target || "draft-2020-12" === t.target) &&
              (n.propertyNames = l(i.keyType, t, { ...r, path: [...r.path, "propertyNames"] })),
              (n.additionalProperties = l(i.valueType, t, {
                ...r,
                path: [...r.path, "additionalProperties"],
              })));
          let u = o._zod.values;
          if (u) {
            let e = [...u].filter((e) => "string" == typeof e || "number" == typeof e);
            e.length > 0 && (n.required = e);
          }
        })(e, t, n, r)),
      (e.keyType = t.keyType),
      (e.valueType = t.valueType));
  });
  function e$(e, t, n) {
    return new ex(
      t && t._zod
        ? { type: "record", keyType: e, valueType: t, ...o.A2(n) }
        : { type: "record", keyType: J(), valueType: e, ...o.A2(t) },
    );
  }
  let eI = r.xI("ZodEnum", (e, t) => {
    (i.VO.init(e, t),
      P.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => {
        let i, a;
        return (
          (i = e._zod.def),
          void ((a = (0, o.w5)(i.entries)).every((e) => "number" == typeof e) &&
            (n.type = "number"),
          a.every((e) => "string" == typeof e) && (n.type = "string"),
          (n.enum = a))
        );
      }),
      (e.enum = t.entries),
      (e.options = Object.values(t.entries)));
    let n = new Set(Object.keys(t.entries));
    ((e.extract = (e, r) => {
      let i = {};
      for (let r of e)
        if (n.has(r)) i[r] = t.entries[r];
        else throw Error(`Key ${r} not found in enum`);
      return new eI({ ...t, checks: [], ...o.A2(r), entries: i });
    }),
      (e.exclude = (e, r) => {
        let i = { ...t.entries };
        for (let t of e)
          if (n.has(t)) delete i[t];
          else throw Error(`Key ${t} not found in enum`);
        return new eI({ ...t, checks: [], ...o.A2(r), entries: i });
      }));
  });
  function eO(e, t) {
    return new eI({
      type: "enum",
      entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
      ...o.A2(t),
    });
  }
  let eS = r.xI("ZodLiteral", (e, t) => {
    (i.nu.init(e, t),
      P.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) =>
        ((e, t, n) => {
          let r = e._zod.def,
            i = [];
          for (let e of r.values)
            if (void 0 === e) {
              if ("throw" === t.unrepresentable)
                throw Error("Literal `undefined` cannot be represented in JSON Schema");
            } else if ("bigint" == typeof e)
              if ("throw" === t.unrepresentable)
                throw Error("BigInt literals cannot be represented in JSON Schema");
              else i.push(Number(e));
            else i.push(e);
          if (0 === i.length);
          else if (1 === i.length) {
            let e = i[0];
            ((n.type = null === e ? "null" : typeof e),
              "draft-04" === t.target || "openapi-3.0" === t.target
                ? (n.enum = [e])
                : (n.const = e));
          } else
            (i.every((e) => "number" == typeof e) && (n.type = "number"),
              i.every((e) => "string" == typeof e) && (n.type = "string"),
              i.every((e) => "boolean" == typeof e) && (n.type = "boolean"),
              i.every((e) => null === e) && (n.type = "null"),
              (n.enum = i));
        })(e, t, n)),
      (e.values = new Set(t.values)),
      Object.defineProperty(e, "value", {
        get() {
          if (t.values.length > 1)
            throw Error(
              "This schema contains multiple valid literal values. Use `.values` instead.",
            );
          return t.values[0];
        },
      }));
  });
  function eA(e, t) {
    return new eS({ type: "literal", values: Array.isArray(e) ? e : [e], ...o.A2(t) });
  }
  let eZ = r.xI("ZodTransform", (e, t) => {
    (i.Wc.init(e, t),
      P.init(e, t),
      (e._zod.processJSONSchema = (e, t, n) =>
        ((e) => {
          if ("throw" === e.unrepresentable)
            throw Error("Transforms cannot be represented in JSON Schema");
        })(e)),
      (e._zod.parse = (n, i) => {
        if ("backward" === i.direction) throw new r.cV(e.constructor.name);
        n.addIssue = (r) => {
          "string" == typeof r
            ? n.issues.push(o.sn(r, n.value, t))
            : (r.fatal && (r.continue = !1),
              r.code ?? (r.code = "custom"),
              r.input ?? (r.input = n.value),
              r.inst ?? (r.inst = e),
              n.issues.push(o.sn(r)));
        };
        let a = t.transform(n.value, n);
        return a instanceof Promise
          ? a.then((e) => ((n.value = e), (n.fallback = !0), n))
          : ((n.value = a), (n.fallback = !0), n);
      }));
  });
  function eE(e) {
    return new eZ({ type: "transform", transform: e });
  }
  let eT = r.xI("ZodOptional", (e, t) => {
    (i.ig.init(e, t),
      P.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => h(e, t, n, r)),
      (e.unwrap = () => e._zod.def.innerType));
  });
  function eP(e) {
    return new eT({ type: "optional", innerType: e });
  }
  let eN = r.xI("ZodExactOptional", (e, t) => {
      (i.RL.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => h(e, t, n, r)),
        (e.unwrap = () => e._zod.def.innerType));
    }),
    ej = r.xI("ZodNullable", (e, t) => {
      (i.qc.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => {
          let i, o, a;
          return (
            (o = l((i = e._zod.def).innerType, t, r)),
            (a = t.seen.get(e)),
            void ("openapi-3.0" === t.target
              ? ((a.ref = i.innerType), (n.nullable = !0))
              : (n.anyOf = [o, { type: "null" }]))
          );
        }),
        (e.unwrap = () => e._zod.def.innerType));
    });
  function eJ(e) {
    return new ej({ type: "nullable", innerType: e });
  }
  let eR = r.xI("ZodDefault", (e, t) => {
      (i.rv.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => {
          let i;
          (l((i = e._zod.def).innerType, t, r),
            (t.seen.get(e).ref = i.innerType),
            (n.default = JSON.parse(JSON.stringify(i.defaultValue))));
        }),
        (e.unwrap = () => e._zod.def.innerType),
        (e.removeDefault = e.unwrap));
    }),
    eC = r.xI("ZodPrefault", (e, t) => {
      (i.VF.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => {
          let i;
          (l((i = e._zod.def).innerType, t, r),
            (t.seen.get(e).ref = i.innerType),
            "input" === t.io && (n._prefault = JSON.parse(JSON.stringify(i.defaultValue))));
        }),
        (e.unwrap = () => e._zod.def.innerType));
    }),
    eF = r.xI("ZodNonOptional", (e, t) => {
      (i.N$.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => {
          let i;
          (l((i = e._zod.def).innerType, t, r), (t.seen.get(e).ref = i.innerType));
        }),
        (e.unwrap = () => e._zod.def.innerType));
    }),
    eU = r.xI("ZodCatch", (e, t) => {
      (i.t$.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) =>
          ((e, t, n, r) => {
            let i,
              o = e._zod.def;
            (l(o.innerType, t, r), (t.seen.get(e).ref = o.innerType));
            try {
              i = o.catchValue(void 0);
            } catch {
              throw Error("Dynamic catch values are not supported in JSON Schema");
            }
            n.default = i;
          })(e, t, n, r)),
        (e.unwrap = () => e._zod.def.innerType),
        (e.removeCatch = e.unwrap));
    }),
    eM = r.xI("ZodPipe", (e, t) => {
      (i._m.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => {
          let i, o, a;
          return (
            (o = (i = e._zod.def).in._zod.traits.has("$ZodTransform")),
            void (l((a = "input" === t.io ? (o ? i.out : i.in) : i.out), t, r),
            (t.seen.get(e).ref = a))
          );
        }),
        (e.in = t.in),
        (e.out = t.out));
    });
  function eL(e, t) {
    return new eM({ type: "pipe", in: e, out: t });
  }
  let eD = r.xI("ZodPreprocess", (e, t) => {
      (eM.init(e, t), i.KX.init(e, t));
    }),
    eG = r.xI("ZodReadonly", (e, t) => {
      (i.Sb.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (t, n, r) => {
          let i;
          (l((i = e._zod.def).innerType, t, r),
            (t.seen.get(e).ref = i.innerType),
            (n.readOnly = !0));
        }),
        (e.unwrap = () => e._zod.def.innerType));
    }),
    eV = r.xI("ZodCustom", (e, t) => {
      (i.b0.init(e, t),
        P.init(e, t),
        (e._zod.processJSONSchema = (e, t, n) =>
          ((e) => {
            if ("throw" === e.unrepresentable)
              throw Error("Custom types cannot be represented in JSON Schema");
          })(e)));
    });
  function eK(e, t) {
    return new eD({ type: "pipe", in: eE(e), out: t });
  }
  (s.q0, s.mI);
};
export default factory;
