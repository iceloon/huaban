// Webpack 21742
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { u: () => E, w: () => A });
  var n = r(29722),
    i = r(12115),
    a = r(92191),
    o = r(43077),
    l = "100%",
    u = "100%",
    c = { width: -1, height: -1 },
    s = (e, t, r) => {
      var n = r.width,
        i = void 0 === n ? l : n,
        o = r.height,
        c = void 0 === o ? u : o,
        s = r.aspect,
        f = r.maxHeight,
        d = (0, a._3)(i) ? e : Number(i),
        h = (0, a._3)(c) ? t : Number(c);
      return (
        s && s > 0 && (d ? (h = d / s) : h && (d = h * s), f && null != h && h > f && (h = f)),
        { calculatedWidth: d, calculatedHeight: h }
      );
    },
    f = { width: 0, height: 0, overflow: "visible" },
    d = { width: 0, overflowX: "visible" },
    h = { height: 0, overflowY: "visible" },
    p = {},
    v = r(99498),
    y = [
      "aspect",
      "initialDimension",
      "width",
      "height",
      "minWidth",
      "minHeight",
      "maxHeight",
      "children",
      "debounce",
      "id",
      "className",
      "onResize",
      "style",
    ];
  function g() {
    return (g = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  function m(e, t) {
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
  function b(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? m(Object(r), !0).forEach(function (t) {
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
          : m(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  function x(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  var w = (0, i.createContext)(c);
  function O(e) {
    var t = e.children,
      r = e.width,
      n = e.height,
      a = (0, i.useMemo)(() => ({ width: r, height: n }), [r, n]);
    return (0, v.F)(a.width) && (0, v.F)(a.height)
      ? i.createElement(w.Provider, { value: a }, t)
      : null;
  }
  var A = () => (0, i.useContext)(w),
    j = (0, i.forwardRef)((e, t) => {
      var r,
        l,
        u,
        v,
        m,
        w,
        A = e.aspect,
        j = e.initialDimension,
        E = void 0 === j ? c : j,
        M = e.width,
        S = e.height,
        P = e.minWidth,
        k = void 0 === P ? 0 : P,
        _ = e.minHeight,
        I = e.maxHeight,
        C = e.children,
        D = e.debounce,
        T = void 0 === D ? 0 : D,
        z = e.id,
        N = e.className,
        L = e.onResize,
        R = e.style,
        U = (function (e, t) {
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
        })(e, y),
        $ = (0, i.useRef)(null),
        F = (0, i.useRef)();
      ((F.current = L), (0, i.useImperativeHandle)(t, () => $.current));
      var B =
          (function (e) {
            if (Array.isArray(e)) return e;
          })((r = (0, i.useState)({ containerWidth: E.width, containerHeight: E.height }))) ||
          (function (e) {
            var t =
              null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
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
          })(r) ||
          (function (e) {
            if (e) {
              if ("string" == typeof e) return x(e, 2);
              var t = {}.toString.call(e).slice(8, -1);
              return (
                "Object" === t && e.constructor && (t = e.constructor.name),
                "Map" === t || "Set" === t
                  ? Array.from(e)
                  : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                    ? x(e, 2)
                    : void 0
              );
            }
          })(r) ||
          (function () {
            throw TypeError(
              "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          })(),
        H = B[0],
        G = B[1],
        Z = (0, i.useCallback)((e, t) => {
          G((r) => {
            var n = Math.round(e),
              i = Math.round(t);
            return r.containerWidth === n && r.containerHeight === i
              ? r
              : { containerWidth: n, containerHeight: i };
          });
        }, []);
      (0, i.useEffect)(() => {
        if (null == $.current || "u" < typeof ResizeObserver) return a.lQ;
        var e = (e) => {
          var t,
            r = e[0];
          if (null != r) {
            var n = r.contentRect,
              i = n.width,
              a = n.height;
            (Z(i, a), null == (t = F.current) || t.call(F, i, a));
          }
        };
        T > 0 &&
          (e = (function (e, t = 0, r = {}) {
            let { leading: n = !0, trailing: i = !0 } = r;
            return (function (e, t = 0, r = {}) {
              let n;
              "object" != typeof r && (r = {});
              let { leading: i = !1, trailing: a = !0, maxWait: o } = r,
                l = [, ,];
              (i && (l[0] = "leading"), a && (l[1] = "trailing"));
              let u = null,
                c = (function (e, t, { signal: r, edges: n } = {}) {
                  let i,
                    a = null,
                    o = null != n && n.includes("leading"),
                    l = null == n || n.includes("trailing"),
                    u = () => {
                      null !== a && (e.apply(i, a), (i = void 0), (a = null));
                    },
                    c = null,
                    s = () => {
                      (null != c && clearTimeout(c),
                        (c = setTimeout(() => {
                          ((c = null), l && u(), f());
                        }, t)));
                    },
                    f = () => {
                      (null !== c && (clearTimeout(c), (c = null)), (i = void 0), (a = null));
                    },
                    d = function (...e) {
                      if (r?.aborted) return;
                      ((i = this), (a = e));
                      let t = null == c;
                      (s(), o && t && u());
                    };
                  return (
                    (d.schedule = s),
                    (d.cancel = f),
                    (d.flush = () => {
                      u();
                    }),
                    r?.addEventListener("abort", f, { once: !0 }),
                    d
                  );
                })(
                  function (...t) {
                    ((n = e.apply(this, t)), (u = null));
                  },
                  t,
                  { edges: l },
                ),
                s = function (...t) {
                  return null != o && (null === u && (u = Date.now()), Date.now() - u >= o)
                    ? ((i || a) && (n = e.apply(this, t)),
                      (u = Date.now()),
                      c.cancel(),
                      c.schedule(),
                      n)
                    : (c.apply(this, t), n);
                };
              return ((s.cancel = c.cancel), (s.flush = () => (c.flush(), n)), s);
            })(e, t, { leading: n, maxWait: t, trailing: i });
          })(e, T, { trailing: !0, leading: !1 }));
        var t = new ResizeObserver(e),
          r = $.current.getBoundingClientRect();
        return (
          Z(r.width, r.height),
          t.observe($.current),
          () => {
            t.disconnect();
          }
        );
      }, [Z, T]);
      var W = H.containerWidth,
        K = H.containerHeight;
      (0, o.R)(!A || A > 0, "The aspect(%s) must be greater than zero.", A);
      var V = s(W, K, { width: M, height: S, aspect: A, maxHeight: I }),
        q = V.calculatedWidth,
        Y = V.calculatedHeight;
      return (
        (0, o.R)(
          W < 0 || K < 0 || (null != q && q > 0) || (null != Y && Y > 0),
          "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.",
          q,
          Y,
          M,
          S,
          k,
          _,
          A,
        ),
        i.createElement(
          "div",
          g(
            {
              id: z ? "".concat(z) : void 0,
              className: (0, n.$)("recharts-responsive-container", N),
              style: b(
                b({}, void 0 === R ? {} : R),
                {},
                { width: M, height: S, minWidth: k, minHeight: _, maxHeight: I },
              ),
              ref: $,
            },
            U,
          ),
          i.createElement(
            "div",
            {
              style:
                ((u = (l = { width: M, height: S }).width),
                (v = l.height),
                (m = (0, a._3)(u)),
                (w = (0, a._3)(v)),
                m && w ? f : m ? d : w ? h : p),
            },
            i.createElement(O, { width: q, height: Y }, C),
          ),
        )
      );
    }),
    E = (0, i.forwardRef)((e, t) => {
      var r,
        n,
        o,
        c,
        f,
        d,
        h = A();
      if ((0, v.F)(h.width) && (0, v.F)(h.height)) return e.children;
      var p =
          ((n = (r = { width: e.width, height: e.height, aspect: e.aspect }).width),
          (o = r.height),
          (c = r.aspect),
          (f = n),
          (d = o),
          void 0 === f && void 0 === d
            ? ((f = l), (d = u))
            : void 0 === f
              ? (f = c && c > 0 ? void 0 : l)
              : void 0 === d && (d = c && c > 0 ? void 0 : u),
          { width: f, height: d }),
        y = p.width,
        m = p.height,
        b = s(void 0, void 0, { width: y, height: m, aspect: e.aspect, maxHeight: e.maxHeight }),
        x = b.calculatedWidth,
        w = b.calculatedHeight;
      return (0, a.Et)(x) && (0, a.Et)(w)
        ? i.createElement(O, { width: x, height: w }, e.children)
        : i.createElement(j, g({}, e, { width: y, height: m, ref: t }));
    });
};
export default factory;
