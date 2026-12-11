// Webpack 12161
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { M: () => I });
  var n,
    i,
    a,
    o,
    l,
    u,
    c,
    s,
    f,
    d,
    h = r(12115),
    p = r(29722),
    v = r(43527),
    y = r(34268),
    g = r(92191),
    m = r(45992),
    b = r(55359),
    x = r(75726),
    w = ["radius"],
    O = ["radius"];
  function A(e, t) {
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
  function j(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? A(Object(r), !0).forEach(function (t) {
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
          : A(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  function E() {
    return (E = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  function M(e, t) {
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
  function S(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  function P(e, t) {
    return (
      t || (t = e.slice(0)),
      Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }))
    );
  }
  var k = (e, t, r, h, p) => {
      var v = (0, x.L)(r),
        y = (0, x.L)(h),
        g = Math.min(Math.abs(v) / 2, Math.abs(y) / 2),
        m = y >= 0 ? 1 : -1,
        b = v >= 0 ? 1 : -1,
        w = +((y >= 0 && v >= 0) || (y < 0 && v < 0));
      if (g > 0 && Array.isArray(p)) {
        for (var O = [0, 0, 0, 0], A = 0; A < 4; A++) {
          var j,
            E,
            M = null != (E = p[A]) ? E : 0;
          O[A] = M > g ? g : M;
        }
        ((j = (0, x.Y)(n || (n = P(["M", ",", ""])), e, t + m * O[0])),
          O[0] > 0 &&
            (j += (0, x.Y)(
              i || (i = P(["A ", ",", ",0,0,", ",", ",", ""])),
              O[0],
              O[0],
              w,
              e + b * O[0],
              t,
            )),
          (j += (0, x.Y)(a || (a = P(["L ", ",", ""])), e + r - b * O[1], t)),
          O[1] > 0 &&
            (j += (0, x.Y)(
              o || (o = P(["A ", ",", ",0,0,", ",\n        ", ",", ""])),
              O[1],
              O[1],
              w,
              e + r,
              t + m * O[1],
            )),
          (j += (0, x.Y)(l || (l = P(["L ", ",", ""])), e + r, t + h - m * O[2])),
          O[2] > 0 &&
            (j += (0, x.Y)(
              u || (u = P(["A ", ",", ",0,0,", ",\n        ", ",", ""])),
              O[2],
              O[2],
              w,
              e + r - b * O[2],
              t + h,
            )),
          (j += (0, x.Y)(c || (c = P(["L ", ",", ""])), e + b * O[3], t + h)),
          O[3] > 0 &&
            (j += (0, x.Y)(
              s || (s = P(["A ", ",", ",0,0,", ",\n        ", ",", ""])),
              O[3],
              O[3],
              w,
              e,
              t + h - m * O[3],
            )),
          (j += "Z"));
      } else if (g > 0 && p === +p && p > 0) {
        var S = Math.min(g, p);
        j = (0, x.Y)(
          f ||
            (f = P([
              "M ",
              ",",
              "\n            A ",
              ",",
              ",0,0,",
              ",",
              ",",
              "\n            L ",
              ",",
              "\n            A ",
              ",",
              ",0,0,",
              ",",
              ",",
              "\n            L ",
              ",",
              "\n            A ",
              ",",
              ",0,0,",
              ",",
              ",",
              "\n            L ",
              ",",
              "\n            A ",
              ",",
              ",0,0,",
              ",",
              ",",
              " Z",
            ])),
          e,
          t + m * S,
          S,
          S,
          w,
          e + b * S,
          t,
          e + r - b * S,
          t,
          S,
          S,
          w,
          e + r,
          t + m * S,
          e + r,
          t + h - m * S,
          S,
          S,
          w,
          e + r - b * S,
          t + h,
          e + b * S,
          t + h,
          S,
          S,
          w,
          e,
          t + h - m * S,
        );
      } else j = (0, x.Y)(d || (d = P(["M ", ",", " h ", " v ", " h ", " Z"])), e, t, r, h, -r);
      return j;
    },
    _ = {
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      radius: 0,
      isAnimationActive: !1,
      isUpdateAnimationActive: !1,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
    },
    I = (e) => {
      let t, r;
      var n,
        i = (0, v.e)(e, _),
        a = (0, h.useRef)(null),
        o =
          (function (e) {
            if (Array.isArray(e)) return e;
          })((n = (0, h.useState)(-1))) ||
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
          })(n) ||
          (function (e) {
            if (e) {
              if ("string" == typeof e) return S(e, 2);
              var t = {}.toString.call(e).slice(8, -1);
              return (
                "Object" === t && e.constructor && (t = e.constructor.name),
                "Map" === t || "Set" === t
                  ? Array.from(e)
                  : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                    ? S(e, 2)
                    : void 0
              );
            }
          })(n) ||
          (function () {
            throw TypeError(
              "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          })(),
        l = o[0],
        u = o[1];
      (0, h.useEffect)(() => {
        if (a.current && a.current.getTotalLength)
          try {
            var e = a.current.getTotalLength();
            e && u(e);
          } catch (e) {}
      }, []);
      var c = i.x,
        s = i.y,
        f = i.width,
        d = i.height,
        A = i.radius,
        P = i.className,
        I = i.animationEasing,
        C = i.animationDuration,
        D = i.animationBegin,
        T = i.isAnimationActive,
        z = i.isUpdateAnimationActive,
        N = (0, h.useRef)(f),
        L = (0, h.useRef)(d),
        R = (0, h.useRef)(c),
        U = (0, h.useRef)(s),
        $ = (0, h.useMemo)(() => ({ x: c, y: s, width: f, height: d, radius: A }), [c, s, f, d, A]),
        F = (0, m.n)($, "rectangle-");
      if (c !== +c || s !== +s || f !== +f || d !== +d || 0 === f || 0 === d) return null;
      var B = (0, p.$)("recharts-rectangle", P);
      if (!z) {
        var H = (0, b.a)(i),
          G = (H.radius, M(H, w));
        return h.createElement(
          "path",
          E({}, G, {
            x: (0, x.L)(c),
            y: (0, x.L)(s),
            width: (0, x.L)(f),
            height: (0, x.L)(d),
            radius: "number" == typeof A ? A : void 0,
            className: B,
            d: k(c, s, f, d, A),
          }),
        );
      }
      var Z = N.current,
        W = L.current,
        K = R.current,
        V = U.current,
        q = "0px ".concat(-1 === l ? 1 : l, "px"),
        Y = "".concat(l, "px ").concat(l, "px"),
        X =
          ((t = ["strokeDasharray"]),
          (r = "string" == typeof I ? I : _.animationEasing),
          t
            .map((e) =>
              ""
                .concat(
                  e.replace(/([A-Z])/g, (e) => "-".concat(e.toLowerCase())),
                  " ",
                )
                .concat(C, "ms ")
                .concat(r),
            )
            .join(","));
      return h.createElement(
        y.J,
        { animationId: F, key: F, canBegin: l > 0, duration: C, easing: I, isActive: z, begin: D },
        (e) => {
          var t,
            r = (0, g.GW)(Z, f, e),
            n = (0, g.GW)(W, d, e),
            o = (0, g.GW)(K, c, e),
            l = (0, g.GW)(V, s, e);
          (a.current && ((N.current = r), (L.current = n), (R.current = o), (U.current = l)),
            (t = T
              ? e > 0
                ? { transition: X, strokeDasharray: Y }
                : { strokeDasharray: q }
              : { strokeDasharray: Y }));
          var u = (0, b.a)(i),
            p = (u.radius, M(u, O));
          return h.createElement(
            "path",
            E({}, p, {
              radius: "number" == typeof A ? A : void 0,
              className: B,
              d: k(o, l, r, n, A),
              ref: a,
              style: j(j({}, t), i.style),
            }),
          );
        },
      );
    };
};
export default factory;
