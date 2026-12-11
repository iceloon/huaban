// Webpack 59656
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { h: () => M });
  var n = r(12115),
    i = r(29722),
    a = r(99727),
    o = r(26028),
    l = r(10365),
    u = r(73252),
    c = r(21877),
    s = r(64105),
    f = r(97921),
    d = r(43527),
    h = r(93189),
    p = r(65372),
    v = r(87485),
    y = ["type"],
    g = ["dangerouslySetInnerHTML", "ticks", "scale"],
    m = ["id", "scale"];
  function b() {
    return (b = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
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
  function O(e, t) {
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
  function A(e) {
    var t = (0, l.j)(),
      r = (0, n.useRef)(null),
      i = (0, p.kz)(),
      a = e.type,
      u = O(e, y),
      c = (0, v.a)(i, "yAxis", a),
      s = (0, n.useMemo)(() => {
        if (null != c) return w(w({}, u), {}, { type: c });
      }, [c, u]);
    return (
      (0, n.useLayoutEffect)(() => {
        null != s &&
          (null === r.current
            ? t((0, o.cU)(s))
            : r.current !== s && t((0, o.hd)({ prev: r.current, next: s })),
          (r.current = s));
      }, [s, t]),
      (0, n.useLayoutEffect)(
        () => () => {
          r.current && (t((0, o.fR)(r.current)), (r.current = null));
        },
        [t],
      ),
      null
    );
  }
  function j(e) {
    var t = e.yAxisId,
      r = e.className,
      d = e.width,
      h = e.label,
      p = (0, n.useRef)(null),
      v = (0, n.useRef)(null),
      y = (0, l.G)(c.c2),
      x = (0, s.r)(),
      w = (0, l.j)(),
      A = "yAxis",
      j = (0, l.G)((e) => (0, u.wP)(e, t)),
      E = (0, l.G)((e) => (0, u.KR)(e, t)),
      M = (0, l.G)((e) => (0, u.Zi)(e, A, t, x)),
      S = (0, l.G)((e) => (0, u.hc)(e, t));
    if (
      ((0, n.useLayoutEffect)(() => {
        if (!("auto" !== d || !j || (0, f.ZY)(h) || (0, n.isValidElement)(h)) && null != S) {
          var e = p.current;
          if (e) {
            var r = e.getCalculatedWidth();
            Math.round(j.width) !== Math.round(r) && w((0, o.QG)({ id: t, width: r }));
          }
        }
      }, [M, j, w, h, t, d, S]),
      null == j || null == E || null == S)
    )
      return null;
    (e.dangerouslySetInnerHTML, e.ticks, e.scale);
    var P = O(e, g);
    (S.id, S.scale);
    var k = O(S, m);
    return n.createElement(
      a.u,
      b({}, P, k, {
        ref: p,
        labelRef: v,
        x: E.x,
        y: E.y,
        tickTextProps: "auto" === d ? { width: void 0 } : { width: d },
        width: j.width,
        height: j.height,
        className: (0, i.$)("recharts-".concat(A, " ").concat(A), r),
        viewBox: y,
        ticks: M,
        axisType: A,
        axisId: t,
      }),
    );
  }
  var E = {
      allowDataOverflow: u.cd.allowDataOverflow,
      allowDecimals: u.cd.allowDecimals,
      allowDuplicatedCategory: u.cd.allowDuplicatedCategory,
      angle: u.cd.angle,
      axisLine: a.F.axisLine,
      hide: !1,
      includeHidden: u.cd.includeHidden,
      interval: u.cd.interval,
      label: !1,
      minTickGap: u.cd.minTickGap,
      mirror: u.cd.mirror,
      orientation: u.cd.orientation,
      padding: u.cd.padding,
      reversed: u.cd.reversed,
      scale: u.cd.scale,
      tick: u.cd.tick,
      tickCount: u.cd.tickCount,
      tickLine: a.F.tickLine,
      tickSize: a.F.tickSize,
      type: u.cd.type,
      niceTicks: u.cd.niceTicks,
      width: u.cd.width,
      yAxisId: 0,
    },
    M = n.memo((e) => {
      var t = (0, d.e)(e, E);
      return n.createElement(
        n.Fragment,
        null,
        n.createElement(A, {
          interval: t.interval,
          id: t.yAxisId,
          scale: t.scale,
          type: t.type,
          domain: t.domain,
          allowDataOverflow: t.allowDataOverflow,
          dataKey: t.dataKey,
          allowDuplicatedCategory: t.allowDuplicatedCategory,
          allowDecimals: t.allowDecimals,
          tickCount: t.tickCount,
          padding: t.padding,
          includeHidden: t.includeHidden,
          reversed: t.reversed,
          ticks: t.ticks,
          width: t.width,
          orientation: t.orientation,
          mirror: t.mirror,
          hide: t.hide,
          unit: t.unit,
          name: t.name,
          angle: t.angle,
          minTickGap: t.minTickGap,
          tick: t.tick,
          tickFormatter: t.tickFormatter,
          niceTicks: t.niceTicks,
        }),
        n.createElement(j, t),
      );
    }, h.Q);
  M.displayName = "YAxis";
};
export default factory;
