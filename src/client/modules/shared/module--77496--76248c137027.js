// Webpack 77496
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { d: () => N });
  var n = r(12115),
    i = r(43077),
    a = r(92191),
    o = r(39168),
    l = r(87384),
    u = r(99727),
    c = r(65372),
    s = r(73252),
    f = r(10365),
    d = r(64105),
    h = r(43527),
    p = r(23651),
    v = r(99498),
    y = r(10483),
    g = r(51531),
    m = (0, n.createContext)({ grid: { stroke: "#ccc", fill: "none" } });
  m.Provider;
  var b = ["x1", "y1", "x2", "y2", "key"],
    x = ["offset"],
    w = ["xAxisId", "yAxisId"],
    O = ["xAxisId", "yAxisId"];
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
  var S = (e) => {
    var t = e.fill;
    if (!t || "none" === t) return null;
    var r = e.fillOpacity,
      i = e.x,
      a = e.y,
      o = e.width,
      l = e.height,
      u = e.ry;
    return n.createElement("rect", {
      x: i,
      y: a,
      ry: u,
      width: o,
      height: l,
      stroke: "none",
      fill: t,
      fillOpacity: r,
      className: "recharts-cartesian-grid-bg",
    });
  };
  function P(e) {
    var t = e.option,
      r = e.lineItemProps;
    if (n.isValidElement(t)) i = n.cloneElement(t, r);
    else if ("function" == typeof t) i = t(r);
    else {
      var i,
        a,
        o = r.x1,
        l = r.y1,
        u = r.x2,
        c = r.y2,
        s = r.key,
        f = M(r, b),
        d = null != (a = (0, p.uZ)(f)) ? a : {},
        h = (d.offset, M(d, x)),
        v = Array.isArray(h.strokeDasharray) ? h.strokeDasharray.join(",") : h.strokeDasharray;
      i = n.createElement(
        "line",
        E({}, h, { strokeDasharray: v, x1: o, y1: l, x2: u, y2: c, fill: "none", key: s }),
      );
    }
    return i;
  }
  function k(e) {
    var t = e.x,
      r = e.width,
      i = e.horizontal,
      a = void 0 === i || i,
      o = e.horizontalPoints;
    if (!a || !o || !o.length) return null;
    (e.xAxisId, e.yAxisId);
    var l = M(e, w),
      u = o.map((e, i) => {
        var o = j(
          j({}, l),
          {},
          { x1: t, y1: e, x2: t + r, y2: e, key: "line-".concat(i), index: i },
        );
        return n.createElement(P, { key: "line-".concat(i), option: a, lineItemProps: o });
      });
    return n.createElement("g", { className: "recharts-cartesian-grid-horizontal" }, u);
  }
  function _(e) {
    var t = e.y,
      r = e.height,
      i = e.vertical,
      a = void 0 === i || i,
      o = e.verticalPoints;
    if (!a || !o || !o.length) return null;
    (e.xAxisId, e.yAxisId);
    var l = M(e, O),
      u = o.map((e, i) => {
        var o = j(
          j({}, l),
          {},
          { x1: e, y1: t, x2: e, y2: t + r, key: "line-".concat(i), index: i },
        );
        return n.createElement(P, { option: a, lineItemProps: o, key: "line-".concat(i) });
      });
    return n.createElement("g", { className: "recharts-cartesian-grid-vertical" }, u);
  }
  function I(e) {
    var t = e.horizontalFill,
      r = e.fillOpacity,
      i = e.x,
      a = e.y,
      o = e.width,
      l = e.height,
      u = e.horizontalPoints,
      c = e.horizontal;
    if (!(void 0 === c || c) || !t || !t.length || null == u) return null;
    var s = u.map((e) => Math.round(e + a - a)).sort((e, t) => e - t);
    a !== s[0] && s.unshift(0);
    var f = s.map((e, u) => {
      var c = s[u + 1],
        f = null == c ? a + l - e : c - e;
      if (f <= 0) return null;
      var d = u % t.length;
      return n.createElement("rect", {
        key: "react-".concat(u),
        y: e,
        x: i,
        height: f,
        width: o,
        stroke: "none",
        fill: t[d],
        fillOpacity: r,
        className: "recharts-cartesian-grid-bg",
      });
    });
    return n.createElement("g", { className: "recharts-cartesian-gridstripes-horizontal" }, f);
  }
  function C(e) {
    var t = e.vertical,
      r = e.verticalFill,
      i = e.fillOpacity,
      a = e.x,
      o = e.y,
      l = e.width,
      u = e.height,
      c = e.verticalPoints;
    if (!(void 0 === t || t) || !r || !r.length) return null;
    var s = c.map((e) => Math.round(e + a - a)).sort((e, t) => e - t);
    a !== s[0] && s.unshift(0);
    var f = s.map((e, t) => {
      var c = s[t + 1],
        f = null == c ? a + l - e : c - e;
      if (f <= 0) return null;
      var d = t % r.length;
      return n.createElement("rect", {
        key: "react-".concat(t),
        x: e,
        y: o,
        width: f,
        height: u,
        stroke: "none",
        fill: r[d],
        fillOpacity: i,
        className: "recharts-cartesian-grid-bg",
      });
    });
    return n.createElement("g", { className: "recharts-cartesian-gridstripes-vertical" }, f);
  }
  var D = (e, t) => {
      var r = e.xAxis,
        n = e.width,
        i = e.height,
        a = e.offset;
      return (0, o.PW)(
        (0, l.f)(
          j(
            j(j({}, u.F), r),
            {},
            { ticks: (0, o.Rh)(r, !0), viewBox: { x: 0, y: 0, width: n, height: i } },
          ),
        ),
        a.left,
        a.left + a.width,
        t,
      );
    },
    T = (e, t) => {
      var r = e.yAxis,
        n = e.width,
        i = e.height,
        a = e.offset;
      return (0, o.PW)(
        (0, l.f)(
          j(
            j(j({}, u.F), r),
            {},
            { ticks: (0, o.Rh)(r, !0), viewBox: { x: 0, y: 0, width: n, height: i } },
          ),
        ),
        a.top,
        a.top + a.height,
        t,
      );
    },
    z = {
      horizontal: !0,
      vertical: !0,
      horizontalPoints: [],
      verticalPoints: [],
      verticalFill: [],
      horizontalFill: [],
      xAxisId: 0,
      yAxisId: 0,
      syncWithTicks: !1,
      zIndex: g.I.grid,
    };
  function N(e) {
    var t,
      r,
      o,
      l,
      u,
      p,
      g = (0, c.yi)(),
      b = (0, c.rY)(),
      x = (0, c.W7)(),
      w = j(
        j({}, (0, h.e)(e, z)),
        {},
        {
          x: (0, a.Et)(e.x) ? e.x : x.left,
          y: (0, a.Et)(e.y) ? e.y : x.top,
          width: (0, a.Et)(e.width) ? e.width : x.width,
          height: (0, a.Et)(e.height) ? e.height : x.height,
        },
      ),
      O = w.xAxisId,
      A = w.yAxisId,
      M = w.x,
      P = w.y,
      N = w.width,
      L = w.height,
      R = w.syncWithTicks,
      U = w.horizontalValues,
      $ = w.verticalValues,
      F = (0, d.r)(),
      B = (0, f.G)((e) => (0, s.ZB)(e, "xAxis", O, F)),
      H = (0, f.G)((e) => (0, s.ZB)(e, "yAxis", A, F)),
      G = (0, n.useContext)(m),
      Z = {
        stroke: null != (t = w.stroke) ? t : G.grid.stroke,
        strokeWidth: null != (r = w.strokeWidth) ? r : G.grid.strokeWidth,
        strokeOpacity: null != (o = w.strokeOpacity) ? o : G.grid.strokeOpacity,
        strokeDasharray: null != (l = w.strokeDasharray) ? l : G.grid.strokeDasharray,
      };
    if (!(0, v.F)(N) || !(0, v.F)(L) || !(0, a.Et)(M) || !(0, a.Et)(P)) return null;
    var W = w.verticalCoordinatesGenerator || D,
      K = w.horizontalCoordinatesGenerator || T,
      V = w.horizontalPoints,
      q = w.verticalPoints;
    if ((!V || !V.length) && "function" == typeof K) {
      var Y = U && U.length,
        X = K(
          {
            yAxis: H ? j(j({}, H), {}, { ticks: Y ? U : H.ticks }) : void 0,
            width: null != g ? g : N,
            height: null != b ? b : L,
            offset: x,
          },
          !!Y || R,
        );
      ((0, i.R)(
        Array.isArray(X),
        "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(
          typeof X,
          "]",
        ),
      ),
        Array.isArray(X) && (V = X));
    }
    if ((!q || !q.length) && "function" == typeof W) {
      var J = $ && $.length,
        Q = W(
          {
            xAxis: B ? j(j({}, B), {}, { ticks: J ? $ : B.ticks }) : void 0,
            width: null != g ? g : N,
            height: null != b ? b : L,
            offset: x,
          },
          !!J || R,
        );
      ((0, i.R)(
        Array.isArray(Q),
        "verticalCoordinatesGenerator should return Array but instead it returned [".concat(
          typeof Q,
          "]",
        ),
      ),
        Array.isArray(Q) && (q = Q));
    }
    return n.createElement(
      y.g,
      { zIndex: w.zIndex },
      n.createElement(
        "g",
        { className: "recharts-cartesian-grid" },
        n.createElement(S, {
          fill: null != (u = w.fill) ? u : G.grid.fill,
          fillOpacity: null != (p = w.fillOpacity) ? p : G.grid.fillOpacity,
          x: w.x,
          y: w.y,
          width: w.width,
          height: w.height,
          ry: w.ry,
        }),
        n.createElement(I, E({}, w, { horizontalPoints: V })),
        n.createElement(C, E({}, w, { verticalPoints: q })),
        n.createElement(k, E({}, w, Z, { offset: x, horizontalPoints: V, xAxis: B, yAxis: H })),
        n.createElement(_, E({}, w, Z, { offset: x, verticalPoints: q, xAxis: B, yAxis: H })),
      ),
    );
  }
  N.displayName = "CartesianGrid";
};
export default factory;
