// Webpack 32539
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { W: () => M });
  var n = r(12115),
    i = r(29722),
    a = r(99727),
    o = r(10365),
    l = r(26028),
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
    var t = (0, o.j)(),
      r = (0, n.useRef)(null),
      i = (0, p.kz)(),
      a = e.type,
      u = O(e, y),
      c = (0, v.a)(i, "xAxis", a),
      s = (0, n.useMemo)(() => {
        if (null != c) return w(w({}, u), {}, { type: c });
      }, [u, c]);
    return (
      (0, n.useLayoutEffect)(() => {
        null != s &&
          (null === r.current
            ? t((0, l.Vi)(s))
            : r.current !== s && t((0, l.m2)({ prev: r.current, next: s })),
          (r.current = s));
      }, [s, t]),
      (0, n.useLayoutEffect)(
        () => () => {
          r.current && (t((0, l.MC)(r.current)), (r.current = null));
        },
        [t],
      ),
      null
    );
  }
  var j = (e) => {
      var t = e.xAxisId,
        r = e.className,
        d = e.height,
        h = e.label,
        p = (0, n.useRef)(null),
        v = (0, n.useRef)(null),
        y = (0, o.G)(c.c2),
        x = (0, s.r)(),
        w = (0, o.j)(),
        A = "xAxis",
        j = (0, o.G)((e) => (0, u.Zi)(e, A, t, x)),
        E = (0, o.G)((e) => (0, u.Lw)(e, t)),
        M = (0, o.G)((e) => (0, u.L$)(e, t)),
        S = (0, o.G)((e) => (0, u.y7)(e, t));
      if (
        ((0, n.useLayoutEffect)(() => {
          if (!("auto" !== d || !E || (0, f.ZY)(h) || (0, n.isValidElement)(h)) && null != S) {
            var e = p.current;
            if (e) {
              var r = e.getCalculatedHeight();
              Math.round(E.height) !== Math.round(r) && w((0, l.G5)({ id: t, height: r }));
            }
          }
        }, [j, E, w, h, t, d, S]),
        null == E || null == M || null == S)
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
          x: M.x,
          y: M.y,
          width: E.width,
          height: E.height,
          className: (0, i.$)("recharts-".concat(A, " ").concat(A), r),
          viewBox: y,
          ticks: j,
          axisType: A,
          axisId: t,
        }),
      );
    },
    E = {
      allowDataOverflow: u.PU.allowDataOverflow,
      allowDecimals: u.PU.allowDecimals,
      allowDuplicatedCategory: u.PU.allowDuplicatedCategory,
      angle: u.PU.angle,
      axisLine: a.F.axisLine,
      height: u.PU.height,
      hide: !1,
      includeHidden: u.PU.includeHidden,
      interval: u.PU.interval,
      label: !1,
      minTickGap: u.PU.minTickGap,
      mirror: u.PU.mirror,
      orientation: u.PU.orientation,
      padding: u.PU.padding,
      reversed: u.PU.reversed,
      scale: u.PU.scale,
      tick: u.PU.tick,
      tickCount: u.PU.tickCount,
      tickLine: a.F.tickLine,
      tickSize: a.F.tickSize,
      type: u.PU.type,
      niceTicks: u.PU.niceTicks,
      xAxisId: 0,
    },
    M = n.memo((e) => {
      var t = (0, d.e)(e, E);
      return n.createElement(
        n.Fragment,
        null,
        n.createElement(A, {
          allowDataOverflow: t.allowDataOverflow,
          allowDecimals: t.allowDecimals,
          allowDuplicatedCategory: t.allowDuplicatedCategory,
          angle: t.angle,
          dataKey: t.dataKey,
          domain: t.domain,
          height: t.height,
          hide: t.hide,
          id: t.xAxisId,
          includeHidden: t.includeHidden,
          interval: t.interval,
          minTickGap: t.minTickGap,
          mirror: t.mirror,
          name: t.name,
          orientation: t.orientation,
          padding: t.padding,
          reversed: t.reversed,
          scale: t.scale,
          tick: t.tick,
          tickCount: t.tickCount,
          tickFormatter: t.tickFormatter,
          ticks: t.ticks,
          type: t.type,
          unit: t.unit,
          niceTicks: t.niceTicks,
        }),
        n.createElement(j, t),
      );
    }, h.Q);
  M.displayName = "XAxis";
};
export default factory;
