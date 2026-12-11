// Webpack 97921
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { JU: () => _, ZY: () => S, _I: () => I, zJ: () => j });
  var n = r(12115),
    i = r(29722),
    a = r(74254),
    o = r(92191),
    l = r(21739),
    u = r(65372),
    c = r(10365),
    s = r(68976),
    f = r(43527),
    d = r(55359),
    h = r(10483),
    p = r(51531),
    v = r(43311),
    y = r(79069),
    g = ["labelRef"],
    m = ["content"];
  function b(e, t) {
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
  function x(e, t) {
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
  function w(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? x(Object(r), !0).forEach(function (t) {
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
          : x(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  function O() {
    return (O = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  var A = (0, n.createContext)(null),
    j = (e) => {
      var t = e.x,
        r = e.y,
        i = e.upperWidth,
        a = e.lowerWidth,
        o = e.width,
        l = e.height,
        u = e.children,
        c = (0, n.useMemo)(
          () => ({ x: t, y: r, upperWidth: i, lowerWidth: a, width: o, height: l }),
          [t, r, i, a, o, l],
        );
      return n.createElement(A.Provider, { value: c }, u);
    },
    E = () => {
      var e = (0, n.useContext)(A),
        t = (0, u.sk)();
      return e || (t ? (0, y.q)(t) : void 0);
    },
    M = (0, n.createContext)(null),
    S = (e) => null != e && "function" == typeof e,
    P = (e) => null != e && "cx" in e && (0, o.Et)(e.cx),
    k = { angle: 0, offset: 5, zIndex: p.I.label, position: "middle", textBreakAll: !1 };
  function _(e) {
    var t,
      r,
      u,
      p,
      x,
      A,
      j,
      S,
      _,
      I,
      C = (0, f.e)(e, k),
      D = C.viewBox,
      T = C.parentViewBox,
      z = C.position,
      N = C.value,
      L = C.children,
      R = C.content,
      U = C.className,
      $ = C.textBreakAll,
      F = C.labelRef,
      B = ((t = (0, n.useContext)(M)), (r = (0, c.G)(s.D0)), t || r),
      H = E(),
      G = (function (e) {
        if (!P(e)) return e;
        var t = e.cx,
          r = e.cy,
          n = e.outerRadius,
          i = 2 * n;
        return { x: t - n, y: r - n, width: i, upperWidth: i, lowerWidth: i, height: i };
      })((S = null == D ? ("center" === z ? H : null != B ? B : H) : P(D) ? D : (0, y.q)(D)));
    if (!S || ((0, o.uy)(N) && (0, o.uy)(L) && !(0, n.isValidElement)(R) && "function" != typeof R))
      return null;
    var Z = P(S) && ("insideStart" === z || "insideEnd" === z || "end" === z);
    if (P(S))
      Z ||
        (I = ((e, t, r) => {
          var n = e.cx,
            i = e.cy,
            a = e.innerRadius,
            o = e.outerRadius,
            u = (e.startAngle + e.endAngle) / 2;
          if ("outside" === r) {
            var c = (0, l.IZ)(n, i, o + t, u),
              s = c.x;
            return { x: s, y: c.y, textAnchor: s >= n ? "start" : "end", verticalAnchor: "middle" };
          }
          if ("center" === r) return { x: n, y: i, textAnchor: "middle", verticalAnchor: "middle" };
          if ("centerTop" === r)
            return { x: n, y: i, textAnchor: "middle", verticalAnchor: "start" };
          if ("centerBottom" === r)
            return { x: n, y: i, textAnchor: "middle", verticalAnchor: "end" };
          var f = (0, l.IZ)(n, i, (a + o) / 2, u);
          return { x: f.x, y: f.y, textAnchor: "middle", verticalAnchor: "middle" };
        })(S, C.offset, C.position));
    else if (G) {
      var W = (0, v._)({
        viewBox: G,
        position: z,
        offset: C.offset,
        parentViewBox: P(T) ? void 0 : T,
        clamp: !0,
      });
      I = w(
        w(
          { x: W.x, y: W.y, textAnchor: W.horizontalAnchor, verticalAnchor: W.verticalAnchor },
          void 0 !== W.width ? { width: W.width } : {},
        ),
        void 0 !== W.height ? { height: W.height } : {},
      );
    }
    var K = w(
      w(
        w(
          w({}, (null == (A = I) ? void 0 : A.x) !== void 0 ? { x: I.x } : {}),
          (null == (j = I) ? void 0 : j.y) !== void 0 ? { y: I.y } : {},
        ),
        C,
      ),
      {},
      { viewBox: S },
    );
    if ((0, n.isValidElement)(R)) {
      K.labelRef;
      var V = b(K, g);
      return (0, n.cloneElement)(R, V);
    }
    if ("function" == typeof R) {
      K.content;
      var q = b(K, m);
      if (((_ = (0, n.createElement)(R, q)), (0, n.isValidElement)(_))) return _;
    } else
      ((u = C.value),
        (p = C.formatter),
        (x = (0, o.uy)(C.children) ? u : C.children),
        (_ = "function" == typeof p ? p(x) : x));
    var Y = (0, d.a)(C);
    return Z && P(S)
      ? ((e, t, r, a, u) => {
          var c,
            s,
            f = e.offset,
            d = e.className,
            h = u.cx,
            p = u.cy,
            v = u.innerRadius,
            y = u.outerRadius,
            g = u.startAngle,
            m = u.endAngle,
            b = u.clockWise,
            x = (v + y) / 2,
            w = (0, o.sA)(m - g) * Math.min(Math.abs(m - g), 360),
            A = w >= 0 ? 1 : -1;
          switch (t) {
            case "insideStart":
              ((c = g + A * f), (s = b));
              break;
            case "insideEnd":
              ((c = m - A * f), (s = !b));
              break;
            case "end":
              ((c = m + A * f), (s = b));
              break;
            default:
              throw Error("Unsupported position ".concat(t));
          }
          s = w <= 0 ? s : !s;
          var j = (0, l.IZ)(h, p, x, c),
            E = (0, l.IZ)(h, p, x, c + (s ? 1 : -1) * 359),
            M = "M"
              .concat(j.x, ",")
              .concat(j.y, "\n    A")
              .concat(x, ",")
              .concat(x, ",0,1,")
              .concat(+!s, ",\n    ")
              .concat(E.x, ",")
              .concat(E.y),
            S = (0, o.uy)(e.id) ? (0, o.NF)("recharts-radial-line-") : e.id;
          return n.createElement(
            "text",
            O({}, a, {
              dominantBaseline: "central",
              className: (0, i.$)("recharts-radial-bar-label", d),
            }),
            n.createElement("defs", null, n.createElement("path", { id: S, d: M })),
            n.createElement("textPath", { xlinkHref: "#".concat(S) }, r),
          );
        })(C, z, _, Y, S)
      : null == I
        ? null
        : n.createElement(
            h.g,
            { zIndex: C.zIndex },
            n.createElement(
              a.EY,
              O({ ref: F, className: (0, i.$)("recharts-label", void 0 === U ? "" : U) }, Y, I, {
                textAnchor: (0, a.fU)(Y.textAnchor) ? Y.textAnchor : I.textAnchor,
                breakAll: $,
              }),
              _,
            ),
          );
  }
  function I(e) {
    var t = e.label,
      r = e.labelRef;
    return (
      ((e, t, r) => {
        if (!e) return null;
        var i = { viewBox: t, labelRef: r };
        return !0 === e
          ? n.createElement(_, O({ key: "label-implicit" }, i))
          : (0, o.vh)(e)
            ? n.createElement(_, O({ key: "label-implicit", value: e }, i))
            : (0, n.isValidElement)(e)
              ? e.type === _
                ? (0, n.cloneElement)(e, w({ key: "label-implicit" }, i))
                : n.createElement(_, O({ key: "label-implicit", content: e }, i))
              : S(e)
                ? n.createElement(_, O({ key: "label-implicit", content: e }, i))
                : e && "object" == typeof e
                  ? n.createElement(_, O({}, e, { key: "label-implicit" }, i))
                  : null;
      })(t, E(), r) || null
    );
  }
  _.displayName = "Label";
};
export default factory;
