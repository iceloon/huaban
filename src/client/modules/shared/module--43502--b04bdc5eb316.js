// Webpack 43502
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { O: () => o, T: () => u });
  var r = n(24167),
    i = n(38335);
  function o(e, t) {
    return Math.round(e * t);
  }
  let s = /\r?\n|\r/g;
  function a(e) {
    return e
      .replace(s, "\n")
      .split("\n")
      .map((e) => e || " ")
      .join("\n");
  }
  let l = {
      start: "left",
      "start-legacy": "left",
      middle: "center",
      "middle-legacy": "center",
      end: "right",
      "end-legacy": "right",
    },
    d = /\s/,
    c = Object.freeze({
      "overflow-wrap": "break-word",
      "word-break": "auto",
      width: null,
      height: null,
      "max-width": null,
      "min-width": null,
    });
  class u extends i.r {
    elm;
    poolElms = [];
    constructor(e) {
      (super(e),
        (this.elm = this.createMeasurementEl()),
        this.editor.getContainer().appendChild(this.elm),
        this.register(() => {
          for (let { el: e } of (this.elm.remove(), this.poolElms)) e.remove();
          this.poolElms.length = 0;
        }));
    }
    createMeasurementEl() {
      let e = this.editor.getContainerDocument().createElement("div");
      for (let t of (e.classList.add("tl-text"),
      e.classList.add("tl-text-measure"),
      e.setAttribute("dir", "auto"),
      (e.tabIndex = -1),
      (0, r.w$)(c)))
        e.style.setProperty(t, c[t]);
      return e;
    }
    resetElementStyles(e, t) {
      for (let n of t) n in c ? e.style.setProperty(n, c[n]) : e.style.removeProperty(n);
    }
    setElementStyles(e, t) {
      let n = [];
      for (let [r, i] of Object.entries(t)) {
        let t = e.style.getPropertyValue(r);
        if ("string" == typeof i) {
          if (t === i) continue;
          (n.push([r, t || null]), e.style.setProperty(r, i));
        } else {
          if (!t) continue;
          (n.push([r, t]), e.style.removeProperty(r));
        }
      }
      return () => {
        for (let [t, r] of n)
          null === r || "" === r ? e.style.removeProperty(t) : e.style.setProperty(t, r);
      };
    }
    getMeasureStyles(e) {
      return {
        "font-family": e.fontFamily,
        "font-style": e.fontStyle,
        "font-weight": e.fontWeight,
        "font-size": e.fontSize + "px",
        "line-height": `${o(e.fontSize, e.lineHeight)}px`,
        "--tl-rich-text-heading-line-height": `${e.lineHeight}`,
        padding: e.padding,
        "max-width": e.maxWidth ? e.maxWidth + "px" : void 0,
        "min-width": e.minWidth ? e.minWidth + "px" : void 0,
        "overflow-wrap": e.disableOverflowWrapBreaking ? "normal" : "break-word",
        ...e.otherStyles,
      };
    }
    ensurePoolSize(e) {
      if (this.poolElms.length >= e) return;
      let t = this.editor.getContainerDocument().createDocumentFragment();
      for (; this.poolElms.length < e; ) {
        let e = this.createMeasurementEl();
        (this.poolElms.push({ el: e, html: "", appliedStyleKeys: [] }), t.appendChild(e));
      }
      this.editor.getContainer().appendChild(t);
    }
    getPoolItem(e) {
      return (this.ensurePoolSize(e + 1), this.poolElms[e]);
    }
    measureHtmlBatch(e) {
      if (0 === e.length) return [];
      for (; this.poolElms.length > e.length; ) {
        let { el: e } = this.poolElms.pop();
        e.remove();
      }
      for (let t = 0; t < e.length; t++) {
        let { html: n, opts: r } = e[t],
          i = this.getPoolItem(t),
          { el: o } = i;
        this.resetElementStyles(o, i.appliedStyleKeys);
        let s = this.getMeasureStyles(r);
        (this.setElementStyles(o, s),
          (i.appliedStyleKeys = Object.keys(s)),
          i.html !== n && ((o.innerHTML = n), (i.html = n)));
      }
      let t = [];
      for (let n = 0; n < e.length; n++) {
        let r = this.getPoolItem(n).el,
          i = e[n].opts.measureScrollWidth ? r.scrollWidth : 0,
          o = r.getBoundingClientRect();
        t.push({ x: 0, y: 0, w: o.width, h: o.height, scrollWidth: i });
      }
      return t;
    }
    measureText(e, t) {
      let n = this.editor.getContainerDocument().createElement("div");
      return ((n.textContent = a(e)), this.measureHtml(n.innerHTML, t));
    }
    measureHtml(e, t) {
      let { elm: n } = this,
        r = this.setElementStyles(n, this.getMeasureStyles(t));
      try {
        n.innerHTML = e;
        let r = t.measureScrollWidth ? n.scrollWidth : 0,
          i = n.getBoundingClientRect();
        return { x: 0, y: 0, w: i.width, h: i.height, scrollWidth: r };
      } finally {
        r();
      }
    }
    measureElementTextNodeSpans(e, { shouldTruncateToFirstLine: t = !1 } = {}) {
      let n = [],
        i = e.getBoundingClientRect(),
        o = -i.left,
        s = -i.top,
        a = new Range(),
        l = null,
        c = null,
        u = 0,
        h = 0,
        p = !1;
      for (let i of e.childNodes) {
        if (p) break;
        if (i.nodeType !== Node.TEXT_NODE) continue;
        let e = 0;
        for (let f of (0, r.xy)(i.textContent ?? "")) {
          (a.setStart(i, e), a.setEnd(i, e + f.length));
          let r = a.getClientRects(),
            g = r[r.length - 1];
          if (!g) {
            e += f.length;
            continue;
          }
          let m = g.top + s,
            y = g.left + o,
            b = g.right + o,
            x = y < h,
            v = d.test(f);
          if (v === c && m === u && l)
            (x && (l.box.x = y), (l.box.w = x ? l.box.w + g.width : b - l.box.x), (l.text += f));
          else {
            if (l) {
              if (t && m !== u) {
                p = !0;
                break;
              }
              n.push(l);
            }
            ((l = { box: { x: y, y: m, w: g.width, h: g.height }, text: f }), (h = y));
          }
          ("\n" === f && (h = 0), (c = v), (u = m), (e += f.length));
        }
      }
      return (l && n.push(l), { spans: n, didTruncate: p });
    }
    measureTextSpans(e, t) {
      if ("" === e) return [];
      let { elm: n } = this,
        r = "truncate-ellipsis" === t.overflow || "truncate-clip" === t.overflow,
        i = Math.ceil(t.width - 2 * t.padding),
        s = {
          "font-family": t.fontFamily,
          "font-style": t.fontStyle,
          "font-weight": t.fontWeight,
          "font-size": t.fontSize + "px",
          "line-height": `${o(t.fontSize, t.lineHeight)}px`,
          width: `${i}px`,
          height: "min-content",
          "text-align": l[t.textAlign],
          "overflow-wrap": r ? "anywhere" : "break-word",
          "word-break": r ? "break-all" : "normal",
          ...t.otherStyles,
        },
        d = this.setElementStyles(n, s);
      try {
        let o = a(e);
        n.textContent = o;
        let { spans: s, didTruncate: l } = this.measureElementTextNodeSpans(n, {
          shouldTruncateToFirstLine: r,
        });
        if ("truncate-ellipsis" === t.overflow && l) {
          n.textContent = "…";
          let e = this.measureElementTextNodeSpans(n).spans[0],
            r = e ? Math.ceil(e.box.w) : 0;
          (n.style.setProperty("width", `${i - r}px`), (n.textContent = o));
          let s = this.measureElementTextNodeSpans(n, { shouldTruncateToFirstLine: !0 }).spans,
            a = s[s.length - 1];
          if (!a) return s;
          return (
            s.push({
              text: "…",
              box: {
                x: Math.min(a.box.x + a.box.w, t.width - t.padding - r),
                y: a.box.y,
                w: r,
                h: a.box.h,
              },
            }),
            s
          );
        }
        return s;
      } finally {
        d();
      }
    }
  }
};
export default factory;
