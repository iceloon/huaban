// Webpack 74254
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { EY: () => B, Gt: () => z, fU: () => T });
  var n,
    i,
    a,
    o = r(12115),
    l = r(29722),
    u = r(92191),
    c = r(89933),
    s = r(53157);
  function f(e, t) {
    return (
      (function (e) {
        if (Array.isArray(e)) return e;
      })(e) ||
      (function (e, t) {
        var r = null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
        if (null != r) {
          var n,
            i,
            a,
            o,
            l = [],
            u = !0,
            c = !1;
          try {
            if (((a = (r = r.call(e)).next), 0 === t)) {
              if (Object(r) !== r) return;
              u = !1;
            } else for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0);
          } catch (e) {
            ((c = !0), (i = e));
          } finally {
            try {
              if (!u && null != r.return && ((o = r.return()), Object(o) !== o)) return;
            } finally {
              if (c) throw i;
            }
          }
          return l;
        }
      })(e, t) ||
      (function (e, t) {
        if (e) {
          if ("string" == typeof e) return d(e, t);
          var r = {}.toString.call(e).slice(8, -1);
          return (
            "Object" === r && e.constructor && (r = e.constructor.name),
            "Map" === r || "Set" === r
              ? Array.from(e)
              : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                ? d(e, t)
                : void 0
          );
        }
      })(e, t) ||
      (function () {
        throw TypeError(
          "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
        );
      })()
    );
  }
  function d(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  var h = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
    p = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
    v = /^(px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q)$/,
    y = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
    g = { cm: 96 / 2.54, mm: 96 / 25.4, pt: 96 / 72, pc: 16, in: 96, Q: 96 / 101.6, px: 1 },
    m = ["cm", "mm", "pt", "pc", "in", "Q", "px"];
  class b {
    static parse(e) {
      var t,
        r = f(null != (t = y.exec(e)) ? t : [], 3),
        n = r[1],
        i = r[2];
      return null == n ? b.NaN : new b(parseFloat(n), null != i ? i : "");
    }
    constructor(e, t) {
      ((this.num = e),
        (this.unit = t),
        (this.num = e),
        (this.unit = t),
        (0, u.M8)(e) && (this.unit = ""),
        "" === t || v.test(t) || ((this.num = 0 / 0), (this.unit = "")),
        m.includes(t) && ((this.num = e * g[t]), (this.unit = "px")));
    }
    add(e) {
      return this.unit !== e.unit ? new b(0 / 0, "") : new b(this.num + e.num, this.unit);
    }
    subtract(e) {
      return this.unit !== e.unit ? new b(0 / 0, "") : new b(this.num - e.num, this.unit);
    }
    multiply(e) {
      return "" !== this.unit && "" !== e.unit && this.unit !== e.unit
        ? new b(0 / 0, "")
        : new b(this.num * e.num, this.unit || e.unit);
    }
    divide(e) {
      return "" !== this.unit && "" !== e.unit && this.unit !== e.unit
        ? new b(0 / 0, "")
        : new b(this.num / e.num, this.unit || e.unit);
    }
    toString() {
      return "".concat(this.num).concat(this.unit);
    }
    isNaN() {
      return (0, u.M8)(this.num);
    }
  }
  function x(e) {
    if (null == e || e.includes("NaN")) return "NaN";
    for (var t = e; t.includes("*") || t.includes("/"); ) {
      var r,
        n = f(null != (r = h.exec(t)) ? r : [], 4),
        i = n[1],
        a = n[2],
        o = n[3],
        l = b.parse(null != i ? i : ""),
        u = b.parse(null != o ? o : ""),
        c = "*" === a ? l.multiply(u) : l.divide(u);
      if (c.isNaN()) return "NaN";
      t = t.replace(h, c.toString());
    }
    for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t); ) {
      var s,
        d = f(null != (s = p.exec(t)) ? s : [], 4),
        v = d[1],
        y = d[2],
        g = d[3],
        m = b.parse(null != v ? v : ""),
        x = b.parse(null != g ? g : ""),
        w = "+" === y ? m.add(x) : m.subtract(x);
      if (w.isNaN()) return "NaN";
      t = t.replace(p, w.toString());
    }
    return t;
  }
  ((i = "NaN"),
    (a = new b(0 / 0, "")),
    (i =
      "symbol" ==
      typeof (n = (function (e, t) {
        if ("object" != typeof e || !e) return e;
        var r = e[Symbol.toPrimitive];
        if (void 0 !== r) {
          var n = r.call(e, t || "default");
          if ("object" != typeof n) return n;
          throw TypeError("@@toPrimitive must return a primitive value.");
        }
        return ("string" === t ? String : Number)(e);
      })(i, "string"))
        ? n
        : n + "") in b
      ? Object.defineProperty(b, i, { value: a, enumerable: !0, configurable: !0, writable: !0 })
      : (b[i] = a));
  var w = /\(([^()]*)\)/;
  function O(e) {
    var t = (function (e) {
      try {
        var t;
        return (
          (t = e.replace(/\s+/g, "")),
          (t = (function (e) {
            for (var t, r = e; null != (t = w.exec(r)); ) {
              var n = f(t, 2)[1];
              r = r.replace(w, x(n));
            }
            return r;
          })(t)),
          (t = x(t))
        );
      } catch (e) {
        return "NaN";
      }
    })(e.slice(5, -1));
    return "NaN" === t ? "" : t;
  }
  var A = r(55359),
    j = r(43527),
    E = r(99498),
    M = ["x", "y", "lineHeight", "capHeight", "fill", "scaleToFit", "textAnchor", "verticalAnchor"],
    S = ["dx", "dy", "angle", "className", "breakAll"];
  function P() {
    return (P = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  function k(e, t) {
    if (null == e) return {};
    var r,
      n,
      i = (function (e, t) {
        if (null == e) return {};
        var r = {};
        for (var n in e)
          if ({}.hasOwnProperty.call(e, n)) {
            if (-1 !== t.indexOf(n)) continue;
            r[n] = e[n];
          }
        return r;
      })(e, t);
    if (Object.getOwnPropertySymbols) {
      var a = Object.getOwnPropertySymbols(e);
      for (n = 0; n < a.length; n++)
        ((r = a[n]), -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]));
    }
    return i;
  }
  function _(e, t) {
    return (
      (function (e) {
        if (Array.isArray(e)) return e;
      })(e) ||
      (function (e, t) {
        var r = null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
        if (null != r) {
          var n,
            i,
            a,
            o,
            l = [],
            u = !0,
            c = !1;
          try {
            if (((a = (r = r.call(e)).next), 0 === t)) {
              if (Object(r) !== r) return;
              u = !1;
            } else for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0);
          } catch (e) {
            ((c = !0), (i = e));
          } finally {
            try {
              if (!u && null != r.return && ((o = r.return()), Object(o) !== o)) return;
            } finally {
              if (c) throw i;
            }
          }
          return l;
        }
      })(e, t) ||
      (function (e, t) {
        if (e) {
          if ("string" == typeof e) return I(e, t);
          var r = {}.toString.call(e).slice(8, -1);
          return (
            "Object" === r && e.constructor && (r = e.constructor.name),
            "Map" === r || "Set" === r
              ? Array.from(e)
              : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                ? I(e, t)
                : void 0
          );
        }
      })(e, t) ||
      (function () {
        throw TypeError(
          "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
        );
      })()
    );
  }
  function I(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  var C = /[ \f\n\r\t\v\u2028\u2029]+/,
    D = (e) => {
      var t = e.children,
        r = e.breakAll,
        n = e.style;
      try {
        var i = [];
        (0, u.uy)(t) || (i = r ? t.toString().split("") : t.toString().split(C));
        var a = i.map((e) => ({ word: e, width: (0, s.Pu)(e, n).width })),
          o = r ? 0 : (0, s.Pu)("\xa0", n).width;
        return { wordsWithComputedWidth: a, spaceWidth: o };
      } catch (e) {
        return null;
      }
    };
  function T(e) {
    return "start" === e || "middle" === e || "end" === e || "inherit" === e;
  }
  function z(e) {
    return (0, u.uy)(e) || "string" == typeof e || "number" == typeof e || "boolean" == typeof e;
  }
  var N = (e, t, r, n) =>
      e.reduce((e, i) => {
        var a = i.word,
          o = i.width,
          l = e[e.length - 1];
        return (
          l && null != o && (null == t || n || l.width + o + r < Number(t))
            ? (l.words.push(a), (l.width += o + r))
            : e.push({ words: [a], width: o }),
          e
        );
      }, []),
    L = (e) => e.reduce((e, t) => (e.width > t.width ? e : t)),
    R = (e, t, r, n, i, a, o, l) => {
      var u = D({ breakAll: r, style: n, children: e.slice(0, t) + "…" });
      if (!u) return [!1, []];
      var c = N(u.wordsWithComputedWidth, a, o, l);
      return [c.length > i || L(c).width > Number(a), c];
    },
    U = (e) => [{ words: (0, u.uy)(e) ? [] : e.toString().split(C), width: void 0 }],
    $ = "#808080",
    F = {
      angle: 0,
      breakAll: !1,
      capHeight: "0.71em",
      fill: $,
      lineHeight: "1em",
      scaleToFit: !1,
      textAnchor: "start",
      verticalAnchor: "end",
      x: 0,
      y: 0,
    },
    B = (0, o.forwardRef)((e, t) => {
      var r,
        n = (0, j.e)(e, F),
        i = n.x,
        a = n.y,
        s = n.lineHeight,
        f = n.capHeight,
        d = n.fill,
        h = n.scaleToFit,
        p = n.textAnchor,
        v = n.verticalAnchor,
        y = k(n, M),
        g = (0, o.useMemo)(
          () =>
            ((e) => {
              var t = e.width,
                r = e.scaleToFit,
                n = e.children,
                i = e.style,
                a = e.breakAll,
                o = e.maxLines;
              if ((t || r) && !c.m.isSsr) {
                var l = D({ breakAll: a, children: n, style: i });
                if (!l) return U(n);
                var s = l.wordsWithComputedWidth,
                  f = l.spaceWidth;
                return ((e, t, r, n, i) => {
                  var a,
                    o = e.maxLines,
                    l = e.children,
                    c = e.style,
                    s = e.breakAll,
                    f = (0, u.Et)(o),
                    d = String(l),
                    h = N(t, n, r, i);
                  if (!f || i || !(h.length > o || L(h).width > Number(n))) return h;
                  for (var p = 0, v = d.length - 1, y = 0; p <= v && y <= d.length - 1; ) {
                    var g = Math.floor((p + v) / 2),
                      m = _(R(d, g - 1, s, c, o, n, r, i), 2),
                      b = m[0],
                      x = m[1],
                      w = _(R(d, g, s, c, o, n, r, i), 1)[0];
                    if ((b || w || (p = g + 1), b && w && (v = g - 1), !b && w)) {
                      a = x;
                      break;
                    }
                    y++;
                  }
                  return a || h;
                })({ breakAll: a, children: n, maxLines: o, style: i }, s, f, t, !!r);
              }
              return U(n);
            })({
              breakAll: y.breakAll,
              children: y.children,
              maxLines: y.maxLines,
              scaleToFit: h,
              style: y.style,
              width: y.width,
            }),
          [y.breakAll, y.children, y.maxLines, h, y.style, y.width],
        ),
        m = y.dx,
        b = y.dy,
        x = y.angle,
        w = y.className,
        I = y.breakAll,
        C = k(y, S);
      if (!(0, u.vh)(i) || !(0, u.vh)(a) || 0 === g.length) return null;
      var T = Number(i) + ((0, u.Et)(m) ? m : 0),
        z = Number(a) + ((0, u.Et)(b) ? b : 0);
      if (!(0, E.H)(T) || !(0, E.H)(z)) return null;
      switch (v) {
        case "start":
          r = O("calc(".concat(f, ")"));
          break;
        case "middle":
          r = O(
            "calc("
              .concat((g.length - 1) / 2, " * -")
              .concat(s, " + (")
              .concat(f, " / 2))"),
          );
          break;
        default:
          r = O("calc(".concat(g.length - 1, " * -").concat(s, ")"));
      }
      var B = [],
        H = g[0];
      if (h && null != H) {
        var G = H.width,
          Z = y.width;
        B.push("scale(".concat((0, u.Et)(Z) && (0, u.Et)(G) ? Z / G : 1, ")"));
      }
      return (
        x && B.push("rotate(".concat(x, ", ").concat(T, ", ").concat(z, ")")),
        B.length && (C.transform = B.join(" ")),
        o.createElement(
          "text",
          P({}, (0, A.a)(C), {
            ref: t,
            x: T,
            y: z,
            className: (0, l.$)("recharts-text", w),
            textAnchor: p,
            fill: d.includes("url") ? $ : d,
          }),
          g.map((e, t) => {
            var n = e.words.join(I ? "" : " ");
            return o.createElement(
              "tspan",
              { x: T, dy: 0 === t ? r : s, key: "".concat(n, "-").concat(t) },
              n,
            );
          }),
        )
      );
    });
  B.displayName = "Text";
};
export default factory;
