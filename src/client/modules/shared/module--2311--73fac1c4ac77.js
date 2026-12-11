// Webpack 2311
const factory = (e, t, n) => {
  "use strict";
  let r;
  n.d(t, { W: () => ea });
  var i = n(24167),
    o = n(47650),
    s = n(12669),
    a = n(48077);
  function l(e, t) {
    let n = new i.Qn(100);
    return async function (r) {
      let o = n.get(r);
      if (o) return o;
      let s = (async () => {
        try {
          let n = await (0, i.hd)(r, t);
          return ((0, i.vA)(n.ok), await e(n));
        } catch (e) {
          return (console.error(e), null);
        }
      })();
      return (
        n.set(r, s),
        s.then((e) => {
          null === e && n.get(r) === s && n.delete(r);
        }),
        s
      );
    };
  }
  let d = l(async (e) => await i.Sm.blobToDataUrl(await e.blob()));
  function c(e, t) {
    return (e.replaceWith(t), t);
  }
  async function u(e, t, n) {
    let r = e.createElement("img");
    (n &&
      Array.from(n.attributes).forEach((e) => {
        r.setAttribute(e.name, e.value);
      }),
      r.setAttribute("src", t ?? "data:"),
      r.setAttribute("decoding", "sync"),
      r.setAttribute("loading", "eager"));
    try {
      await r.decode();
    } catch {}
    return r;
  }
  async function h(e) {
    let t = e.ownerDocument;
    try {
      let n = e.toDataURL();
      return await u(t, n, e);
    } catch {
      return await u(t, null, e);
    }
  }
  async function p(e) {
    let t = e.ownerDocument;
    try {
      let n = await i.K4.getVideoFrameAsDataUrl(e);
      return u(t, n, e);
    } catch (e) {
      console.error("Could not get video frame", e);
    }
    return e.poster ? u(t, await d(e.poster), e) : u(t, null, e);
  }
  async function f(e) {
    let t = (0, a.mD)(e);
    if (e instanceof t.HTMLCanvasElement) return c(e, await h(e));
    if (e instanceof t.HTMLVideoElement) return c(e, await p(e));
    if (e instanceof t.HTMLImageElement) {
      let t = e.currentSrc || e.src,
        n = await d(t);
      (e.setAttribute("src", n ?? "data:"),
        e.setAttribute("decoding", "sync"),
        e.setAttribute("loading", "eager"));
      try {
        await e.decode();
      } catch {}
      return e;
    }
    e instanceof t.HTMLInputElement
      ? e.setAttribute("value", e.value)
      : e instanceof t.HTMLTextAreaElement && (e.textContent = e.value);
    await Promise.all(Array.from((0, a.$3)(e), (e) => f(e)));
  }
  let g =
      /@import\s+(?:"([^"]+)"|'([^']+)'|url\s*\(\s*(?:"([^"]+)"|'([^']+)'|([^'")]+))\s*\))([^;]*);/gi,
    m = /@font-face\s*{([^}]+)}/gi,
    y = /url\s*\(\s*(?:"([^"]+)"|'([^']+)'|([^'")]+))\s*\)/gi,
    b = /(?:^|;)\s*font-family\s*:\s*(?:([^'"][^;\n]+)|"([^"]+)"|'([^']+)')\s*(?:;|$)/gi;
  function x(e, t) {
    return Array.from(e.matchAll(m), (e) => {
      let n = e[1],
        r = Array.from(n.matchAll(y), (e) => {
          let n = e[1] || e[2] || e[3];
          return { original: n, resolved: (0, i.yC)(n, t)?.href ?? null };
        }),
        o = new Set(Array.from(n.matchAll(b), (e) => (e[1] || e[2] || e[3]).toLowerCase()));
      return { fontFace: n, urls: r, fontFamilies: o };
    });
  }
  function v(e) {
    return (
      !(e.startsWith("-") || e.startsWith("animation") || e.startsWith("transition")) &&
      "cursor" !== e &&
      "pointer-events" !== e &&
      "user-select" !== e &&
      "touch-action" !== e
    );
  }
  var w = Object.defineProperty,
    S = Object.getOwnPropertyDescriptor;
  let k = "tldraw-svg-export";
  class C {
    fontFacesPromise = null;
    foundFontNames = new Set();
    fontFacesToEmbed = new Set();
    embeddedUrls = new Map();
    pendingPromises = [];
    startFindingDocumentFontFaces(e) {
      ((0, i.vA)(!this.fontFacesPromise, "FontEmbedder already started"),
        (this.fontFacesPromise = T(e)));
    }
    onFontFamilyValue(e) {
      for (let t of ((0, i.vA)(this.fontFacesPromise, "FontEmbedder not started"),
      (function (e) {
        let t = /\s*(?:([^'"][^;\n\s,]+)|"([^"]+)"|'([^']+)')\s*/gi,
          n = /\s*,\s*/gi,
          r = new Set();
        for (;;) {
          let i = t.exec(e);
          if (!i) break;
          let o = i[1] || i[2] || i[3];
          if ((r.add(o.toLowerCase()), (n.lastIndex = t.lastIndex), !n.exec(e))) break;
          t.lastIndex = n.lastIndex;
        }
        return r;
      })(e)))
        this.foundFontNames.has(t) ||
          (this.foundFontNames.add(t),
          this.pendingPromises.push(
            this.fontFacesPromise.then((e) => {
              for (let n of e.filter((e) => e.fontFamilies.has(t)))
                if (!this.fontFacesToEmbed.has(n))
                  for (let e of (this.fontFacesToEmbed.add(n), n.urls))
                    !e.resolved ||
                      this.embeddedUrls.has(e.resolved) ||
                      this.embeddedUrls.set(e.resolved, d(e.resolved));
            }),
          ));
    }
    async createCss() {
      await Promise.all(this.pendingPromises);
      let e = "";
      for (let t of this.fontFacesToEmbed) {
        let n = `@font-face {${t.fontFace}}`;
        for (let e of t.urls) {
          if (!e.resolved) continue;
          let t = await this.embeddedUrls.get(e.resolved);
          t && (n = n.replace(e.original, () => t));
        }
        e += n;
      }
      return e;
    }
  }
  async function T(e) {
    let t = e.defaultView ?? globalThis,
      n = [];
    for (let r of Array.from(e.styleSheets).filter((e) => !e.ownerNode?.closest(`.${k}`))) {
      let i;
      try {
        i = r.cssRules;
      } catch {}
      if (i) {
        for (let i of r.cssRules)
          if (i instanceof t.CSSFontFaceRule) n.push(x(i.cssText, r.href ?? e.baseURI));
          else if (i instanceof t.CSSImportRule) {
            let t = new URL(i.href, i.parentStyleSheet?.href ?? e.baseURI);
            n.push(E(t.href));
          }
      } else r.href && n.push(E(r.href));
    }
    return (0, i.oE)(await Promise.all(n)).flat();
  }
  ((e, t, n) => {
    for (var r, i = S(t, n), o = e.length - 1; o >= 0; o--) (r = e[o]) && (i = r(t, n, i) || i);
    return i && w(t, n, i);
  })([i.oI], C.prototype, "onFontFamilyValue");
  let P = l(async (e) => {
    var t, n;
    let r =
      ((t = await e.text()),
      (n = e.url),
      {
        imports: Array.from(t.matchAll(g), (e) => ({
          url: e[1] || e[2] || e[3] || e[4] || e[5],
          extras: e[6],
        })),
        fontFaces: x(t, n),
      });
    return {
      fontFaces: r.fontFaces,
      importUrls: r.imports.map(({ url: t }) => new URL(t, e.url).href),
    };
  });
  async function E(e, t = new Set()) {
    if (t.has(e)) return [];
    t.add(e);
    let n = await P(e);
    if (!n) return [];
    let r = await Promise.all(n.importUrls.map((e) => E(e, new Set(t))));
    return [...n.fontFaces, ...r.flat()];
  }
  var _ = n(95155),
    I = n(27394),
    M = n(81467),
    A = n(12115),
    j = n(1015),
    O = n(22036),
    z = n(19743),
    L = n(50585),
    D = n(67863),
    $ = n(18314),
    F = n(73352),
    R = n(59830),
    N = n(54939),
    B = Object.defineProperty,
    H = Object.getOwnPropertyDescriptor,
    U = (e, t, n, r) => {
      for (var i, o = r > 1 ? void 0 : r ? H(t, n) : t, s = e.length - 1; s >= 0; s--)
        (i = e[s]) && (o = (r ? i(t, n, o) : i(o)) || o);
      return (r && o && B(t, n, o), o);
    };
  class W {
    constructor(e) {
      ((this.maxDelayTimeMs = e), this.failure.catch(i.lQ));
    }
    maxDelayTimeMs;
    isResolved = !1;
    promisesToWaitFor = [];
    failure = (0, i.il)();
    fail(e) {
      this.failure.reject(e);
    }
    waitUntil(e) {
      if (this.isResolved)
        throw Error(
          "Cannot `waitUntil` - the export has already been resolved. Make sure to call `waitUntil` as soon as possible during an export - ie within the first react effect after rendering.",
        );
      this.promisesToWaitFor.push(
        e.catch((e) => console.error("Error while waiting for export:", e)),
      );
    }
    async resolvePromises() {
      let e = null;
      for (; this.promisesToWaitFor.length !== e; )
        ((e = this.promisesToWaitFor.length),
          await Promise.allSettled(this.promisesToWaitFor),
          await (0, i.yy)(0));
    }
    async resolve() {
      let e = (0, i.yy)(this.maxDelayTimeMs).then(() => "timeout"),
        t = this.resolvePromises().then(() => "resolved");
      ("timeout" === (await Promise.race([e, t, this.failure])) &&
        console.warn(`[tldraw] Export delay timed out after ${this.maxDelayTimeMs}ms`),
        (this.isResolved = !0));
    }
  }
  function Y({
    editor: e,
    preserveAspectRatio: t,
    scale: n,
    pixelRatio: r,
    bbox: s,
    background: a,
    singleFrameShapeId: l,
    isDarkMode: d,
    colorMode: c,
    renderingShapes: u,
    onMount: h,
    onError: p,
    waitUntil: f,
  }) {
    let g = (0, F.Ls)(),
      m = e.getCurrentTheme(),
      y = (0, I.fp)("export state", { defsById: {}, shapeElements: null }),
      { defsById: b, shapeElements: x } = (0, I.h)(y),
      v = (0, $._)((e) => {
        y.update((t) => {
          if ((0, i.mQ)(t.defsById, e.key)) return t;
          let n = Promise.resolve(e.getElement());
          return (
            f(
              n.then((t) => {
                y.update((n) => ({
                  ...n,
                  defsById: { ...n.defsById, [e.key]: { pending: !1, element: t } },
                }));
              }),
            ),
            { ...t, defsById: { ...t.defsById, [e.key]: { pending: !0, element: n } } }
          );
        });
      }),
      w = (0, A.useMemo)(
        () => ({
          isDarkMode: d,
          colorMode: c,
          waitUntil: f,
          addExportDef: v,
          scale: n,
          pixelRatio: r,
          async resolveAssetUrl(t, i) {
            let o = e.getAsset(t);
            return o && ("image" === o.type || "video" === o.type)
              ? await e.resolveAssetUrl(t, {
                  screenScale: n * (i / o.props.w),
                  shouldResolveToOriginal: null === r,
                  dpr: r ?? void 0,
                })
              : null;
          },
        }),
        [d, c, f, v, n, r, e],
      ),
      S = (0, A.useRef)(!1);
    ((0, A.useLayoutEffect)(() => {
      if (S.current)
        throw Error("SvgExport should only render once - do not use with react strict mode");
      ((S.current = !0),
        (async () => {
          let t = {},
            n = u.map(async ({ id: n, opacity: r, index: i, backgroundIndex: o }) => {
              if (n === l) return [];
              let a = e.getShape(n);
              if (e.isShapeOfType(a, "group")) return [];
              let d = [],
                c = e.getShapeUtil(a);
              if (c.toSvg || c.toBackgroundSvg) {
                let [n, s] = await Promise.all([c.toSvg?.(a, w), c.toBackgroundSvg?.(a, w)]),
                  l = e.getShapePageTransform(a),
                  u = l.toCssString(),
                  h = 1;
                "scale" in a.props &&
                  1 !== a.props.scale &&
                  ((h = a.props.scale), (u = `${u} scale(${a.props.scale}, ${a.props.scale})`));
                let p = e.getShapeMask(a.id),
                  f = p ? N.V.From(N.V.Inverse(l)).applyToPoints(p) : null,
                  m = (0, F.oX)(g, a.id);
                (f &&
                  (t[m] = {
                    pending: !1,
                    element: (0, _.jsx)("clipPath", {
                      id: m,
                      children: (0, _.jsx)("path", {
                        d: `M${f.map(({ x: e, y: t }) => `${e / h},${t / h}`).join("L")}Z`,
                      }),
                    }),
                  }),
                  n &&
                    d.push({
                      zIndex: i,
                      element: (0, _.jsx)(
                        "g",
                        {
                          transform: u,
                          opacity: r,
                          clipPath: p ? `url(#${m})` : void 0,
                          children: n,
                        },
                        `fg_${a.id}`,
                      ),
                    }),
                  s &&
                    d.push({
                      zIndex: o,
                      element: (0, _.jsx)(
                        "g",
                        {
                          transform: u,
                          opacity: r,
                          clipPath: p ? `url(#${m})` : void 0,
                          children: s,
                        },
                        `bg_${a.id}`,
                      ),
                    }));
              } else
                (d.push({
                  zIndex: i,
                  element: (0, _.jsx)(
                    K,
                    {
                      shape: a,
                      util: c,
                      component: O.Gq,
                      className: "tl-shape",
                      bbox: s,
                      opacity: r,
                    },
                    `fg_${a.id}`,
                  ),
                }),
                  c.backgroundComponent &&
                    d.push({
                      zIndex: o,
                      element: (0, _.jsx)(
                        K,
                        {
                          shape: a,
                          util: c,
                          component: O.u0,
                          className: "tl-shape tl-shape-background",
                          bbox: s,
                          opacity: r,
                        },
                        `bg_${a.id}`,
                      ),
                    }));
              return d;
            }),
            r = (await Promise.all(n)).flat();
          (0, o.flushSync)(() => {
            y.update((e) => ({
              ...e,
              shapeElements: r.sort((e, t) => e.zIndex - t.zIndex).map(({ element: e }) => e),
              defsById: { ...e.defsById, ...t },
            }));
          });
        })().catch(p));
    }, [s, e, w, g, p, u, l, y]),
      (0, A.useEffect)(() => {
        let t = new Set();
        for (let { id: n } of u) for (let r of e.fonts.getShapeFontFaces(n)) t.add(r);
        for (let n of t)
          v({
            key: (0, i.NF)(),
            getElement: async () => {
              let t = await e.fonts.toEmbeddedCssDeclaration(n);
              return (0, _.jsx)("style", { nonce: e.options.nonce, children: t });
            },
          });
      }, [e, u, v]),
      (0, A.useEffect)(() => {
        null !== x && h();
      }, [h, x]));
    let k = m.colors[c],
      C = a ? k.background : "transparent";
    if (l && a) {
      let t = e.getShape(l),
        { showColors: n } = e.getShapeUtil(t).options,
        r = n
          ? (e.getShapeStyleIfExists(t, M.iv) ?? ("color" in t.props ? t.props.color : null))
          : null;
      C = "string" == typeof r ? (0, z.F)(k, r, "frameFill") : k.solid;
    }
    return (0, _.jsx)(L.Bb, {
      editor: e,
      context: w,
      children: (0, _.jsxs)("svg", {
        preserveAspectRatio: t,
        direction: "ltr",
        width: s.width * n,
        height: s.height * n,
        viewBox: `${s.minX} ${s.minY} ${s.width} ${s.height}`,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        style: { backgroundColor: C },
        "data-color-mode": d ? "dark" : "light",
        className: `tl-container tl-theme__force-sRGB ${d ? "tl-theme__dark" : "tl-theme__light"}`,
        children: [
          (0, _.jsx)("defs", {
            children: Object.entries(b).map(([e, t]) =>
              t.pending ? null : (0, _.jsx)(A.Fragment, { children: t.element }, e),
            ),
          }),
          x,
        ],
      }),
    });
  }
  function K({ shape: e, util: t, className: n, component: r, bbox: i, opacity: o }) {
    let s = (0, D.hG)(),
      a = N.V.Translate(-i.minX, -i.minY).multiply(s.getShapePageTransform(e.id)),
      l = s.getShapeGeometry(e.id).bounds,
      d = Math.max(l.width, 1),
      c = Math.max(l.height, 1);
    return (0, _.jsx)(j.t, {
      fallback: () => null,
      children: (0, _.jsx)("foreignObject", {
        x: i.minX,
        y: i.minY,
        width: i.w,
        height: i.h,
        className: "tl-shape-foreign-object tl-export-embed-styles",
        children: (0, _.jsx)("div", {
          className: n,
          "data-shape-type": e.type,
          style: {
            clipPath: s.getShapeClipPath(e.id),
            transform: a.toCssString(),
            width: d,
            height: c,
            opacity: o,
          },
          children: (0, _.jsx)(r, { shape: e, util: t }),
        }),
      }),
    });
  }
  (U([i.oI], W.prototype, "fail", 1), U([i.oI], W.prototype, "waitUntil", 1));
  let V = (e, t, { currentColor: n }) => "currentColor" === e || e === n,
    X = (e, t, { parentStyles: n }) => n[t] === e,
    q =
      (e) =>
      (t, n, { getStyle: r }) => {
        let i = r(`border-${e}-width`),
          o = r(`border-${e}-style`);
        return "0px" === i || "none" === o;
      },
    G = {
      "border-block-end-color": V,
      "border-block-start-color": V,
      "border-bottom-color": V,
      "border-inline-end-color": V,
      "border-inline-start-color": V,
      "border-left-color": V,
      "border-right-color": V,
      "border-top-color": V,
      "caret-color": V,
      "column-rule-color": V,
      "outline-color": V,
      "text-decoration": (e, t, { currentColor: n }) =>
        "none solid currentColor" === e || e === "none solid " + n,
      "text-decoration-color": V,
      "text-emphasis-color": V,
      "border-collapse": X,
      "border-spacing": X,
      "caption-side": X,
      cursor: X,
      direction: X,
      "empty-cells": X,
      "font-family": X,
      "font-size": X,
      "font-style": X,
      "font-variant": X,
      "font-weight": X,
      "font-size-adjust": X,
      "font-stretch": X,
      font: X,
      "letter-spacing": X,
      "line-height": X,
      "list-style-image": X,
      "list-style-position": X,
      "list-style-type": X,
      "list-style": X,
      orphans: X,
      "overflow-wrap": X,
      quotes: X,
      "stroke-linecap": X,
      "stroke-linejoin": X,
      "tab-size": X,
      "text-align": X,
      "text-align-last": X,
      "text-indent": X,
      "text-justify": X,
      "text-shadow": X,
      "text-transform": X,
      visibility: X,
      "white-space": X,
      "white-space-collapse": X,
      widows: X,
      "word-break": X,
      "word-spacing": X,
      "word-wrap": X,
      "border-top": q("top"),
      "border-right": q("right"),
      "border-bottom": q("bottom"),
      "border-left": q("left"),
      "border-block-end": q("block-end"),
      "border-block-start": q("block-start"),
      "border-inline-end": q("inline-end"),
      "border-inline-start": q("inline-start"),
      "border-top-style": q("top"),
      "border-right-style": q("right"),
      "border-bottom-style": q("bottom"),
      "border-left-style": q("left"),
      "border-block-end-style": q("block-end"),
      "border-block-start-style": q("block-start"),
      "border-inline-end-style": q("inline-end"),
      "border-inline-start-style": q("inline-start"),
      "border-top-width": q("top"),
      "border-right-width": q("right"),
      "border-bottom-width": q("bottom"),
      "border-left-width": q("left"),
      "border-block-end-width": q("block-end"),
      "border-block-start-width": q("block-start"),
      "border-inline-end-width": q("inline-end"),
    },
    J = {};
  class Z {
    constructor(e) {
      this.root = e;
    }
    root;
    styles = new Map();
    fonts = new C();
    readRootElementStyles(e) {
      this.readElementStyles(e, { shouldRespectDefaults: !1, shouldSkipInheritedParentStyles: !1 });
      let t = Array.from((0, a.$3)(e));
      for (; t.length; ) {
        let e = t.pop();
        (t.push(...(0, a.$3)(e)),
          this.readElementStyles(e, {
            shouldRespectDefaults: !0,
            shouldSkipInheritedParentStyles: !0,
          }));
      }
    }
    readElementStyles(
      e,
      { shouldRespectDefaults: t = !0, shouldSkipInheritedParentStyles: n = !0 },
    ) {
      let o = t
          ? (function (e, t) {
              let n = er[t];
              if (!n) {
                let { foreignObject: o, document: s } = (function (e) {
                    if (!r || r.ownerDocument !== e) {
                      ei();
                      let t = e.createElement("iframe");
                      ((t.style.display = "none"), e.body.appendChild(t));
                      let n = (0, i.Z1)(t.contentDocument, "frame must have a document"),
                        o = n.createElementNS("http://www.w3.org/2000/svg", "svg"),
                        s = n.createElementNS("http://www.w3.org/2000/svg", "foreignObject");
                      (o.appendChild(s),
                        n.body.appendChild(o),
                        (r = { iframe: t, foreignObject: s, document: n, ownerDocument: e }));
                    }
                    return r;
                  })(e),
                  l = s.createElement(t);
                (o.appendChild(l),
                  (n = l.computedStyleMap ? ee(l.computedStyleMap(), eo) : et((0, a.L9)(l), eo)),
                  o.removeChild(l),
                  (er[t] = n));
              }
              return n;
            })(e.ownerDocument, e.tagName.toLowerCase())
          : J,
        s = Object.assign({}, J);
      if (n) {
        let t = e.parentElement;
        for (; t; ) {
          let e = this.styles.get(t)?.self;
          for (let t in e) s[t] || (s[t] = e[t]);
          t = t.parentElement;
        }
      }
      let l = {
        self: (function (e, { defaultStyles: t, parentStyles: n }) {
          return e.computedStyleMap
            ? ee(e.computedStyleMap(), { defaultStyles: t, parentStyles: n })
            : et((0, a.L9)(e), { defaultStyles: t, parentStyles: n });
        })(e, { defaultStyles: o, parentStyles: s }),
        before: Q(e, "::before"),
        after: Q(e, "::after"),
      };
      this.styles.set(e, l);
    }
    fetchResources() {
      let e = [];
      for (let t of this.styles.values())
        for (let n of (0, i.Ic)(t))
          if (n)
            for (let [t, r] of Object.entries(n)) {
              if (!r) continue;
              "font-family" === t && this.fonts.onFontFamilyValue(r);
              let i = Array.from(r.matchAll(y), (e) => ({
                original: e[0],
                url: e[1] || e[2] || e[3],
              })).filter((e) => !e.url.startsWith("#"));
              0 !== i.length &&
                e.push(
                  (async () => {
                    let e = await Promise.all(i.map(({ url: e }) => d(e)));
                    n[t] = i.reduce(
                      (t, { original: n }, r) => t.replace(n, () => `url("${e[r] ?? "data:"}")`),
                      r,
                    );
                  })(),
                );
            }
      return Promise.all(e);
    }
    unwrapCustomElements() {
      let e = new Set(),
        t = (n, r) => {
          if (e.has(n)) return;
          e.add(n);
          let i = n.shadowRoot;
          if (i) {
            let e = n.ownerDocument.createElement("div");
            for (let o of (this.styles.set(e, this.styles.get(n)),
            e.setAttribute("data-tl-custom-element", n.tagName),
            (r ?? n.parentElement).appendChild(e),
            i.childNodes))
              (0, a.vq)(o) ? t(o, e) : e.appendChild(o.cloneNode(!0));
            n.remove();
          } else if (r) {
            if ("style" === n.tagName.toLowerCase()) return;
            let e = n.cloneNode(!1);
            for (let i of (this.styles.set(e, this.styles.get(n)), r.appendChild(e), (0, a.XH)(n)))
              (0, a.vq)(i) ? t(i, e) : e.appendChild(i.cloneNode(!0));
          }
        };
      for (let e of this.styles.keys()) t(e, null);
    }
    embedStyles() {
      let e = "";
      for (let [t, n] of this.styles) {
        if (n.after || n.before) {
          let r = `pseudo-${(0, i.NF)()}`;
          (t.classList.add(r),
            n.before &&
              (e += `.${r}::before {${en(n.before)}}
`),
            n.after &&
              (e += `.${r}::after {${en(n.after)}}
`));
        }
        let r = (0, a.EV)(t);
        for (let [e, t] of Object.entries(n.self)) t && r.setProperty(e, t);
        "auto" === r.fontKerning && (r.fontKerning = "normal");
      }
      return e;
    }
    async getFontFaceCss() {
      return await this.fonts.createCss();
    }
    dispose() {
      ei();
    }
  }
  function Q(e, t) {
    let n = (0, a.L9)(e, t),
      r = n.getPropertyValue("content");
    if ("" !== r && "none" !== r) return et(n, { defaultStyles: J, parentStyles: J });
  }
  function ee(e, { defaultStyles: t, parentStyles: n }) {
    let r = {},
      o = {
        currentColor: e.get("color")?.toString() || "",
        parentStyles: n,
        defaultStyles: t,
        getStyle: (t) => e.get(t)?.toString() ?? "",
      };
    for (let n of e.keys()) {
      if (!v(n)) continue;
      let s = e.get(n).toString();
      if (t[n] === s) continue;
      let a = (0, i.g5)(G, n);
      (a && a(s, n, o)) || (r[n] = s);
    }
    return r;
  }
  function et(e, { defaultStyles: t, parentStyles: n }) {
    let r = {},
      o = {
        currentColor: e.color,
        parentStyles: n,
        defaultStyles: t,
        getStyle: (t) => e.getPropertyValue(t),
      };
    for (let n in e) {
      if (!v(n)) continue;
      let s = e.getPropertyValue(n);
      if (t[n] === s) continue;
      let a = (0, i.g5)(G, n);
      (a && a(s, n, o)) || (r[n] = s);
    }
    return r;
  }
  function en(e) {
    let t = "";
    for (let [n, r] of Object.entries(e)) t += `${n}: ${r};`;
    return t;
  }
  let er = {};
  function ei() {
    for (let e in (r && (r.iframe.remove(), (r = void 0)), er)) delete er[e];
  }
  let eo = { defaultStyles: J, parentStyles: J },
    es = 1;
  async function ea(e, t, n = {}) {
    let r = (function (e, t, n = {}) {
      let r = e.getContainerDocument();
      if (!r) throw Error("No document");
      let {
          scale: o = 1,
          background: s = e.getInstanceState().exportBackground,
          preserveAspectRatio: a,
        } = n,
        l = "number" != typeof n.padding,
        d = "number" == typeof n.padding ? n.padding : e.options.defaultSvgPadding,
        c = void 0 !== n.darkMode ? (n.darkMode ? "dark" : "light") : e.getColorMode(),
        u = e.getShapeAndDescendantIds(t),
        h = e.getUnorderedRenderingShapes(!1).filter(({ id: e }) => u.has(e)),
        p = 1 === t.length ? e.getShape(t[0]) : null,
        f = p && e.isShapeFrameLike(p) ? t[0] : null,
        g = null,
        m = !1;
      if (n.bounds) g = l ? n.bounds.clone() : n.bounds.clone().expandBy(d);
      else {
        let t = (function (e, t, n, r) {
          let i = !1,
            o = null;
          for (let { id: n } of t) {
            let t = e.getShapeMaskedPageBounds(n);
            if (!t) continue;
            let r = e.getShape(n),
              s = e.getShapeUtil(r).isExportBoundsContainer(r);
            o
              ? s && R.az.ContainsApproximately(t, o)
                ? ((i = !0), (o = t.clone()))
                : (i && !R.az.ContainsApproximately(o, t) && (i = !1), o.union(t))
              : ((i = s), (o = t.clone()));
          }
          if (!o) return { box: null, paddingApplied: !1 };
          let s = !r && !i;
          return (s && o.expandBy(n), { box: o, paddingApplied: s });
        })(e, h, d, f);
        ((g = t.box), (m = t.paddingApplied));
      }
      if (!g) return;
      let y = l && m ? d : 0,
        b = g.width * o,
        x = g.height * o;
      try {
        r.body.focus?.();
      } catch {}
      let v = new W(e.options.maxExportDelayMs),
        w = (0, i.il)();
      return (
        v.waitUntil(w),
        {
          jsx: (0, _.jsx)(Y, {
            editor: e,
            preserveAspectRatio: a,
            scale: o,
            pixelRatio: n.pixelRatio ?? null,
            bbox: g,
            background: s,
            singleFrameShapeId: f,
            isDarkMode: "dark" === c,
            colorMode: c,
            renderingShapes: h,
            onMount: w.resolve,
            onError: v.fail,
            waitUntil: v.waitUntil,
          }),
          width: b,
          height: x,
          exportDelay: v,
          trimPadding: y,
        }
      );
    })(e, t, n);
    if (!r) return;
    let l = e.getContainer(),
      d = l.ownerDocument.createElement("div");
    ((d.className = k),
      (d.inert = !0),
      (d.tabIndex = -1),
      Object.assign(d.style, {
        position: "absolute",
        top: "0px",
        left: "0px",
        width: r.width + "px",
        height: r.height + "px",
        pointerEvents: "none",
        opacity: 0,
      }),
      l.appendChild(d));
    let c = (0, s.createRoot)(d, { identifierPrefix: `export_${es++}_` });
    try {
      (await Promise.resolve(),
        (0, o.flushSync)(() => {
          c.render(r.jsx);
        }),
        await r.exportDelay.resolve());
      let e = d.firstElementChild;
      return (
        (0, i.vA)(e instanceof (0, a.mD)(l).SVGSVGElement, "Expected an SVG element"),
        await el(e),
        { svg: e, width: r.width, height: r.height, trimPadding: r.trimPadding }
      );
    } finally {
      setTimeout(() => {
        (c.unmount(), l.removeChild(d));
      }, 0);
    }
  }
  async function el(e) {
    let t = [...e.querySelectorAll("foreignObject.tl-export-embed-styles > *")];
    if (!t.length) return;
    let n = new Z(e);
    try {
      for (let r of (n.fonts.startFindingDocumentFontFaces(e.ownerDocument),
      await Promise.all(t.map((e) => f(e))),
      t))
        n.readRootElementStyles(r);
      await n.fetchResources();
      let r = await n.getFontFaceCss();
      n.unwrapCustomElements();
      let i = n.embedStyles();
      if (r || i) {
        let t = e.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "style");
        ((t.textContent = `${r}
${i}`),
          e.prepend(t));
      }
    } finally {
      n.dispose();
    }
  }
};
export default factory;
