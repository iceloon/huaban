// Webpack 13248 · Exports sanitizeSvg
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { sanitizeSvg: () => C });
  let r = new Set([
      "svg",
      "a",
      "altglyph",
      "altglyphdef",
      "altglyphitem",
      "animate",
      "animatecolor",
      "animatemotion",
      "animatetransform",
      "circle",
      "clippath",
      "defs",
      "desc",
      "ellipse",
      "feblend",
      "fecolormatrix",
      "fecomponenttransfer",
      "fecomposite",
      "feconvolvematrix",
      "fediffuselighting",
      "fedisplacementmap",
      "fedistantlight",
      "fedropshadow",
      "feflood",
      "fefunca",
      "fefuncb",
      "fefuncg",
      "fefuncr",
      "fegaussianblur",
      "feimage",
      "femerge",
      "femergenode",
      "femorphology",
      "feoffset",
      "fepointlight",
      "fespecularlighting",
      "fespotlight",
      "fetile",
      "feturbulence",
      "filter",
      "font",
      "foreignobject",
      "g",
      "glyph",
      "glyphref",
      "hkern",
      "image",
      "line",
      "lineargradient",
      "marker",
      "mask",
      "metadata",
      "mpath",
      "path",
      "pattern",
      "polygon",
      "polyline",
      "radialgradient",
      "rect",
      "set",
      "stop",
      "style",
      "switch",
      "symbol",
      "text",
      "textpath",
      "title",
      "tref",
      "tspan",
      "use",
      "view",
      "vkern",
    ]),
    i = new Set([
      "a",
      "b",
      "blockquote",
      "body",
      "br",
      "code",
      "del",
      "div",
      "em",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "i",
      "li",
      "mark",
      "ol",
      "p",
      "pre",
      "span",
      "strong",
      "s",
      "sub",
      "sup",
      "table",
      "tbody",
      "td",
      "th",
      "thead",
      "tr",
      "u",
      "ul",
    ]),
    o = new Set([
      "script",
      "iframe",
      "object",
      "embed",
      "form",
      "input",
      "textarea",
      "select",
      "button",
      "link",
      "meta",
      "base",
      "img",
      "video",
      "audio",
      "source",
      "picture",
      "svg",
    ]),
    s = new Set([
      "accent-height",
      "accumulate",
      "additive",
      "alignment-baseline",
      "amplitude",
      "ascent",
      "attributename",
      "attributetype",
      "azimuth",
      "basefrequency",
      "baseline-shift",
      "begin",
      "bias",
      "by",
      "class",
      "clip",
      "clip-path",
      "clip-rule",
      "clippathunits",
      "color",
      "color-interpolation",
      "color-interpolation-filters",
      "color-profile",
      "color-rendering",
      "cx",
      "cy",
      "d",
      "diffuseconstant",
      "direction",
      "display",
      "divisor",
      "dominant-baseline",
      "dur",
      "dx",
      "dy",
      "edgemode",
      "elevation",
      "end",
      "exponent",
      "fill",
      "fill-opacity",
      "fill-rule",
      "filter",
      "filterunits",
      "flood-color",
      "flood-opacity",
      "font-family",
      "font-size",
      "font-size-adjust",
      "font-stretch",
      "font-style",
      "font-variant",
      "font-weight",
      "from",
      "fx",
      "fy",
      "g1",
      "g2",
      "glyph-name",
      "glyphref",
      "gradienttransform",
      "gradientunits",
      "height",
      "href",
      "id",
      "image-rendering",
      "in",
      "in2",
      "intercept",
      "k",
      "k1",
      "k2",
      "k3",
      "k4",
      "kerning",
      "kernelmatrix",
      "kernelunitlength",
      "keypoints",
      "keysplines",
      "keytimes",
      "lang",
      "lengthadjust",
      "letter-spacing",
      "lighting-color",
      "local",
      "marker-end",
      "marker-mid",
      "marker-start",
      "markerheight",
      "markerunits",
      "markerwidth",
      "mask",
      "mask-type",
      "maskcontentunits",
      "maskunits",
      "max",
      "media",
      "method",
      "min",
      "mode",
      "name",
      "numoctaves",
      "offset",
      "opacity",
      "operator",
      "order",
      "orient",
      "orientation",
      "origin",
      "overflow",
      "paint-order",
      "path",
      "pathlength",
      "patterncontentunits",
      "patterntransform",
      "patternunits",
      "pointer-events",
      "points",
      "preservealpha",
      "preserveaspectratio",
      "primitiveunits",
      "r",
      "radius",
      "refx",
      "refy",
      "repeatcount",
      "repeatdur",
      "requiredfeatures",
      "restart",
      "result",
      "role",
      "rotate",
      "rx",
      "ry",
      "scale",
      "seed",
      "shape-rendering",
      "slope",
      "specularconstant",
      "specularexponent",
      "spreadmethod",
      "startoffset",
      "stddeviation",
      "stitchtiles",
      "stop-color",
      "stop-opacity",
      "stroke",
      "stroke-dasharray",
      "stroke-dashoffset",
      "stroke-linecap",
      "stroke-linejoin",
      "stroke-miterlimit",
      "stroke-opacity",
      "stroke-width",
      "style",
      "surfacescale",
      "systemlanguage",
      "tabindex",
      "tablevalues",
      "targetx",
      "targety",
      "text-anchor",
      "text-decoration",
      "text-rendering",
      "textlength",
      "to",
      "transform",
      "transform-origin",
      "type",
      "u1",
      "u2",
      "unicode",
      "values",
      "version",
      "vert-adv-y",
      "vert-origin-x",
      "vert-origin-y",
      "viewbox",
      "visibility",
      "width",
      "word-spacing",
      "wrap",
      "writing-mode",
      "x",
      "x1",
      "x2",
      "xchannelselector",
      "xlink:href",
      "xml:id",
      "xml:space",
      "xlink:title",
      "xmlns",
      "xmlns:xlink",
      "y",
      "y1",
      "y2",
      "z",
      "zoomandpan",
    ]),
    a = new Set(["class", "dir", "href", "id", "lang", "role", "style", "tabindex", "title"]),
    l = /^data-/,
    d = /^aria-/,
    c = /[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g,
    u = /^(?:https?:|mailto:)/i,
    h = /^data:/i,
    p = /^data:image\/(?:png|jpeg|jpg|gif|webp|avif|bmp|tiff|x-icon|vnd\.microsoft\.icon)[;,]/i,
    f = /^data:image\/svg\+xml[;,]/i,
    g = /^#/,
    m =
      /^data:(?:image\/(?:png|jpeg|jpg|gif|webp|avif)|font\/(?:woff2?|opentype|truetype|sfnt)|application\/(?:x-font-woff|font-woff2?|x-font-ttf|x-font-opentype|font-sfnt))[;,]/i;
  function y(e) {
    let t = e.replace(/\\([0-9a-fA-F]{1,6})\s?|\\([^\n])/g, (e, t, n) => {
      if (t) {
        let e = parseInt(t, 16);
        return e > 1114111 || 0 === e ? "�" : String.fromCodePoint(e);
      }
      return n;
    });
    return (t = (t = (t = (t = t.replace(
      /@import\s+(?:url\s*\([^)]*\)|"[^"]*"|'[^']*')[^;]*;?|@import\b[^;]*;?/gi,
      "",
    )).replace(/expression\s*\([^)]*\)/gi, "")).replace(/-moz-binding\s*:[^;]*/gi, "")).replace(
      /behavior\s*:[^;]*/gi,
      "",
    )).replace(/url\s*\(\s*(['"]?)(.*?)\1\s*\)/gis, (e, t, n) => {
      let r = n.replace(c, "");
      return m.test(r) || g.test(r) ? e : "";
    });
  }
  let b = new Set(["animate", "set", "animatecolor", "animatetransform"]),
    x = /^(?:href|xlink:href|on)/i,
    v = /^on/i,
    w = new Set([
      "clip-path",
      "cursor",
      "fill",
      "filter",
      "marker-end",
      "marker-mid",
      "marker-start",
      "mask",
      "stroke",
    ]);
  function S(e, t) {
    for (let n = e.attributes.length - 1; n >= 0; n--) {
      let r = e.attributes[n],
        i = r.name.toLowerCase(),
        o = i.replace(c, "");
      if (v.test(o)) {
        e.removeAttribute(r.name);
        continue;
      }
      if (!(l.test(i) || d.test(i))) {
        if (!s.has(i)) {
          e.removeAttribute(r.name);
          continue;
        }
        if ("href" === i || "xlink:href" === i) {
          let n = (function (e, t, n) {
            let r = t.replace(c, ""),
              i = e.tagName.toLowerCase();
            if ("image" === i || "feimage" === i) {
              if (p.test(r)) return t;
              if (f.test(r)) {
                let e;
                if (n >= 10)
                  return (
                    console.warn("Embedded SVG data URI recursion depth limit (10) reached"),
                    null
                  );
                try {
                  let t = (function (e) {
                    let t = e.search(/;base64,/i);
                    if (t >= 0) {
                      let n = e.slice(t + 8),
                        r = Uint8Array.from(atob(n), (e) => e.charCodeAt(0));
                      return new TextDecoder().decode(r);
                    }
                    let n = e.indexOf(",");
                    return n < 0 ? null : decodeURIComponent(e.slice(n + 1));
                  })(r);
                  if (null === t) return null;
                  e = t;
                } catch {
                  return null;
                }
                let t = k(e, n + 1);
                return t
                  ? "data:image/svg+xml;base64," +
                      btoa(
                        Array.from(new TextEncoder().encode(t), (e) => String.fromCharCode(e)).join(
                          "",
                        ),
                      )
                  : null;
              }
              return null;
            }
            return "use" === i
              ? g.test(r)
                ? t
                : null
              : "a" === i
                ? u.test(r)
                  ? t
                  : null
                : h.test(r) || g.test(r)
                  ? t
                  : null;
          })(e, r.value, t);
          null === n ? e.removeAttribute(r.name) : n !== r.value && (r.value = n);
          continue;
        }
        if ("style" === i) {
          r.value = y(r.value);
          continue;
        }
        w.has(i) && /url\s*\(/i.test(r.value) && (r.value = y(r.value));
      }
    }
  }
  function k(e, t) {
    let n = new DOMParser().parseFromString(e, "image/svg+xml");
    if (n.querySelector("parsererror")) return "";
    let s = n.documentElement;
    return "svg" !== s.tagName.toLowerCase() ||
      (S(s, t),
      !(function e(t, n, s) {
        for (let h = t.children.length - 1; h >= 0; h--) {
          let p = t.children[h],
            f = p.tagName.toLowerCase();
          "svg" === n
            ? "foreignobject" === f
              ? (S(p, s), e(p, "html", s))
              : "style" === f
                ? (S(p, s), p.textContent && (p.textContent = y(p.textContent)))
                : b.has(f) &&
                    (function (e) {
                      let t = e.getAttribute("attributeName");
                      return !!t && x.test(t.replace(c, ""));
                    })(p)
                  ? p.remove()
                  : r.has(f)
                    ? (S(p, s), e(p, "svg", s))
                    : p.remove()
            : o.has(f)
              ? p.remove()
              : i.has(f)
                ? (!(function (e) {
                    let t = e.tagName.toLowerCase();
                    for (let n = e.attributes.length - 1; n >= 0; n--) {
                      let r = e.attributes[n],
                        i = r.name.toLowerCase(),
                        o = i.replace(c, "");
                      if (v.test(o)) {
                        e.removeAttribute(r.name);
                        continue;
                      }
                      if (!(l.test(i) || d.test(i))) {
                        if (!a.has(i)) {
                          e.removeAttribute(r.name);
                          continue;
                        }
                        if ("href" === i) {
                          if ("a" !== t) {
                            e.removeAttribute(r.name);
                            continue;
                          }
                          let n = r.value.replace(c, "");
                          u.test(n) || e.removeAttribute(r.name);
                          continue;
                        }
                        "style" === i && (r.value = y(r.value));
                      }
                    }
                  })(p),
                  e(p, "html", s))
                : p.remove();
        }
      })(s, "svg", t),
      0 === s.children.length)
      ? ""
      : new XMLSerializer().serializeToString(s);
  }
  function C(e) {
    return k(e, 0);
  }
};
export default factory;
