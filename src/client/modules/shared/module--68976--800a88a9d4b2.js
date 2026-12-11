// Webpack 68976
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Be: () => m, Cv: () => j, D0: () => M, Gl: () => b, Dc: () => E });
  var n = r(23742),
    i = r(30451),
    a = r(21877),
    o = r(21739),
    l = r(92191),
    u = r(51531),
    c = {
      allowDecimals: !1,
      allowDuplicatedCategory: !0,
      allowDataOverflow: !1,
      angle: 0,
      angleAxisId: 0,
      axisLine: !0,
      axisLineType: "polygon",
      cx: 0,
      cy: 0,
      hide: !1,
      includeHidden: !1,
      label: !1,
      niceTicks: "auto",
      orientation: "outer",
      reversed: !1,
      scale: "auto",
      tick: !0,
      tickLine: !0,
      tickSize: 8,
      type: "auto",
      zIndex: u.I.axis,
    },
    s = {
      allowDataOverflow: !1,
      allowDecimals: !1,
      allowDuplicatedCategory: !0,
      angle: 0,
      axisLine: !0,
      includeHidden: !1,
      hide: !1,
      niceTicks: "auto",
      label: !1,
      orientation: "right",
      radiusAxisId: 0,
      reversed: !1,
      scale: "auto",
      stroke: "#ccc",
      tick: !0,
      tickCount: 5,
      tickLine: !0,
      type: "auto",
      zIndex: u.I.axis,
    },
    f = r(11792),
    d = r(65372),
    h = r(87485);
  function p(e, t) {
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
  function v(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? p(Object(r), !0).forEach(function (t) {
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
          : p(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  var y = {
      allowDataOverflow: c.allowDataOverflow,
      allowDecimals: c.allowDecimals,
      allowDuplicatedCategory: !1,
      dataKey: void 0,
      domain: void 0,
      id: c.angleAxisId,
      includeHidden: !1,
      name: void 0,
      reversed: c.reversed,
      scale: c.scale,
      tick: c.tick,
      tickCount: void 0,
      ticks: void 0,
      type: c.type,
      unit: void 0,
      niceTicks: "auto",
    },
    g = {
      allowDataOverflow: s.allowDataOverflow,
      allowDecimals: s.allowDecimals,
      allowDuplicatedCategory: s.allowDuplicatedCategory,
      dataKey: void 0,
      domain: void 0,
      id: s.radiusAxisId,
      includeHidden: s.includeHidden,
      name: void 0,
      reversed: s.reversed,
      scale: s.scale,
      tick: s.tick,
      tickCount: s.tickCount,
      ticks: void 0,
      type: s.type,
      unit: void 0,
      niceTicks: "auto",
    },
    m = (0, n.Mz)(
      [
        (e, t) => {
          if (null != t) return e.polarAxis.angleAxis[t];
        },
        d.RT,
      ],
      (e, t) => {
        if (null != e) return e;
        var r,
          n = null != (r = (0, h.a)(t, "angleAxis", y.type)) ? r : "category";
        return v(v({}, y), {}, { type: n });
      },
    ),
    b = (0, n.Mz)([(e, t) => e.polarAxis.radiusAxis[t], d.RT], (e, t) => {
      if (null != e) return e;
      var r,
        n = null != (r = (0, h.a)(t, "radiusAxis", g.type)) ? r : "category";
      return v(v({}, g), {}, { type: n });
    }),
    x = (e) => e.polarOptions,
    w = (0, n.Mz)([i.Lp, i.A$, a.HZ], o.lY),
    O = (0, n.Mz)([x, w], (e, t) => {
      if (null != e) return (0, l.F4)(e.innerRadius, t, 0);
    }),
    A = (0, n.Mz)([x, w], (e, t) => {
      if (null != e) return (0, l.F4)(e.outerRadius, t, 0.8 * t);
    }),
    j = (0, n.Mz)([x], (e) => (null == e ? [0, 0] : [e.startAngle, e.endAngle]));
  (0, n.Mz)([m, j], f.I);
  var E = (0, n.Mz)([w, O, A], (e, t, r) => {
    if (null != e && null != t && null != r) return [t, r];
  });
  (0, n.Mz)([b, E], f.I);
  var M = (0, n.Mz)([d.fz, x, O, A, i.Lp, i.A$], (e, t, r, n, i, a) => {
    if (("centric" === e || "radial" === e) && null != t && null != r && null != n) {
      var o = t.cx,
        u = t.cy,
        c = t.startAngle,
        s = t.endAngle;
      return {
        cx: (0, l.F4)(o, i, i / 2),
        cy: (0, l.F4)(u, a, a / 2),
        innerRadius: r,
        outerRadius: n,
        startAngle: c,
        endAngle: s,
        clockWise: !1,
      };
    }
  });
};
export default factory;
