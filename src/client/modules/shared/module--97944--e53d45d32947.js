// Webpack 97944
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { m: () => eV });
  var n,
    i,
    a,
    o,
    l,
    u,
    c,
    s = r(12115),
    f = r(47650),
    d = r(25129),
    h = r(29722),
    p = r(92191);
  function v() {
    return (v = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  function y(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var n = Object.getOwnPropertySymbols(e);
      (t &&
        (n = n.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        r.push.apply(r, n));
    }
    return r;
  }
  function g(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? y(Object(r), !0).forEach(function (t) {
            var n, i, a;
            ((n = e),
              (i = t),
              (a = r[t]),
              (i = (function (e) {
                var t = (function (e, t) {
                  if ("object" != typeof e || !e) return e;
                  var r = e[Symbol.toPrimitive];
                  if (void 0 !== r) {
                    var n = r.call(e, t || "default");
                    if ("object" != typeof n) return n;
                    throw TypeError("@@toPrimitive must return a primitive value.");
                  }
                  return ("string" === t ? String : Number)(e);
                })(e, "string");
                return "symbol" == typeof t ? t : t + "";
              })(i)) in n
                ? Object.defineProperty(n, i, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                  })
                : (n[i] = a));
          })
        : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
          : y(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  function m(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  function b(e) {
    return Array.isArray(e) && (0, p.vh)(e[0]) && (0, p.vh)(e[1]) ? e.join(" ~ ") : e;
  }
  var x = {
      margin: 0,
      padding: 10,
      backgroundColor: "#fff",
      border: "1px solid #ccc",
      whiteSpace: "nowrap",
    },
    w = { display: "block", paddingTop: 4, paddingBottom: 4, color: "#000" },
    O = {},
    A = (e) => {
      var t = e.separator,
        r = void 0 === t ? " : " : t,
        n = e.contentStyle,
        i = e.itemStyle,
        a = e.labelStyle,
        o = e.payload,
        l = e.formatter,
        u = e.itemSorter,
        c = e.wrapperClassName,
        f = e.labelClassName,
        y = e.label,
        A = e.labelFormatter,
        j = e.accessibilityLayer,
        E = g(g({}, x), n),
        M = g({ margin: 0 }, void 0 === a ? O : a),
        S = !(0, p.uy)(y),
        P = S ? y : "",
        k = (0, h.$)("recharts-default-tooltip", c),
        _ = (0, h.$)("recharts-tooltip-label", f);
      return (
        S && A && null != o && (P = A(y, o)),
        s.createElement(
          "div",
          v(
            { className: k, style: E },
            void 0 !== j && j ? { role: "status", "aria-live": "assertive" } : {},
          ),
          s.createElement("p", { className: _, style: M }, s.isValidElement(P) ? P : "".concat(P)),
          (() => {
            if (o && o.length) {
              var e = (null == u ? o : (0, d.U)(o, u)).map((e, t) => {
                if (!e || "none" === e.type) return null;
                var n = e.formatter || l || b,
                  a = e.value,
                  u = e.name,
                  c = a,
                  f = u;
                if (n) {
                  var d = n(a, u, e, t, o);
                  if (Array.isArray(d)) {
                    var h =
                      (function (e) {
                        if (Array.isArray(e)) return e;
                      })(d) ||
                      (function (e) {
                        var t =
                          null == e
                            ? null
                            : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
                        if (null != t) {
                          var r,
                            n,
                            i,
                            a,
                            o = [],
                            l = !0,
                            u = !1;
                          try {
                            ((i = (t = t.call(e)).next), !1);
                            for (
                              ;
                              !(l = (r = i.call(t)).done) && (o.push(r.value), 2 !== o.length);
                              l = !0
                            );
                          } catch (e) {
                            ((u = !0), (n = e));
                          } finally {
                            try {
                              if (!l && null != t.return && ((a = t.return()), Object(a) !== a))
                                return;
                            } finally {
                              if (u) throw n;
                            }
                          }
                          return o;
                        }
                      })(d) ||
                      (function (e) {
                        if (e) {
                          if ("string" == typeof e) return m(e, 2);
                          var t = {}.toString.call(e).slice(8, -1);
                          return (
                            "Object" === t && e.constructor && (t = e.constructor.name),
                            "Map" === t || "Set" === t
                              ? Array.from(e)
                              : "Arguments" === t ||
                                  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                                ? m(e, 2)
                                : void 0
                          );
                        }
                      })(d) ||
                      (function () {
                        throw TypeError(
                          "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                        );
                      })();
                    ((c = h[0]), (f = h[1]));
                  } else {
                    if (null == d) return null;
                    c = d;
                  }
                }
                var v = g(g({}, w), {}, { color: e.color || w.color }, i);
                return s.createElement(
                  "li",
                  { className: "recharts-tooltip-item", key: "tooltip-item-".concat(t), style: v },
                  (0, p.vh)(f)
                    ? s.createElement("span", { className: "recharts-tooltip-item-name" }, f)
                    : null,
                  (0, p.vh)(f)
                    ? s.createElement("span", { className: "recharts-tooltip-item-separator" }, r)
                    : null,
                  s.createElement("span", { className: "recharts-tooltip-item-value" }, c),
                  s.createElement(
                    "span",
                    { className: "recharts-tooltip-item-unit" },
                    e.unit || "",
                  ),
                );
              });
              return s.createElement(
                "ul",
                { className: "recharts-tooltip-item-list", style: { padding: 0, margin: 0 } },
                e,
              );
            }
            return null;
          })(),
        )
      );
    },
    j = "recharts-tooltip-wrapper",
    E = { visibility: "hidden" };
  function M(e) {
    var t = e.allowEscapeViewBox,
      r = e.coordinate,
      n = e.key,
      i = e.offset,
      a = e.position,
      o = e.reverseDirection,
      l = e.tooltipDimension,
      u = e.viewBox,
      c = e.viewBoxDimension;
    if (a && (0, p.Et)(a[n])) return a[n];
    var s = r[n] - l - (i > 0 ? i : 0),
      f = r[n] + i;
    if (t[n]) return o[n] ? s : f;
    var d = u[n];
    return null == d
      ? 0
      : o[n]
        ? s < d
          ? Math.max(f, d)
          : Math.max(s, d)
        : null == c
          ? 0
          : f + l > d + c
            ? Math.max(s, d)
            : Math.max(f, d);
  }
  var S = r(40060);
  function P(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var n = Object.getOwnPropertySymbols(e);
      (t &&
        (n = n.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        r.push.apply(r, n));
    }
    return r;
  }
  function k(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? P(Object(r), !0).forEach(function (t) {
            var n, i, a;
            ((n = e),
              (i = t),
              (a = r[t]),
              (i = (function (e) {
                var t = (function (e, t) {
                  if ("object" != typeof e || !e) return e;
                  var r = e[Symbol.toPrimitive];
                  if (void 0 !== r) {
                    var n = r.call(e, t || "default");
                    if ("object" != typeof n) return n;
                    throw TypeError("@@toPrimitive must return a primitive value.");
                  }
                  return ("string" === t ? String : Number)(e);
                })(e, "string");
                return "symbol" == typeof t ? t : t + "";
              })(i)) in n
                ? Object.defineProperty(n, i, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                  })
                : (n[i] = a));
          })
        : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
          : P(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  function _(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  var I = s.memo(function (e) {
    var t,
      r,
      n,
      i,
      a,
      o,
      l,
      u,
      c,
      f,
      d,
      v,
      y,
      g,
      m,
      b,
      x,
      w,
      O,
      A,
      P,
      I,
      C,
      D,
      T,
      z,
      N,
      L = (0, S.j)(),
      R =
        (function (e) {
          if (Array.isArray(e)) return e;
        })((P = s.useState(() => ({ dismissed: !1, dismissedAtCoordinate: { x: 0, y: 0 } })))) ||
        (function (e) {
          var t = null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
          if (null != t) {
            var r,
              n,
              i,
              a,
              o = [],
              l = !0,
              u = !1;
            try {
              ((i = (t = t.call(e)).next), !1);
              for (; !(l = (r = i.call(t)).done) && (o.push(r.value), 2 !== o.length); l = !0);
            } catch (e) {
              ((u = !0), (n = e));
            } finally {
              try {
                if (!l && null != t.return && ((a = t.return()), Object(a) !== a)) return;
              } finally {
                if (u) throw n;
              }
            }
            return o;
          }
        })(P) ||
        (function (e) {
          if (e) {
            if ("string" == typeof e) return _(e, 2);
            var t = {}.toString.call(e).slice(8, -1);
            return (
              "Object" === t && e.constructor && (t = e.constructor.name),
              "Map" === t || "Set" === t
                ? Array.from(e)
                : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                  ? _(e, 2)
                  : void 0
            );
          }
        })(P) ||
        (function () {
          throw TypeError(
            "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
          );
        })(),
      U = R[0],
      $ = R[1];
    (s.useEffect(() => {
      var t = (t) => {
        if ("Escape" === t.key) {
          var r, n, i, a;
          $({
            dismissed: !0,
            dismissedAtCoordinate: {
              x: null != (r = null == (n = e.coordinate) ? void 0 : n.x) ? r : 0,
              y: null != (i = null == (a = e.coordinate) ? void 0 : a.y) ? i : 0,
            },
          });
        }
      };
      return (
        document.addEventListener("keydown", t),
        () => {
          document.removeEventListener("keydown", t);
        }
      );
    }, [null == (I = e.coordinate) ? void 0 : I.x, null == (C = e.coordinate) ? void 0 : C.y]),
      U.dismissed &&
        ((null != (D = null == (T = e.coordinate) ? void 0 : T.x) ? D : 0) !==
          U.dismissedAtCoordinate.x ||
          (null != (z = null == (N = e.coordinate) ? void 0 : N.y) ? z : 0) !==
            U.dismissedAtCoordinate.y) &&
        $(k(k({}, U), {}, { dismissed: !1 })));
    var F =
        ((v = (t = {
          allowEscapeViewBox: e.allowEscapeViewBox,
          coordinate: e.coordinate,
          offsetLeft: "number" == typeof e.offset ? e.offset : e.offset.x,
          offsetTop: "number" == typeof e.offset ? e.offset : e.offset.y,
          position: e.position,
          reverseDirection: e.reverseDirection,
          tooltipBox: e.lastBoundingBox,
          useTranslate3d: e.useTranslate3d,
          viewBox: e.viewBox,
        }).allowEscapeViewBox),
        (y = t.coordinate),
        (g = t.offsetTop),
        (m = t.offsetLeft),
        (b = t.position),
        (x = t.reverseDirection),
        (w = t.tooltipBox),
        (O = t.useTranslate3d),
        (A = t.viewBox),
        w && w.height > 0 && w.width > 0 && y
          ? ((n = (r = {
              translateX: (f = M({
                allowEscapeViewBox: v,
                coordinate: y,
                key: "x",
                offset: m,
                position: b,
                reverseDirection: x,
                tooltipDimension: w.width,
                viewBox: A,
                viewBoxDimension: A.width,
              })),
              translateY: (d = M({
                allowEscapeViewBox: v,
                coordinate: y,
                key: "y",
                offset: g,
                position: b,
                reverseDirection: x,
                tooltipDimension: w.height,
                viewBox: A,
                viewBoxDimension: A.height,
              })),
              useTranslate3d: O,
            }).translateX),
            (i = r.translateY),
            (c = {
              transform: r.useTranslate3d
                ? "translate3d(".concat(n, "px, ").concat(i, "px, 0)")
                : "translate(".concat(n, "px, ").concat(i, "px)"),
            }))
          : (c = E),
        {
          cssProperties: c,
          cssClasses:
            ((o = (a = { translateX: f, translateY: d, coordinate: y }).coordinate),
            (l = a.translateX),
            (u = a.translateY),
            (0, h.$)(j, {
              ["".concat(j, "-right")]: (0, p.Et)(l) && o && (0, p.Et)(o.x) && l >= o.x,
              ["".concat(j, "-left")]: (0, p.Et)(l) && o && (0, p.Et)(o.x) && l < o.x,
              ["".concat(j, "-bottom")]: (0, p.Et)(u) && o && (0, p.Et)(o.y) && u >= o.y,
              ["".concat(j, "-top")]: (0, p.Et)(u) && o && (0, p.Et)(o.y) && u < o.y,
            })),
        }),
      B = F.cssClasses,
      H = F.cssProperties,
      G = e.hasPortalFromProps
        ? {}
        : k(
            k(
              {
                transition: (function (e) {
                  if (
                    (!e.prefersReducedMotion || "auto" !== e.isAnimationActive) &&
                    e.isAnimationActive &&
                    e.active
                  ) {
                    var t = "string" == typeof e.animationEasing ? e.animationEasing : "ease";
                    return "transform ".concat(e.animationDuration, "ms ").concat(t);
                  }
                })({
                  prefersReducedMotion: L,
                  isAnimationActive: e.isAnimationActive,
                  active: e.active,
                  animationDuration: e.animationDuration,
                  animationEasing: e.animationEasing,
                }),
              },
              H,
            ),
            {},
            { pointerEvents: "none", position: "absolute", top: 0, left: 0 },
          ),
      Z = k(
        k({}, G),
        {},
        { visibility: !U.dismissed && e.active && e.hasPayload ? "visible" : "hidden" },
        e.wrapperStyle,
      );
    return s.createElement(
      "div",
      {
        xmlns: "http://www.w3.org/1999/xhtml",
        tabIndex: -1,
        className: B,
        style: Z,
        ref: e.innerRef,
      },
      e.children,
    );
  });
  function C(e) {
    return e;
  }
  var D = r(9101),
    T = r(24927);
  function z(e) {
    return null == e || ("object" != typeof e && "function" != typeof e);
  }
  var N = r(49986),
    L = r(78437),
    R = r(24662),
    U = r(87789);
  function $(e, t, r, n = new Map(), i) {
    let a = i?.(e, t, r, n);
    if (void 0 !== a) return a;
    if (z(e)) return e;
    if (n.has(e)) return n.get(e);
    if (Array.isArray(e)) {
      let t = Array(e.length);
      n.set(e, t);
      for (let a = 0; a < e.length; a++) t[a] = $(e[a], a, r, n, i);
      return (
        Object.hasOwn(e, "index") && (t.index = e.index),
        Object.hasOwn(e, "input") && (t.input = e.input),
        t
      );
    }
    if (e instanceof Date) return new Date(e.getTime());
    if (e instanceof RegExp) {
      let t = new RegExp(e.source, e.flags);
      return ((t.lastIndex = e.lastIndex), t);
    }
    if (e instanceof Map) {
      let t = new Map();
      for (let [a, o] of (n.set(e, t), e)) t.set(a, $(o, a, r, n, i));
      return t;
    }
    if (e instanceof Set) {
      let t = new Set();
      for (let a of (n.set(e, t), e)) t.add($(a, void 0, r, n, i));
      return t;
    }
    if ((0, U.P)(e)) return e.subarray();
    if (ArrayBuffer.isView(e) && !(e instanceof DataView)) {
      let t = new (Object.getPrototypeOf(e).constructor)(e.length);
      n.set(e, t);
      for (let a = 0; a < e.length; a++) t[a] = $(e[a], a, r, n, i);
      return t;
    }
    if (
      e instanceof ArrayBuffer ||
      ("u" > typeof SharedArrayBuffer && e instanceof SharedArrayBuffer)
    )
      return e.slice(0);
    if (e instanceof DataView) {
      let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
      return (n.set(e, t), F(t, e, r, n, i), t);
    }
    if ("u" > typeof File && e instanceof File) {
      let t = new File([e], e.name, { type: e.type });
      return (n.set(e, t), F(t, e, r, n, i), t);
    }
    if ("u" > typeof Blob && e instanceof Blob) {
      let t = new Blob([e], { type: e.type });
      return (n.set(e, t), F(t, e, r, n, i), t);
    }
    if (e instanceof Error) {
      let t = structuredClone(e);
      return (
        n.set(e, t),
        (t.message = e.message),
        (t.name = e.name),
        (t.stack = e.stack),
        (t.cause = e.cause),
        (t.constructor = e.constructor),
        F(t, e, r, n, i),
        t
      );
    }
    if (e instanceof Boolean) {
      let t = new Boolean(e.valueOf());
      return (n.set(e, t), F(t, e, r, n, i), t);
    }
    if (e instanceof Number) {
      let t = new Number(e.valueOf());
      return (n.set(e, t), F(t, e, r, n, i), t);
    }
    if (e instanceof String) {
      let t = new String(e.valueOf());
      return (n.set(e, t), F(t, e, r, n, i), t);
    }
    if (
      "object" == typeof e &&
      (function (e) {
        switch ((0, L.b)(e)) {
          case R.R_:
          case R.Uw:
          case R.cT:
          case R.iq:
          case R.$V:
          case R.vC:
          case R.ri:
          case R.ML:
          case R.XZ:
          case R.i1:
          case R._u:
          case R.pj:
          case R.kj:
          case R.GX:
          case R.Av:
          case R.NA:
          case R.OG:
          case R.VP:
          case R.Qb:
          case R.q:
          case R.x6:
          case R.ZR:
            return !0;
          default:
            return !1;
        }
      })(e)
    ) {
      let t = Object.create(Object.getPrototypeOf(e));
      return (n.set(e, t), F(t, e, r, n, i), t);
    }
    return e;
  }
  function F(e, t, r = e, n, i) {
    let a = [...Object.keys(t), ...(0, N.O)(t)];
    for (let o = 0; o < a.length; o++) {
      let l = a[o],
        u = Object.getOwnPropertyDescriptor(e, l);
      (null == u || u.writable) && (e[l] = $(t[l], l, r, n, i));
    }
  }
  var B = r(53501),
    H = r(87517);
  function G(e, t, r, n, i = !1) {
    if (t === e) return !0;
    switch (typeof t) {
      case "object":
        return (function (e, t, r, n, i = !1) {
          if (null == t) return !0;
          if (Array.isArray(t)) return Z(e, t, r, n);
          if (t instanceof Map) {
            var a,
              o,
              l,
              u,
              c = e,
              s = t,
              f = r,
              d = n;
            if (0 === s.size) return !0;
            if (!(c instanceof Map)) return !1;
            for (let [e, t] of s.entries()) if (!1 === f(c.get(e), t, e, c, s, d)) return !1;
            return !0;
          }
          if (t instanceof Set) {
            return (
              (a = e),
              (o = t),
              (l = r),
              (u = n),
              0 === o.size || (a instanceof Set && Z([...a], [...o], l, u))
            );
          }
          let h = Object.keys(t);
          if (null == e) return i && 0 === h.length;
          if (i) z(e) && (e = Object(e));
          else {
            let t = (0, L.b)(e);
            if ("[object Object]" !== t && "[object Arguments]" !== t) return !1;
          }
          if (0 === h.length) return !0;
          if (n?.has(t)) return n.get(t) === e;
          n?.set(t, e);
          try {
            for (let i = 0; i < h.length; i++) {
              let a = h[i];
              if (
                !(a in e) ||
                (void 0 === t[a] && void 0 !== e[a]) ||
                (null === t[a] && null !== e[a]) ||
                !r(e[a], t[a], a, e, t, n)
              )
                return !1;
            }
            return !0;
          } finally {
            n?.delete(t);
          }
        })(e, t, r, n, i);
      case "function":
        if (Object.keys(t).length > 0) return G(e, { ...t }, r, n, i);
        return (0, B.eq)(e, t);
      default:
        if (!(0, H.G)(e)) return (0, B.eq)(e, t);
        if (i) {
          if ("string" == typeof t) return "" === t;
          return !0;
        }
        return (0, B.eq)(e, t);
    }
  }
  function Z(e, t, r, n) {
    if (0 === t.length) return !0;
    if (!Array.isArray(e)) return !1;
    let i = new Set();
    for (let a = 0; a < t.length; a++) {
      let o = t[a],
        l = !1;
      for (let u = 0; u < e.length; u++) {
        if (i.has(u)) continue;
        let c = e[u],
          s = !1;
        if ((r(c, o, a, e, t, n) && (s = !0), s)) {
          (i.add(u), (l = !0));
          break;
        }
      }
      if (!l) return !1;
    }
    return !0;
  }
  function W(e, t) {
    return (function e(t, r, n) {
      return "function" != typeof n
        ? e(t, r, () => void 0)
        : G(
            t,
            r,
            function e(t, r, i, a, o, l) {
              let u = n(t, r, i, a, o, l);
              return void 0 !== u ? !!u : G(t, r, e, l, !1);
            },
            new Map(),
            !0,
          );
    })(e, t, () => void 0);
  }
  var K = r(62381),
    V = r(2734),
    q = r(52227),
    Y = r(73729);
  function X(e) {
    return 0 === e ? 0 : e;
  }
  function J(e, t = C) {
    var r;
    return (0, D.X)(e)
      ? (function (e, t) {
          let r = new Map();
          for (let n = 0; n < e.length; n++) {
            let i = e[n],
              a = t(i, n, e);
            r.has(a) || r.set(a, i);
          }
          return Array.from(r.values());
        })(
          Array.from(e),
          ((r = (function (e) {
            var t, r;
            if (null == e) return C;
            switch (typeof e) {
              case "function":
                return e;
              case "object":
                if (Array.isArray(e) && 2 === e.length)
                  return (function (e, t) {
                    var r, n, i;
                    switch (typeof e) {
                      case "object":
                        Object.is(e?.valueOf(), -0) && (e = "-0");
                        break;
                      case "number":
                        e = (0, K.f)(e);
                    }
                    return (
                      (n = r = t),
                      (i = (e, t, n, i) => {
                        let a;
                        if (void 0 !== a) return a;
                        if ("object" == typeof r) {
                          if (
                            "[object Object]" === (0, L.b)(r) &&
                            "function" != typeof r.constructor
                          ) {
                            let e = {};
                            return (i.set(r, e), F(e, r, n, i), e);
                          }
                          switch (Object.prototype.toString.call(r)) {
                            case R.kj:
                            case R.OG:
                            case R.$V: {
                              let e = new r.constructor(r?.valueOf());
                              return (F(e, r), e);
                            }
                            case R.R_: {
                              let e = {};
                              return (
                                F(e, r),
                                (e.length = r.length),
                                (e[Symbol.iterator] = r[Symbol.iterator]),
                                e
                              );
                            }
                            default:
                              return;
                          }
                        }
                      }),
                      (t = $(n, void 0, n, new Map(), i)),
                      function (r) {
                        let n = (0, T.J)(r, e);
                        return void 0 === n
                          ? (function (e, t) {
                              let r;
                              if (
                                0 ===
                                (r = Array.isArray(t)
                                  ? t
                                  : "string" == typeof t && (0, V.A)(t) && !(t in Object(e))
                                    ? (0, q.b)(t)
                                    : [t]).length
                              )
                                return !1;
                              let n = e;
                              for (let e = 0; e < r.length; e++) {
                                var i;
                                let t = (0, K.f)(r[e]);
                                if (
                                  (null == n || !Object.hasOwn(n, t)) &&
                                  !(
                                    (Array.isArray(n) ||
                                      (null !== (i = n) &&
                                        "object" == typeof i &&
                                        "[object Arguments]" === (0, L.b)(i))) &&
                                    (0, Y.n)(t) &&
                                    Number(t) < n.length
                                  )
                                )
                                  return !1;
                                n = n[t];
                              }
                              return !0;
                            })(r, e)
                          : void 0 === t
                            ? void 0 === n
                            : W(n, t);
                      }
                    );
                  })(e[0], e[1]);
                return ((t = $((r = t = e), void 0, r, new Map(), void 0)), (e) => W(e, t));
              default:
                return function (t) {
                  return (0, T.J)(t, e);
                };
            }
          })(t)),
          function (...e) {
            return r.apply(this, e.slice(0, 1));
          }),
        ).map(X)
      : [];
  }
  var Q = r(65372),
    ee = r(12614);
  function et(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  function er(e, t) {
    return (
      Math.abs(e.height - t.height) > 1 ||
      Math.abs(e.left - t.left) > 1 ||
      Math.abs(e.top - t.top) > 1 ||
      Math.abs(e.width - t.width) > 1
    );
  }
  function en(e) {
    var t = e.getBoundingClientRect();
    return { height: t.height, left: t.left, top: t.top, width: t.width };
  }
  var ei = r(18387),
    ea = r(58322),
    eo = r(55359),
    el = ["x", "y", "top", "left", "width", "height", "className"];
  function eu() {
    return (eu = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  function ec(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var n = Object.getOwnPropertySymbols(e);
      (t &&
        (n = n.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        r.push.apply(r, n));
    }
    return r;
  }
  var es = (e) => {
      var t = e.x,
        r = void 0 === t ? 0 : t,
        n = e.y,
        i = void 0 === n ? 0 : n,
        a = e.top,
        o = void 0 === a ? 0 : a,
        l = e.left,
        u = void 0 === l ? 0 : l,
        c = e.width,
        f = void 0 === c ? 0 : c,
        d = e.height,
        v = void 0 === d ? 0 : d,
        y = e.className,
        g = (function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? ec(Object(r), !0).forEach(function (t) {
                  var n, i, a;
                  ((n = e),
                    (i = t),
                    (a = r[t]),
                    (i = (function (e) {
                      var t = (function (e, t) {
                        if ("object" != typeof e || !e) return e;
                        var r = e[Symbol.toPrimitive];
                        if (void 0 !== r) {
                          var n = r.call(e, t || "default");
                          if ("object" != typeof n) return n;
                          throw TypeError("@@toPrimitive must return a primitive value.");
                        }
                        return ("string" === t ? String : Number)(e);
                      })(e, "string");
                      return "symbol" == typeof t ? t : t + "";
                    })(i)) in n
                      ? Object.defineProperty(n, i, {
                          value: a,
                          enumerable: !0,
                          configurable: !0,
                          writable: !0,
                        })
                      : (n[i] = a));
                })
              : Object.getOwnPropertyDescriptors
                ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
                : ec(Object(r)).forEach(function (t) {
                    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
                  });
          }
          return e;
        })(
          { x: r, y: i, top: o, left: u, width: f, height: v },
          (function (e, t) {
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
                ((r = a[n]),
                  -1 === t.indexOf(r) && {}.propertyIsEnumerable.call(e, r) && (i[r] = e[r]));
            }
            return i;
          })(e, el),
        );
      return (0, p.Et)(r) &&
        (0, p.Et)(i) &&
        (0, p.Et)(f) &&
        (0, p.Et)(v) &&
        (0, p.Et)(o) &&
        (0, p.Et)(u)
        ? s.createElement(
            "path",
            eu({}, (0, eo.a)(g), {
              className: (0, h.$)("recharts-cross", y),
              d: "M"
                .concat(r, ",")
                .concat(o, "v")
                .concat(v, "M")
                .concat(u, ",")
                .concat(i, "h")
                .concat(f),
            }),
          )
        : null;
    },
    ef = r(12161),
    ed = r(21739);
  function eh(e) {
    var t = e.cx,
      r = e.cy,
      n = e.radius,
      i = e.startAngle,
      a = e.endAngle;
    return {
      points: [(0, ed.IZ)(t, r, n, i), (0, ed.IZ)(t, r, n, a)],
      cx: t,
      cy: r,
      radius: n,
      startAngle: i,
      endAngle: a,
    };
  }
  var ep = r(43527),
    ev = r(75726);
  function ey() {
    return (ey = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  function eg(e, t) {
    return (
      t || (t = e.slice(0)),
      Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }))
    );
  }
  var em = (e) => {
      var t = e.cx,
        r = e.cy,
        n = e.radius,
        i = e.angle,
        a = e.sign,
        o = e.isExternal,
        l = e.cornerRadius,
        u = e.cornerIsExternal,
        c = l * (o ? 1 : -1) + n,
        s = Math.asin(l / c) / ed.Kg,
        f = u ? i : i + a * s,
        d = (0, ed.IZ)(t, r, c, f);
      return {
        center: d,
        circleTangency: (0, ed.IZ)(t, r, n, f),
        lineTangency: (0, ed.IZ)(t, r, c * Math.cos(s * ed.Kg), u ? i - a * s : i),
        theta: s,
      };
    },
    eb = (e) => {
      var t = e.cx,
        r = e.cy,
        o = e.innerRadius,
        l = e.outerRadius,
        u = e.startAngle,
        c = e.endAngle,
        s = (0, p.sA)(c - u) * Math.min(Math.abs(c - u), 359.999),
        f = u + s,
        d = (0, ed.IZ)(t, r, l, u),
        h = (0, ed.IZ)(t, r, l, f),
        v = (0, ev.Y)(
          n || (n = eg(["M ", ",", "\n    A ", ",", ",0,\n    ", ",", ",\n    ", ",", "\n  "])),
          d.x,
          d.y,
          l,
          l,
          +(Math.abs(s) > 180),
          +(u > f),
          h.x,
          h.y,
        );
      if (o > 0) {
        var y = (0, ed.IZ)(t, r, o, u),
          g = (0, ed.IZ)(t, r, o, f);
        v += (0, ev.Y)(
          i ||
            (i = eg([
              "L ",
              ",",
              "\n            A ",
              ",",
              ",0,\n            ",
              ",",
              ",\n            ",
              ",",
              " Z",
            ])),
          g.x,
          g.y,
          o,
          o,
          +(Math.abs(s) > 180),
          +(u <= f),
          y.x,
          y.y,
        );
      } else v += (0, ev.Y)(a || (a = eg(["L ", ",", " Z"])), t, r);
      return v;
    },
    ex = {
      cx: 0,
      cy: 0,
      innerRadius: 0,
      outerRadius: 0,
      startAngle: 0,
      endAngle: 0,
      cornerRadius: 0,
      forceCornerRadius: !1,
      cornerIsExternal: !1,
    },
    ew = (e) => {
      var t,
        r = (0, ep.e)(e, ex),
        n = r.cx,
        i = r.cy,
        a = r.innerRadius,
        f = r.outerRadius,
        d = r.cornerRadius,
        v = r.forceCornerRadius,
        y = r.cornerIsExternal,
        g = r.startAngle,
        m = r.endAngle,
        b = r.className;
      if (f < a || g === m) return null;
      var x = (0, h.$)("recharts-sector", b),
        w = f - a,
        O = (0, p.F4)(d, w, 0, !0);
      return (
        (t =
          O > 0 && 360 > Math.abs(g - m)
            ? ((e) => {
                var t = e.cx,
                  r = e.cy,
                  n = e.innerRadius,
                  i = e.outerRadius,
                  a = e.cornerRadius,
                  s = e.forceCornerRadius,
                  f = e.cornerIsExternal,
                  d = e.startAngle,
                  h = e.endAngle,
                  v = (0, p.sA)(h - d),
                  y = em({
                    cx: t,
                    cy: r,
                    radius: i,
                    angle: d,
                    sign: v,
                    cornerRadius: a,
                    cornerIsExternal: f,
                  }),
                  g = y.circleTangency,
                  m = y.lineTangency,
                  b = y.theta,
                  x = em({
                    cx: t,
                    cy: r,
                    radius: i,
                    angle: h,
                    sign: -v,
                    cornerRadius: a,
                    cornerIsExternal: f,
                  }),
                  w = x.circleTangency,
                  O = x.lineTangency,
                  A = x.theta,
                  j = f ? Math.abs(d - h) : Math.abs(d - h) - b - A;
                if (j < 0)
                  return s
                    ? (0, ev.Y)(
                        o ||
                          (o = eg([
                            "M ",
                            ",",
                            "\n        a",
                            ",",
                            ",0,0,1,",
                            ",0\n        a",
                            ",",
                            ",0,0,1,",
                            ",0\n      ",
                          ])),
                        m.x,
                        m.y,
                        a,
                        a,
                        2 * a,
                        a,
                        a,
                        -(2 * a),
                      )
                    : eb({
                        cx: t,
                        cy: r,
                        innerRadius: n,
                        outerRadius: i,
                        startAngle: d,
                        endAngle: h,
                      });
                var E = (0, ev.Y)(
                  l ||
                    (l = eg([
                      "M ",
                      ",",
                      "\n    A",
                      ",",
                      ",0,0,",
                      ",",
                      ",",
                      "\n    A",
                      ",",
                      ",0,",
                      ",",
                      ",",
                      ",",
                      "\n    A",
                      ",",
                      ",0,0,",
                      ",",
                      ",",
                      "\n  ",
                    ])),
                  m.x,
                  m.y,
                  a,
                  a,
                  +(v < 0),
                  g.x,
                  g.y,
                  i,
                  i,
                  +(j > 180),
                  +(v < 0),
                  w.x,
                  w.y,
                  a,
                  a,
                  +(v < 0),
                  O.x,
                  O.y,
                );
                if (n > 0) {
                  var M = em({
                      cx: t,
                      cy: r,
                      radius: n,
                      angle: d,
                      sign: v,
                      isExternal: !0,
                      cornerRadius: a,
                      cornerIsExternal: f,
                    }),
                    S = M.circleTangency,
                    P = M.lineTangency,
                    k = M.theta,
                    _ = em({
                      cx: t,
                      cy: r,
                      radius: n,
                      angle: h,
                      sign: -v,
                      isExternal: !0,
                      cornerRadius: a,
                      cornerIsExternal: f,
                    }),
                    I = _.circleTangency,
                    C = _.lineTangency,
                    D = _.theta,
                    T = f ? Math.abs(d - h) : Math.abs(d - h) - k - D;
                  if (T < 0 && 0 === a) return "".concat(E, "L").concat(t, ",").concat(r, "Z");
                  E += (0, ev.Y)(
                    u ||
                      (u = eg([
                        "L",
                        ",",
                        "\n      A",
                        ",",
                        ",0,0,",
                        ",",
                        ",",
                        "\n      A",
                        ",",
                        ",0,",
                        ",",
                        ",",
                        ",",
                        "\n      A",
                        ",",
                        ",0,0,",
                        ",",
                        ",",
                        "Z",
                      ])),
                    C.x,
                    C.y,
                    a,
                    a,
                    +(v < 0),
                    I.x,
                    I.y,
                    n,
                    n,
                    +(T > 180),
                    +(v > 0),
                    S.x,
                    S.y,
                    a,
                    a,
                    +(v < 0),
                    P.x,
                    P.y,
                  );
                } else E += (0, ev.Y)(c || (c = eg(["L", ",", "Z"])), t, r);
                return E;
              })({
                cx: n,
                cy: i,
                innerRadius: a,
                outerRadius: f,
                cornerRadius: Math.min(O, w / 2),
                forceCornerRadius: v,
                cornerIsExternal: y,
                startAngle: g,
                endAngle: m,
              })
            : eb({ cx: n, cy: i, innerRadius: a, outerRadius: f, startAngle: g, endAngle: m })),
        s.createElement("path", ey({}, (0, eo.a)(r), { className: x, d: t }))
      );
    },
    eO = r(10365),
    eA = r(39168),
    ej = r(73252),
    eE = r(541);
  function eM(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var n = Object.getOwnPropertySymbols(e);
      (t &&
        (n = n.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        r.push.apply(r, n));
    }
    return r;
  }
  function eS(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? eM(Object(r), !0).forEach(function (t) {
            var n, i, a;
            ((n = e),
              (i = t),
              (a = r[t]),
              (i = (function (e) {
                var t = (function (e, t) {
                  if ("object" != typeof e || !e) return e;
                  var r = e[Symbol.toPrimitive];
                  if (void 0 !== r) {
                    var n = r.call(e, t || "default");
                    if ("object" != typeof n) return n;
                    throw TypeError("@@toPrimitive must return a primitive value.");
                  }
                  return ("string" === t ? String : Number)(e);
                })(e, "string");
                return "symbol" == typeof t ? t : t + "";
              })(i)) in n
                ? Object.defineProperty(n, i, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                  })
                : (n[i] = a));
          })
        : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
          : eM(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  var eP = r(64289),
    ek = r(23651),
    e_ = r(10483),
    eI = r(51531);
  function eC() {
    return (eC = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  function eD(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var n = Object.getOwnPropertySymbols(e);
      (t &&
        (n = n.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        r.push.apply(r, n));
    }
    return r;
  }
  function eT(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? eD(Object(r), !0).forEach(function (t) {
            var n, i, a;
            ((n = e),
              (i = t),
              (a = r[t]),
              (i = (function (e) {
                var t = (function (e, t) {
                  if ("object" != typeof e || !e) return e;
                  var r = e[Symbol.toPrimitive];
                  if (void 0 !== r) {
                    var n = r.call(e, t || "default");
                    if ("object" != typeof n) return n;
                    throw TypeError("@@toPrimitive must return a primitive value.");
                  }
                  return ("string" === t ? String : Number)(e);
                })(e, "string");
                return "symbol" == typeof t ? t : t + "";
              })(i)) in n
                ? Object.defineProperty(n, i, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                  })
                : (n[i] = a));
          })
        : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
          : eD(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  function ez(e) {
    var t = e.cursor,
      r = e.cursorComp,
      n = e.cursorProps;
    return (0, s.isValidElement)(t) ? (0, s.cloneElement)(t, n) : (0, s.createElement)(r, n);
  }
  function eN(e) {
    var t,
      r,
      n,
      i,
      a,
      o = e.coordinate,
      l = e.payload,
      u = e.index,
      c = e.offset,
      f = e.tooltipAxisBandSize,
      d = e.layout,
      p = e.cursor,
      v = e.tooltipEventType,
      y = e.chartName;
    if (!p || !o || ("ScatterChart" !== y && "axis" !== v)) return null;
    if ("ScatterChart" === y) ((n = o), (i = es), (a = eI.I.cursorLine));
    else if ("BarChart" === y)
      ((t = f / 2),
        (n = {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === d ? o.x - t : c.left + 0.5,
          y: "horizontal" === d ? c.top + 0.5 : o.y - t,
          width: "horizontal" === d ? f : c.width - 1,
          height: "horizontal" === d ? c.height - 1 : f,
        }),
        (i = ef.M),
        (a = eI.I.cursorRectangle));
    else if ("radial" === d && (0, ei.TT)(o)) {
      var g = eh(o),
        m = g.cx,
        b = g.cy,
        x = g.radius;
      ((n = {
        cx: m,
        cy: b,
        startAngle: g.startAngle,
        endAngle: g.endAngle,
        innerRadius: x,
        outerRadius: x,
      }),
        (i = ew),
        (a = eI.I.cursorLine));
    } else
      ((n = {
        points: (function (e, t, r) {
          if ("horizontal" === e)
            return [
              { x: t.x, y: r.top },
              { x: t.x, y: r.top + r.height },
            ];
          if ("vertical" === e)
            return [
              { x: r.left, y: t.y },
              { x: r.left + r.width, y: t.y },
            ];
          if ((0, ei.TT)(t)) {
            if ("centric" === e) {
              var n = t.cx,
                i = t.cy,
                a = t.innerRadius,
                o = t.outerRadius,
                l = t.angle,
                u = (0, ed.IZ)(n, i, a, l),
                c = (0, ed.IZ)(n, i, o, l);
              return [
                { x: u.x, y: u.y },
                { x: c.x, y: c.y },
              ];
            }
            return eh(t);
          }
        })(d, o, c),
      }),
        (i = ea.Ip),
        (a = eI.I.cursorLine));
    var w = "object" == typeof p && "className" in p ? p.className : void 0,
      O = eT(
        eT(eT(eT({ stroke: "#ccc", pointerEvents: "none" }, c), n), (0, ek.ic)(p)),
        {},
        { payload: l, payloadIndex: u, className: (0, h.$)("recharts-tooltip-cursor", w) },
      );
    return s.createElement(
      e_.g,
      { zIndex: null != (r = e.zIndex) ? r : a },
      s.createElement(ez, { cursor: p, cursorComp: i, cursorProps: O }),
    );
  }
  function eL(e) {
    var t,
      r,
      n,
      i =
        ((t = (0, eO.G)(ej.Dn)),
        (r = (0, eO.G)(eE.R4)),
        (n = (0, eO.G)(eE.fl)),
        t && n ? (0, eA.Hj)(eS(eS({}, t), {}, { scale: n }), r) : (0, eA.Hj)(void 0, r)),
      a = (0, Q.W7)(),
      o = (0, Q.WX)(),
      l = (0, eP.fW)();
    return null == i || null == a || null == o || null == l
      ? null
      : s.createElement(
          eN,
          eC({}, e, { offset: a, layout: o, tooltipAxisBandSize: i, chartName: l }),
        );
  }
  var eR = r(35885),
    eU = r(74624),
    e$ = r(37417),
    eF = r(21433);
  function eB(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var n = Object.getOwnPropertySymbols(e);
      (t &&
        (n = n.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        r.push.apply(r, n));
    }
    return r;
  }
  function eH(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? eB(Object(r), !0).forEach(function (t) {
            var n, i, a;
            ((n = e),
              (i = t),
              (a = r[t]),
              (i = (function (e) {
                var t = (function (e, t) {
                  if ("object" != typeof e || !e) return e;
                  var r = e[Symbol.toPrimitive];
                  if (void 0 !== r) {
                    var n = r.call(e, t || "default");
                    if ("object" != typeof n) return n;
                    throw TypeError("@@toPrimitive must return a primitive value.");
                  }
                  return ("string" === t ? String : Number)(e);
                })(e, "string");
                return "symbol" == typeof t ? t : t + "";
              })(i)) in n
                ? Object.defineProperty(n, i, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                  })
                : (n[i] = a));
          })
        : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
          : eB(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  function eG(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  function eZ(e) {
    return e.dataKey;
  }
  var eW = [],
    eK = {
      allowEscapeViewBox: { x: !1, y: !1 },
      animationDuration: 400,
      animationEasing: "ease",
      axisId: 0,
      contentStyle: {},
      cursor: !0,
      filterNull: !0,
      includeHidden: !1,
      isAnimationActive: "auto",
      itemSorter: "name",
      itemStyle: {},
      labelStyle: {},
      offset: 10,
      reverseDirection: { x: !1, y: !1 },
      separator: " : ",
      trigger: "hover",
      useTranslate3d: !1,
      wrapperStyle: {},
    };
  function eV(e) {
    var t,
      r,
      n,
      i,
      a = (0, ep.e)(e, eK),
      o = a.active,
      l = a.allowEscapeViewBox,
      u = a.animationDuration,
      c = a.animationEasing,
      d = a.content,
      h = a.filterNull,
      p = a.isAnimationActive,
      v = a.offset,
      y = a.payloadUniqBy,
      g = a.position,
      m = a.reverseDirection,
      b = a.useTranslate3d,
      x = a.wrapperStyle,
      w = a.cursor,
      O = a.shared,
      j = a.trigger,
      E = a.defaultIndex,
      M = a.portal,
      S = a.axisId,
      P = (0, eO.j)(),
      k = "number" == typeof E ? String(E) : E;
    (0, s.useEffect)(() => {
      P((0, eU.UF)({ shared: O, trigger: j, axisId: S, active: o, defaultIndex: k }));
    }, [P, O, j, S, o, k]);
    var _ = (0, Q.sk)(),
      C = (0, ee.$)(),
      D = (0, eF.Td)(O),
      T = null != (n = (0, eO.G)((e) => (0, eP.yn)(e, D, j, k))) ? n : {},
      z = T.activeIndex,
      N = T.isActive,
      L = (0, eO.G)((e) => (0, eP.u9)(e, D, j, k)),
      R = (0, eO.G)((e) => (0, eP.BZ)(e, D, j, k)),
      U = (0, eO.G)((e) => (0, eP.dS)(e, D, j, k)),
      $ = (0, eR.X)(),
      F = null != (i = null != o ? o : N) && i,
      B =
        (function (e) {
          if (Array.isArray(e)) return e;
        })(
          (t = (function () {
            var e,
              t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
              r =
                (function (e) {
                  if (Array.isArray(e)) return e;
                })((e = (0, s.useState)({ height: 0, left: 0, top: 0, width: 0 }))) ||
                (function (e) {
                  var t =
                    null == e
                      ? null
                      : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
                  if (null != t) {
                    var r,
                      n,
                      i,
                      a,
                      o = [],
                      l = !0,
                      u = !1;
                    try {
                      ((i = (t = t.call(e)).next), !1);
                      for (
                        ;
                        !(l = (r = i.call(t)).done) && (o.push(r.value), 2 !== o.length);
                        l = !0
                      );
                    } catch (e) {
                      ((u = !0), (n = e));
                    } finally {
                      try {
                        if (!l && null != t.return && ((a = t.return()), Object(a) !== a)) return;
                      } finally {
                        if (u) throw n;
                      }
                    }
                    return o;
                  }
                })(e) ||
                (function (e) {
                  if (e) {
                    if ("string" == typeof e) return et(e, 2);
                    var t = {}.toString.call(e).slice(8, -1);
                    return (
                      "Object" === t && e.constructor && (t = e.constructor.name),
                      "Map" === t || "Set" === t
                        ? Array.from(e)
                        : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                          ? et(e, 2)
                          : void 0
                    );
                  }
                })(e) ||
                (function () {
                  throw TypeError(
                    "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                  );
                })(),
              n = r[0],
              i = r[1],
              a = (0, s.useRef)(null),
              o = (0, s.useRef)(n);
            o.current = n;
            var l = (0, s.useCallback)(
              (e) => {
                if (
                  (null != a.current && (a.current.disconnect(), (a.current = null)), null != e)
                ) {
                  var t = en(e);
                  if ((er(t, o.current) && i(t), "u" > typeof ResizeObserver)) {
                    var r = new ResizeObserver(() => {
                      var t = en(e);
                      er(t, o.current) && i(t);
                    });
                    (r.observe(e), (a.current = r));
                  }
                }
              },
              [...t],
            );
            return (
              (0, s.useEffect)(
                () => () => {
                  var e;
                  null == (e = a.current) || e.disconnect();
                },
                [],
              ),
              [n, l]
            );
          })([L, F])),
        ) ||
        (function (e) {
          var t = null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
          if (null != t) {
            var r,
              n,
              i,
              a,
              o = [],
              l = !0,
              u = !1;
            try {
              ((i = (t = t.call(e)).next), !1);
              for (; !(l = (r = i.call(t)).done) && (o.push(r.value), 2 !== o.length); l = !0);
            } catch (e) {
              ((u = !0), (n = e));
            } finally {
              try {
                if (!l && null != t.return && ((a = t.return()), Object(a) !== a)) return;
              } finally {
                if (u) throw n;
              }
            }
            return o;
          }
        })(t) ||
        (function (e) {
          if (e) {
            if ("string" == typeof e) return eG(e, 2);
            var t = {}.toString.call(e).slice(8, -1);
            return (
              "Object" === t && e.constructor && (t = e.constructor.name),
              "Map" === t || "Set" === t
                ? Array.from(e)
                : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                  ? eG(e, 2)
                  : void 0
            );
          }
        })(t) ||
        (function () {
          throw TypeError(
            "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
          );
        })(),
      H = B[0],
      G = B[1],
      Z = "axis" === D ? R : void 0;
    (0, e$.m7)(D, j, U, Z, z, F);
    var W = null != M ? M : $;
    if (null == W || null == _ || null == D) return null;
    var K = null != L ? L : eW;
    (F || (K = eW),
      h &&
        K.length &&
        ((r = K.filter((e) => null != e.value && (!0 !== e.hide || a.includeHidden))),
        (K = !0 === y ? J(r, eZ) : "function" == typeof y ? J(r, y) : r)));
    var V = K.length > 0,
      q = eH(
        eH({}, a),
        {},
        { payload: K, label: Z, active: F, activeIndex: z, coordinate: U, accessibilityLayer: C },
      ),
      Y = s.createElement(
        I,
        {
          allowEscapeViewBox: l,
          animationDuration: u,
          animationEasing: c,
          isAnimationActive: p,
          active: F,
          coordinate: U,
          hasPayload: V,
          offset: v,
          position: g,
          reverseDirection: m,
          useTranslate3d: b,
          viewBox: _,
          wrapperStyle: x,
          lastBoundingBox: H,
          innerRef: G,
          hasPortalFromProps: !!M,
        },
        s.isValidElement(d)
          ? s.cloneElement(d, q)
          : "function" == typeof d
            ? s.createElement(d, q)
            : s.createElement(A, q),
      );
    return s.createElement(
      s.Fragment,
      null,
      (0, f.createPortal)(Y, W),
      F &&
        s.createElement(eL, {
          cursor: w,
          tooltipEventType: D,
          coordinate: U,
          payload: K,
          index: z,
        }),
    );
  }
};
export default factory;
