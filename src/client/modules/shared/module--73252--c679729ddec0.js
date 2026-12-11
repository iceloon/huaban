// Webpack 73252
const factory = (e, t, r) => {
  "use strict";
  r.d(t, {
    G2: () => eO,
    q: () => e1,
    tP: () => te,
    g1: () => ta,
    iv: () => tg,
    Nk: () => ex,
    EZ: () => eH,
    pM: () => ez,
    Oz: () => eQ,
    tF: () => tD,
    rj: () => eg,
    ec: () => ed,
    bb: () => e5,
    xp: () => tn,
    wL: () => e9,
    MK: () => eD,
    IO: () => ev,
    P9: () => eK,
    S5: () => eL,
    PU: () => J,
    cd: () => et,
    eo: () => ec,
    yi: () => eB,
    CH: () => eF,
    ZB: () => tz,
    D5: () => th,
    Gx: () => tR,
    BQ: () => tC,
    _y: () => tF,
    um: () => eu,
    gT: () => eq,
    Kr: () => eW,
    $X: () => eX,
    TC: () => eT,
    Zi: () => tN,
    CR: () => tL,
    Dn: () => e_,
    K6: () => eI,
    ld: () => es,
    L$: () => tk,
    Vj: () => tf,
    Rl: () => ee,
    y7: () => Q,
    Lw: () => tM,
    KR: () => t_,
    Sl: () => td,
    sf: () => en,
    hc: () => er,
    wP: () => tI,
  });
  var n = r(23742),
    i = r(64280);
  function a(e) {
    var t;
    return e
      ? ((t = e), 1 / 0 === (e = (0, i.B)(t) ? 0 / 0 : Number(t)) || -1 / 0 === e)
        ? (e < 0 ? -1 : 1) * Number.MAX_VALUE
        : e == e
          ? e
          : 0
      : 0 === e
        ? e
        : 0;
  }
  var o = r(29570);
  function l(e, t, r) {
    (r && "number" != typeof r && (0, o.g)(e, t, r) && (t = r = void 0),
      (e = a(e)),
      void 0 === t ? ((t = e), (e = 0)) : (t = a(t)),
      (r = void 0 === r ? (e < t ? 1 : -1) : a(r)));
    let n = Math.max(Math.ceil((t - e) / (r || 1)), 0),
      i = Array(n);
    for (let t = 0; t < n; t++) ((i[t] = e), (e += r));
    return i;
  }
  var u = r(65372),
    c = r(39168),
    s = r(57346),
    f = r(29482),
    d = r(92191),
    h = r(99498),
    p = r(21108),
    v = r.n(p);
  function y(e) {
    return 0 === e ? 1 : Math.floor(new (v())(e).abs().log(10).toNumber()) + 1;
  }
  function g(e, t, r) {
    for (var n = new (v())(e), i = 0, a = []; n.lt(t) && i < 1e5; )
      (a.push(n.toNumber()), (n = n.add(r)), i++);
    return a;
  }
  function m(e, t) {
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
          if ("string" == typeof e) return b(e, t);
          var r = {}.toString.call(e).slice(8, -1);
          return (
            "Object" === r && e.constructor && (r = e.constructor.name),
            "Map" === r || "Set" === r
              ? Array.from(e)
              : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                ? b(e, t)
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
  function b(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  var x = (e) => {
      var t = m(e, 2),
        r = t[0],
        n = t[1],
        i = r,
        a = n;
      return (r > n && ((i = n), (a = r)), [i, a]);
    },
    w = (e, t, r) => {
      if (e.lte(0)) return new (v())(0);
      var n = y(e.toNumber()),
        i = new (v())(10).pow(n),
        a = e.div(i),
        o = 1 !== n ? 0.05 : 0.1,
        l = new (v())(Math.ceil(a.div(o).toNumber())).add(r).mul(o).mul(i);
      return new (v())(t ? l.toNumber() : Math.ceil(l.toNumber()));
    },
    O = (e, t, r) => {
      if (e.lte(0)) return new (v())(0);
      var n,
        i = [1, 2, 2.5, 5],
        a = e.toNumber(),
        o = Math.floor(new (v())(a).abs().log(10).toNumber()),
        l = new (v())(10).pow(o),
        u = e.div(l).toNumber(),
        c = i.findIndex((e) => e >= u - 1e-10);
      if ((-1 === c && ((l = l.mul(10)), (c = 0)), (c += r) >= i.length)) {
        var s = Math.floor(c / i.length);
        ((c %= i.length), (l = l.mul(new (v())(10).pow(s))));
      }
      var f = null != (n = i[c]) ? n : 1,
        d = new (v())(f).mul(l);
      return t ? d : new (v())(Math.ceil(d.toNumber()));
    },
    A = function (e, t, r, n) {
      var i,
        a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
        o = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : w;
      if (!Number.isFinite((t - e) / (r - 1)))
        return { step: new (v())(0), tickMin: new (v())(0), tickMax: new (v())(0) };
      var l = o(new (v())(t).sub(e).div(r - 1), n, a),
        u = Math.ceil(
          (i =
            e <= 0 && t >= 0
              ? new (v())(0)
              : (i = new (v())(e).add(t).div(2)).sub(new (v())(i).mod(l)))
            .sub(e)
            .div(l)
            .toNumber(),
        ),
        c = Math.ceil(new (v())(t).sub(i).div(l).toNumber()),
        s = u + c + 1;
      return s > r
        ? A(e, t, r, n, a + 1, o)
        : (s < r && ((c = t > 0 ? c + (r - s) : c), (u = t > 0 ? u : u + (r - s))),
          { step: l, tickMin: i.sub(new (v())(u).mul(l)), tickMax: i.add(new (v())(c).mul(l)) });
    },
    j = function (e) {
      var t = m(e, 2),
        r = t[0],
        n = t[1],
        i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
        a = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "auto",
        l = Math.max(i, 2),
        u = m(x([r, n]), 2),
        c = u[0],
        s = u[1];
      if (-1 / 0 === c || 1 / 0 === s) {
        var f = 1 / 0 === s ? [c, ...Array(i - 1).fill(1 / 0)] : [...Array(i - 1).fill(-1 / 0), s];
        return r > n ? f.reverse() : f;
      }
      if (c === s)
        return ((e, t, r) => {
          var n = new (v())(1),
            i = new (v())(e);
          if (!i.isint() && r) {
            var a = Math.abs(e);
            a < 1
              ? ((n = new (v())(10).pow(y(e) - 1)),
                (i = new (v())(Math.floor(i.div(n).toNumber())).mul(n)))
              : a > 1 && (i = new (v())(Math.floor(e)));
          } else
            0 === e
              ? (i = new (v())(Math.floor((t - 1) / 2)))
              : r || (i = new (v())(Math.floor(e)));
          for (var o = Math.floor((t - 1) / 2), l = [], u = 0; u < t; u++)
            l.push(i.add(new (v())(u - o).mul(n)).toNumber());
          return l;
        })(c, i, a);
      var d = A(c, s, l, a, 0, "snap125" === o ? O : w),
        h = d.step,
        p = g(d.tickMin, d.tickMax.add(new (v())(0.1).mul(h)), h);
      return r > n ? p.reverse() : p;
    },
    E = function (e, t) {
      var r = m(e, 2),
        n = r[0],
        i = r[1],
        a = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
        o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "auto",
        l = m(x([n, i]), 2),
        u = l[0],
        c = l[1];
      if (-1 / 0 === u || 1 / 0 === c) return [n, i];
      if (u === c) return [u];
      var s = Math.max(t, 2),
        f = ("snap125" === o ? O : w)(new (v())(c).sub(u).div(s - 1), a, 0),
        d = [...g(new (v())(u), new (v())(c), f), c];
      if (!1 === a) {
        var h = (d = d.map((e) => Math.round(e))).length - 1;
        h > 0 && d[h] === d[h - 1] && (d = d.slice(0, h));
      }
      return n > i ? d.reverse() : d;
    },
    M = r(30451),
    S = r(16322),
    P = r(21877),
    k = r(41106),
    _ = r(90744),
    I = r(68976),
    C = (e, t) => t,
    D = (e, t, r) => r,
    T = r(11792),
    z = r(71615),
    N = r(62082),
    L = r(57104),
    R = r(84224),
    U = r(51547),
    $ = r(27467),
    F = r(59190),
    B = r(74463),
    H = r(41177),
    G = r(53970),
    Z = r(48746);
  function W(e, t) {
    if (e) {
      var r = null != t ? t : e.domain(),
        n = r.map((t) => {
          var r;
          return null != (r = e(t)) ? r : 0;
        }),
        i = e.range();
      if (0 !== r.length && !(i.length < 2))
        return (e) => {
          var t,
            i,
            a = (function (e, t) {
              for (var r = 0, n = e.length, i = e[0] < e[e.length - 1]; r < n; ) {
                var a = Math.floor((r + n) / 2);
                (i ? e[a] < t : e[a] > t) ? (r = a + 1) : (n = a);
              }
              return r;
            })(n, e);
          return a <= 0
            ? r[0]
            : a >= r.length
              ? r[r.length - 1]
              : Math.abs(e - (null != (t = n[a - 1]) ? t : 0)) <=
                  Math.abs(e - (null != (i = n[a]) ? i : 0))
                ? r[a - 1]
                : r[a];
        };
    }
  }
  function K(e, t) {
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
  function V(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? K(Object(r), !0).forEach(function (t) {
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
          : K(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  function q(e, t) {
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
          if ("string" == typeof e) return Y(e, t);
          var r = {}.toString.call(e).slice(8, -1);
          return (
            "Object" === r && e.constructor && (r = e.constructor.name),
            "Map" === r || "Set" === r
              ? Array.from(e)
              : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                ? Y(e, t)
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
  function Y(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  var X = [0, "auto"],
    J = {
      allowDataOverflow: !1,
      allowDecimals: !0,
      allowDuplicatedCategory: !0,
      angle: 0,
      dataKey: void 0,
      domain: void 0,
      height: 30,
      hide: !0,
      id: 0,
      includeHidden: !1,
      interval: "preserveEnd",
      minTickGap: 5,
      mirror: !1,
      name: void 0,
      orientation: "bottom",
      padding: { left: 0, right: 0 },
      reversed: !1,
      scale: "auto",
      tick: !0,
      tickCount: 5,
      tickFormatter: void 0,
      ticks: void 0,
      type: "category",
      unit: void 0,
      niceTicks: "auto",
    },
    Q = (e, t) => e.cartesianAxis.xAxis[t],
    ee = (e, t) => {
      var r = Q(e, t);
      return null == r ? J : r;
    },
    et = {
      allowDataOverflow: !1,
      allowDecimals: !0,
      allowDuplicatedCategory: !0,
      angle: 0,
      dataKey: void 0,
      domain: X,
      hide: !0,
      id: 0,
      includeHidden: !1,
      interval: "preserveEnd",
      minTickGap: 5,
      mirror: !1,
      name: void 0,
      orientation: "left",
      padding: { top: 0, bottom: 0 },
      reversed: !1,
      scale: "auto",
      tick: !0,
      tickCount: 5,
      tickFormatter: void 0,
      ticks: void 0,
      type: "number",
      unit: void 0,
      niceTicks: "auto",
      width: z.tQ,
    },
    er = (e, t) => e.cartesianAxis.yAxis[t],
    en = (e, t) => {
      var r = er(e, t);
      return null == r ? et : r;
    },
    ei = {
      domain: [0, "auto"],
      includeHidden: !1,
      reversed: !1,
      allowDataOverflow: !1,
      allowDuplicatedCategory: !1,
      dataKey: void 0,
      id: 0,
      name: "",
      range: [64, 64],
      scale: "auto",
      type: "number",
      unit: "",
    },
    ea = (e, t) => {
      var r = e.cartesianAxis.zAxis[t];
      return null == r ? ei : r;
    },
    eo = (e, t, r) => {
      switch (t) {
        case "xAxis":
          return ee(e, r);
        case "yAxis":
          return en(e, r);
        case "zAxis":
          return ea(e, r);
        case "angleAxis":
          return (0, I.Be)(e, r);
        case "radiusAxis":
          return (0, I.Gl)(e, r);
        default:
          throw Error("Unexpected axis type: ".concat(t));
      }
    },
    el = (e, t, r) => {
      switch (t) {
        case "xAxis":
          return ee(e, r);
        case "yAxis":
          return en(e, r);
        case "angleAxis":
          return (0, I.Be)(e, r);
        case "radiusAxis":
          return (0, I.Gl)(e, r);
        default:
          throw Error("Unexpected axis type: ".concat(t));
      }
    },
    eu = (e) =>
      e.graphicalItems.cartesianItems.some((e) => "bar" === e.type) ||
      e.graphicalItems.polarItems.some((e) => "radialBar" === e.type);
  function ec(e, t) {
    return (r) => {
      switch (e) {
        case "xAxis":
          return "xAxisId" in r && r.xAxisId === t;
        case "yAxis":
          return "yAxisId" in r && r.yAxisId === t;
        case "zAxis":
          return "zAxisId" in r && r.zAxisId === t;
        case "angleAxis":
          return "angleAxisId" in r && r.angleAxisId === t;
        case "radiusAxis":
          return "radiusAxisId" in r && r.radiusAxisId === t;
        default:
          return !1;
      }
    };
  }
  var es = (e) => e.graphicalItems.cartesianItems,
    ef = (0, n.Mz)([C, D], ec),
    ed = (e, t, r) =>
      e.filter(r).filter((e) => (null == t ? void 0 : t.includeHidden) === !0 || !e.hide),
    eh = (0, n.Mz)([es, eo, ef], ed, { memoizeOptions: { resultEqualityCheck: $.O } }),
    ep = (0, n.Mz)([eh], (e) => e.filter((e) => "area" === e.type || "bar" === e.type).filter(R.g)),
    ev = (e) => e.filter((e) => !("stackId" in e) || void 0 === e.stackId),
    ey = (0, n.Mz)([eh], ev),
    eg = (e) =>
      e
        .map((e) => e.data)
        .filter(Boolean)
        .flat(1),
    em = (0, n.Mz)([eh], (e) => e.some((e) => !e.data)),
    eb = (0, n.Mz)([eh], eg, { memoizeOptions: { resultEqualityCheck: $.O } }),
    ex = (e, t) => {
      var r = t.chartData,
        n = t.dataStartIndex,
        i = t.dataEndIndex;
      return e.length > 0 ? e : (void 0 === r ? [] : r).slice(n, i + 1);
    },
    ew = (0, n.Mz)([eb, s.k$], ex),
    eO = (e, t, r, n, i, a) => {
      var o = n.chartData,
        l = n.dataStartIndex,
        u = n.dataEndIndex,
        s =
          (null == t ? void 0 : t.dataKey) != null
            ? e.map((e) => ({ value: (0, c.kr)(e, t.dataKey) }))
            : r.length > 0
              ? r.map((e) => e.dataKey).flatMap((t) => e.map((e) => ({ value: (0, c.kr)(e, t) })))
              : e.map((e) => ({ value: e }));
      return i && (null == t ? void 0 : t.dataKey) != null && a.length > 0
        ? [
            ...(void 0 === o ? [] : o)
              .slice(l, u + 1)
              .map((e) => ({ value: (0, c.kr)(e, t.dataKey) }))
              .filter((e) => null != e.value),
            ...s,
          ]
        : s;
    },
    eA = (0, n.Mz)([ew, eo, eh, s.k$, em, eb], eO);
  function ej(e) {
    if ((0, d.vh)(e) || e instanceof Date) {
      var t = Number(e);
      if ((0, h.H)(t)) return t;
    }
  }
  function eE(e) {
    if (Array.isArray(e)) {
      var t = [ej(e[0]), ej(e[1])];
      return (0, f.JH)(t) ? t : void 0;
    }
    var r = ej(e);
    if (null != r) return [r, r];
  }
  function eM(e) {
    return e.map(ej).filter(d.n9);
  }
  function eS(e, t) {
    var r = ej(e),
      n = ej(t);
    return null == r && null == n ? 0 : null == r ? -1 : null == n ? 1 : r - n;
  }
  var eP = (0, n.Mz)([eA], (e) => (null == e ? void 0 : e.map((e) => e.value).sort(eS)));
  function ek(e, t) {
    switch (e) {
      case "xAxis":
        return "x" === t.direction;
      case "yAxis":
        return "y" === t.direction;
      default:
        return !1;
    }
  }
  var e_ = (e) => {
      var t = (0, F.R)(e),
        r = (0, B.M)(e);
      return el(e, t, r);
    },
    eI = (0, n.Mz)([e_], (e) => (null == e ? void 0 : e.dataKey)),
    eC = (0, n.Mz)([ep, s.k$, e_], L.A),
    eD = (e, t, r, n) =>
      Object.fromEntries(
        Object.entries(
          t.reduce((e, t) => {
            if (null == t.stackId) return e;
            var r = e[t.stackId];
            return (null == r && (r = []), r.push(t), (e[t.stackId] = r), e);
          }, {}),
        ).map((t) => {
          var i = q(t, 2),
            a = i[0],
            o = i[1],
            l = n ? [...o].reverse() : o,
            u = l.map(N.x);
          return [a, { stackedData: (0, c.yy)(e, u, r), graphicalItems: l }];
        }),
      ),
    eT = (0, n.Mz)([eC, ep, _.eC, _.Lb], eD),
    ez = (e, t, r, n) => {
      var i = t.dataStartIndex,
        a = t.dataEndIndex;
      if (null == n && "zAxis" !== r) return (0, c.Mk)(e, i, a);
    },
    eN = (0, n.Mz)([eo], (e) => e.allowDataOverflow),
    eL = (e) => {
      var t;
      if (null == e || !("domain" in e)) return X;
      if (null != e.domain) return e.domain;
      if ("ticks" in e && null != e.ticks) {
        if ("number" === e.type) {
          var r = eM(e.ticks);
          return [Math.min(...r), Math.max(...r)];
        }
        if ("category" === e.type) return e.ticks.map(String);
      }
      return null != (t = null == e ? void 0 : e.domain) ? t : X;
    },
    eR = (0, n.Mz)([eo], eL),
    eU = (0, n.Mz)([eR, eN], f.f5),
    e$ = (0, n.Mz)([eT, s.LF, C, eU], ez, { memoizeOptions: { resultEqualityCheck: U.o } }),
    eF = (e) => e.errorBars,
    eB = function () {
      for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
      var n = t.filter(Boolean);
      if (0 !== n.length) {
        var i = n.flat();
        return [Math.min(...i), Math.max(...i)];
      }
    },
    eH = function (e, t, r, n, i) {
      var a,
        o,
        l = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : [];
      if (
        (r.length > 0 &&
          r.forEach((e) => {
            var r,
              u = null != e.data ? [...e.data] : l,
              s = null == (r = n[e.id]) ? void 0 : r.filter((e) => ek(i, e));
            u.forEach((r) => {
              var n,
                i = (0, c.kr)(r, null != (n = t.dataKey) ? n : e.dataKey),
                l = (function (e, t, r) {
                  if (!r || !r.length) return [];
                  if ("number" != typeof t || (0, d.M8)(t)) {
                    if (Array.isArray(t)) {
                      var n,
                        i = eM(t);
                      i.length > 0 && (n = Math.max(...i));
                    }
                  } else n = t;
                  return null == n
                    ? []
                    : eM(
                        r.flatMap((t) => {
                          var r,
                            i,
                            a = (0, c.kr)(e, t.dataKey);
                          if (Array.isArray(a)) {
                            var o = q(a, 2);
                            ((r = o[0]), (i = o[1]));
                          } else r = i = a;
                          if ((0, h.H)(r) && (0, h.H)(i)) return [n - r, n + i];
                        }),
                      );
                })(r, i, s);
              if (l.length >= 2) {
                var u = Math.min(...l),
                  f = Math.max(...l);
                ((null == a || u < a) && (a = u), (null == o || f > o) && (o = f));
              }
              var p = eE(i);
              null != p &&
                ((a = null == a ? p[0] : Math.min(a, p[0])),
                (o = null == o ? p[1] : Math.max(o, p[1])));
            });
          }),
        (null == t ? void 0 : t.dataKey) != null &&
          0 === r.length &&
          e.forEach((e) => {
            var r = eE((0, c.kr)(e, t.dataKey));
            null != r &&
              ((a = null == a ? r[0] : Math.min(a, r[0])),
              (o = null == o ? r[1] : Math.max(o, r[1])));
          }),
        (0, h.H)(a) && (0, h.H)(o))
      )
        return [a, o];
    },
    eG = (0, n.Mz)([ew, eo, ey, eF, C, s.lm], eH, { memoizeOptions: { resultEqualityCheck: U.o } });
  function eZ(e) {
    var t = e.value;
    if ((0, d.vh)(t) || t instanceof Date) return t;
  }
  var eW = (e) => e.referenceElements.dots,
    eK = (e, t, r) =>
      e
        .filter((e) => "extendDomain" === e.ifOverflow)
        .filter((e) => ("xAxis" === t ? e.xAxisId === r : e.yAxisId === r)),
    eV = (0, n.Mz)([eW, C, D], eK),
    eq = (e) => e.referenceElements.areas,
    eY = (0, n.Mz)([eq, C, D], eK),
    eX = (e) => e.referenceElements.lines,
    eJ = (0, n.Mz)([eX, C, D], eK),
    eQ = (e, t) => {
      if (null != e) {
        var r = eM(e.map((e) => ("xAxis" === t ? e.x : e.y)));
        if (0 !== r.length) return [Math.min(...r), Math.max(...r)];
      }
    },
    e0 = (0, n.Mz)(eV, C, eQ),
    e1 = (e, t) => {
      if (null != e) {
        var r = eM(e.flatMap((e) => ["xAxis" === t ? e.x1 : e.y1, "xAxis" === t ? e.x2 : e.y2]));
        if (0 !== r.length) return [Math.min(...r), Math.max(...r)];
      }
    },
    e2 = (0, n.Mz)([eY, C], e1),
    e5 = (e, t) => {
      if (null != e) {
        var r = e.flatMap((e) =>
          "xAxis" === t
            ? (function (e) {
                if (null != e.x) return eM([e.x]);
                var t,
                  r = null == (t = e.segment) ? void 0 : t.map((e) => e.x);
                return null == r || 0 === r.length ? [] : eM(r);
              })(e)
            : (function (e) {
                if (null != e.y) return eM([e.y]);
                var t,
                  r = null == (t = e.segment) ? void 0 : t.map((e) => e.y);
                return null == r || 0 === r.length ? [] : eM(r);
              })(e),
        );
        if (0 !== r.length) return [Math.min(...r), Math.max(...r)];
      }
    },
    e3 = (0, n.Mz)([eJ, C], e5),
    e4 = (0, n.Mz)(e0, e3, e2, (e, t, r) => eB(e, r, t)),
    e9 = (e, t, r, n, i, a, o, l, u) => {
      if (null != r) return r;
      var c =
          ("vertical" === o && "xAxis" === l) || ("horizontal" === o && "yAxis" === l)
            ? eB(n, a, i)
            : eB(a, i),
        s = (0, f.v1)(t, c, e.allowDataOverflow);
      return null != s ? s : e.allowDataOverflow && null == c && null != u ? u : s;
    },
    e7 = (0, n.Mz)(
      [eo],
      (e) => {
        if (null != e && "number" === e.type && "ticks" in e && null != e.ticks) {
          var t = eM(e.ticks);
          if (0 !== t.length) return [Math.min(...t), Math.max(...t)];
        }
      },
      { memoizeOptions: { resultEqualityCheck: U.o } },
    ),
    e6 = (0, n.Mz)([eo, eR, eU, e$, eG, e4, u.fz, C, e7], e9, {
      memoizeOptions: { resultEqualityCheck: U.o },
    }),
    e8 = [0, 1],
    te = (e, t, r, n, i, a, o) => {
      if ((null != e && null != r && 0 !== r.length) || void 0 !== o) {
        var u,
          s,
          f = e.dataKey,
          h = e.type,
          p = (0, c._L)(t, a);
        return p && null == f
          ? l(0, null != (s = null == r ? void 0 : r.length) ? s : 0)
          : "category" === h
            ? ((u = n.map(eZ).filter((e) => null != e)),
              p && (null == e.dataKey || (e.allowDuplicatedCategory && (0, d.CG)(u)))
                ? l(0, n.length)
                : e.allowDuplicatedCategory
                  ? u
                  : Array.from(new Set(u)))
            : "expand" !== i || p
              ? o
              : e8;
      }
    },
    tt = (0, n.Mz)([eo, u.fz, ew, eA, _.eC, C, e6], te),
    tr = (0, n.Mz)([eo, eu, _.iO], Z.s),
    tn = (e, t, r) => {
      var n = t.niceTicks;
      if ("none" !== n) {
        var i = eL(t),
          a = Array.isArray(i) && ("auto" === i[0] || "auto" === i[1]);
        if (("snap125" === n || "adaptive" === n) && null != t && t.tickCount && (0, f.JH)(e)) {
          if (a) return j(e, t.tickCount, t.allowDecimals, n);
          if ("number" === t.type) return E(e, t.tickCount, t.allowDecimals, n);
        }
        if ("auto" === n && "linear" === r && null != t && t.tickCount) {
          if (a && (0, f.JH)(e)) return j(e, t.tickCount, t.allowDecimals, "adaptive");
          if ("number" === t.type && (0, f.JH)(e))
            return E(e, t.tickCount, t.allowDecimals, "adaptive");
        }
      }
    },
    ti = (0, n.Mz)([tt, el, tr], tn),
    ta = (e, t, r, n) => {
      if (
        "angleAxis" !== n &&
        (null == e ? void 0 : e.type) === "number" &&
        (0, f.JH)(t) &&
        Array.isArray(r) &&
        r.length > 0
      ) {
        var i, a;
        return [
          Math.min(t[0], null != (i = r[0]) ? i : 0),
          Math.max(t[1], null != (a = r[r.length - 1]) ? a : 0),
        ];
      }
      return t;
    },
    to = (0, n.Mz)([eo, tt, ti, C], ta),
    tl = (0, n.Mz)(eA, eo, (e, t) => {
      if (t && "number" === t.type) {
        var r = 1 / 0,
          n = Array.from(eM(e.map((e) => e.value))).sort((e, t) => e - t),
          i = n[0],
          a = n[n.length - 1];
        if (null == i || null == a) return 1 / 0;
        var o = a - i;
        if (0 === o) return 1 / 0;
        for (var l = 0; l < n.length - 1; l++) {
          var u = n[l],
            c = n[l + 1];
          null != u && null != c && (r = Math.min(r, c - u));
        }
        return r / o;
      }
    }),
    tu = (0, n.Mz)(
      tl,
      u.fz,
      _.gY,
      P.HZ,
      (e, t, r, n, i) => i,
      (e, t, r, n, i) => {
        if (!(0, h.H)(e)) return 0;
        var a = "vertical" === t ? n.height : n.width;
        if ("gap" === i) return (e * a) / 2;
        if ("no-gap" === i) {
          var o = (0, d.F4)(r, e * a),
            l = (e * a) / 2;
          return l - o - ((l - o) / a) * o;
        }
        return 0;
      },
    ),
    tc = (0, n.Mz)(
      ee,
      (e, t, r) => {
        var n = ee(e, t);
        return null == n || "string" != typeof n.padding ? 0 : tu(e, "xAxis", t, r, n.padding);
      },
      (e, t) => {
        if (null == e) return { left: 0, right: 0 };
        var r,
          n,
          i = e.padding;
        return "string" == typeof i
          ? { left: t, right: t }
          : {
              left: (null != (r = i.left) ? r : 0) + t,
              right: (null != (n = i.right) ? n : 0) + t,
            };
      },
    ),
    ts = (0, n.Mz)(
      en,
      (e, t, r) => {
        var n = en(e, t);
        return null == n || "string" != typeof n.padding ? 0 : tu(e, "yAxis", t, r, n.padding);
      },
      (e, t) => {
        if (null == e) return { top: 0, bottom: 0 };
        var r,
          n,
          i = e.padding;
        return "string" == typeof i
          ? { top: t, bottom: t }
          : {
              top: (null != (r = i.top) ? r : 0) + t,
              bottom: (null != (n = i.bottom) ? n : 0) + t,
            };
      },
    ),
    tf = (0, n.Mz)([P.HZ, tc, k.U, k.C, (e, t, r) => r], (e, t, r, n, i) => {
      var a = n.padding;
      return i ? [a.left, r.width - a.right] : [e.left + t.left, e.left + e.width - t.right];
    }),
    td = (0, n.Mz)([P.HZ, u.fz, ts, k.U, k.C, (e, t, r) => r], (e, t, r, n, i, a) => {
      var o = i.padding;
      return a
        ? [n.height - o.bottom, o.top]
        : "horizontal" === t
          ? [e.top + e.height - r.bottom, e.top + r.top]
          : [e.top + r.top, e.top + e.height - r.bottom];
    }),
    th = (e, t, r, n) => {
      var i;
      switch (t) {
        case "xAxis":
          return tf(e, r, n);
        case "yAxis":
          return td(e, r, n);
        case "zAxis":
          return null == (i = ea(e, r)) ? void 0 : i.range;
        case "angleAxis":
          return (0, I.Cv)(e);
        case "radiusAxis":
          return (0, I.Dc)(e, r);
        default:
          return;
      }
    },
    tp = (0, n.Mz)([eo, th], T.I),
    tv = (0, n.Mz)([tr, to], (e, t) => {
      if (null != t)
        if ("linear" !== e) return t;
        else {
          if (!(0, f.JH)(t)) {
            for (var r, n, i = 0; i < t.length; i++) {
              var a = t[i];
              (0, h.H)(a) &&
                ((void 0 === r || a < r) && (r = a), (void 0 === n || a > n) && (n = a));
            }
            return void 0 !== r && void 0 !== n ? [r, n] : void 0;
          }
          return t;
        }
    }),
    ty = (0, n.Mz)([eo, tr, tv, tp], G.S),
    tg = (e, t, r, n) => {
      if (null != r && null != r.dataKey) {
        var i = r.type,
          a = r.scale;
        if ((0, c._L)(e, n) && ("number" === i || "auto" !== a)) return t.map((e) => e.value);
      }
    },
    tm = (0, n.Mz)([u.fz, eA, el, C], tg),
    tb = (0, n.Mz)([ty], H.X);
  function tx(e, t) {
    return e.id < t.id ? -1 : +(e.id > t.id);
  }
  ((0, n.Mz)([ty], function (e) {
    if (null != e)
      return "invert" in e && "function" == typeof e.invert ? e.invert.bind(e) : W(e, void 0);
  }),
    (0, n.Mz)([ty, eP], W),
    (0, n.Mz)([eh, eF, C], (e, t, r) =>
      e
        .flatMap((e) => t[e.id])
        .filter(Boolean)
        .filter((e) => ek(r, e)),
    ));
  var tw = (e, t) => t,
    tO = (e, t, r) => r,
    tA = (0, n.Mz)(S.h, tw, tO, (e, t, r) =>
      e
        .filter((e) => e.orientation === t)
        .filter((e) => e.mirror === r)
        .sort(tx),
    ),
    tj = (0, n.Mz)(S.W, tw, tO, (e, t, r) =>
      e
        .filter((e) => e.orientation === t)
        .filter((e) => e.mirror === r)
        .sort(tx),
    ),
    tE = (e, t) => {
      var r = "number" == typeof t.height ? t.height : z.LA;
      return { width: e.width, height: r };
    },
    tM = (0, n.Mz)(P.HZ, ee, tE),
    tS = (0, n.Mz)(M.A$, P.HZ, tA, tw, tO, (e, t, r, n, i) => {
      var a,
        o = {};
      return (
        r.forEach((r) => {
          var l = tE(t, r);
          null == a &&
            (a = ((e, t, r) => {
              switch (t) {
                case "top":
                  return e.top;
                case "bottom":
                  return r - e.bottom;
                default:
                  return 0;
              }
            })(t, n, e));
          var u = ("top" === n && !i) || ("bottom" === n && i);
          ((o[r.id] = a - Number(u) * l.height), (a += (u ? -1 : 1) * l.height));
        }),
        o
      );
    }),
    tP = (0, n.Mz)(M.Lp, P.HZ, tj, tw, tO, (e, t, r, n, i) => {
      var a,
        o = {};
      return (
        r.forEach((r) => {
          var l = { width: "number" == typeof r.width ? r.width : z.tQ, height: t.height };
          null == a &&
            (a = ((e, t, r) => {
              switch (t) {
                case "left":
                  return e.left;
                case "right":
                  return r - e.right;
                default:
                  return 0;
              }
            })(t, n, e));
          var u = ("left" === n && !i) || ("right" === n && i);
          ((o[r.id] = a - Number(u) * l.width), (a += (u ? -1 : 1) * l.width));
        }),
        o
      );
    }),
    tk = (0, n.Mz)(
      [
        P.HZ,
        ee,
        (e, t) => {
          var r = ee(e, t);
          if (null != r) return tS(e, r.orientation, r.mirror);
        },
        (e, t) => t,
      ],
      (e, t, r, n) => {
        if (null != t) {
          var i = null == r ? void 0 : r[n];
          return null == i ? { x: e.left, y: 0 } : { x: e.left, y: i };
        }
      },
    ),
    t_ = (0, n.Mz)(
      [
        P.HZ,
        en,
        (e, t) => {
          var r = en(e, t);
          if (null != r) return tP(e, r.orientation, r.mirror);
        },
        (e, t) => t,
      ],
      (e, t, r, n) => {
        if (null != t) {
          var i = null == r ? void 0 : r[n];
          return null == i ? { x: 0, y: e.top } : { x: i, y: e.top };
        }
      },
    ),
    tI = (0, n.Mz)(P.HZ, en, (e, t) => ({
      width: "number" == typeof t.width ? t.width : z.tQ,
      height: e.height,
    })),
    tC = (e, t, r) => {
      switch (t) {
        case "xAxis":
          return tM(e, r).width;
        case "yAxis":
          return tI(e, r).height;
        default:
          return;
      }
    },
    tD = (e, t, r, n) => {
      if (null != r) {
        var i = r.allowDuplicatedCategory,
          a = r.type,
          o = r.dataKey,
          l = (0, c._L)(e, n),
          u = t.map((e) => e.value),
          s = u.filter((e) => null != e);
        if (o && l && "category" === a && i && (0, d.CG)(s)) return u;
      }
    },
    tT = (0, n.Mz)([u.fz, eA, eo, C], tD),
    tz = (0, n.Mz)(
      [
        u.fz,
        (e, t, r) => {
          switch (t) {
            case "xAxis":
              return ee(e, r);
            case "yAxis":
              return en(e, r);
            default:
              throw Error("Unexpected axis type: ".concat(t));
          }
        },
        tr,
        tb,
        tT,
        tm,
        th,
        ti,
        C,
      ],
      (e, t, r, n, i, a, o, l, u) => {
        if (null != t) {
          var s = (0, c._L)(e, u);
          return {
            angle: t.angle,
            interval: t.interval,
            minTickGap: t.minTickGap,
            orientation: t.orientation,
            tick: t.tick,
            tickCount: t.tickCount,
            tickFormatter: t.tickFormatter,
            ticks: t.ticks,
            type: t.type,
            unit: t.unit,
            axisType: u,
            categoricalDomain: a,
            duplicateDomain: i,
            isCategorical: s,
            niceTicks: l,
            range: o,
            realScaleType: r,
            scale: n,
          };
        }
      },
    ),
    tN = (0, n.Mz)([u.fz, el, tr, tb, ti, th, tT, tm, C], (e, t, r, n, i, a, o, l, u) => {
      if (null != t && null != n) {
        var s = (0, c._L)(e, u),
          f = t.type,
          p = t.ticks,
          v = t.tickCount,
          y = "scaleBand" === r && "function" == typeof n.bandwidth ? n.bandwidth() / 2 : 2,
          g = "category" === f && n.bandwidth ? n.bandwidth() / y : 0;
        g = "angleAxis" === u && null != a && a.length >= 2 ? 2 * (0, d.sA)(a[0] - a[1]) * g : g;
        var m = p || i;
        return m
          ? m
              .map((e, t) => {
                var r = o ? o.indexOf(e) : e,
                  i = n.map(r);
                return (0, h.H)(i) ? { index: t, coordinate: i + g, value: e, offset: g } : null;
              })
              .filter(d.n9)
          : s && l
            ? l
                .map((e, t) => {
                  var r = n.map(e);
                  return (0, h.H)(r) ? { coordinate: r + g, value: e, index: t, offset: g } : null;
                })
                .filter(d.n9)
            : n.ticks
              ? n
                  .ticks(v)
                  .map((e, t) => {
                    var r = n.map(e);
                    return (0, h.H)(r)
                      ? { coordinate: r + g, value: e, index: t, offset: g }
                      : null;
                  })
                  .filter(d.n9)
              : n
                  .domain()
                  .map((e, t) => {
                    var r = n.map(e);
                    return (0, h.H)(r)
                      ? { coordinate: r + g, value: o ? o[e] : e, index: t, offset: g }
                      : null;
                  })
                  .filter(d.n9);
      }
    }),
    tL = (0, n.Mz)([u.fz, el, tb, th, tT, tm, C], (e, t, r, n, i, a, o) => {
      if (null != t && null != r && null != n && n[0] !== n[1]) {
        var l = (0, c._L)(e, o),
          u = t.tickCount,
          s = 0;
        return ((s =
          "angleAxis" === o && (null == n ? void 0 : n.length) >= 2
            ? 2 * (0, d.sA)(n[0] - n[1]) * s
            : s),
        l && a)
          ? a
              .map((e, t) => {
                var n = r.map(e);
                return (0, h.H)(n) ? { coordinate: n + s, value: e, index: t, offset: s } : null;
              })
              .filter(d.n9)
          : r.ticks
            ? r
                .ticks(u)
                .map((e, t) => {
                  var n = r.map(e);
                  return (0, h.H)(n) ? { coordinate: n + s, value: e, index: t, offset: s } : null;
                })
                .filter(d.n9)
            : r
                .domain()
                .map((e, t) => {
                  var n = r.map(e);
                  return (0, h.H)(n)
                    ? { coordinate: n + s, value: i ? i[e] : e, index: t, offset: s }
                    : null;
                })
                .filter(d.n9);
      }
    }),
    tR = (0, n.Mz)(eo, tb, (e, t) => {
      if (null != e && null != t) return V(V({}, e), {}, { scale: t });
    }),
    tU = (0, n.Mz)([eo, tr, tt, tp], G.S),
    t$ = (0, n.Mz)([tU], H.X);
  (0, n.Mz)(
    (e, t, r) => ea(e, r),
    t$,
    (e, t) => {
      if (null != e && null != t) return V(V({}, e), {}, { scale: t });
    },
  );
  var tF = (0, n.Mz)([u.fz, S.h, S.W], (e, t, r) => {
    switch (e) {
      case "horizontal":
        return t.some((e) => e.reversed) ? "right-to-left" : "left-to-right";
      case "vertical":
        return r.some((e) => e.reversed) ? "bottom-to-top" : "top-to-bottom";
      case "centric":
      case "radial":
        return "left-to-right";
      default:
        return;
    }
  });
  (0, n.Mz)(
    [
      (e, t, r) => {
        var n;
        return null == (n = e.renderedTicks[t]) ? void 0 : n[r];
      },
    ],
    (e) => {
      if (e && 0 !== e.length)
        return (t) => {
          var r,
            n = 1 / 0,
            i = e[0];
          for (var a of e) {
            var o = Math.abs(a.coordinate - t);
            o < n && ((n = o), (i = a));
          }
          return null == (r = i) ? void 0 : r.value;
        };
    },
  );
};
export default factory;
