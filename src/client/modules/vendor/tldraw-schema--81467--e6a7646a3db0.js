// Webpack 81467 · @tldraw/tlschema package identification
const factory = (e, t, n) => {
  "use strict";
  n.d(t, {
    sr: () => ee,
    ro: () => Q,
    qf: () => J,
    Kx: () => eQ,
    Xu: () => ep,
    sd: () => e7,
    iv: () => B,
    Pe: () => W,
    u8: () => Y,
    xX: () => V,
    ye: () => K,
    yM: () => tv,
    Sg: () => G,
    nM: () => tU,
    YU: () => tw,
    tg: () => tS,
    jA: () => eB,
    Yj: () => nn,
    eB: () => tL,
    tv: () => eT,
    yI: () => e3,
    O9: () => e$,
    G1: () => eK,
    XA: () => eA,
    g8: () => el,
    P_: () => es,
    ud: () => ei,
    FX: () => et,
    K6: () => tl,
    Es: () => h,
    Vt: () => c,
    hN: () => e8,
    aW: () => e6,
    BN: () => P,
    gP: () => t2,
    n6: () => L,
    Wt: () => t7,
    dB: () => ej,
    de: () => th,
    KB: () => tc,
    up: () => ty,
    Pw: () => tg,
    Sp: () => tx,
    X2: () => tb,
    s4: () => tT,
    X8: () => tk,
    jP: () => nr,
    lg: () => D,
    gf: () => tE,
    h4: () => tP,
    RE: () => tM,
    M6: () => t_,
    h1: () => g,
    _8: () => p,
    Uc: () => tz,
    lX: () => tj,
    OT: () => T,
    GY: () => X,
    xh: () => eP,
    o2: () => O,
    vc: () => z,
    bT: () => tR,
    e9: () => t$,
    fq: () => tH,
    SW: () => tN,
    ny: () => ew,
    Pu: () => ez,
    Mc: () => U,
    AF: () => q,
    eH: () => E,
    zo: () => k,
    E4: () => tK,
    xj: () => tW,
    TP: () => _,
    jh: () => b,
    EO: () => m,
    w9: () => tq,
    ZM: () => tV,
  });
  var r,
    i = n(24167),
    o = n(22690);
  function s(e) {
    return o.T.string.refine((t) => {
      if (!t.startsWith(`${e}:`)) throw Error(`${e} ID must start with "${e}:"`);
      return t;
    });
  }
  let a = s("asset");
  function l(e, t, n) {
    let r = t instanceof o.T.Validator ? t : t ? o.T.object(t) : o.T.jsonValue;
    return o.T.object({
      id: a,
      typeName: o.T.literal("asset"),
      type: o.T.literal(e),
      props: r,
      meta: n ? o.T.object(n) : o.T.jsonValue,
    });
  }
  var d = n(54530);
  let c = {
    title: o.T.string,
    description: o.T.string,
    image: o.T.string,
    favicon: o.T.string,
    src: o.T.srcUrl.nullable(),
  };
  l("bookmark", o.T.object(c));
  let u = (0, d.bo)("com.tldraw.asset.bookmark", { MakeUrlsValid: 1, AddFavicon: 2 }),
    h = (0, d.XD)({
      sequenceId: "com.tldraw.asset.bookmark",
      recordType: "asset",
      filter: (e) => "bookmark" === e.type,
      sequence: [
        {
          id: u.MakeUrlsValid,
          up: (e) => {
            o.T.srcUrl.isValid(e.props.src) || (e.props.src = "");
          },
          down: (e) => {},
        },
        {
          id: u.AddFavicon,
          up: (e) => {
            o.T.srcUrl.isValid(e.props.favicon) || (e.props.favicon = "");
          },
          down: (e) => {
            delete e.props.favicon;
          },
        },
      ],
    }),
    p = {
      w: o.T.number,
      h: o.T.number,
      name: o.T.string,
      isAnimated: o.T.boolean,
      mimeType: o.T.string.nullable(),
      src: o.T.srcUrl.nullable(),
      fileSize: o.T.nonZeroNumber.optional(),
      pixelRatio: o.T.positiveNumber.optional(),
    };
  l("image", o.T.object(p));
  let f = (0, d.bo)("com.tldraw.asset.image", {
      AddIsAnimated: 1,
      RenameWidthHeight: 2,
      MakeUrlsValid: 3,
      AddFileSize: 4,
      MakeFileSizeOptional: 5,
      AddPixelRatio: 6,
    }),
    g = (0, d.XD)({
      sequenceId: "com.tldraw.asset.image",
      recordType: "asset",
      filter: (e) => "image" === e.type,
      sequence: [
        {
          id: f.AddIsAnimated,
          up: (e) => {
            e.props.isAnimated = !1;
          },
          down: (e) => {
            delete e.props.isAnimated;
          },
        },
        {
          id: f.RenameWidthHeight,
          up: (e) => {
            ((e.props.w = e.props.width),
              (e.props.h = e.props.height),
              delete e.props.width,
              delete e.props.height);
          },
          down: (e) => {
            ((e.props.width = e.props.w),
              (e.props.height = e.props.h),
              delete e.props.w,
              delete e.props.h);
          },
        },
        {
          id: f.MakeUrlsValid,
          up: (e) => {
            o.T.srcUrl.isValid(e.props.src) || (e.props.src = "");
          },
          down: (e) => {},
        },
        {
          id: f.AddFileSize,
          up: (e) => {
            e.props.fileSize = -1;
          },
          down: (e) => {
            delete e.props.fileSize;
          },
        },
        {
          id: f.MakeFileSizeOptional,
          up: (e) => {
            -1 === e.props.fileSize && (e.props.fileSize = void 0);
          },
          down: (e) => {
            void 0 === e.props.fileSize && (e.props.fileSize = -1);
          },
        },
        {
          id: f.AddPixelRatio,
          up: (e) => {},
          down: (e) => {
            delete e.props.pixelRatio;
          },
        },
      ],
    }),
    m = {
      w: o.T.number,
      h: o.T.number,
      name: o.T.string,
      isAnimated: o.T.boolean,
      mimeType: o.T.string.nullable(),
      src: o.T.srcUrl.nullable(),
      fileSize: o.T.number.optional(),
    };
  l("video", o.T.object(m));
  let y = (0, d.bo)("com.tldraw.asset.video", {
      AddIsAnimated: 1,
      RenameWidthHeight: 2,
      MakeUrlsValid: 3,
      AddFileSize: 4,
      MakeFileSizeOptional: 5,
    }),
    b = (0, d.XD)({
      sequenceId: "com.tldraw.asset.video",
      recordType: "asset",
      filter: (e) => "video" === e.type,
      sequence: [
        {
          id: y.AddIsAnimated,
          up: (e) => {
            e.props.isAnimated = !1;
          },
          down: (e) => {
            delete e.props.isAnimated;
          },
        },
        {
          id: y.RenameWidthHeight,
          up: (e) => {
            ((e.props.w = e.props.width),
              (e.props.h = e.props.height),
              delete e.props.width,
              delete e.props.height);
          },
          down: (e) => {
            ((e.props.width = e.props.w),
              (e.props.height = e.props.h),
              delete e.props.w,
              delete e.props.h);
          },
        },
        {
          id: y.MakeUrlsValid,
          up: (e) => {
            o.T.srcUrl.isValid(e.props.src) || (e.props.src = "");
          },
          down: (e) => {},
        },
        {
          id: y.AddFileSize,
          up: (e) => {
            e.props.fileSize = -1;
          },
          down: (e) => {
            delete e.props.fileSize;
          },
        },
        {
          id: y.MakeFileSizeOptional,
          up: (e) => {
            -1 === e.props.fileSize && (e.props.fileSize = void 0);
          },
          down: (e) => {
            void 0 === e.props.fileSize && (e.props.fileSize = -1);
          },
        },
      ],
    }),
    x = o.T.object({ x: o.T.number, y: o.T.number, z: o.T.number.optional() }),
    v = o.T.object({ x: o.T.number, y: o.T.number, w: o.T.number, h: o.T.number }),
    w = o.T.unitInterval,
    S = o.T.string.refine((e) => {
      if (!e.startsWith("page:") && !e.startsWith("shape:"))
        throw Error('Parent ID must start with "page:" or "shape:"');
      return e;
    }),
    k = s("shape"),
    C = s("binding");
  function T(e) {
    return !!e && "binding" === e.typeName;
  }
  function P(e) {
    return `binding:${e ?? (0, i.NF)()}`;
  }
  ((0, d.bo)("com.tldraw.binding", {}),
    (0, d.XD)({ sequenceId: "com.tldraw.binding", recordType: "binding", sequence: [] }));
  let E = o.T.object({
    type: o.T.string,
    content: o.T.arrayOf(o.T.unknown),
    attrs: o.T.any.optional(),
  });
  function _(e) {
    return {
      type: "doc",
      content: e
        .split("\n")
        .map((e) =>
          e ? { type: "paragraph", content: [{ type: "text", text: e }] } : { type: "paragraph" },
        ),
    };
  }
  class I {
    constructor(e, t, n) {
      ((this.id = e), (this.defaultValue = t), (this.type = n));
    }
    id;
    defaultValue;
    type;
    static define(e, t) {
      let { defaultValue: n, type: r = o.T.any } = t;
      return new I(e, n, r);
    }
    static defineEnum(e, t) {
      let { defaultValue: n, values: r } = t;
      return new M(e, n, r);
    }
    setDefaultValue(e) {
      this.defaultValue = e;
    }
    validate(e) {
      return this.type.validate(e);
    }
    validateUsingKnownGoodVersion(e, t) {
      return this.type.validateUsingKnownGoodVersion
        ? this.type.validateUsingKnownGoodVersion(e, t)
        : this.validate(t);
    }
  }
  class M extends I {
    constructor(e, t, n) {
      (super(e, t, o.T.literalEnum(...n)), (this.values = [...n]));
    }
    values;
    addValues(...e) {
      for (let t of e) this.values.includes(t) || this.values.push(t);
      this.type = o.T.literalEnum(...this.values);
    }
    removeValues(...e) {
      for (let t of e) this.values.includes(t) && this.values.splice(this.values.indexOf(t), 1);
      this.type = o.T.literalEnum(...this.values);
    }
  }
  let A = (0, d.bo)("com.tldraw.shape", {
      AddIsLocked: 1,
      HoistOpacity: 2,
      AddMeta: 3,
      AddWhite: 4,
    }),
    j = (0, d.XD)({
      sequenceId: "com.tldraw.shape",
      recordType: "shape",
      sequence: [
        {
          id: A.AddIsLocked,
          up: (e) => {
            e.isLocked = !1;
          },
          down: (e) => {
            delete e.isLocked;
          },
        },
        {
          id: A.HoistOpacity,
          up: (e) => {
            ((e.opacity = Number(e.props.opacity ?? "1")), delete e.props.opacity);
          },
          down: (e) => {
            let t = e.opacity;
            (delete e.opacity,
              (e.props.opacity =
                t < 0.175
                  ? "0.1"
                  : t < 0.375
                    ? "0.25"
                    : t < 0.625
                      ? "0.5"
                      : t < 0.875
                        ? "0.75"
                        : "1"));
          },
        },
        {
          id: A.AddMeta,
          up: (e) => {
            e.meta = {};
          },
        },
        {
          id: A.AddWhite,
          up: (e) => {},
          down: (e) => {
            "white" === e.props.color && (e.props.color = "black");
          },
        },
      ],
    });
  function O(e) {
    return !!e && "shape" === e.typeName;
  }
  function z(e) {
    return !!e && e.startsWith("shape:");
  }
  function L(e) {
    return `shape:${e ?? (0, i.NF)()}`;
  }
  function D(e) {
    let t = new Map();
    for (let [n, r] of Object.entries(e))
      if (r instanceof I) {
        if (t.has(r))
          throw Error(
            `Duplicate style prop ${r.id}. Each style prop can only be used once within a shape.`,
          );
        t.set(r, n);
      }
    return t;
  }
  function $(e, t) {
    return (0, i._H)(t, (t, n) => `com.tldraw.shape.${e}/${n}`);
  }
  function F(e, t) {
    let n = [];
    for (let [r, { migrations: o }] of Object.entries(t)) {
      let t = `com.tldraw.${e}.${r}`;
      o
        ? "sequenceId" in o
          ? ((0, i.vA)(
              t === o.sequenceId,
              `sequenceId mismatch for ${r} ${d.ee} migrations. Expected '${t}', got '${o.sequenceId}'`,
            ),
            n.push(o))
          : "sequence" in o
            ? n.push(
                (0, d._B)({
                  sequenceId: t,
                  retroactive: !0,
                  sequence: o.sequence.map((t) => ("id" in t ? R(e, r, t) : t)),
                }),
              )
            : n.push(
                (0, d._B)({
                  sequenceId: t,
                  retroactive: !0,
                  sequence: Object.keys(o.migrators)
                    .map((e) => Number(e))
                    .sort((e, t) => e - t)
                    .map((n) => ({
                      id: `${t}/${n}`,
                      scope: "record",
                      filter: (t) => t.typeName === e && t.type === r,
                      up: (e) => {
                        let t = o.migrators[n].up(e);
                        if (t) return t;
                      },
                      down: (e) => {
                        let t = o.migrators[n].down(e);
                        if (t) return t;
                      },
                    })),
                }),
              )
        : n.push((0, d._B)({ sequenceId: t, retroactive: !0, sequence: [] }));
    }
    return n;
  }
  function R(e, t, n) {
    return {
      id: n.id,
      dependsOn: n.dependsOn,
      scope: "record",
      filter: (n) => n.typeName === e && n.type === t,
      up: (e) => {
        let t = n.up(e.props);
        t && (e.props = t);
      },
      down:
        "function" == typeof n.down
          ? (e) => {
              let t = n.down(e.props);
              t && (e.props = t);
            }
          : void 0,
    };
  }
  let N = [
      "black",
      "grey",
      "light-violet",
      "violet",
      "blue",
      "light-blue",
      "yellow",
      "orange",
      "green",
      "light-green",
      "light-red",
      "red",
      "white",
    ],
    B = I.defineEnum("tldraw:color", { defaultValue: "black", values: N }),
    H = I.defineEnum("tldraw:labelColor", { defaultValue: "black", values: N });
  function U(e) {
    let t = new Set();
    for (let n of Object.values(e))
      for (let e of [n.colors.light, n.colors.dark])
        for (let [n, r] of Object.entries(e)) "object" == typeof r && null !== r && t.add(n);
    t.size > 0 && (B.addValues(...t), H.addValues(...t));
    let n = B.values.filter((e) => !t.has(e));
    n.length > 0 && (B.removeValues(...n), H.removeValues(...n));
  }
  let W = I.defineEnum("tldraw:dash", {
      defaultValue: "draw",
      values: ["draw", "solid", "dashed", "dotted", "none"],
    }),
    Y = I.defineEnum("tldraw:fill", {
      defaultValue: "none",
      values: ["none", "semi", "solid", "pattern", "fill", "lined-fill"],
    }),
    K = I.defineEnum("tldraw:font", {
      defaultValue: "draw",
      values: ["draw", "sans", "serif", "mono"],
    }),
    V = {
      draw: "'tldraw_draw', sans-serif",
      sans: "'tldraw_sans', sans-serif",
      serif: "'tldraw_serif', serif",
      mono: "'tldraw_mono', monospace",
    };
  function X(e) {
    return "object" == typeof e && null !== e && "fontFamily" in e;
  }
  function q(e) {
    let t = new Set();
    for (let n of Object.values(e))
      if (n.fonts) for (let [e, r] of Object.entries(n.fonts)) X(r) && t.add(e);
    let n = [...t].filter((e) => !K.values.includes(e));
    n.length > 0 && K.addValues(...n);
    let r = K.values.filter((e) => !t.has(e));
    r.length > 0 && K.removeValues(...r);
  }
  let G = I.defineEnum("tldraw:size", { defaultValue: "m", values: ["s", "m", "l", "xl"] }),
    J = I.defineEnum("tldraw:arrowKind", { defaultValue: "arc", values: ["arc", "elbow"] }),
    Z = ["arrow", "triangle", "square", "dot", "pipe", "diamond", "inverted", "bar", "none"],
    Q = I.defineEnum("tldraw:arrowheadStart", { defaultValue: "none", values: Z }),
    ee = I.defineEnum("tldraw:arrowheadEnd", { defaultValue: "arrow", values: Z }),
    et = {
      kind: J,
      labelColor: H,
      color: B,
      fill: Y,
      dash: W,
      size: G,
      arrowheadStart: Q,
      arrowheadEnd: ee,
      font: K,
      start: x,
      end: x,
      bend: o.T.number,
      richText: E,
      labelPosition: o.T.number,
      scale: o.T.nonZeroNumber,
      elbowMidPoint: o.T.number,
    },
    en = $("arrow", {
      AddLabelColor: 1,
      AddIsPrecise: 2,
      AddLabelPosition: 3,
      ExtractBindings: 4,
      AddScale: 5,
      AddElbow: 6,
      AddRichText: 7,
      AddRichTextAttrs: 8,
    });
  function er(e) {
    return R("shape", "arrow", e);
  }
  let ei = (0, d._B)({
      sequenceId: "com.tldraw.shape.arrow",
      retroactive: !1,
      sequence: [
        er({
          id: en.AddLabelColor,
          up: (e) => {
            e.labelColor = "black";
          },
          down: "retired",
        }),
        er({
          id: en.AddIsPrecise,
          up: ({ start: e, end: t }) => {
            ("binding" === e.type &&
              (e.isPrecise = 0.5 !== e.normalizedAnchor.x || 0.5 !== e.normalizedAnchor.y),
              "binding" === t.type &&
                (t.isPrecise = 0.5 !== t.normalizedAnchor.x || 0.5 !== t.normalizedAnchor.y));
          },
          down: ({ start: e, end: t }) => {
            ("binding" === e.type &&
              (e.isPrecise || (e.normalizedAnchor = { x: 0.5, y: 0.5 }), delete e.isPrecise),
              "binding" === t.type &&
                (t.isPrecise || (t.normalizedAnchor = { x: 0.5, y: 0.5 }), delete t.isPrecise));
          },
        }),
        er({
          id: en.AddLabelPosition,
          up: (e) => {
            e.labelPosition = 0.5;
          },
          down: (e) => {
            delete e.labelPosition;
          },
        }),
        {
          id: en.ExtractBindings,
          scope: "storage",
          up: (e) => {
            let t = [];
            for (let n of e.values()) {
              if ("shape" !== n.typeName || "arrow" !== n.type) continue;
              let e = (0, i.pN)(n),
                { start: r, end: o } = n.props;
              if ("binding" === r.type) {
                let i = P(),
                  o = {
                    typeName: "binding",
                    id: i,
                    type: "arrow",
                    fromId: n.id,
                    toId: r.boundShapeId,
                    meta: {},
                    props: {
                      terminal: "start",
                      normalizedAnchor: r.normalizedAnchor,
                      isExact: r.isExact,
                      isPrecise: r.isPrecise,
                    },
                  };
                (t.push([i, o]), (e.props.start = { x: 0, y: 0 }));
              } else delete e.props.start.type;
              if ("binding" === o.type) {
                let r = P(),
                  i = {
                    typeName: "binding",
                    id: r,
                    type: "arrow",
                    fromId: n.id,
                    toId: o.boundShapeId,
                    meta: {},
                    props: {
                      terminal: "end",
                      normalizedAnchor: o.normalizedAnchor,
                      isExact: o.isExact,
                      isPrecise: o.isPrecise,
                    },
                  };
                (t.push([r, i]), (e.props.end = { x: 0, y: 0 }));
              } else delete e.props.end.type;
              t.push([n.id, e]);
            }
            for (let [n, r] of t) e.set(n, r);
          },
        },
        er({
          id: en.AddScale,
          up: (e) => {
            e.scale = 1;
          },
          down: (e) => {
            delete e.scale;
          },
        }),
        er({
          id: en.AddElbow,
          up: (e) => {
            ((e.kind = "arc"), (e.elbowMidPoint = 0.5));
          },
          down: (e) => {
            (delete e.kind, delete e.elbowMidPoint);
          },
        }),
        er({
          id: en.AddRichText,
          up: (e) => {
            ((e.richText = _(e.text)), delete e.text);
          },
        }),
        er({
          id: en.AddRichTextAttrs,
          up: (e) => {},
          down: (e) => {
            e.richText && "attrs" in e.richText && delete e.richText.attrs;
          },
        }),
      ],
    }),
    eo = o.T.literalEnum("center", "edge-point", "edge", "none"),
    es = {
      terminal: o.T.literalEnum("start", "end"),
      normalizedAnchor: x,
      isExact: o.T.boolean,
      isPrecise: o.T.boolean,
      snap: eo,
    },
    ea = ((r = { AddSnap: 1 }), (0, i._H)(r, (e, t) => `com.tldraw.binding.arrow/${t}`)),
    el = {
      sequence: [
        { dependsOn: [en.ExtractBindings] },
        {
          id: ea.AddSnap,
          up: (e) => {
            e.snap = "none";
          },
          down: (e) => {
            delete e.snap;
          },
        },
      ],
    };
  var ed = n(83102);
  let ec = o.T.model(
      "camera",
      o.T.object({
        typeName: o.T.literal("camera"),
        id: s("camera"),
        x: o.T.number,
        y: o.T.number,
        z: o.T.number,
        meta: o.T.jsonValue,
      }),
    ),
    eu = (0, d.bo)("com.tldraw.camera", { AddMeta: 1 }),
    eh = (0, d.XD)({
      sequenceId: "com.tldraw.camera",
      recordType: "camera",
      sequence: [
        {
          id: eu.AddMeta,
          up: (e) => {
            e.meta = {};
          },
        },
      ],
    }),
    ep = (0, d.WE)("camera", { validator: ec, scope: "session" }).withDefaultProperties(() => ({
      x: 0,
      y: 0,
      z: 1,
      meta: {},
    })),
    ef = new Set([
      "none",
      "default",
      "pointer",
      "cross",
      "comment",
      "grab",
      "rotate",
      "grabbing",
      "resize-edge",
      "resize-corner",
      "text",
      "move",
      "ew-resize",
      "ns-resize",
      "nesw-resize",
      "nwse-resize",
      "nesw-rotate",
      "nwse-rotate",
      "swne-rotate",
      "senw-rotate",
      "zoom-in",
      "zoom-out",
    ]),
    eg = o.T.setEnum(ef),
    em = o.T.object({ type: eg, rotation: o.T.number }),
    ey = new Set([
      "accent",
      "white",
      "black",
      "selection-stroke",
      "selection-fill",
      "laser",
      "muted-1",
    ]),
    eb = o.T.setEnum(ey),
    ex = new Set(["starting", "paused", "active", "complete", "stopping"]),
    ev = o.T.object({
      id: o.T.string,
      points: o.T.arrayOf(x),
      size: o.T.positiveNumber,
      color: eb,
      opacity: o.T.number,
      state: o.T.setEnum(ex),
      delay: o.T.number,
      shrink: o.T.number,
      taper: o.T.boolean,
    }),
    ew = s("page"),
    eS = o.T.model(
      "page",
      o.T.object({
        typeName: o.T.literal("page"),
        id: ew,
        name: o.T.string,
        index: o.T.indexKey,
        meta: o.T.jsonValue,
      }),
    ),
    ek = (0, d.bo)("com.tldraw.page", { AddMeta: 1 }),
    eC = (0, d.XD)({
      sequenceId: "com.tldraw.page",
      recordType: "page",
      sequence: [
        {
          id: ek.AddMeta,
          up: (e) => {
            e.meta = {};
          },
        },
      ],
    }),
    eT = (0, d.WE)("page", { validator: eS, scope: "document" }).withDefaultProperties(() => ({
      meta: {},
    }));
  function eP(e) {
    return eT.isId(e);
  }
  let eE = s("user"),
    e_ = (0, d.bo)("com.tldraw.user", { Initial: 1 }),
    eI = (0, d.XD)({
      sequenceId: "com.tldraw.user",
      recordType: "user",
      sequence: [{ id: e_.Initial, up: (e) => {} }],
    });
  function eM(e) {
    let t = e?.meta,
      n = t
        ? o.T.object(
            Object.fromEntries(
              Object.entries(t).map(([e, t]) => [
                e,
                new o.T.Validator((e) => {
                  if (void 0 !== e) return t.validate(e);
                }),
              ]),
            ),
          ).allowUnknownProperties()
        : o.T.jsonValue,
      r = o.T.model(
        "user",
        o.T.object({
          typeName: o.T.literal("user"),
          id: eE,
          name: o.T.string,
          color: o.T.string,
          imageUrl: o.T.string,
          meta: n,
        }),
      );
    return (0, d.WE)("user", { validator: r, scope: "document" }).withDefaultProperties(() => ({
      name: "",
      color: "",
      imageUrl: "",
      meta: {},
    }));
  }
  o.T.model(
    "user",
    o.T.object({
      typeName: o.T.literal("user"),
      id: eE,
      name: o.T.string,
      color: o.T.string,
      imageUrl: o.T.string,
      meta: o.T.jsonValue,
    }),
  );
  let eA = eM();
  function ej(e) {
    return eA.createId(e);
  }
  let eO = {
    id: !1,
    typeName: !1,
    currentPageId: !1,
    opacityForNextShape: !1,
    stylesForNextShape: !1,
    followingUserId: !1,
    highlightedUserIds: !1,
    brush: !1,
    cursor: !1,
    scribbles: !1,
    isFocusMode: !0,
    isDebugMode: !0,
    isToolLocked: !0,
    exportBackground: !0,
    screenBounds: !0,
    insets: !0,
    zoomBrush: !1,
    chatMessage: !1,
    isChatting: !1,
    isPenMode: !1,
    isGridMode: !0,
    isFocused: !0,
    devicePixelRatio: !0,
    isCoarsePointer: !0,
    isHoveringCanvas: !1,
    openMenus: !1,
    isChangingStyle: !1,
    isReadonly: !0,
    meta: !1,
    duplicateProps: !1,
    cameraState: !1,
  };
  function ez(e) {
    return e ? (0, i.J2)(e, (e) => eO[e]) : null;
  }
  s("instance");
  let eL = (0, d.bo)("com.tldraw.instance", {
      AddTransparentExportBgs: 1,
      RemoveDialog: 2,
      AddToolLockMode: 3,
      RemoveExtraPropsForNextShape: 4,
      AddLabelColor: 5,
      AddFollowingUserId: 6,
      RemoveAlignJustify: 7,
      AddZoom: 8,
      AddVerticalAlign: 9,
      AddScribbleDelay: 10,
      RemoveUserId: 11,
      AddIsPenModeAndIsGridMode: 12,
      HoistOpacity: 13,
      AddChat: 14,
      AddHighlightedUserIds: 15,
      ReplacePropsForNextShapeWithStylesForNextShape: 16,
      AddMeta: 17,
      RemoveCursorColor: 18,
      AddLonelyProperties: 19,
      ReadOnlyReadonly: 20,
      AddHoveringCanvas: 21,
      AddScribbles: 22,
      AddInset: 23,
      AddDuplicateProps: 24,
      RemoveCanMoveCamera: 25,
      AddCameraState: 26,
    }),
    eD = (0, d.XD)({
      sequenceId: "com.tldraw.instance",
      recordType: "instance",
      sequence: [
        { id: eL.AddTransparentExportBgs, up: (e) => ({ ...e, exportBackground: !0 }) },
        { id: eL.RemoveDialog, up: ({ dialog: e, ...t }) => t },
        { id: eL.AddToolLockMode, up: (e) => ({ ...e, isToolLocked: !1 }) },
        {
          id: eL.RemoveExtraPropsForNextShape,
          up: ({ propsForNextShape: e, ...t }) => ({
            ...t,
            propsForNextShape: Object.fromEntries(
              Object.entries(e).filter(([e]) =>
                [
                  "color",
                  "labelColor",
                  "dash",
                  "fill",
                  "size",
                  "font",
                  "align",
                  "verticalAlign",
                  "icon",
                  "geo",
                  "arrowheadStart",
                  "arrowheadEnd",
                  "spline",
                ].includes(e),
              ),
            ),
          }),
        },
        {
          id: eL.AddLabelColor,
          up: ({ propsForNextShape: e, ...t }) => ({
            ...t,
            propsForNextShape: { ...e, labelColor: "black" },
          }),
        },
        { id: eL.AddFollowingUserId, up: (e) => ({ ...e, followingUserId: null }) },
        {
          id: eL.RemoveAlignJustify,
          up: (e) => {
            let t = e.propsForNextShape.align;
            return (
              "justify" === t && (t = "start"),
              { ...e, propsForNextShape: { ...e.propsForNextShape, align: t } }
            );
          },
        },
        { id: eL.AddZoom, up: (e) => ({ ...e, zoomBrush: null }) },
        {
          id: eL.AddVerticalAlign,
          up: (e) => ({
            ...e,
            propsForNextShape: { ...e.propsForNextShape, verticalAlign: "middle" },
          }),
        },
        {
          id: eL.AddScribbleDelay,
          up: (e) =>
            null !== e.scribble ? { ...e, scribble: { ...e.scribble, delay: 0 } } : { ...e },
        },
        { id: eL.RemoveUserId, up: ({ userId: e, ...t }) => t },
        { id: eL.AddIsPenModeAndIsGridMode, up: (e) => ({ ...e, isPenMode: !1, isGridMode: !1 }) },
        {
          id: eL.HoistOpacity,
          up: ({ propsForNextShape: { opacity: e, ...t }, ...n }) => ({
            ...n,
            opacityForNextShape: Number(e ?? "1"),
            propsForNextShape: t,
          }),
        },
        { id: eL.AddChat, up: (e) => ({ ...e, chatMessage: "", isChatting: !1 }) },
        { id: eL.AddHighlightedUserIds, up: (e) => ({ ...e, highlightedUserIds: [] }) },
        {
          id: eL.ReplacePropsForNextShapeWithStylesForNextShape,
          up: ({ propsForNextShape: e, ...t }) => ({ ...t, stylesForNextShape: {} }),
        },
        { id: eL.AddMeta, up: (e) => ({ ...e, meta: {} }) },
        {
          id: eL.RemoveCursorColor,
          up: (e) => {
            let { color: t, ...n } = e.cursor;
            return { ...e, cursor: n };
          },
        },
        {
          id: eL.AddLonelyProperties,
          up: (e) => ({
            ...e,
            canMoveCamera: !0,
            isFocused: !1,
            devicePixelRatio: 1,
            isCoarsePointer: !1,
            openMenus: [],
            isChangingStyle: !1,
            isReadOnly: !1,
          }),
        },
        { id: eL.ReadOnlyReadonly, up: ({ isReadOnly: e, ...t }) => ({ ...t, isReadonly: e }) },
        { id: eL.AddHoveringCanvas, up: (e) => ({ ...e, isHoveringCanvas: null }) },
        { id: eL.AddScribbles, up: ({ scribble: e, ...t }) => ({ ...t, scribbles: [] }) },
        {
          id: eL.AddInset,
          up: (e) => ({ ...e, insets: [!1, !1, !1, !1] }),
          down: ({ insets: e, ...t }) => ({ ...t }),
        },
        {
          id: eL.AddDuplicateProps,
          up: (e) => ({ ...e, duplicateProps: null }),
          down: ({ duplicateProps: e, ...t }) => ({ ...t }),
        },
        {
          id: eL.RemoveCanMoveCamera,
          up: ({ canMoveCamera: e, ...t }) => ({ ...t }),
          down: (e) => ({ ...e, canMoveCamera: !0 }),
        },
        {
          id: eL.AddCameraState,
          up: (e) => ({ ...e, cameraState: "idle" }),
          down: ({ cameraState: e, ...t }) => t,
        },
      ],
    }),
    e$ = "instance:instance",
    eF = o.T.model(
      "instance_page_state",
      o.T.object({
        typeName: o.T.literal("instance_page_state"),
        id: s("instance_page_state"),
        pageId: ew,
        selectedShapeIds: o.T.arrayOf(k),
        hintingShapeIds: o.T.arrayOf(k),
        erasingShapeIds: o.T.arrayOf(k),
        hoveredShapeId: k.nullable(),
        editingShapeId: k.nullable(),
        croppingShapeId: k.nullable(),
        focusedGroupId: k.nullable(),
        meta: o.T.jsonValue,
      }),
    ),
    eR = (0, d.bo)("com.tldraw.instance_page_state", {
      AddCroppingId: 1,
      RemoveInstanceIdAndCameraId: 2,
      AddMeta: 3,
      RenameProperties: 4,
      RenamePropertiesAgain: 5,
    }),
    eN = (0, d.XD)({
      sequenceId: "com.tldraw.instance_page_state",
      recordType: "instance_page_state",
      sequence: [
        {
          id: eR.AddCroppingId,
          up(e) {
            e.croppingShapeId = null;
          },
        },
        {
          id: eR.RemoveInstanceIdAndCameraId,
          up(e) {
            (delete e.instanceId, delete e.cameraId);
          },
        },
        {
          id: eR.AddMeta,
          up: (e) => {
            e.meta = {};
          },
        },
        { id: eR.RenameProperties, up: (e) => {}, down: (e) => {} },
        {
          id: eR.RenamePropertiesAgain,
          up: (e) => {
            ((e.selectedShapeIds = e.selectedIds),
              delete e.selectedIds,
              (e.hintingShapeIds = e.hintingIds),
              delete e.hintingIds,
              (e.erasingShapeIds = e.erasingIds),
              delete e.erasingIds,
              (e.hoveredShapeId = e.hoveredId),
              delete e.hoveredId,
              (e.editingShapeId = e.editingId),
              delete e.editingId,
              (e.croppingShapeId = e.croppingShapeId ?? e.croppingId ?? null),
              delete e.croppingId,
              (e.focusedGroupId = e.focusLayerId),
              delete e.focusLayerId);
          },
          down: (e) => {
            ((e.selectedIds = e.selectedShapeIds),
              delete e.selectedShapeIds,
              (e.hintingIds = e.hintingShapeIds),
              delete e.hintingShapeIds,
              (e.erasingIds = e.erasingShapeIds),
              delete e.erasingShapeIds,
              (e.hoveredId = e.hoveredShapeId),
              delete e.hoveredShapeId,
              (e.editingId = e.editingShapeId),
              delete e.editingShapeId,
              (e.croppingId = e.croppingShapeId),
              delete e.croppingShapeId,
              (e.focusLayerId = e.focusedGroupId),
              delete e.focusedGroupId);
          },
        },
      ],
    }),
    eB = (0, d.WE)("instance_page_state", {
      validator: eF,
      scope: "session",
      ephemeralKeys: {
        pageId: !1,
        selectedShapeIds: !1,
        editingShapeId: !0,
        croppingShapeId: !1,
        meta: !1,
        hintingShapeIds: !0,
        erasingShapeIds: !0,
        hoveredShapeId: !0,
        focusedGroupId: !0,
      },
    }).withDefaultProperties(() => ({
      editingShapeId: null,
      croppingShapeId: null,
      selectedShapeIds: [],
      hoveredShapeId: null,
      erasingShapeIds: [],
      hintingShapeIds: [],
      focusedGroupId: null,
      meta: {},
    })),
    eH = o.T.model(
      "pointer",
      o.T.object({
        typeName: o.T.literal("pointer"),
        id: s("pointer"),
        x: o.T.number,
        y: o.T.number,
        lastActivityTimestamp: o.T.number,
        meta: o.T.jsonValue,
      }),
    ),
    eU = (0, d.bo)("com.tldraw.pointer", { AddMeta: 1 }),
    eW = (0, d.XD)({
      sequenceId: "com.tldraw.pointer",
      recordType: "pointer",
      sequence: [
        {
          id: eU.AddMeta,
          up: (e) => {
            e.meta = {};
          },
        },
      ],
    }),
    eY = (0, d.WE)("pointer", { validator: eH, scope: "session" }).withDefaultProperties(() => ({
      x: 0,
      y: 0,
      lastActivityTimestamp: 0,
      meta: {},
    })),
    eK = eY.createId("pointer"),
    eV = o.T.model(
      "instance_presence",
      o.T.object({
        typeName: o.T.literal("instance_presence"),
        id: s("instance_presence"),
        userId: eE,
        userName: o.T.string,
        lastActivityTimestamp: o.T.number.nullable(),
        followingUserId: eE.nullable(),
        cursor: o.T.object({
          x: o.T.number,
          y: o.T.number,
          type: eg,
          rotation: o.T.number,
        }).nullable(),
        color: o.T.string,
        camera: o.T.object({ x: o.T.number, y: o.T.number, z: o.T.number }).nullable(),
        screenBounds: v.nullable(),
        selectedShapeIds: o.T.arrayOf(s("shape")),
        currentPageId: s("page"),
        brush: v.nullable(),
        scribbles: o.T.arrayOf(ev),
        chatMessage: o.T.string,
        meta: o.T.jsonValue,
      }),
    ),
    eX = (0, d.bo)("com.tldraw.instance_presence", {
      AddScribbleDelay: 1,
      RemoveInstanceId: 2,
      AddChatMessage: 3,
      AddMeta: 4,
      RenameSelectedShapeIds: 5,
      NullableCameraCursor: 6,
    }),
    eq = (0, d.XD)({
      sequenceId: "com.tldraw.instance_presence",
      recordType: "instance_presence",
      sequence: [
        {
          id: eX.AddScribbleDelay,
          up: (e) => {
            null !== e.scribble && (e.scribble.delay = 0);
          },
        },
        {
          id: eX.RemoveInstanceId,
          up: (e) => {
            delete e.instanceId;
          },
        },
        {
          id: eX.AddChatMessage,
          up: (e) => {
            e.chatMessage = "";
          },
        },
        {
          id: eX.AddMeta,
          up: (e) => {
            e.meta = {};
          },
        },
        { id: eX.RenameSelectedShapeIds, up: (e) => {} },
        {
          id: eX.NullableCameraCursor,
          up: (e) => {},
          down: (e) => {
            (null === e.camera && (e.camera = { x: 0, y: 0, z: 1 }),
              null === e.lastActivityTimestamp && (e.lastActivityTimestamp = 0),
              null === e.cursor && (e.cursor = { type: "default", x: 0, y: 0, rotation: 0 }),
              null === e.screenBounds && (e.screenBounds = { x: 0, y: 0, w: 1, h: 1 }));
          },
        },
      ],
    }),
    eG = (0, d.WE)("instance_presence", { validator: eV, scope: "presence" }).withDefaultProperties(
      () => ({
        lastActivityTimestamp: null,
        followingUserId: null,
        color: "#FF0000",
        camera: null,
        cursor: null,
        screenBounds: null,
        selectedShapeIds: [],
        brush: null,
        scribbles: [],
        chatMessage: "",
        meta: {},
      }),
    ),
    eJ = (0, d.bo)("com.tldraw.asset", { AddMeta: 1 }),
    eZ = (0, d.XD)({
      sequenceId: "com.tldraw.asset",
      recordType: "asset",
      sequence: [
        {
          id: eJ.AddMeta,
          up: (e) => {
            e.meta = {};
          },
        },
      ],
    }),
    eQ = (0, d.WE)("asset", { scope: "document" }).withDefaultProperties(() => ({ meta: {} })),
    e0 = o.T.model(
      "document",
      o.T.object({
        typeName: o.T.literal("document"),
        id: o.T.literal("document:document"),
        gridSize: o.T.number,
        name: o.T.string,
        meta: o.T.jsonValue,
      }),
    ),
    e1 = (0, d.bo)("com.tldraw.document", { AddName: 1, AddMeta: 2 }),
    e2 = (0, d.XD)({
      sequenceId: "com.tldraw.document",
      recordType: "document",
      sequence: [
        {
          id: e1.AddName,
          up: (e) => {
            e.name = "";
          },
          down: (e) => {
            delete e.name;
          },
        },
        {
          id: e1.AddMeta,
          up: (e) => {
            e.meta = {};
          },
        },
      ],
    }),
    e5 = (0, d.WE)("document", { validator: e0, scope: "document" }).withDefaultProperties(() => ({
      gridSize: 10,
      name: "",
      meta: {},
    })),
    e3 = e5.createId("document"),
    e6 = { w: o.T.nonZeroNumber, h: o.T.nonZeroNumber, assetId: a.nullable(), url: o.T.linkUrl },
    e4 = $("bookmark", { NullAssetId: 1, MakeUrlsValid: 2 }),
    e8 = {
      sequence: [
        {
          id: e4.NullAssetId,
          up: (e) => {
            void 0 === e.assetId && (e.assetId = null);
          },
          down: "retired",
        },
        {
          id: e4.MakeUrlsValid,
          up: (e) => {
            o.T.linkUrl.isValid(e.url) || (e.url = "");
          },
          down: (e) => {},
        },
      ],
    },
    e7 = 2,
    e9 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
    te = new Uint8Array(128);
  for (let e = 0; e < 64; e++) te[e9.charCodeAt(e)] = e;
  let tt = new Float64Array(31);
  for (let e = 0; e < 31; e++) tt[e] = Math.pow(2, e - 15);
  let tn = 6103515625e-14 / 1024,
    tr = new Float64Array(1024);
  for (let e = 0; e < 1024; e++) tr[e] = 1 + e / 1024;
  let ti =
      "function" == typeof DataView.prototype.getFloat16
        ? function (e, t) {
            return e.getFloat16(t, !0);
          }
        : function (e, t) {
            return (function (e) {
              let t = e >> 15,
                n = (e >> 10) & 31,
                r = 1023 & e;
              if (0 === n) return t ? -r * tn : r * tn;
              if (31 === n) return r ? 0 / 0 : t ? -1 / 0 : 1 / 0;
              let i = tt[n] * tr[r];
              return t ? -i : i;
            })(e.getUint16(t, !0));
          },
    to =
      "function" == typeof DataView.prototype.setFloat16
        ? function (e, t, n) {
            e.setFloat16(t, n, !0);
          }
        : function (e, t, n) {
            e.setUint16(
              t,
              (function (e) {
                if (0 === e) return 32768 * !!Object.is(e, -0);
                if (!Number.isFinite(e)) return Number.isNaN(e) ? 32256 : e > 0 ? 31744 : 64512;
                let t = +(e < 0),
                  n = Math.floor(Math.log2((e = Math.abs(e)))),
                  r = n + 15;
                if (r >= 31) return (t << 15) | 31744;
                if (r <= 0) return (t << 15) | (1023 & Math.round(16384 * e * 1024));
                let i = Math.round(1024 * (e / Math.pow(2, n) - 1));
                return i >= 1024 && ((i = 0), ++r >= 31)
                  ? (t << 15) | 31744
                  : (t << 15) | (r << 10) | i;
              })(n),
              !0,
            );
          },
    ts =
      "function" == typeof Uint8Array.prototype.toBase64
        ? function (e) {
            return e.toBase64();
          }
        : function (e) {
            let t = e.length,
              n = 3 * Math.floor(t / 3),
              r = "";
            for (let t = 0; t < n; t += 3) {
              let n = (e[t] << 16) | (e[t + 1] << 8) | e[t + 2];
              r += e9[(n >> 18) & 63] + e9[(n >> 12) & 63] + e9[(n >> 6) & 63] + e9[63 & n];
            }
            let i = t - n;
            if (1 === i) {
              let t = e[n] << 16;
              r += e9[(t >> 18) & 63] + e9[(t >> 12) & 63] + "==";
            } else if (2 === i) {
              let t = (e[n] << 16) | (e[n + 1] << 8);
              r += e9[(t >> 18) & 63] + e9[(t >> 12) & 63] + e9[(t >> 6) & 63] + "=";
            }
            return r;
          },
    ta =
      "function" == typeof Uint8Array.fromBase64
        ? function (e) {
            return Uint8Array.fromBase64(e);
          }
        : function (e) {
            let t = e.length,
              n = 0;
            t > 0 &&
              61 === e.charCodeAt(t - 1) &&
              (n++, t > 1 && 61 === e.charCodeAt(t - 2) && n++);
            let r = new Uint8Array(Math.floor((3 * t) / 4) - n),
              i = 0,
              o = 4 * Math.floor((t - n) / 4);
            for (let t = 0; t < o; t += 4) {
              let n =
                (te[e.charCodeAt(t)] << 18) |
                (te[e.charCodeAt(t + 1)] << 12) |
                (te[e.charCodeAt(t + 2)] << 6) |
                te[e.charCodeAt(t + 3)];
              ((r[i++] = (n >> 16) & 255), (r[i++] = (n >> 8) & 255), (r[i++] = 255 & n));
            }
            if (1 === n) {
              let t =
                (te[e.charCodeAt(o)] << 18) |
                (te[e.charCodeAt(o + 1)] << 12) |
                (te[e.charCodeAt(o + 2)] << 6);
              ((r[i++] = (t >> 16) & 255), (r[i++] = (t >> 8) & 255));
            } else if (2 === n) {
              let t = te[e.charCodeAt(o)],
                n = te[e.charCodeAt(o + 1)];
              r[i++] = (((t << 18) | (n << 12)) >> 16) & 255;
            }
            return r;
          };
  class tl {
    static _legacyEncodePoint(e, t, n) {
      let r = new Uint8Array(6),
        i = new DataView(r.buffer);
      return (to(i, 0, e), to(i, 2, t), to(i, 4, n), ts(r));
    }
    static _legacyEncodePoints(e) {
      if (0 === e.length) return "";
      let t = new Uint8Array(6 * e.length),
        n = new DataView(t.buffer);
      for (let t = 0; t < e.length; t++) {
        let r = e[t],
          i = 6 * t;
        (to(n, i, r.x), to(n, i + 2, r.y), to(n, i + 4, r.z ?? 0.5));
      }
      return ts(t);
    }
    static _legacyDecodePoints(e) {
      let t = ta(e),
        n = new DataView(t.buffer, t.byteOffset, t.byteLength),
        r = [];
      for (let e = 0; e < t.length; e += 6)
        r.push({ x: ti(n, e), y: ti(n, e + 2), z: ti(n, e + 4) });
      return r;
    }
    static encodePoints(e, t) {
      if (t === e7) return tl.encodePoints2D(e);
      if (0 === e.length) return "";
      let n = new Uint8Array(12 + (e.length - 1) * 6),
        r = new DataView(n.buffer),
        i = e[0];
      (r.setFloat32(0, i.x, !0), r.setFloat32(4, i.y, !0), r.setFloat32(8, i.z ?? 0.5, !0));
      let o = i.x,
        s = i.y,
        a = i.z ?? 0.5;
      for (let t = 1; t < e.length; t++) {
        let n = e[t],
          i = n.z ?? 0.5,
          l = 12 + (t - 1) * 6;
        (to(r, l, n.x - o),
          to(r, l + 2, n.y - s),
          to(r, l + 4, i - a),
          (o = n.x),
          (s = n.y),
          (a = i));
      }
      return ts(n);
    }
    static decodePoints(e, t) {
      if (t === e7) return tl.decodePoints2D(e);
      if (0 === e.length) return [];
      let n = ta(e),
        r = new DataView(n.buffer, n.byteOffset, n.byteLength),
        i = [],
        o = r.getFloat32(0, !0),
        s = r.getFloat32(4, !0),
        a = r.getFloat32(8, !0);
      i.push({ x: o, y: s, z: a });
      for (let e = 12; e < n.length; e += 6)
        ((o += ti(r, e)), (s += ti(r, e + 2)), i.push({ x: o, y: s, z: (a += ti(r, e + 4)) }));
      return i;
    }
    static decodeFirstPoint(e, t) {
      if (t === e7) return tl.decodeFirstPoint2D(e);
      if (e.length < 16) return null;
      let n = ta(e.slice(0, 16)),
        r = new DataView(n.buffer, n.byteOffset, n.byteLength);
      return { x: r.getFloat32(0, !0), y: r.getFloat32(4, !0), z: r.getFloat32(8, !0) };
    }
    static decodeLastPoint(e, t) {
      if (t === e7) return tl.decodeLastPoint2D(e);
      if (e.length < 16) return null;
      let n = ta(e),
        r = new DataView(n.buffer, n.byteOffset, n.byteLength),
        i = r.getFloat32(0, !0),
        o = r.getFloat32(4, !0),
        s = r.getFloat32(8, !0);
      for (let e = 12; e < n.length; e += 6)
        ((i += ti(r, e)), (o += ti(r, e + 2)), (s += ti(r, e + 4)));
      return { x: i, y: o, z: s };
    }
    static encodePoints2D(e) {
      if (0 === e.length) return "";
      let t = new Uint8Array(8 + (e.length - 1) * 4),
        n = new DataView(t.buffer),
        r = e[0];
      (n.setFloat32(0, r.x, !0), n.setFloat32(4, r.y, !0));
      let i = r.x,
        o = r.y;
      for (let t = 1; t < e.length; t++) {
        let r = e[t],
          s = 8 + (t - 1) * 4;
        (to(n, s, r.x - i), to(n, s + 2, r.y - o), (i = r.x), (o = r.y));
      }
      return ts(t);
    }
    static decodePoints2D(e) {
      if (0 === e.length) return [];
      let t = ta(e),
        n = new DataView(t.buffer, t.byteOffset, t.byteLength),
        r = [],
        i = n.getFloat32(0, !0),
        o = n.getFloat32(4, !0);
      r.push({ x: i, y: o, z: 0.5 });
      for (let e = 8; e < t.length; e += 4)
        ((i += ti(n, e)), r.push({ x: i, y: (o += ti(n, e + 2)), z: 0.5 }));
      return r;
    }
    static decodeFirstPoint2D(e) {
      if (e.length < 12) return null;
      let t = ta(e.slice(0, 12)),
        n = new DataView(t.buffer, t.byteOffset, t.byteLength);
      return { x: n.getFloat32(0, !0), y: n.getFloat32(4, !0), z: 0.5 };
    }
    static decodeLastPoint2D(e) {
      if (e.length < 12) return null;
      let t = ta(e),
        n = new DataView(t.buffer, t.byteOffset, t.byteLength),
        r = n.getFloat32(0, !0),
        i = n.getFloat32(4, !0);
      for (let e = 8; e < t.length; e += 4) ((r += ti(n, e)), (i += ti(n, e + 2)));
      return { x: r, y: i, z: 0.5 };
    }
    static isSinglePoint(e, t) {
      return e.length <= (t === e7 ? 12 : 16);
    }
  }
  let td = o.T.object({
      type: o.T.literalEnum("free", "straight"),
      path: o.T.string,
      dim: o.T.literalEnum(e7, 3).optional(),
    }),
    tc = {
      color: B,
      fill: Y,
      dash: W,
      size: G,
      segments: o.T.arrayOf(td),
      isComplete: o.T.boolean,
      isClosed: o.T.boolean,
      isPen: o.T.boolean,
      scale: o.T.nonZeroNumber,
      scaleX: o.T.nonZeroFiniteNumber,
      scaleY: o.T.nonZeroFiniteNumber,
    },
    tu = $("draw", {
      AddInPen: 1,
      AddScale: 2,
      Base64: 3,
      LegacyPointsConversion: 4,
      OmitNonPressureZ: 5,
    }),
    th = {
      sequence: [
        {
          id: tu.AddInPen,
          up: (e) => {
            let { points: t } = e.segments[0];
            if (0 === t.length) {
              e.isPen = !1;
              return;
            }
            let n = 0 !== t[0].z && 0.5 !== t[0].z;
            (t[1] && (n = n && 0 !== t[1].z && 0.5 !== t[1].z), (e.isPen = n));
          },
          down: "retired",
        },
        {
          id: tu.AddScale,
          up: (e) => {
            e.scale = 1;
          },
          down: (e) => {
            delete e.scale;
          },
        },
        {
          id: tu.Base64,
          up: (e) => {
            ((e.segments = e.segments.map((e) => {
              if (void 0 !== e.path) return e;
              let { points: t, ...n } = e,
                r = Array.isArray(t) ? t : tl._legacyDecodePoints(t);
              return { ...n, path: tl.encodePoints(r) };
            })),
              (e.scaleX = e.scaleX ?? 1),
              (e.scaleY = e.scaleY ?? 1));
          },
          down: (e) => {
            ((e.segments = e.segments.map((e) => {
              let { path: t, ...n } = e;
              return { ...n, points: tl.decodePoints(t) };
            })),
              delete e.scaleX,
              delete e.scaleY);
          },
        },
        {
          id: tu.LegacyPointsConversion,
          up: (e) => {
            e.segments = e.segments.map((e) => {
              if (void 0 !== e.path) return e;
              let { points: t, ...n } = e,
                r = Array.isArray(t) ? t : tl._legacyDecodePoints(t);
              return { ...n, path: tl.encodePoints(r) };
            });
          },
          down: (e) => {},
        },
        {
          id: tu.OmitNonPressureZ,
          up: (e) => {},
          down: (e) => {
            e.segments = e.segments.map((e) => {
              if (void 0 === e.dim) return e;
              let { dim: t, ...n } = e;
              return t === e7 ? { ...n, path: tl.encodePoints(tl.decodePoints(e.path, e7)) } : n;
            });
          },
        },
      ],
    },
    tp = /(^\/r\/[^/]+\/?$)/,
    tf = [
      {
        hostnames: ["beta.tldraw.com", "tldraw.com", "localhost:3000"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e);
          if (t && t.pathname.match(tp)) return e;
        },
      },
      {
        hostnames: ["figma.com"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e);
          if (t && t.pathname.match(/^\/embed\/?$/)) {
            let e = t.searchParams.get("url");
            if (e) return e;
          }
        },
      },
      {
        hostnames: ["google.*"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e);
          if (
            t &&
            t.pathname.match(/^\/maps\/embed\/v1\/view\/?$/) &&
            t.searchParams.has("center") &&
            t.searchParams.get("zoom")
          ) {
            let e = t.searchParams.get("zoom"),
              [n, r] = t.searchParams.get("center").split(",");
            return `https://www.google.com/maps/@${n},${r},${e}z`;
          }
        },
      },
      {
        hostnames: ["val.town"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e),
            n = t && t.pathname.match(/\/embed\/(.+)\/?/);
          if (n) return `https://www.val.town/v/${n[1]}`;
        },
      },
      {
        hostnames: ["codesandbox.io"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e),
            n = t && t.pathname.match(/\/embed\/([^/]+)\/?/);
          if (n) return `https://codesandbox.io/s/${n[1]}`;
        },
      },
      {
        hostnames: ["codepen.io"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = e.match(/https:\/\/codepen.io\/([^/]+)\/embed\/([^/]+)/);
          if (t) {
            let [e, n, r] = t;
            return `https://codepen.io/${n}/pen/${r}`;
          }
        },
      },
      {
        hostnames: ["scratch.mit.edu"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = e.match(/https:\/\/scratch.mit.edu\/projects\/embed\/([^/]+)/);
          if (t) {
            let [e, n] = t;
            return `https://scratch.mit.edu/projects/${n}`;
          }
        },
      },
      {
        hostnames: ["*.youtube.com", "youtube.com", "youtu.be"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e);
          if (t && "youtube.com" === t.hostname.replace(/^www./, "")) {
            let e = t.pathname.match(/^\/embed\/([^/]+)\/?/);
            if (e) return `https://www.youtube.com/watch?v=${e[1]}`;
          }
        },
      },
      {
        hostnames: ["calendar.google.*"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e),
            n = t?.searchParams.get("src");
          if (t?.pathname.match(/\/calendar\/embed/) && n) {
            for (let e of ((t.pathname = "/calendar/u/0"), Array.from(t.searchParams.keys())))
              t.searchParams.delete(e);
            return (t.searchParams.set("cid", n), t.href);
          }
        },
      },
      {
        hostnames: ["docs.google.*"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e);
          if (t?.pathname.match(/^\/presentation/) && t?.pathname.match(/\/embed\/?$/)) {
            for (let e of ((t.pathname = t.pathname.replace(/\/embed$/, "/pub")),
            Array.from(t.searchParams.keys())))
              t.searchParams.delete(e);
            return t.href;
          }
        },
      },
      {
        hostnames: ["gist.github.com"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e);
          if (t && t.pathname.match(/\/([^/]+)\/([^/]+)/)) {
            if (!e.split("/").pop()) return;
            return e;
          }
        },
      },
      {
        hostnames: ["replit.com"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e);
          if (t && t.pathname.match(/\/@([^/]+)\/([^/]+)/) && t.searchParams.has("embed"))
            return (t.searchParams.delete("embed"), t.href);
        },
      },
      {
        hostnames: ["felt.com"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e);
          if (t && t.pathname.match(/^\/embed\/map\//))
            return ((t.pathname = t.pathname.replace(/^\/embed/, "")), t.href);
        },
      },
      {
        hostnames: ["open.spotify.com"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e);
          if (t && t.pathname.match(/^\/embed\/(artist|album)\//))
            return t.origin + t.pathname.replace(/^\/embed/, "");
        },
      },
      {
        hostnames: ["vimeo.com", "player.vimeo.com"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e);
          if (t && "player.vimeo.com" === t.hostname) {
            let e = t.pathname.match(/^\/video\/([^/]+)\/?$/);
            if (e) return "https://vimeo.com/" + e[1];
          }
        },
      },
      {
        hostnames: ["observablehq.com"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e);
          return t && t.pathname.match(/^\/embed\/@([^/]+)\/([^/]+)\/?$/)
            ? `${t.origin}${t.pathname.replace("/embed", "")}#cell-*`
            : t && t.pathname.match(/^\/embed\/([^/]+)\/?$/)
              ? `${t.origin}${t.pathname.replace("/embed", "/d")}#cell-*`
              : void 0;
        },
      },
      {
        hostnames: ["desmos.com"],
        canEditWhileLocked: !0,
        fromEmbedUrl: (e) => {
          let t = (0, i.yC)(e);
          if (
            t &&
            "www.desmos.com" === t.hostname &&
            t.pathname.match(/^\/calculator\/([^/]+)\/?$/) &&
            "?embed" === t.search &&
            "" === t.hash
          )
            return e.replace("?embed", "");
        },
      },
    ],
    tg = { w: o.T.nonZeroNumber, h: o.T.nonZeroNumber, url: o.T.string },
    tm = $("embed", {
      GenOriginalUrlInEmbed: 1,
      RemoveDoesResize: 2,
      RemoveTmpOldUrl: 3,
      RemovePermissionOverrides: 4,
    }),
    ty = {
      sequence: [
        {
          id: tm.GenOriginalUrlInEmbed,
          up: (e) => {
            try {
              let t,
                n = e.url,
                r = new URL(n).host.replace("www.", "");
              for (let e of tf)
                if (e.hostnames.includes(r))
                  try {
                    t = e.fromEmbedUrl(n);
                  } catch (e) {
                    console.warn(e);
                  }
              ((e.tmpOldUrl = e.url), (e.url = t ?? ""));
            } catch {
              ((e.url = ""), (e.tmpOldUrl = e.url));
            }
          },
          down: "retired",
        },
        {
          id: tm.RemoveDoesResize,
          up: (e) => {
            delete e.doesResize;
          },
          down: "retired",
        },
        {
          id: tm.RemoveTmpOldUrl,
          up: (e) => {
            delete e.tmpOldUrl;
          },
          down: "retired",
        },
        {
          id: tm.RemovePermissionOverrides,
          up: (e) => {
            delete e.overridePermissions;
          },
          down: "retired",
        },
      ],
    },
    tb = {
      w: o.T.nonZeroNumber,
      h: o.T.nonZeroNumber,
      name: o.T.string,
      color: { validate: (e) => B.validate(e) },
    },
    tx = {
      sequence: [
        {
          id: $("frame", { AddColorProp: 1 }).AddColorProp,
          up: (e) => {
            e.color = "black";
          },
          down: (e) => {
            delete e.color;
          },
        },
      ],
    },
    tv = I.defineEnum("tldraw:horizontalAlign", {
      defaultValue: "middle",
      values: ["start", "middle", "end", "start-legacy", "end-legacy", "middle-legacy"],
    }),
    tw = I.defineEnum("tldraw:verticalAlign", {
      defaultValue: "middle",
      values: ["start", "middle", "end"],
    }),
    tS = I.defineEnum("tldraw:geo", {
      defaultValue: "rectangle",
      values: [
        "cloud",
        "rectangle",
        "ellipse",
        "triangle",
        "diamond",
        "pentagon",
        "hexagon",
        "octagon",
        "star",
        "rhombus",
        "rhombus-2",
        "oval",
        "trapezoid",
        "arrow-right",
        "arrow-left",
        "arrow-up",
        "arrow-down",
        "x-box",
        "check-box",
        "heart",
      ],
    }),
    tk = {
      geo: tS,
      dash: W,
      url: o.T.linkUrl,
      w: o.T.nonZeroNumber,
      h: o.T.nonZeroNumber,
      growY: o.T.positiveNumber,
      scale: o.T.nonZeroNumber,
      flipX: o.T.boolean,
      flipY: o.T.boolean,
      labelColor: H,
      color: B,
      fill: Y,
      size: G,
      font: K,
      align: tv,
      verticalAlign: tw,
      richText: E,
    },
    tC = $("geo", {
      AddUrlProp: 1,
      AddLabelColor: 2,
      RemoveJustify: 3,
      AddCheckBox: 4,
      AddVerticalAlign: 5,
      MigrateLegacyAlign: 6,
      AddCloud: 7,
      MakeUrlsValid: 8,
      AddScale: 9,
      AddRichText: 10,
      AddRichTextAttrs: 11,
      AddFlipProps: 12,
    }),
    tT = {
      sequence: [
        {
          id: tC.AddUrlProp,
          up: (e) => {
            e.url = "";
          },
          down: "retired",
        },
        {
          id: tC.AddLabelColor,
          up: (e) => {
            e.labelColor = "black";
          },
          down: "retired",
        },
        {
          id: tC.RemoveJustify,
          up: (e) => {
            "justify" === e.align && (e.align = "start");
          },
          down: "retired",
        },
        { id: tC.AddCheckBox, up: (e) => {}, down: "retired" },
        {
          id: tC.AddVerticalAlign,
          up: (e) => {
            e.verticalAlign = "middle";
          },
          down: "retired",
        },
        {
          id: tC.MigrateLegacyAlign,
          up: (e) => {
            let t;
            switch (e.align) {
              case "start":
                t = "start-legacy";
                break;
              case "end":
                t = "end-legacy";
                break;
              default:
                t = "middle-legacy";
            }
            e.align = t;
          },
          down: "retired",
        },
        { id: tC.AddCloud, up: (e) => {}, down: "retired" },
        {
          id: tC.MakeUrlsValid,
          up: (e) => {
            o.T.linkUrl.isValid(e.url) || (e.url = "");
          },
          down: (e) => {},
        },
        {
          id: tC.AddScale,
          up: (e) => {
            e.scale = 1;
          },
          down: (e) => {
            delete e.scale;
          },
        },
        {
          id: tC.AddRichText,
          up: (e) => {
            ((e.richText = _(e.text)), delete e.text);
          },
        },
        {
          id: tC.AddRichTextAttrs,
          up: (e) => {},
          down: (e) => {
            e.richText && "attrs" in e.richText && delete e.richText.attrs;
          },
        },
        {
          id: tC.AddFlipProps,
          up: (e) => {
            ((e.flipX = !1), (e.flipY = !1));
          },
          down: (e) => {
            (delete e.flipX, delete e.flipY);
          },
        },
      ],
    },
    tP = {},
    tE = { sequence: [] },
    t_ = {
      color: B,
      size: G,
      segments: o.T.arrayOf(td),
      isComplete: o.T.boolean,
      isPen: o.T.boolean,
      scale: o.T.nonZeroNumber,
      scaleX: o.T.nonZeroFiniteNumber,
      scaleY: o.T.nonZeroFiniteNumber,
    },
    tI = $("highlight", { AddScale: 1, Base64: 2, LegacyPointsConversion: 3, OmitNonPressureZ: 4 }),
    tM = {
      sequence: [
        {
          id: tI.AddScale,
          up: (e) => {
            e.scale = 1;
          },
          down: (e) => {
            delete e.scale;
          },
        },
        {
          id: tI.Base64,
          up: (e) => {
            ((e.segments = e.segments.map((e) => {
              if (void 0 !== e.path) return e;
              let { points: t, ...n } = e,
                r = Array.isArray(t) ? t : tl._legacyDecodePoints(t);
              return { ...n, path: tl.encodePoints(r) };
            })),
              (e.scaleX = e.scaleX ?? 1),
              (e.scaleY = e.scaleY ?? 1));
          },
          down: (e) => {
            ((e.segments = e.segments.map((e) => {
              let { path: t, ...n } = e;
              return { ...n, points: tl.decodePoints(t) };
            })),
              delete e.scaleX,
              delete e.scaleY);
          },
        },
        {
          id: tI.LegacyPointsConversion,
          up: (e) => {
            e.segments = e.segments.map((e) => {
              if (void 0 !== e.path) return e;
              let { points: t, ...n } = e,
                r = Array.isArray(t) ? t : tl._legacyDecodePoints(t);
              return { ...n, path: tl.encodePoints(r) };
            });
          },
          down: (e) => {},
        },
        {
          id: tI.OmitNonPressureZ,
          up: (e) => {},
          down: (e) => {
            e.segments = e.segments.map((e) => {
              if (void 0 === e.dim) return e;
              let { dim: t, ...n } = e;
              return t === e7 ? { ...n, path: tl.encodePoints(tl.decodePoints(e.path, e7)) } : n;
            });
          },
        },
      ],
    },
    tA = o.T.object({ topLeft: x, bottomRight: x, isCircle: o.T.boolean.optional() }),
    tj = {
      w: o.T.nonZeroNumber,
      h: o.T.nonZeroNumber,
      playing: o.T.boolean,
      url: o.T.linkUrl,
      assetId: a.nullable(),
      crop: tA.nullable(),
      flipX: o.T.boolean,
      flipY: o.T.boolean,
      altText: o.T.string,
    },
    tO = $("image", {
      AddUrlProp: 1,
      AddCropProp: 2,
      MakeUrlsValid: 3,
      AddFlipProps: 4,
      AddAltText: 5,
    }),
    tz = {
      sequence: [
        {
          id: tO.AddUrlProp,
          up: (e) => {
            e.url = "";
          },
          down: "retired",
        },
        {
          id: tO.AddCropProp,
          up: (e) => {
            e.crop = null;
          },
          down: (e) => {
            delete e.crop;
          },
        },
        {
          id: tO.MakeUrlsValid,
          up: (e) => {
            o.T.linkUrl.isValid(e.url) || (e.url = "");
          },
          down: (e) => {},
        },
        {
          id: tO.AddFlipProps,
          up: (e) => {
            ((e.flipX = !1), (e.flipY = !1));
          },
          down: (e) => {
            (delete e.flipX, delete e.flipY);
          },
        },
        {
          id: tO.AddAltText,
          up: (e) => {
            e.altText = "";
          },
          down: (e) => {
            delete e.altText;
          },
        },
      ],
    },
    tL = I.defineEnum("tldraw:spline", { defaultValue: "line", values: ["cubic", "line"] }),
    tD = o.T.object({ id: o.T.string, index: o.T.indexKey, x: o.T.number, y: o.T.number }),
    t$ = {
      color: B,
      dash: W,
      size: G,
      spline: tL,
      points: o.T.dict(o.T.string, tD),
      scale: o.T.nonZeroNumber,
    },
    tF = $("line", {
      AddSnapHandles: 1,
      RemoveExtraHandleProps: 2,
      HandlesToPoints: 3,
      PointIndexIds: 4,
      AddScale: 5,
    }),
    tR = {
      sequence: [
        {
          id: tF.AddSnapHandles,
          up: (e) => {
            for (let t of Object.values(e.handles)) t.canSnap = !0;
          },
          down: "retired",
        },
        {
          id: tF.RemoveExtraHandleProps,
          up: (e) => {
            e.handles = (0, i._e)(
              Object.values(e.handles).map((e) => [e.index, { x: e.x, y: e.y }]),
            );
          },
          down: (e) => {
            let t = Object.entries(e.handles)
              .map(([e, t]) => ({ index: e, ...t }))
              .sort(i.Ky);
            e.handles = Object.fromEntries(
              t.map((e, n) => {
                let r = 0 === n ? "start" : n === t.length - 1 ? "end" : `handle:${e.index}`;
                return [
                  r,
                  {
                    id: r,
                    type: "vertex",
                    canBind: !1,
                    canSnap: !0,
                    index: e.index,
                    x: e.x,
                    y: e.y,
                  },
                ];
              }),
            );
          },
        },
        {
          id: tF.HandlesToPoints,
          up: (e) => {
            let t = Object.entries(e.handles)
              .map(([e, { x: t, y: n }]) => ({ x: t, y: n, index: e }))
              .sort(i.Ky);
            ((e.points = t.map(({ x: e, y: t }) => ({ x: e, y: t }))), delete e.handles);
          },
          down: (e) => {
            let t = (0, i.uu)(e.points.length);
            ((e.handles = Object.fromEntries(e.points.map((e, n) => [t[n], { x: e.x, y: e.y }]))),
              delete e.points);
          },
        },
        {
          id: tF.PointIndexIds,
          up: (e) => {
            let t = (0, i.uu)(e.points.length);
            e.points = Object.fromEntries(
              e.points.map((e, n) => {
                let r = t[n];
                return [r, { id: r, index: r, x: e.x, y: e.y }];
              }),
            );
          },
          down: (e) => {
            let t = Object.values(e.points).sort(i.Ky);
            e.points = t.map(({ x: e, y: t }) => ({ x: e, y: t }));
          },
        },
        {
          id: tF.AddScale,
          up: (e) => {
            e.scale = 1;
          },
          down: (e) => {
            delete e.scale;
          },
        },
      ],
    },
    tN = {
      color: B,
      labelColor: H,
      size: G,
      font: K,
      fontSizeAdjustment: o.T.positiveNumber.nullable(),
      align: tv,
      verticalAlign: tw,
      growY: o.T.positiveNumber,
      url: o.T.linkUrl,
      richText: E,
      scale: o.T.nonZeroNumber,
      textLastEditedBy: o.T.string.nullable(),
    },
    tB = $("note", {
      AddUrlProp: 1,
      RemoveJustify: 2,
      MigrateLegacyAlign: 3,
      AddVerticalAlign: 4,
      MakeUrlsValid: 5,
      AddFontSizeAdjustment: 6,
      AddScale: 7,
      AddLabelColor: 8,
      AddRichText: 9,
      AddRichTextAttrs: 10,
      AddFirstEditedBy: 11,
      MakeFontSizeAdjustmentRatio: 12,
      RenameFirstEditedByToLast: 13,
    }),
    tH = {
      sequence: [
        {
          id: tB.AddUrlProp,
          up: (e) => {
            e.url = "";
          },
          down: "retired",
        },
        {
          id: tB.RemoveJustify,
          up: (e) => {
            "justify" === e.align && (e.align = "start");
          },
          down: "retired",
        },
        {
          id: tB.MigrateLegacyAlign,
          up: (e) => {
            switch (e.align) {
              case "start":
                e.align = "start-legacy";
                return;
              case "end":
                e.align = "end-legacy";
                return;
              default:
                e.align = "middle-legacy";
                return;
            }
          },
          down: "retired",
        },
        {
          id: tB.AddVerticalAlign,
          up: (e) => {
            e.verticalAlign = "middle";
          },
          down: "retired",
        },
        {
          id: tB.MakeUrlsValid,
          up: (e) => {
            o.T.linkUrl.isValid(e.url) || (e.url = "");
          },
          down: (e) => {},
        },
        {
          id: tB.AddFontSizeAdjustment,
          up: (e) => {
            e.fontSizeAdjustment = 0;
          },
          down: (e) => {
            delete e.fontSizeAdjustment;
          },
        },
        {
          id: tB.AddScale,
          up: (e) => {
            e.scale = 1;
          },
          down: (e) => {
            delete e.scale;
          },
        },
        {
          id: tB.AddLabelColor,
          up: (e) => {
            e.labelColor = "black";
          },
          down: (e) => {
            delete e.labelColor;
          },
        },
        {
          id: tB.AddRichText,
          up: (e) => {
            ((e.richText = _(e.text)), delete e.text);
          },
        },
        {
          id: tB.AddRichTextAttrs,
          up: (e) => {},
          down: (e) => {
            e.richText && "attrs" in e.richText && delete e.richText.attrs;
          },
        },
        {
          id: tB.AddFirstEditedBy,
          up: (e) => {
            e.textFirstEditedBy = null;
          },
          down: (e) => {
            delete e.textFirstEditedBy;
          },
        },
        {
          id: tB.MakeFontSizeAdjustmentRatio,
          up: (e) => {
            e.fontSizeAdjustment = 0 === e.fontSizeAdjustment ? 1 : null;
          },
          down: (e) => {
            e.fontSizeAdjustment = 0;
          },
        },
        {
          id: tB.RenameFirstEditedByToLast,
          up: (e) => {
            ((e.textLastEditedBy = e.textFirstEditedBy ?? null), delete e.textFirstEditedBy);
          },
          down: (e) => {
            ((e.textFirstEditedBy = e.textLastEditedBy ?? null), delete e.textLastEditedBy);
          },
        },
      ],
    },
    tU = I.defineEnum("tldraw:textAlign", {
      defaultValue: "start",
      values: ["start", "middle", "end"],
    }),
    tW = {
      color: B,
      size: G,
      font: K,
      textAlign: tU,
      w: o.T.nonZeroNumber,
      richText: E,
      scale: o.T.nonZeroNumber,
      autoSize: o.T.boolean,
    },
    tY = $("text", { RemoveJustify: 1, AddTextAlign: 2, AddRichText: 3, AddRichTextAttrs: 4 }),
    tK = {
      sequence: [
        {
          id: tY.RemoveJustify,
          up: (e) => {
            "justify" === e.align && (e.align = "start");
          },
          down: "retired",
        },
        {
          id: tY.AddTextAlign,
          up: (e) => {
            ((e.textAlign = e.align), delete e.align);
          },
          down: (e) => {
            ((e.align = e.textAlign), delete e.textAlign);
          },
        },
        {
          id: tY.AddRichText,
          up: (e) => {
            ((e.richText = _(e.text)), delete e.text);
          },
        },
        {
          id: tY.AddRichTextAttrs,
          up: (e) => {},
          down: (e) => {
            e.richText && "attrs" in e.richText && delete e.richText.attrs;
          },
        },
      ],
    },
    tV = {
      w: o.T.nonZeroNumber,
      h: o.T.nonZeroNumber,
      time: o.T.number,
      playing: o.T.boolean,
      autoplay: o.T.boolean,
      url: o.T.linkUrl,
      assetId: a.nullable(),
      altText: o.T.string,
    },
    tX = $("video", { AddUrlProp: 1, MakeUrlsValid: 2, AddAltText: 3, AddAutoplay: 4 }),
    tq = {
      sequence: [
        {
          id: tX.AddUrlProp,
          up: (e) => {
            e.url = "";
          },
          down: "retired",
        },
        {
          id: tX.MakeUrlsValid,
          up: (e) => {
            o.T.linkUrl.isValid(e.url) || (e.url = "");
          },
          down: (e) => {},
        },
        {
          id: tX.AddAltText,
          up: (e) => {
            e.altText = "";
          },
          down: (e) => {
            delete e.altText;
          },
        },
        {
          id: tX.AddAutoplay,
          up: (e) => {
            e.autoplay = !0;
          },
          down: (e) => {
            delete e.autoplay;
          },
        },
      ],
    },
    tG = (0, d.bo)("com.tldraw.store", {
      RemoveCodeAndIconShapeTypes: 1,
      AddInstancePresenceType: 2,
      RemoveTLUserAndPresenceAndAddPointer: 3,
      RemoveUserDocument: 4,
      FixIndexKeys: 5,
    }),
    tJ = (0, d._B)({
      sequenceId: "com.tldraw.store",
      retroactive: !1,
      sequence: [
        {
          id: tG.RemoveCodeAndIconShapeTypes,
          scope: "storage",
          up: (e) => {
            for (let [t, n] of e.entries())
              "shape" === n.typeName &&
                "type" in n &&
                ("icon" === n.type || "code" === n.type) &&
                e.delete(t);
          },
        },
        { id: tG.AddInstancePresenceType, scope: "storage", up(e) {} },
        {
          id: tG.RemoveTLUserAndPresenceAndAddPointer,
          scope: "storage",
          up: (e) => {
            for (let [t, n] of e.entries())
              n.typeName.match(/^(user|user_presence)$/) && e.delete(t);
          },
        },
        {
          id: tG.RemoveUserDocument,
          scope: "storage",
          up: (e) => {
            for (let [t, n] of e.entries()) n.typeName.match("user_document") && e.delete(t);
          },
        },
        {
          id: tG.FixIndexKeys,
          scope: "record",
          up: (e) => {
            if (
              ["shape", "page"].includes(e.typeName) &&
              "index" in e &&
              (e.index.endsWith("0") &&
                "a0" !== e.index &&
                (e.index = e.index.slice(0, -1) + t0(3)),
              "shape" === e.typeName && "line" === e.type)
            )
              for (let [t, n] of (0, i.iA)(e.props.points))
                n.index.endsWith("0") &&
                  "a0" !== n.index &&
                  (n.index = n.index.slice(0, -1) + t0(3));
          },
          down: () => {},
        },
      ],
    }),
    tZ = "123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
    tQ = () => tZ.charAt(Math.floor(Math.random() * tZ.length)),
    t0 = (e) => Array.from({ length: e }, tQ).join("");
  function t1(e) {
    "asset" === e.typeName &&
      ("src" in e && (e.src = "<redacted>"), "src" in e.props && (e.props.src = "<redacted>"));
  }
  function t2(e) {
    let t = new Map();
    return (n) => {
      let r = t.get(n);
      return (r || ((r = (0, ed.EW)("resolve-user-" + n, () => e(n))), t.set(n, r)), r);
    };
  }
  function t5({ error: e, phase: t, record: n, recordBefore: r }) {
    throw (
      (0, i.TF)(e, {
        tags: {
          origin: "store.validateRecord",
          storePhase: t,
          isExistingValidationIssue: "initialize" === t,
        },
        extras: { recordBefore: r ? t1((0, i.pN)(r)) : void 0, recordAfter: t1((0, i.pN)(n)) },
      }),
      e
    );
  }
  function t3(e) {
    let t = e.query.ids("page"),
      n = e.query.records("instance_page_state"),
      r = () => {
        if (!e.has(e3)) return (e.put([e5.create({ id: e3, name: e.props.defaultName })]), r());
        if (!e.has(eK)) return (e.put([eY.create({ id: eK })]), r());
        let o = t.get();
        if (0 === o.size)
          return (
            e.put([eT.create({ id: "page:page", name: "Page 1", index: "a1", meta: {} })]),
            r()
          );
        let s = () => [...o].map((t) => e.get(t)).sort(i.Ky)[0].id,
          a = e.get(e$);
        if (!a)
          return (e.put([e.schema.types.instance.create({ id: e$, currentPageId: s() })]), r());
        if (!o.has(a.currentPageId)) return (e.put([{ ...a, currentPageId: s() }]), r());
        let l = new Set(),
          d = new Set();
        for (let t of o) {
          let n = eB.createId(t);
          e.get(n) || l.add(n);
          let r = ep.createId(t);
          e.has(r) || d.add(r);
        }
        for (let t of (l.size > 0 &&
          e.put([...l].map((e) => eB.create({ id: e, pageId: eB.parseId(e) }))),
        d.size > 0 && e.put([...d].map((e) => ep.create({ id: e }))),
        n.get())) {
          if (!o.has(t.pageId)) {
            e.remove([t.id]);
            continue;
          }
          if (t.croppingShapeId && !e.has(t.croppingShapeId))
            return (e.put([{ ...t, croppingShapeId: null }]), r());
          if (t.focusedGroupId && !e.has(t.focusedGroupId))
            return (e.put([{ ...t, focusedGroupId: null }]), r());
          if (t.hoveredShapeId && !e.has(t.hoveredShapeId))
            return (e.put([{ ...t, hoveredShapeId: null }]), r());
          let n = t.selectedShapeIds.filter((t) => e.has(t));
          if (n.length !== t.selectedShapeIds.length)
            return (e.put([{ ...t, selectedShapeIds: n }]), r());
          let i = t.hintingShapeIds.filter((t) => e.has(t));
          if (i.length !== t.hintingShapeIds.length)
            return (e.put([{ ...t, hintingShapeIds: i }]), r());
          let s = t.erasingShapeIds.filter((t) => e.has(t));
          if (s.length !== t.erasingShapeIds.length)
            return (e.put([{ ...t, erasingShapeIds: s }]), r());
        }
      };
    return r;
  }
  let t6 = {
      arrow: { migrations: ei, props: et },
      bookmark: { migrations: e8, props: e6 },
      draw: { migrations: th, props: tc },
      embed: { migrations: ty, props: tg },
      frame: { migrations: tx, props: tb },
      geo: { migrations: tT, props: tk },
      group: { migrations: tE, props: tP },
      highlight: { migrations: tM, props: t_ },
      image: { migrations: tz, props: tj },
      line: { migrations: tR, props: t$ },
      note: { migrations: tH, props: tN },
      text: { migrations: tK, props: tW },
      video: { migrations: tq, props: tV },
    },
    t4 = { arrow: { migrations: el, props: es } },
    t8 = {
      image: { migrations: g, props: p },
      video: { migrations: b, props: m },
      bookmark: { migrations: h, props: c },
    };
  function t7({
    shapes: e = t6,
    bindings: t = t4,
    assets: n = t8,
    user: r,
    records: a = {},
    migrations: c,
  } = {}) {
    let u = new Map();
    for (let t of (0, i.Ic)(e))
      for (let e of D(t.props ?? {}).keys()) {
        if (u.has(e.id) && u.get(e.id) !== e)
          throw Error(`Multiple StyleProp instances with the same id: ${e.id}`);
        u.set(e.id, e);
      }
    let h = (0, d.WE)("shape", {
        scope: "document",
        validator: o.T.model(
          "shape",
          o.T.union(
            "type",
            (0, i._H)(e, (e, { props: t, meta: n }) =>
              o.T.object({
                id: k,
                typeName: o.T.literal("shape"),
                x: o.T.number,
                y: o.T.number,
                rotation: o.T.number,
                index: o.T.indexKey,
                parentId: S,
                type: o.T.literal(e),
                isLocked: o.T.boolean,
                opacity: w,
                props: t ? o.T.object(t) : o.T.jsonValue,
                meta: n ? o.T.object(n) : o.T.jsonValue,
              }),
            ),
          ),
        ),
      }).withDefaultProperties(() => ({
        x: 0,
        y: 0,
        rotation: 0,
        isLocked: !1,
        opacity: 1,
        meta: {},
      })),
      p = (0, d.WE)("binding", {
        scope: "document",
        validator: o.T.model(
          "binding",
          o.T.union(
            "type",
            (0, i._H)(t, (e, { props: t, meta: n }) =>
              o.T.object({
                id: C,
                typeName: o.T.literal("binding"),
                type: o.T.literal(e),
                fromId: k,
                toId: k,
                props: t ? o.T.object(t) : o.T.jsonValue,
                meta: n ? o.T.object(n) : o.T.jsonValue,
              }),
            ),
          ),
        ),
      }).withDefaultProperties(() => ({ meta: {} })),
      f = (0, d.WE)("asset", {
        scope: "document",
        validator: o.T.model(
          "asset",
          o.T.union(
            "type",
            (0, i._H)(n, (e, { props: t, meta: n }) => l(e, t, n)),
          ),
        ),
      }).withDefaultProperties(() => ({ meta: {} })),
      g = (function (e) {
        let t = {};
        for (let [n, r] of e) t[n] = o.T.optional(r);
        let n = o.T.model(
          "instance",
          o.T.object({
            typeName: o.T.literal("instance"),
            id: s("instance"),
            currentPageId: ew,
            followingUserId: eE.nullable(),
            brush: v.nullable(),
            opacityForNextShape: w,
            stylesForNextShape: o.T.object(t),
            cursor: em,
            scribbles: o.T.arrayOf(ev),
            isFocusMode: o.T.boolean,
            isDebugMode: o.T.boolean,
            isToolLocked: o.T.boolean,
            exportBackground: o.T.boolean,
            screenBounds: v,
            insets: o.T.arrayOf(o.T.boolean),
            zoomBrush: v.nullable(),
            isPenMode: o.T.boolean,
            isGridMode: o.T.boolean,
            chatMessage: o.T.string,
            isChatting: o.T.boolean,
            highlightedUserIds: o.T.arrayOf(eE),
            isFocused: o.T.boolean,
            devicePixelRatio: o.T.number,
            isCoarsePointer: o.T.boolean,
            isHoveringCanvas: o.T.boolean.nullable(),
            openMenus: o.T.arrayOf(o.T.string),
            isChangingStyle: o.T.boolean,
            isReadonly: o.T.boolean,
            meta: o.T.jsonValue,
            duplicateProps: o.T.object({
              shapeIds: o.T.arrayOf(s("shape")),
              offset: o.T.object({ x: o.T.number, y: o.T.number }),
            }).nullable(),
            cameraState: o.T.literalEnum("idle", "moving"),
          }),
        );
        return (0, d.WE)("instance", {
          validator: n,
          scope: "session",
          ephemeralKeys: {
            currentPageId: !1,
            meta: !1,
            followingUserId: !0,
            opacityForNextShape: !0,
            stylesForNextShape: !0,
            brush: !0,
            cursor: !0,
            scribbles: !0,
            isFocusMode: !0,
            isDebugMode: !0,
            isToolLocked: !0,
            exportBackground: !0,
            screenBounds: !0,
            insets: !0,
            zoomBrush: !0,
            isPenMode: !0,
            isGridMode: !0,
            chatMessage: !0,
            isChatting: !0,
            highlightedUserIds: !0,
            isFocused: !0,
            devicePixelRatio: !0,
            isCoarsePointer: !0,
            isHoveringCanvas: !0,
            openMenus: !0,
            isChangingStyle: !0,
            isReadonly: !0,
            duplicateProps: !0,
            cameraState: !0,
          },
        }).withDefaultProperties(() => ({
          followingUserId: null,
          opacityForNextShape: 1,
          stylesForNextShape: {},
          brush: null,
          scribbles: [],
          cursor: { type: "default", rotation: 0 },
          isFocusMode: !1,
          exportBackground: !0,
          isDebugMode: !1,
          isToolLocked: !1,
          screenBounds: { x: 0, y: 0, w: 1080, h: 720 },
          insets: [!1, !1, !1, !1],
          zoomBrush: null,
          isGridMode: !1,
          isPenMode: !1,
          chatMessage: "",
          isChatting: !1,
          highlightedUserIds: [],
          isFocused: !1,
          devicePixelRatio: "u" < typeof window ? 1 : window.devicePixelRatio,
          isCoarsePointer: !1,
          isHoveringCanvas: null,
          openMenus: [],
          isChangingStyle: !1,
          isReadonly: !1,
          meta: {},
          duplicateProps: null,
          cameraState: "idle",
        }));
      })(u),
      m = r ? eM(r) : eA,
      y = new Set([
        "asset",
        "binding",
        "camera",
        "document",
        "instance",
        "instance_page_state",
        "page",
        "instance_presence",
        "pointer",
        "shape",
        "store",
        "user",
      ]),
      b = {};
    for (let [e, t] of Object.entries(a)) {
      if (y.has(e))
        throw Error(
          `Custom record type name '${e}' conflicts with tldraw's built-in record type of that name. Choose a different name instead.`,
        );
      b[e] = (0, d.WE)(e, { scope: t.scope, validator: t.validator }).withDefaultProperties(
        t.createDefaultProperties ?? (() => ({})),
      );
    }
    return d.fX.create(
      {
        asset: f,
        binding: p,
        camera: ep,
        document: e5,
        instance: g,
        instance_page_state: eB,
        page: eT,
        instance_presence: eG,
        pointer: eY,
        shape: h,
        user: m,
        ...b,
      },
      {
        migrations: [
          tJ,
          eZ,
          eh,
          e2,
          eD,
          eN,
          eC,
          eq,
          eW,
          j,
          eI,
          ...F("asset", n),
          ...F("shape", e),
          ...F("binding", t),
          ...(function (e) {
            let t = [];
            for (let [n, r] of Object.entries(e)) {
              let e = `com.tldraw.${n}`,
                { migrations: o } = r;
              o
                ? "sequenceId" in o
                  ? ((0, i.vA)(
                      e === o.sequenceId,
                      `sequenceId mismatch for ${n} custom record migrations. Expected '${e}', got '${o.sequenceId}'`,
                    ),
                    t.push(o))
                  : "sequence" in o &&
                    t.push(
                      (0, d._B)({
                        sequenceId: e,
                        retroactive: !0,
                        sequence: o.sequence.map((e) =>
                          "id" in e
                            ? {
                                id: e.id,
                                dependsOn: e.dependsOn,
                                scope: "record",
                                filter: (e) => e.typeName === n,
                                up: (t) => {
                                  let n = e.up(t);
                                  if (n) return n;
                                },
                                down:
                                  "function" == typeof e.down
                                    ? (t) => {
                                        let n = e.down(t);
                                        if (n) return n;
                                      }
                                    : void 0,
                              }
                            : e,
                        ),
                      }),
                    )
                : t.push((0, d._B)({ sequenceId: e, retroactive: !0, sequence: [] }));
            }
            return t;
          })(a),
          ...(r?.migrations ?? []),
          ...(c ?? []),
        ],
        onValidationFailure: t5,
        createIntegrityChecker: t3,
      },
    );
  }
  let t9 = o.T.string.check((e) => {
      if (0 === e.length || e.length > 64)
        throw new o.T.ValidationError(`Expected an emoji of 1-64 characters, got ${e.length}`);
    }),
    ne = o.T.union("type", {
      shape: o.T.object({
        type: o.T.literal("shape"),
        shapeId: s("shape"),
        x: o.T.number,
        y: o.T.number,
        isPrecise: o.T.boolean,
      }),
      point: o.T.object({ type: o.T.literal("point"), x: o.T.number, y: o.T.number }),
      region: o.T.object({
        type: o.T.literal("region"),
        x: o.T.number,
        y: o.T.number,
        w: o.T.number,
        h: o.T.number,
        pinX: o.T.number.optional(),
        pinY: o.T.number.optional(),
      }),
      page: o.T.object({ type: o.T.literal("page") }),
    });
  function nt(e, t = []) {
    return (0, d.XD)({
      sequenceId: `com.tldraw.${e}`,
      recordType: e,
      retroactive: !0,
      sequence: [{ id: `com.tldraw.${e}/1`, up: (e) => e }, ...t],
    });
  }
  (nt("comment-thread", [
    {
      id: "com.tldraw.comment-thread/2",
      up: (e) => {
        let t = e.anchor;
        return (
          t?.type === "shape" && void 0 === t.x && (e.anchor = { ...t, x: 1, y: 0, isPrecise: !1 }),
          e
        );
      },
      down: (e) => {
        let t = e.anchor;
        return (t?.type === "shape" && (e.anchor = { type: "shape", shapeId: t.shapeId }), e);
      },
    },
    {
      id: "com.tldraw.comment-thread/3",
      up: (e) => e,
      down: (e) => {
        let t = e.anchor;
        if (t?.type === "region") {
          let { pinX: n, pinY: r, ...i } = t;
          e.anchor = i;
        }
        return e;
      },
    },
  ]),
    o.T.object({
      id: s("comment-thread"),
      typeName: o.T.literal("comment-thread"),
      pageId: s("page"),
      anchor: ne,
      createdBy: o.T.string,
      createdAt: o.T.number,
      resolved: o.T.object({ at: o.T.number, by: o.T.string }).nullable(),
      isDeleted: o.T.boolean,
      meta: o.T.jsonValue,
    }),
    nt("comment"),
    o.T.object({
      id: s("comment"),
      typeName: o.T.literal("comment"),
      threadId: s("comment-thread"),
      pageId: s("page"),
      authorId: o.T.string,
      createdAt: o.T.number,
      editedAt: o.T.number.nullable(),
      body: E,
      isDeleted: o.T.boolean,
      meta: o.T.jsonValue,
    }),
    nt("comment-reaction"),
    o.T.object({
      id: s("comment-reaction"),
      typeName: o.T.literal("comment-reaction"),
      commentId: s("comment"),
      threadId: s("comment-thread"),
      pageId: s("page"),
      userId: o.T.string,
      emoji: t9,
      createdAt: o.T.number,
      meta: o.T.jsonValue,
    }));
  let nn = [
    { locale: "id", label: "Bahasa Indonesia" },
    { locale: "ms", label: "Bahasa Melayu" },
    { locale: "ca", label: "Catal\xe0" },
    { locale: "cs", label: "Čeština" },
    { locale: "da", label: "Danish" },
    { locale: "de", label: "Deutsch" },
    { locale: "en", label: "English" },
    { locale: "es", label: "Espa\xf1ol" },
    { locale: "tl", label: "Filipino" },
    { locale: "fr", label: "Fran\xe7ais" },
    { locale: "gl", label: "Galego" },
    { locale: "hr", label: "Hrvatski" },
    { locale: "it", label: "Italiano" },
    { locale: "hu", label: "Magyar" },
    { locale: "nl", label: "Nederlands" },
    { locale: "no", label: "Norwegian" },
    { locale: "pl", label: "Polski" },
    { locale: "pt-br", label: "Portugu\xeas - Brasil" },
    { locale: "pt-pt", label: "Portugu\xeas - Europeu" },
    { locale: "ro", label: "Rom\xe2nă" },
    { locale: "sl", label: "Slovenščina" },
    { locale: "so", label: "Somali" },
    { locale: "fi", label: "Suomi" },
    { locale: "sv", label: "Svenska" },
    { locale: "vi", label: "Tiếng Việt" },
    { locale: "tr", label: "T\xfcrk\xe7e" },
    { locale: "el", label: "Ελληνικά" },
    { locale: "ru", label: "Русский" },
    { locale: "uk", label: "Українська" },
    { locale: "he", label: "עברית" },
    { locale: "ur", label: "اردو" },
    { locale: "ar", label: "عربي" },
    { locale: "fa", label: "فارسی" },
    { locale: "ne", label: "नेपाली" },
    { locale: "mr", label: "मराठी" },
    { locale: "hi-in", label: "हिन्दी" },
    { locale: "bn", label: "বাংলা" },
    { locale: "pa", label: "ਪੰਜਾਬੀ" },
    { locale: "gu-in", label: "ગુજરાતી" },
    { locale: "ta", label: "தமிழ்" },
    { locale: "te", label: "తెలుగు" },
    { locale: "kn", label: "ಕನ್ನಡ" },
    { locale: "ml", label: "മലയാളം" },
    { locale: "th", label: "ภาษาไทย" },
    { locale: "km-kh", label: "ភាសាខ្មែរ" },
    { locale: "ko-kr", label: "한국어" },
    { locale: "ja", label: "日本語" },
    { locale: "zh-cn", label: "简体中文" },
    { locale: "zh-tw", label: "繁體中文 (台灣)" },
  ];
  function nr() {
    var e =
      "u" > typeof window && window.navigator ? (window.navigator.languages ?? ["en"]) : ["en"];
    for (let t of e) {
      let e = (function (e) {
        let t = nn.find((t) => t.locale === e.toLowerCase());
        if (t) return t.locale;
        let [n, r] = e.split(/[-_]/).map((e) => e.toLowerCase());
        if (r) {
          let e = nn.find((e) => e.locale === n);
          if (e) return e.locale;
        }
        return n in ni ? ni[n] : null;
      })(t);
      if (e) return e;
    }
    return "en";
  }
  let ni = { zh: "zh-cn", pt: "pt-br", ko: "ko-kr", hi: "hi-in" };
  (0, i.lF)("@tldraw/tlschema", "5.5.2", "esm");
};
export default factory;
