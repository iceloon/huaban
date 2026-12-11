// Webpack 87384
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { f: () => f });
  var n = r(92191),
    i = r(53157),
    a = r(89933),
    o = function (e) {
      var t = e.width,
        r = e.height,
        n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        i = ((((n % 180) + 180) % 180) * Math.PI) / 180,
        a = Math.atan(r / t);
      return Math.abs(i > a && i < Math.PI - a ? r / Math.sin(i) : t / Math.cos(i));
    };
  function l(e, t) {
    if (t < 1) return [];
    if (1 === t) return e;
    for (var r = [], n = 0; n < e.length; n += t) {
      var i = e[n];
      void 0 !== i && r.push(i);
    }
    return r;
  }
  function u(e, t, r, n, i) {
    if (e * t < e * n || e * t > e * i) return !1;
    var a = r();
    return e * (t - (e * a) / 2 - n) >= 0 && e * (t + (e * a) / 2 - i) <= 0;
  }
  function c(e, t) {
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
  function s(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? c(Object(r), !0).forEach(function (t) {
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
          : c(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  function f(e, t, r) {
    var c,
      f,
      d,
      h,
      p,
      v,
      y = e.tick,
      g = e.ticks,
      m = e.viewBox,
      b = e.minTickGap,
      x = e.orientation,
      w = e.interval,
      O = e.tickFormatter,
      A = e.unit,
      j = e.angle;
    if (!g || !g.length || !y) return [];
    if ((0, n.Et)(w) || a.m.isSsr) return null != (v = l(g, ((0, n.Et)(w) ? w : 0) + 1)) ? v : [];
    var E = "top" === x || "bottom" === x ? "width" : "height",
      M =
        A && "width" === E
          ? (0, i.Pu)(A, { fontSize: t, letterSpacing: r })
          : { width: 0, height: 0 },
      S = (e, n) => {
        var a,
          l = "function" == typeof O ? O(e.value, n) : e.value;
        return "width" === E
          ? ((a = (0, i.Pu)(l, { fontSize: t, letterSpacing: r })),
            o({ width: a.width + M.width, height: a.height + M.height }, j))
          : (0, i.Pu)(l, { fontSize: t, letterSpacing: r })[E];
      },
      P = g[0],
      k = g[1],
      _ = g.length >= 2 && null != P && null != k ? (0, n.sA)(k.coordinate - P.coordinate) : 1,
      I =
        ((c = "width" === E),
        (f = m.x),
        (d = m.y),
        (h = m.width),
        (p = m.height),
        1 === _
          ? { start: c ? f : d, end: c ? f + h : d + p }
          : { start: c ? f + h : d + p, end: c ? f : d });
    return "equidistantPreserveStart" === w
      ? (function (e, t, r, n, i) {
          for (
            var a, o = (n || []).slice(), c = t.start, s = t.end, f = 0, d = 1, h = c;
            d <= o.length;

          )
            if (
              (a = (function () {
                var t,
                  a = null == n ? void 0 : n[f];
                if (void 0 === a) return { v: l(n, d) };
                var o = f,
                  p = () => (void 0 === t && (t = r(a, o)), t),
                  v = a.coordinate,
                  y = 0 === f || u(e, v, p, h, s);
                (y || ((f = 0), (h = c), (d += 1)), y && ((h = v + e * (p() / 2 + i)), (f += d)));
              })())
            )
              return a.v;
          return [];
        })(_, I, S, g, b)
      : "equidistantPreserveEnd" === w
        ? (function (e, t, r, n, i) {
            var a = (n || []).slice().length;
            if (0 === a) return [];
            for (var o = t.start, l = t.end, c = 1; c <= a; c++) {
              for (
                var s, f = (a - 1) % c, d = o, h = !0, p = f;
                p < a &&
                (0 ===
                  (s = (function () {
                    var t,
                      a = n[p];
                    if (null == a) return 0;
                    var o = p,
                      c = () => (void 0 === t && (t = r(a, o)), t),
                      s = a.coordinate,
                      v = p === f || u(e, s, c, d, l);
                    if (!v) return ((h = !1), 1);
                    v && (d = s + e * (c() / 2 + i));
                  })()) ||
                  1 !== s);
                p += c
              );
              if (h) {
                for (var v = [], y = f; y < a; y += c) {
                  var g = n[y];
                  null != g && v.push(g);
                }
                return v;
              }
            }
            return [];
          })(_, I, S, g, b)
        : ("preserveStart" === w || "preserveStartEnd" === w
            ? (function (e, t, r, n, i, a) {
                var o = (n || []).slice(),
                  l = o.length,
                  c = t.start,
                  f = t.end;
                if (a) {
                  var d = n[l - 1];
                  if (null != d) {
                    var h = r(d, l - 1),
                      p = e * (d.coordinate + (e * h) / 2 - f);
                    ((o[l - 1] = d =
                      s(s({}, d), {}, { tickCoord: p > 0 ? d.coordinate - p * e : d.coordinate })),
                      null != d.tickCoord &&
                        u(e, d.tickCoord, () => h, c, f) &&
                        ((f = d.tickCoord - e * (h / 2 + i)),
                        (o[l - 1] = s(s({}, d), {}, { isShow: !0 }))));
                  }
                }
                for (
                  var v = a ? l - 1 : l,
                    y = function (t) {
                      var n,
                        a = o[t];
                      if (null == a) return 1;
                      var l = a,
                        d = () => (void 0 === n && (n = r(a, t)), n);
                      if (0 === t) {
                        var h = e * (l.coordinate - (e * d()) / 2 - c);
                        o[t] = l = s(
                          s({}, l),
                          {},
                          { tickCoord: h < 0 ? l.coordinate - h * e : l.coordinate },
                        );
                      } else o[t] = l = s(s({}, l), {}, { tickCoord: l.coordinate });
                      null != l.tickCoord &&
                        u(e, l.tickCoord, d, c, f) &&
                        ((c = l.tickCoord + e * (d() / 2 + i)),
                        (o[t] = s(s({}, l), {}, { isShow: !0 })));
                    },
                    g = 0;
                  g < v;
                  g++
                )
                  if (y(g)) continue;
                return o;
              })(_, I, S, g, b, "preserveStartEnd" === w)
            : (function (e, t, r, n, i) {
                for (
                  var a = (n || []).slice(),
                    o = a.length,
                    l = t.start,
                    c = t.end,
                    f = function (t) {
                      var n,
                        f = a[t];
                      if (null == f) return 1;
                      var d = f,
                        h = () => (void 0 === n && (n = r(f, t)), n);
                      if (t === o - 1) {
                        var p = e * (d.coordinate + (e * h()) / 2 - c);
                        a[t] = d = s(
                          s({}, d),
                          {},
                          { tickCoord: p > 0 ? d.coordinate - p * e : d.coordinate },
                        );
                      } else a[t] = d = s(s({}, d), {}, { tickCoord: d.coordinate });
                      null != d.tickCoord &&
                        u(e, d.tickCoord, h, l, c) &&
                        ((c = d.tickCoord - e * (h() / 2 + i)),
                        (a[t] = s(s({}, d), {}, { isShow: !0 })));
                    },
                    d = o - 1;
                  d >= 0;
                  d--
                )
                  if (f(d)) continue;
                return a;
              })(_, I, S, g, b)
          ).filter((e) => e.isShow);
  }
};
export default factory;
