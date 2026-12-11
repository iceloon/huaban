// Webpack 99727
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { u: () => L, F: () => I });
  var n = r(12115),
    i = r(24927);
  function a() {}
  var o = r(49986),
    l = r(78437),
    u = r(24662),
    c = r(87789);
  function s(e) {
    if (!e || "object" != typeof e) return !1;
    let t = Object.getPrototypeOf(e);
    return (
      (null === t || t === Object.prototype || null === Object.getPrototypeOf(t)) &&
      "[object Object]" === Object.prototype.toString.call(e)
    );
  }
  var f = r(53501),
    d = r(29722),
    h = r(11058),
    p = r(74254),
    v = r(97921),
    y = r(92191),
    g = r(18387),
    m = r(87384),
    b = r(23651),
    x = r(43527),
    w = r(10483),
    O = r(51531),
    A = r(10254),
    j = r(10365),
    E = ["axisLine", "width", "height", "className", "hide", "ticks", "axisType", "axisId"];
  function M(e, t) {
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
          if ("string" == typeof e) return S(e, t);
          var r = {}.toString.call(e).slice(8, -1);
          return (
            "Object" === r && e.constructor && (r = e.constructor.name),
            "Map" === r || "Set" === r
              ? Array.from(e)
              : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                ? S(e, t)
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
  function S(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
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
  function _(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? k(Object(r), !0).forEach(function (t) {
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
          : k(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  var I = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    viewBox: { x: 0, y: 0, width: 0, height: 0 },
    orientation: "bottom",
    ticks: [],
    stroke: "#666",
    tickLine: !0,
    axisLine: !0,
    tick: !0,
    mirror: !1,
    minTickGap: 5,
    tickSize: 6,
    tickMargin: 2,
    interval: "preserveEnd",
    zIndex: O.I.axis,
  };
  function C(e) {
    var t = e.x,
      r = e.y,
      a = e.width,
      o = e.height,
      l = e.orientation,
      u = e.mirror,
      c = e.axisLine,
      s = e.otherSvgProps;
    if (!c) return null;
    var f = _(_(_({}, s), (0, b.uZ)(c)), {}, { fill: "none" });
    if ("top" === l || "bottom" === l) {
      var h = +(("top" === l && !u) || ("bottom" === l && u));
      f = _(_({}, f), {}, { x1: t, y1: r + h * o, x2: t + a, y2: r + h * o });
    } else {
      var p = +(("left" === l && !u) || ("right" === l && u));
      f = _(_({}, f), {}, { x1: t + p * a, y1: r, x2: t + p * a, y2: r + o });
    }
    return n.createElement(
      "line",
      P({}, f, { className: (0, d.$)("recharts-cartesian-axis-line", (0, i.J)(c, "className")) }),
    );
  }
  function D(e) {
    var t,
      r = e.option,
      i = e.tickProps,
      a = e.value,
      o = (0, d.$)(i.className, "recharts-cartesian-axis-tick-value");
    if (n.isValidElement(r)) t = n.cloneElement(r, _(_({}, i), {}, { className: o }));
    else if ("function" == typeof r) t = r(_(_({}, i), {}, { className: o }));
    else {
      var l = "recharts-cartesian-axis-tick-value";
      ("boolean" != typeof r &&
        (l = (0, d.$)(
          l,
          r && "object" == typeof r && "className" in r && "string" == typeof r.className
            ? r.className
            : "",
        )),
        (t = n.createElement(p.EY, P({}, i, { className: l }), a)));
    }
    return t;
  }
  function T(e) {
    var t = e.ticks,
      r = e.axisType,
      i = e.axisId,
      d = (0, j.j)(),
      h = (0, n.useRef)(null);
    return (
      (0, n.useEffect)(() => {
        if (null != i && null != r) {
          var e,
            n = t.map((e) => ({
              value: e.value,
              coordinate: e.coordinate,
              offset: e.offset,
              index: e.index,
            })),
            p = h.current;
          (null != p &&
            p.axisId === i &&
            p.axisType === r &&
            ((e = p.ticks),
            (function e(t, r, n, i, a, d, h) {
              let p = h(t, r, n, i, a, d);
              if (void 0 !== p) return p;
              if (typeof t == typeof r)
                switch (typeof t) {
                  case "bigint":
                  case "string":
                  case "boolean":
                  case "symbol":
                  case "undefined":
                  case "function":
                    return t === r;
                  case "number":
                    return t === r || Object.is(t, r);
                }
              return (function t(r, n, i, a) {
                if (Object.is(r, n)) return !0;
                let d = (0, l.b)(r),
                  h = (0, l.b)(n);
                if (
                  ("[object Arguments]" === d && (d = u.GX),
                  "[object Arguments]" === h && (h = u.GX),
                  d !== h)
                )
                  return !1;
                switch (d) {
                  case u.OG:
                    return r.toString() === n.toString();
                  case u.kj:
                    return (0, f.eq)(r.valueOf(), n.valueOf());
                  case u.$V:
                  case u.vC:
                  case u.VP:
                    return Object.is(r.valueOf(), n.valueOf());
                  case u.Av:
                    return r.source === n.source && r.flags === n.flags;
                  case u.tx:
                    return r === n;
                }
                let p = (i = i ?? new Map()).get(r),
                  v = i.get(n);
                if (null != p && null != v) return p === n;
                (i.set(r, n), i.set(n, r));
                try {
                  switch (d) {
                    case u.pj:
                      if (r.size !== n.size) return !1;
                      for (let [t, o] of r.entries())
                        if (!n.has(t) || !e(o, n.get(t), t, r, n, i, a)) return !1;
                      return !0;
                    case u.NA: {
                      if (r.size !== n.size) return !1;
                      let t = Array.from(r.values()),
                        o = Array.from(n.values());
                      for (let l = 0; l < t.length; l++) {
                        let u = t[l],
                          c = o.findIndex((t) => e(u, t, void 0, r, n, i, a));
                        if (-1 === c) return !1;
                        o.splice(c, 1);
                      }
                      return !0;
                    }
                    case u.Uw:
                    case u.Qb:
                    case u.q:
                    case u.x6:
                    case u.ZR:
                    case u.g5:
                    case u.XZ:
                    case u.i1:
                    case u._u:
                    case u.xh:
                    case u.ri:
                    case u.ML:
                      if ((0, c.P)(r) !== (0, c.P)(n) || r.length !== n.length) return !1;
                      for (let t = 0; t < r.length; t++)
                        if (!e(r[t], n[t], t, r, n, i, a)) return !1;
                      return !0;
                    case u.cT:
                      if (r.byteLength !== n.byteLength) return !1;
                      return t(new Uint8Array(r), new Uint8Array(n), i, a);
                    case u.iq:
                      if (r.byteLength !== n.byteLength || r.byteOffset !== n.byteOffset) return !1;
                      return t(new Uint8Array(r), new Uint8Array(n), i, a);
                    case u.N1:
                      return r.name === n.name && r.message === n.message;
                    case u.GX: {
                      if (!(t(r.constructor, n.constructor, i, a) || (s(r) && s(n)))) return !1;
                      let l = [...Object.keys(r), ...(0, o.O)(r)],
                        u = [...Object.keys(n), ...(0, o.O)(n)];
                      if (l.length !== u.length) return !1;
                      for (let t = 0; t < l.length; t++) {
                        let o = l[t],
                          u = r[o];
                        if (!Object.hasOwn(n, o)) return !1;
                        let c = n[o];
                        if (!e(u, c, o, r, n, i, a)) return !1;
                      }
                      return !0;
                    }
                    default:
                      return !1;
                  }
                } finally {
                  (i.delete(r), i.delete(n));
                }
              })(t, r, d, h);
            })(e, n, void 0, void 0, void 0, void 0, a))) ||
            ((h.current = { ticks: n, axisId: i, axisType: r }),
            d((0, A.y0)({ ticks: n, axisId: i, axisType: r })));
        }
      }, [d, t, i, r]),
      (0, n.useEffect)(
        () =>
          null == i || null == r
            ? y.lQ
            : () => {
                d((0, A.Sr)({ axisId: i, axisType: r }));
              },
        [d, i, r],
      ),
      null
    );
  }
  var z = (0, n.forwardRef)((e, t) => {
      var r = e.ticks,
        a = e.tick,
        o = e.tickLine,
        l = e.stroke,
        u = e.tickFormatter,
        c = e.unit,
        s = e.padding,
        f = e.tickTextProps,
        v = e.orientation,
        x = e.mirror,
        A = e.x,
        j = e.y,
        E = e.width,
        M = e.height,
        S = e.tickSize,
        k = e.tickMargin,
        I = e.fontSize,
        C = e.letterSpacing,
        z = e.getTicksConfig,
        N = e.events,
        L = e.axisType,
        R = e.axisId,
        U = (0, m.f)(_(_({}, z), {}, { ticks: void 0 === r ? [] : r }), I, C),
        $ = (0, b.uZ)(z),
        F = (0, b.ic)(a),
        B = (0, p.fU)($.textAnchor)
          ? $.textAnchor
          : (function (e, t) {
              switch (e) {
                case "left":
                  return t ? "start" : "end";
                case "right":
                  return t ? "end" : "start";
                default:
                  return "middle";
              }
            })(v, x),
        H = (function (e, t) {
          switch (e) {
            case "left":
            case "right":
              return "middle";
            case "top":
              return t ? "start" : "end";
            default:
              return t ? "end" : "start";
          }
        })(v, x),
        G = {};
      "object" == typeof o && (G = o);
      var Z = _(_({}, $), {}, { fill: "none" }, G),
        W = U.map((e) =>
          _(
            { entry: e },
            (function (e, t, r, n, i, a, o, l, u) {
              var c,
                s,
                f,
                d,
                h,
                p,
                v = l ? -1 : 1,
                g = e.tickSize || o,
                m = (0, y.Et)(e.tickCoord) ? e.tickCoord : e.coordinate;
              switch (a) {
                case "top":
                  ((c = s = e.coordinate), (p = (f = (d = r + !l * i) - v * g) - v * u), (h = m));
                  break;
                case "left":
                  ((f = d = e.coordinate), (h = (c = (s = t + !l * n) - v * g) - v * u), (p = m));
                  break;
                case "right":
                  ((f = d = e.coordinate), (h = (c = (s = t + l * n) + v * g) + v * u), (p = m));
                  break;
                default:
                  ((c = s = e.coordinate), (p = (f = (d = r + l * i) + v * g) + v * u), (h = m));
              }
              return { line: { x1: c, y1: f, x2: s, y2: d }, tick: { x: h, y: p } };
            })(e, A, j, E, M, v, S, x, k),
          ),
        ),
        K = W.map((e) => {
          var t = e.entry,
            r = e.line;
          return n.createElement(
            h.W,
            {
              className: "recharts-cartesian-axis-tick",
              key: "tick-".concat(t.value, "-").concat(t.coordinate, "-").concat(t.tickCoord),
            },
            o &&
              n.createElement(
                "line",
                P({}, Z, r, {
                  className: (0, d.$)(
                    "recharts-cartesian-axis-tick-line",
                    (0, i.J)(o, "className"),
                  ),
                }),
              ),
          );
        }),
        V = W.map((e, t) => {
          var r,
            i,
            o = e.entry,
            d = e.tick,
            p = _(
              _(
                _(_({ verticalAnchor: H }, $), {}, { textAnchor: B, stroke: "none", fill: l }, d),
                {},
                { index: t, payload: o, visibleTicksCount: U.length, tickFormatter: u, padding: s },
                f,
              ),
              {},
              {
                angle:
                  null != (r = null != (i = null == f ? void 0 : f.angle) ? i : $.angle) ? r : 0,
              },
            ),
            v = _(_({}, p), F);
          return n.createElement(
            h.W,
            P(
              {
                className: "recharts-cartesian-axis-tick-label",
                key: "tick-label-"
                  .concat(o.value, "-")
                  .concat(o.coordinate, "-")
                  .concat(o.tickCoord),
              },
              (0, g.XC)(N, o, t),
            ),
            a &&
              n.createElement(D, {
                option: a,
                tickProps: v,
                value: "".concat("function" == typeof u ? u(o.value, t) : o.value).concat(c || ""),
              }),
          );
        });
      return n.createElement(
        "g",
        { className: "recharts-cartesian-axis-ticks recharts-".concat(L, "-ticks") },
        n.createElement(T, { ticks: U, axisId: R, axisType: L }),
        V.length > 0 &&
          n.createElement(
            w.g,
            { zIndex: O.I.label },
            n.createElement(
              "g",
              {
                className: "recharts-cartesian-axis-tick-labels recharts-".concat(
                  L,
                  "-tick-labels",
                ),
                ref: t,
              },
              V,
            ),
          ),
        K.length > 0 &&
          n.createElement(
            "g",
            { className: "recharts-cartesian-axis-tick-lines recharts-".concat(L, "-tick-lines") },
            K,
          ),
      );
    }),
    N = (0, n.forwardRef)((e, t) => {
      var r = e.axisLine,
        i = e.width,
        a = e.height,
        o = e.className,
        l = e.hide,
        u = e.ticks,
        c = e.axisType,
        s = e.axisId,
        f = (function (e, t) {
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
        })(e, E),
        p = M((0, n.useState)(""), 2),
        y = p[0],
        g = p[1],
        m = M((0, n.useState)(""), 2),
        x = m[0],
        O = m[1],
        A = (0, n.useRef)(null);
      (0, n.useImperativeHandle)(t, () => ({
        getCalculatedWidth: () => {
          var t;
          return ((e) => {
            var t = e.ticks,
              r = e.label,
              n = e.labelGapWithTick,
              i = e.tickSize,
              a = e.tickMargin,
              o = 0;
            if (t) {
              Array.from(t).forEach((e) => {
                if (e) {
                  var t = e.getBoundingClientRect();
                  t.width > o && (o = t.width);
                }
              });
              var l = r ? r.getBoundingClientRect().width : 0;
              return Math.round(
                o +
                  ((void 0 === i ? 0 : i) + (void 0 === a ? 0 : a)) +
                  l +
                  (r ? (void 0 === n ? 5 : n) : 0),
              );
            }
            return 0;
          })({
            ticks: A.current,
            label: null == (t = e.labelRef) ? void 0 : t.current,
            labelGapWithTick: 5,
            tickSize: e.tickSize,
            tickMargin: e.tickMargin,
          });
        },
        getCalculatedHeight: () => {
          var t;
          return ((e) => {
            var t = e.ticks,
              r = e.label,
              n = e.labelGapWithTick,
              i = e.tickSize,
              a = e.tickMargin,
              o = 0;
            if (t) {
              Array.from(t).forEach((e) => {
                if (e) {
                  var t = e.getBoundingClientRect();
                  t.height > o && (o = t.height);
                }
              });
              var l = r ? r.getBoundingClientRect().height : 0;
              return Math.round(
                o +
                  ((void 0 === i ? 0 : i) + (void 0 === a ? 0 : a)) +
                  l +
                  (r ? (void 0 === n ? 5 : n) : 0),
              );
            }
            return 0;
          })({
            ticks: A.current,
            label: null == (t = e.labelRef) ? void 0 : t.current,
            labelGapWithTick: 5,
            tickSize: e.tickSize,
            tickMargin: e.tickMargin,
          });
        },
      }));
      var j = (0, n.useCallback)(
        (e) => {
          if (e) {
            var t = e.getElementsByClassName("recharts-cartesian-axis-tick-value");
            A.current = t;
            var r = t[0];
            if (r) {
              var n = window.getComputedStyle(r),
                i = n.fontSize,
                a = n.letterSpacing;
              (i !== y || a !== x) && (g(i), O(a));
            }
          }
        },
        [y, x],
      );
      return l || (null != i && i <= 0) || (null != a && a <= 0)
        ? null
        : n.createElement(
            w.g,
            { zIndex: e.zIndex },
            n.createElement(
              h.W,
              { className: (0, d.$)("recharts-cartesian-axis", o) },
              n.createElement(C, {
                x: e.x,
                y: e.y,
                width: i,
                height: a,
                orientation: e.orientation,
                mirror: e.mirror,
                axisLine: r,
                otherSvgProps: (0, b.uZ)(e),
              }),
              n.createElement(z, {
                ref: j,
                axisType: c,
                events: f,
                fontSize: y,
                getTicksConfig: e,
                height: e.height,
                letterSpacing: x,
                mirror: e.mirror,
                orientation: e.orientation,
                padding: e.padding,
                stroke: e.stroke,
                tick: e.tick,
                tickFormatter: e.tickFormatter,
                tickLine: e.tickLine,
                tickMargin: e.tickMargin,
                tickSize: e.tickSize,
                tickTextProps: e.tickTextProps,
                ticks: u,
                unit: e.unit,
                width: e.width,
                x: e.x,
                y: e.y,
                axisId: s,
              }),
              n.createElement(
                v.zJ,
                {
                  x: e.x,
                  y: e.y,
                  width: e.width,
                  height: e.height,
                  lowerWidth: e.width,
                  upperWidth: e.width,
                },
                n.createElement(v._I, { label: e.label, labelRef: e.labelRef }),
                e.children,
              ),
            ),
          );
    }),
    L = n.forwardRef((e, t) => {
      var r = (0, x.e)(e, I);
      return n.createElement(N, P({}, r, { ref: t }));
    });
  L.displayName = "CartesianAxis";
};
export default factory;
