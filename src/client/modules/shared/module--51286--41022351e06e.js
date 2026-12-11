// Webpack 51286
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { L: () => d });
  var r = n(83102),
    i = n(54530),
    o = n(24167),
    s = n(28879);
  let a = { get: () => void 0 },
    l = { get: () => void 0 };
  class d {
    constructor(e, t) {
      ((this.editor = e),
        (this.assetUrls = t),
        (this.shapeFontFacesCache = e.store.createComputedCache(
          "shape font faces",
          (e) => this.editor.getShapeUtil(e).getFontFaces(e),
          { areResultsEqual: o.vq, areRecordsEqual: s.E },
        )),
        (this.shapeFontLoadStateCache = e.store.createCache((e) => {
          let t = (0, r.EW)("font faces", () => this.getShapeFontFaces(e));
          return (0, r.EW)("font load state", () => t.get().map((e) => this.getFontState(e)), {
            isEqual: o.vq,
          });
        })));
    }
    editor;
    assetUrls;
    dispose() {
      (this.fontStates.clear(),
        this.fontsToLoad.clear(),
        (this.shapeFontFacesCache = a),
        (this.shapeFontLoadStateCache = l));
    }
    shapeFontFacesCache;
    shapeFontLoadStateCache;
    getShapeFontFaces(e) {
      let t = "string" == typeof e ? e : e.id;
      return this.shapeFontFacesCache.get(t) ?? r.Ml;
    }
    trackFontsForShape(e) {
      let t = "string" == typeof e ? e : e.id;
      this.shapeFontLoadStateCache.get(t);
    }
    async loadRequiredFontsForCurrentPage(e = 1 / 0) {
      let t = new Set();
      for (let e of this.editor.getCurrentPageShapeIds())
        for (let n of this.getShapeFontFaces(this.editor.getShape(e))) t.add(n);
      if (t.size > e) return;
      let n = Array.from(t, (e) => this.ensureFontIsLoaded(e));
      await Promise.all(n);
    }
    fontStates = new i._j("font states");
    getFontState(e) {
      return this.fontStates.get(e) ?? null;
    }
    ensureFontIsLoaded(e) {
      let t = this.getFontState(e);
      if (t) return t.loadingPromise;
      let n = this.findOrCreateFontFace(e),
        r = () => this.fontStates.__unsafe__getWithoutCapture(e) !== i,
        i = {
          state: "loading",
          instance: n,
          loadingPromise: n
            .load()
            .then(() => {
              r()
                ? console.debug(`Font "${e.family}" load interrupted by editor dispose`)
                : (this.editor.getContainerDocument().fonts.add(n),
                  this.fontStates.update(e, (e) => ({ ...e, state: "ready" })));
            })
            .catch((t) => {
              r()
                ? console.debug(`Font "${e.family}" load interrupted by editor dispose`, t)
                : (console.error(t), this.fontStates.update(e, (e) => ({ ...e, state: "error" })));
            }),
        };
      return (this.fontStates.set(e, i), i.loadingPromise);
    }
    fontsToLoad = new Set();
    requestFonts(e) {
      for (let t of (this.fontsToLoad.size ||
        queueMicrotask(() => {
          if (this.editor.isDisposed) return;
          let e = this.fontsToLoad;
          ((this.fontsToLoad = new Set()),
            (0, r.hL)(() => {
              for (let t of e) this.ensureFontIsLoaded(t);
            }));
        }),
      e))
        this.fontsToLoad.add(t);
    }
    findOrCreateFontFace(e) {
      var t;
      let n = this.editor.getContainerDocument(),
        r = u.get(n);
      r || ((r = new Map()), u.set(n, r));
      let i = JSON.stringify([(t = e).family, ...(0, o.iA)(c).map(([e, n]) => t[e] ?? n)]),
        s = r.get(i);
      if (s) return s;
      let a = n.fonts;
      for (let t of a)
        if (t.family === e.family && (0, o.iA)(c).every(([n, r]) => t[n] === (e[n] ?? r)))
          return (r.set(i, t), t);
      let l = this.assetUrls?.[e.src.url] ?? e.src.url,
        d = new FontFace(e.family, `url(${JSON.stringify(l)})`, {
          ...(0, o._H)(c, (t) => e[t]),
          display: "swap",
        });
      return (a.add(d), r.set(i, d), d);
    }
    async toEmbeddedCssDeclaration(e) {
      let t = this.assetUrls?.[e.src.url] ?? e.src.url,
        n = await o.Sm.urlToDataUrl(t),
        r = (0, o.oE)([
          `url("${n}")`,
          e.src.format ? `format(${e.src.format})` : null,
          e.src.tech ? `tech(${e.src.tech})` : null,
        ]).join(" ");
      return (0, o.oE)([
        "@font-face {",
        `  font-family: "${e.family}";`,
        e.ascentOverride ? `  ascent-override: ${e.ascentOverride};` : null,
        e.descentOverride ? `  descent-override: ${e.descentOverride};` : null,
        e.stretch ? `  font-stretch: ${e.stretch};` : null,
        e.style ? `  font-style: ${e.style};` : null,
        e.weight ? `  font-weight: ${e.weight};` : null,
        e.featureSettings ? `  font-feature-settings: ${e.featureSettings};` : null,
        e.lineGapOverride ? `  line-gap-override: ${e.lineGapOverride};` : null,
        e.unicodeRange ? `  unicode-range: ${e.unicodeRange};` : null,
        `  src: ${r};`,
        "}",
      ]).join("\n");
    }
  }
  let c = {
      style: "normal",
      weight: "normal",
      stretch: "normal",
      unicodeRange: "U+0-10FFFF",
      featureSettings: "normal",
      ascentOverride: "normal",
      descentOverride: "normal",
      lineGapOverride: "normal",
    },
    u = new WeakMap();
};
export default factory;
