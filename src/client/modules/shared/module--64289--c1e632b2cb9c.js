// Webpack 64289
const factory = (e, t, r) => {
  "use strict";
  r.d(t, {
    aX: () => F,
    dS: () => L,
    BZ: () => R,
    pg: () => N,
    yn: () => $,
    r1: () => I,
    dp: () => T,
    u9: () => U,
    fW: () => S,
  });
  var n = r(23742),
    i = r(25129),
    a = r(10365),
    o = r(39168),
    l = r(57346),
    u = r(541),
    c = r(73252),
    s = r(90744),
    f = r(65372),
    d = r(21877),
    h = r(30451),
    p = r(36544),
    v = r(90738),
    y = r(12979),
    g = r(13530),
    m = r(3608),
    b = r(5768),
    x = r(5364),
    w = r(51511),
    O = r(21739),
    A = r(92191);
  function j(e, t) {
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
  function E(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? j(Object(r), !0).forEach(function (t) {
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
          : j(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  var M = (e, t, r, n, i) => {
      var a = null != (p = null == t ? void 0 : t.length) ? p : 0;
      if (a <= 1 || null == e) return 0;
      if ("angleAxis" === n && null != i && 1e-6 >= Math.abs(Math.abs(i[1] - i[0]) - 360))
        for (
          var o = i[1] - i[0],
            l = (t, r, n) => [e, e + o, e - o].some((e) => (n ? e >= t : e > t) && e <= r),
            u = 0;
          u < a;
          u++
        ) {
          var c,
            s =
              u > 0
                ? null == (v = r[u - 1])
                  ? void 0
                  : v.coordinate
                : null == (y = r[a - 1])
                  ? void 0
                  : y.coordinate,
            f = null == (g = r[u]) ? void 0 : g.coordinate,
            d =
              u >= a - 1
                ? null == (m = r[0])
                  ? void 0
                  : m.coordinate
                : null == (b = r[u + 1])
                  ? void 0
                  : b.coordinate,
            h = void 0;
          if (null != s && null != f && null != d) {
            if ((0, A.sA)(f - s) !== (0, A.sA)(d - f)) {
              var p,
                v,
                y,
                g,
                m,
                b,
                x,
                w = [];
              if ((0, A.sA)(d - f) === (0, A.sA)(i[1] - i[0])) {
                h = d;
                var O = f + i[1] - i[0];
                ((w[0] = Math.min(O, (O + s) / 2)), (w[1] = Math.max(O, (O + s) / 2)));
              } else {
                h = s;
                var j = d + i[1] - i[0];
                ((w[0] = Math.min(f, (j + f) / 2)), (w[1] = Math.max(f, (j + f) / 2)));
              }
              var E = [Math.min(f, (h + f) / 2), Math.max(f, (h + f) / 2)];
              if (l(E[0], E[1], !1) || l(w[0], w[1], !0))
                return null == (x = r[u]) ? void 0 : x.index;
            } else if (l((Math.min(s, d) + f) / 2, (Math.max(s, d) + f) / 2, !1))
              return null == (c = r[u]) ? void 0 : c.index;
          }
        }
      else if (t)
        for (var M = 0; M < a; M++) {
          var S = t[M];
          if (null != S) {
            var P = t[M + 1],
              k = t[M - 1];
            if (
              (0 === M && null != P && e <= (S.coordinate + P.coordinate) / 2) ||
              (M === a - 1 && null != k && e > (S.coordinate + k.coordinate) / 2) ||
              (M > 0 &&
                M < a - 1 &&
                null != k &&
                null != P &&
                e > (S.coordinate + k.coordinate) / 2 &&
                e <= (S.coordinate + P.coordinate) / 2)
            )
              return S.index;
          }
        }
      return -1;
    },
    S = () => (0, a.G)(s.iO),
    P = (e, t) => t,
    k = (e, t, r) => r,
    _ = (e, t, r, n) => n,
    I = (0, n.Mz)(u.R4, (e) => (0, i.U)(e, (e) => e.coordinate)),
    C = (0, n.Mz)([x.J, P, k, _], v.i),
    D = (0, n.Mz)([C, u.n4, c.K6, u.FO], y.P),
    T = (e, t, r) => {
      if (null != t) {
        var n = (0, x.J)(e);
        return "axis" === t
          ? "hover" === r
            ? n.axisInteraction.hover.dataKey
            : n.axisInteraction.click.dataKey
          : "hover" === r
            ? n.itemInteraction.hover.dataKey
            : n.itemInteraction.click.dataKey;
      }
    },
    z = (0, n.Mz)([x.J, P, k, _], m.q),
    N = (0, n.Mz)([h.Lp, h.A$, f.fz, d.HZ, u.R4, _, z], g.o),
    L = (0, n.Mz)([C, N], (e, t) => {
      var r;
      return null != (r = e.coordinate) ? r : t;
    }),
    R = (0, n.Mz)([u.R4, D], p.E),
    U = (0, n.Mz)([z, D, l.LF, c.K6, R, b.x, P], w.N),
    $ = (0, n.Mz)([C, D], (e, t) => ({ isActive: e.active && null != t, activeIndex: t })),
    F = (e, t, r, n, i, a, l, u) => {
      if (e && t && n && i && a) {
        if ("horizontal" === t || "vertical" === t) {
          var c = e,
            s = t,
            f = n,
            d = i,
            h = a,
            p = l,
            v = u;
          if (
            c &&
            f &&
            d &&
            h &&
            ((y = c.relativeX),
            (g = c.relativeY),
            y >= v.left && y <= v.left + v.width && g >= v.top && g <= v.top + v.height)
          ) {
            var y,
              g,
              m = M((0, o.sr)(c, s), p, h, f, d),
              b = ((e, t, r, n) => {
                var i = t.find((e) => e && e.index === r);
                if (i) {
                  if ("horizontal" === e) return { x: i.coordinate, y: n.relativeY };
                  if ("vertical" === e) return { x: n.relativeX, y: i.coordinate };
                }
                return { x: 0, y: 0 };
              })(s, h, m, c);
            return { activeIndex: String(m), activeCoordinate: b };
          }
          return;
        }
        if (e && n && i && a && r) {
          var x = (0, O.yy)(e, r);
          if (x) {
            var w = M((0, o.eB)(x, t), l, a, n, i),
              A = ((e, t, r, n) => {
                var i = t.find((e) => e && e.index === r);
                if (i) {
                  if ("centric" === e) {
                    var a = i.coordinate,
                      o = n.radius;
                    return E(E(E({}, n), (0, O.IZ)(n.cx, n.cy, o, a)), {}, { angle: a, radius: o });
                  }
                  var l = i.coordinate,
                    u = n.angle;
                  return E(E(E({}, n), (0, O.IZ)(n.cx, n.cy, l, u)), {}, { angle: u, radius: l });
                }
                return {
                  angle: 0,
                  clockWise: !1,
                  cx: 0,
                  cy: 0,
                  endAngle: 0,
                  innerRadius: 0,
                  outerRadius: 0,
                  radius: 0,
                  startAngle: 0,
                  x: 0,
                  y: 0,
                };
              })(t, a, w, x);
            return { activeIndex: String(w), activeCoordinate: A };
          }
          return;
        }
      }
    };
};
export default factory;
