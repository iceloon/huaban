// Webpack 39168
const factory = (e, t, r) => {
  "use strict";
  r.d(t, {
    qx: () => I,
    IH: () => _,
    s0: () => m,
    sr: () => z,
    eB: () => N,
    Hj: () => C,
    DW: () => P,
    y2: () => S,
    nb: () => M,
    PW: () => x,
    Mk: () => k,
    $8: () => E,
    yy: () => j,
    Rh: () => w,
    GF: () => D,
    uM: () => T,
    kr: () => g,
    _L: () => b,
    _f: () => O,
  });
  var n = r(25129),
    i = r(24927);
  function a(e, t) {
    if ((i = e.length) > 1)
      for (var r, n, i, a = 1, o = e[t[0]], l = o.length; a < i; ++a)
        for (n = o, o = e[t[a]], r = 0; r < l; ++r)
          o[r][1] += o[r][0] = isNaN(n[r][1]) ? n[r][0] : n[r][1];
  }
  var o = r(62517),
    l = r(74592);
  function u(e) {
    for (var t = e.length, r = Array(t); --t >= 0; ) r[t] = t;
    return r;
  }
  function c(e, t) {
    return e[t];
  }
  function s(e) {
    let t = [];
    return ((t.key = e), t);
  }
  var f = r(92191),
    d = r(73400),
    h = r(99498),
    p = r(43311);
  function v(e, t) {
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
  function y(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? v(Object(r), !0).forEach(function (t) {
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
          : v(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  function g(e, t, r) {
    return (0, f.uy)(e) || (0, f.uy)(t)
      ? r
      : (0, f.vh)(t)
        ? (0, i.J)(e, t, r)
        : "function" == typeof t
          ? t(e)
          : r;
  }
  var m = (e, t, r) => {
      if (t && r) {
        var n = r.width,
          i = r.height,
          a = t.align,
          o = t.verticalAlign,
          l = t.layout,
          u = t.position,
          c = t.offset,
          s = void 0 === c ? 0 : c;
        if (null != u) {
          if ((0, p.x)(u)) {
            if ("top" === u && (0, f.Et)(e.top))
              return y(y({}, e), {}, { top: e.top + (i || 0) + s });
            if ("bottom" === u && (0, f.Et)(e.bottom))
              return y(y({}, e), {}, { bottom: e.bottom + (i || 0) + s });
            if ("left" === u && (0, f.Et)(e.left))
              return y(y({}, e), {}, { left: e.left + (n || 0) + s });
            if ("right" === u && (0, f.Et)(e.right))
              return y(y({}, e), {}, { right: e.right + (n || 0) + s });
          }
          return e;
        }
        if (
          ("vertical" === l || ("horizontal" === l && "middle" === o)) &&
          "center" !== a &&
          (0, f.Et)(e[a])
        )
          return y(y({}, e), {}, { [a]: e[a] + (n || 0) });
        if (
          ("horizontal" === l || ("vertical" === l && "center" === a)) &&
          "middle" !== o &&
          (0, f.Et)(e[o])
        )
          return y(y({}, e), {}, { [o]: e[o] + (i || 0) });
      }
      return e;
    },
    b = (e, t) =>
      ("horizontal" === e && "xAxis" === t) ||
      ("vertical" === e && "yAxis" === t) ||
      ("centric" === e && "angleAxis" === t) ||
      ("radial" === e && "radiusAxis" === t),
    x = (e, t, r, n) => {
      if (n) return e.map((e) => e.coordinate);
      var i,
        a,
        o = e.map(
          (e) => (e.coordinate === t && (i = !0), e.coordinate === r && (a = !0), e.coordinate),
        );
      return (i || o.push(t), a || o.push(r), o);
    },
    w = (e, t, r) => {
      if (!e) return null;
      var n = e.duplicateDomain,
        i = e.type,
        a = e.range,
        o = e.scale,
        l = e.realScaleType,
        u = e.isCategorical,
        c = e.categoricalDomain,
        s = e.tickCount,
        d = e.ticks,
        p = e.niceTicks,
        v = e.axisType;
      if (!o) return null;
      var y = "scaleBand" === l && o.bandwidth ? o.bandwidth() / 2 : 2,
        g = (t || r) && "category" === i && o.bandwidth ? o.bandwidth() / y : 0;
      return ((g = "angleAxis" === v && a && a.length >= 2 ? 2 * (0, f.sA)(a[0] - a[1]) * g : g),
      t && (d || p))
        ? (d || p || [])
            .map((e, t) => {
              var r = n ? n.indexOf(e) : e,
                i = o.map(r);
              return (0, h.H)(i) ? { coordinate: i + g, value: e, offset: g, index: t } : null;
            })
            .filter(f.n9)
        : u && c
          ? c
              .map((e, t) => {
                var r = o.map(e);
                return (0, h.H)(r) ? { coordinate: r + g, value: e, index: t, offset: g } : null;
              })
              .filter(f.n9)
          : o.ticks && !r && null != s
            ? o
                .ticks(s)
                .map((e, t) => {
                  var r = o.map(e);
                  return (0, h.H)(r) ? { coordinate: r + g, value: e, index: t, offset: g } : null;
                })
                .filter(f.n9)
            : o
                .domain()
                .map((e, t) => {
                  var r = o.map(e);
                  return (0, h.H)(r)
                    ? { coordinate: r + g, value: n ? n[e] : e, index: t, offset: g }
                    : null;
                })
                .filter(f.n9);
    },
    O = (e, t) => {
      if (!t || 2 !== t.length || !(0, f.Et)(t[0]) || !(0, f.Et)(t[1])) return e;
      var r = Math.min(t[0], t[1]),
        n = Math.max(t[0], t[1]),
        i = [e[0], e[1]];
      return (
        (!(0, f.Et)(e[0]) || e[0] < r) && (i[0] = r),
        (!(0, f.Et)(e[1]) || e[1] > n) && (i[1] = n),
        i[0] > n && (i[0] = n),
        i[1] < r && (i[1] = r),
        i
      );
    },
    A = {
      sign: (e) => {
        var t,
          r = e.length;
        if (!(r <= 0)) {
          var n = null == (t = e[0]) ? void 0 : t.length;
          if (null != n && !(n <= 0))
            for (var i = 0; i < n; ++i)
              for (var a = 0, o = 0, l = 0; l < r; ++l) {
                var u = e[l],
                  c = null == u ? void 0 : u[i];
                if (null != c) {
                  var s = c[1],
                    d = c[0],
                    h = (0, f.M8)(s) ? d : s;
                  h >= 0 ? ((c[0] = a), (a += h), (c[1] = a)) : ((c[0] = o), (o += h), (c[1] = o));
                }
              }
        }
      },
      expand: function (e, t) {
        if ((n = e.length) > 0) {
          for (var r, n, i, o = 0, l = e[0].length; o < l; ++o) {
            for (i = r = 0; r < n; ++r) i += e[r][o][1] || 0;
            if (i) for (r = 0; r < n; ++r) e[r][o][1] /= i;
          }
          a(e, t);
        }
      },
      none: a,
      silhouette: function (e, t) {
        if ((r = e.length) > 0) {
          for (var r, n = 0, i = e[t[0]], o = i.length; n < o; ++n) {
            for (var l = 0, u = 0; l < r; ++l) u += e[l][n][1] || 0;
            i[n][1] += i[n][0] = -u / 2;
          }
          a(e, t);
        }
      },
      wiggle: function (e, t) {
        if ((i = e.length) > 0 && (n = (r = e[t[0]]).length) > 0) {
          for (var r, n, i, o = 0, l = 1; l < n; ++l) {
            for (var u = 0, c = 0, s = 0; u < i; ++u) {
              for (
                var f = e[t[u]], d = f[l][1] || 0, h = (d - (f[l - 1][1] || 0)) / 2, p = 0;
                p < u;
                ++p
              ) {
                var v = e[t[p]];
                h += (v[l][1] || 0) - (v[l - 1][1] || 0);
              }
              ((c += d), (s += h * d));
            }
            ((r[l - 1][1] += r[l - 1][0] = o), c && (o -= s / c));
          }
          ((r[l - 1][1] += r[l - 1][0] = o), a(e, t));
        }
      },
      positive: (e) => {
        var t,
          r = e.length;
        if (!(r <= 0)) {
          var n = null == (t = e[0]) ? void 0 : t.length;
          if (null != n && !(n <= 0))
            for (var i = 0; i < n; ++i)
              for (var a = 0, o = 0; o < r; ++o) {
                var l = e[o],
                  u = null == l ? void 0 : l[i];
                if (null != u) {
                  var c = (0, f.M8)(u[1]) ? u[0] : u[1];
                  c >= 0 ? ((u[0] = a), (a += c), (u[1] = a)) : ((u[0] = 0), (u[1] = 0));
                }
              }
        }
      },
    },
    j = (e, t, r) => {
      var n,
        i = null != (n = A[r]) ? n : a,
        d = (function () {
          var e = (0, l.A)([]),
            t = u,
            r = a,
            n = c;
          function i(i) {
            var a,
              l,
              u = Array.from(e.apply(this, arguments), s),
              c = u.length,
              f = -1;
            for (let e of i)
              for (a = 0, ++f; a < c; ++a) (u[a][f] = [0, +n(e, u[a].key, f, i)]).data = e;
            for (a = 0, l = (0, o.A)(t(u)); a < c; ++a) u[l[a]].index = a;
            return (r(u, l), u);
          }
          return (
            (i.keys = function (t) {
              return arguments.length
                ? ((e = "function" == typeof t ? t : (0, l.A)(Array.from(t))), i)
                : e;
            }),
            (i.value = function (e) {
              return arguments.length ? ((n = "function" == typeof e ? e : (0, l.A)(+e)), i) : n;
            }),
            (i.order = function (e) {
              return arguments.length
                ? ((t = null == e ? u : "function" == typeof e ? e : (0, l.A)(Array.from(e))), i)
                : t;
            }),
            (i.offset = function (e) {
              return arguments.length ? ((r = null == e ? a : e), i) : r;
            }),
            i
          );
        })()
          .keys(t)
          .value((e, t) => Number(g(e, t, 0)))
          .order(u)
          .offset(i)(e);
      return (
        d.forEach((r, n) => {
          r.forEach((r, i) => {
            var a = g(e[i], t[n], 0);
            Array.isArray(a) &&
              2 === a.length &&
              (0, f.Et)(a[0]) &&
              (0, f.Et)(a[1]) &&
              ((r[0] = a[0]), (r[1] = a[1]));
          });
        }),
        d
      );
    };
  function E(e) {
    return null == e ? void 0 : String(e);
  }
  function M(e) {
    var t = e.axis,
      r = e.ticks,
      n = e.bandSize,
      i = e.entry,
      a = e.index,
      o = e.dataKey;
    if ("category" === t.type) {
      if (!t.allowDuplicatedCategory && t.dataKey && !(0, f.uy)(i[t.dataKey])) {
        var l = (0, f.eP)(r, "value", i[t.dataKey]);
        if (l) return l.coordinate + n / 2;
      }
      return null != r && r[a] ? r[a].coordinate + n / 2 : null;
    }
    var u = g(i, (0, f.uy)(o) ? t.dataKey : o),
      c = t.scale.map(u);
    return (0, f.Et)(c) ? c : null;
  }
  var S = (e) => {
      var t = e.axis,
        r = e.ticks,
        n = e.offset,
        i = e.bandSize,
        a = e.entry,
        o = e.index;
      if ("category" === t.type) return r[o] ? r[o].coordinate + n : null;
      var l = g(a, t.dataKey, t.scale.domain()[o]);
      if ((0, f.uy)(l)) return null;
      var u = t.scale.map(l);
      return (0, f.Et)(u) ? u - i / 2 + n : null;
    },
    P = (e) => {
      var t = e.numericAxis,
        r = t.scale.domain();
      if ("number" === t.type) {
        var n = Math.min(r[0], r[1]),
          i = Math.max(r[0], r[1]);
        return n <= 0 && i >= 0 ? 0 : i < 0 ? i : n;
      }
      return r[0];
    },
    k = (e, t, r) => {
      if (null != e && 0 !== Object.keys(e).length) {
        let n;
        return [
          1 / 0 ===
          (n = Object.keys(e).reduce(
            (n, i) => {
              var a = e[i];
              if (!a) return n;
              var o = a.stackedData.reduce(
                (e, n) => {
                  var i,
                    a = [Math.min(...(i = (0, d.v)(n, t, r).flat(2).filter(f.Et))), Math.max(...i)];
                  return (0, h.H)(a[0]) && (0, h.H)(a[1])
                    ? [Math.min(e[0], a[0]), Math.max(e[1], a[1])]
                    : e;
                },
                [1 / 0, -1 / 0],
              );
              return [Math.min(o[0], n[0]), Math.max(o[1], n[1])];
            },
            [1 / 0, -1 / 0],
          ))[0]
            ? 0
            : n[0],
          -1 / 0 === n[1] ? 0 : n[1],
        ];
      }
    },
    _ = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
    I = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
    C = (e, t, r) => {
      if (e && e.scale && e.scale.bandwidth) {
        var i = e.scale.bandwidth();
        if (!r || i > 0) return i;
      }
      if (e && t && t.length >= 2) {
        for (
          var a = (0, n.U)(t, (e) => e.coordinate), o = [], l = 0, u = 1, c = a.length;
          u < c;
          u++
        ) {
          var s,
            f,
            d =
              ((null == (s = a[u]) ? void 0 : s.coordinate) || 0) -
              ((null == (f = a[u - 1]) ? void 0 : f.coordinate) || 0);
          (o.push(d), (l = Math.max(d, l)));
        }
        var h = 1e-4 * l,
          p = 1 / 0;
        for (var v of o) v > h && (p = Math.min(v, p));
        return 1 / 0 === p ? 0 : p;
      }
      return r ? void 0 : 0;
    };
  function D(e) {
    var t = e.tooltipEntrySettings,
      r = e.dataKey,
      n = e.payload,
      i = e.value,
      a = e.name;
    return y(y({}, t), {}, { dataKey: r, payload: n, value: i, name: a });
  }
  function T(e, t) {
    return null != e ? String(e) : "string" == typeof t ? t : void 0;
  }
  var z = (e, t) => ("horizontal" === t ? e.relativeX : "vertical" === t ? e.relativeY : void 0),
    N = (e, t) => ("centric" === t ? e.angle : e.radius);
};
export default factory;
