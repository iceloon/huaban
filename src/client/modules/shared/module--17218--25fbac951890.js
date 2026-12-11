// Webpack 17218
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { P: () => tO });
  var n = r(12115),
    i = r(2834),
    a = r(61754),
    o = r(11785),
    l = r(95295),
    u = r(74624),
    c = r(10301),
    s = r(22377),
    f = r(23742),
    d = r(65372),
    h = r(541),
    p = r(21877),
    v = r(64289),
    y = r(68976),
    g = r(59190),
    m = (0, f.Mz)([(e, t) => t, d.fz, y.D0, g.R, h.gL, h.R4, v.r1, p.HZ], v.aX),
    b = r(21433);
  function x(e) {
    var t,
      r,
      n = e.currentTarget.getBoundingClientRect();
    if ("getBBox" in e.currentTarget && "function" == typeof e.currentTarget.getBBox) {
      var i = e.currentTarget.getBBox();
      ((t = i.width > 0 ? n.width / i.width : 1), (r = i.height > 0 ? n.height / i.height : 1));
    } else {
      var a = e.currentTarget;
      ((t = a.offsetWidth > 0 ? n.width / a.offsetWidth : 1),
        (r = a.offsetHeight > 0 ? n.height / a.offsetHeight : 1));
    }
    var o = (e, i) => ({
      relativeX: Math.round((e - n.left) / t),
      relativeY: Math.round((i - n.top) / r),
    });
    return "touches" in e
      ? Array.from(e.touches).map((e) => o(e.clientX, e.clientY))
      : o(e.clientX, e.clientY);
  }
  var w = (0, o.VP)("mouseClick"),
    O = (0, o.Nc)();
  O.startListening({
    actionCreator: w,
    effect: (e, t) => {
      var r = e.payload,
        n = m(t.getState(), x(r));
      (null == n ? void 0 : n.activeIndex) != null &&
        t.dispatch(
          (0, u.jF)({
            activeIndex: n.activeIndex,
            activeDataKey: void 0,
            activeCoordinate: n.activeCoordinate,
          }),
        );
    },
  });
  var A = (0, o.VP)("mouseMove"),
    j = (0, o.Nc)(),
    E = null,
    M = null,
    S = null;
  function P(e, t) {
    return t instanceof HTMLElement
      ? "HTMLElement <".concat(t.tagName, ' class="').concat(t.className, '">')
      : t === window
        ? "global.window"
        : "children" === e && "object" == typeof t && null !== t
          ? "<<CHILDREN>>"
          : t;
  }
  j.startListening({
    actionCreator: A,
    effect: (e, t) => {
      var r = e.payload,
        n = t.getState().eventSettings,
        i = n.throttleDelay,
        a = n.throttledEvents,
        o = "all" === a || (null == a ? void 0 : a.includes("mousemove"));
      (null !== E && (cancelAnimationFrame(E), (E = null)),
        null === M || ("number" == typeof i && o) || (clearTimeout(M), (M = null)),
        (S = x(r)));
      var l = () => {
        var e = t.getState(),
          r = (0, b.au)(e, e.tooltip.settings.shared);
        if (!S) {
          ((E = null), (M = null));
          return;
        }
        if ("axis" === r) {
          var n = m(e, S);
          (null == n ? void 0 : n.activeIndex) != null
            ? t.dispatch(
                (0, u.Nt)({
                  activeIndex: n.activeIndex,
                  activeDataKey: void 0,
                  activeCoordinate: n.activeCoordinate,
                }),
              )
            : t.dispatch((0, u.xS)());
        }
        ((E = null), (M = null));
      };
      o
        ? "raf" === i
          ? (E = requestAnimationFrame(l))
          : "number" == typeof i && null === M && (M = setTimeout(l, i))
        : l();
    },
  });
  var k = r(26028),
    _ = r(54490),
    I = r(99050),
    C = (0, o.Z0)({
      name: "referenceElements",
      initialState: { dots: [], areas: [], lines: [] },
      reducers: {
        addDot: (e, t) => {
          e.dots.push(t.payload);
        },
        removeDot: (e, t) => {
          var r = (0, I.ss)(e).dots.findIndex((e) => e === t.payload);
          -1 !== r && e.dots.splice(r, 1);
        },
        addArea: (e, t) => {
          e.areas.push(t.payload);
        },
        removeArea: (e, t) => {
          var r = (0, I.ss)(e).areas.findIndex((e) => e === t.payload);
          -1 !== r && e.areas.splice(r, 1);
        },
        addLine: (e, t) => {
          e.lines.push((0, I.h4)(t.payload));
        },
        removeLine: (e, t) => {
          var r = (0, I.ss)(e).lines.findIndex((e) => e === t.payload);
          -1 !== r && e.lines.splice(r, 1);
        },
      },
    }),
    D = C.actions;
  (D.addDot, D.removeDot, D.addArea, D.removeArea, D.addLine, D.removeLine);
  var T = C.reducer,
    z = { x: 0, y: 0, width: 0, height: 0, padding: { top: 0, right: 0, bottom: 0, left: 0 } },
    N = (0, o.Z0)({
      name: "brush",
      initialState: z,
      reducers: { setBrushSettings: (e, t) => (null == t.payload ? z : t.payload) },
    });
  N.actions.setBrushSettings;
  var L = N.reducer,
    R = r(51124),
    U = {
      accessibilityLayer: !0,
      barCategoryGap: "10%",
      barGap: 4,
      barSize: void 0,
      className: void 0,
      maxBarSize: void 0,
      stackOffset: "none",
      syncId: void 0,
      syncMethod: "index",
      baseValue: void 0,
      reverseStackOrder: !1,
    },
    $ = (0, o.Z0)({
      name: "rootProps",
      initialState: U,
      reducers: {
        updateOptions: (e, t) => {
          var r;
          ((e.accessibilityLayer = t.payload.accessibilityLayer),
            (e.barCategoryGap = t.payload.barCategoryGap),
            (e.barGap = null != (r = t.payload.barGap) ? r : U.barGap),
            (e.barSize = t.payload.barSize),
            (e.maxBarSize = t.payload.maxBarSize),
            (e.stackOffset = t.payload.stackOffset),
            (e.syncId = t.payload.syncId),
            (e.syncMethod = t.payload.syncMethod),
            (e.className = t.payload.className),
            (e.baseValue = t.payload.baseValue),
            (e.reverseStackOrder = t.payload.reverseStackOrder));
        },
      },
    }),
    F = $.reducer,
    B = $.actions.updateOptions,
    H = (0, o.Z0)({
      name: "polarAxis",
      initialState: { radiusAxis: {}, angleAxis: {} },
      reducers: {
        addRadiusAxis(e, t) {
          e.radiusAxis[t.payload.id] = (0, I.h4)(t.payload);
        },
        removeRadiusAxis(e, t) {
          delete e.radiusAxis[t.payload.id];
        },
        addAngleAxis(e, t) {
          e.angleAxis[t.payload.id] = (0, I.h4)(t.payload);
        },
        removeAngleAxis(e, t) {
          delete e.angleAxis[t.payload.id];
        },
      },
    }),
    G = H.actions;
  (G.addRadiusAxis, G.removeRadiusAxis, G.addAngleAxis, G.removeAngleAxis);
  var Z = H.reducer,
    W = (0, o.Z0)({
      name: "polarOptions",
      initialState: null,
      reducers: {
        updatePolarOptions: (e, t) =>
          null === e
            ? t.payload
            : ((e.startAngle = t.payload.startAngle),
              (e.endAngle = t.payload.endAngle),
              (e.cx = t.payload.cx),
              (e.cy = t.payload.cy),
              (e.innerRadius = t.payload.innerRadius),
              (e.outerRadius = t.payload.outerRadius),
              e),
      },
    });
  W.actions.updatePolarOptions;
  var K = W.reducer,
    V = r(73252),
    q = r(12979),
    Y = (0, o.VP)("keyDown"),
    X = (0, o.VP)("focus"),
    J = (0, o.VP)("blur"),
    Q = (0, o.Nc)(),
    ee = null,
    et = null,
    er = null;
  function en(e) {
    e.persist();
    var t = e.currentTarget;
    return new Proxy(e, {
      get: (e, r) => {
        if ("currentTarget" === r) return t;
        var n = Reflect.get(e, r);
        return "function" == typeof n ? n.bind(e) : n;
      },
    });
  }
  (Q.startListening({
    actionCreator: Y,
    effect: (e, t) => {
      ((er = e.payload), null !== ee && (cancelAnimationFrame(ee), (ee = null)));
      var r = t.getState().eventSettings,
        n = r.throttleDelay,
        i = r.throttledEvents,
        a = "all" === i || i.includes("keydown");
      null === et || ("number" == typeof n && a) || (clearTimeout(et), (et = null));
      var o = () => {
        try {
          var e,
            r = t.getState();
          if (!1 === r.rootProps.accessibilityLayer) return;
          var n = r.tooltip.keyboardInteraction,
            i = er;
          if ("ArrowRight" !== i && "ArrowLeft" !== i && "Enter" !== i) return;
          var a = (0, q.P)(n, (0, h.n4)(r), (0, V.K6)(r), (0, h.FO)(r)),
            o = null == a ? -1 : Number(a),
            l = !Number.isFinite(o) || o < 0,
            c = (0, h.R4)(r),
            s = (0, h.n4)(r),
            f = (0, b.au)(r, r.tooltip.settings.shared);
          if ("Enter" === i) {
            if (l) return;
            var d = (0, v.pg)(r, f, "hover", String(n.index));
            t.dispatch((0, u.o4)({ active: !n.active, activeIndex: n.index, activeCoordinate: d }));
            return;
          }
          var p = (0, V._y)(r),
            y = "left-to-right" === p ? 1 : -1,
            g = "ArrowRight" === i ? 1 : -1;
          if (l) {
            var m = (0, V.K6)(r),
              x = (0, h.FO)(r),
              w = (e) => ({
                active: !1,
                index: String(e),
                dataKey: void 0,
                graphicalItemId: void 0,
                coordinate: void 0,
              });
            if (((e = -1), g * y > 0)) {
              for (var O = 0; O < s.length; O++)
                if (null != (0, q.P)(w(O), s, m, x)) {
                  e = O;
                  break;
                }
            } else
              for (var A = s.length - 1; A >= 0; A--)
                if (null != (0, q.P)(w(A), s, m, x)) {
                  e = A;
                  break;
                }
            if (e < 0) return;
          } else {
            e = o + g * y;
            var j = (null == c ? void 0 : c.length) || s.length;
            if (0 === j || e >= j || e < 0) return;
          }
          var E = (0, v.pg)(r, f, "hover", String(e));
          t.dispatch((0, u.o4)({ active: !0, activeIndex: e.toString(), activeCoordinate: E }));
        } finally {
          ((ee = null), (et = null));
        }
      };
      a
        ? "raf" === n
          ? (ee = requestAnimationFrame(o))
          : "number" == typeof n &&
            null === et &&
            (o(),
            (er = null),
            (et = setTimeout(() => {
              er ? o() : ((et = null), (ee = null));
            }, n)))
        : o();
    },
  }),
    Q.startListening({
      actionCreator: X,
      effect: (e, t) => {
        var r = t.getState();
        if (!1 !== r.rootProps.accessibilityLayer) {
          var n = r.tooltip.keyboardInteraction;
          if (!n.active && null == n.index) {
            var i = (0, b.au)(r, r.tooltip.settings.shared),
              a = (0, v.pg)(r, i, "hover", String("0"));
            t.dispatch((0, u.o4)({ active: !0, activeIndex: "0", activeCoordinate: a }));
          }
        }
      },
    }),
    Q.startListening({
      actionCreator: J,
      effect: (e, t) => {
        var r = t.getState();
        if (!1 !== r.rootProps.accessibilityLayer) {
          var n = r.tooltip.keyboardInteraction;
          n.active &&
            t.dispatch(
              (0, u.o4)({ active: !1, activeIndex: n.index, activeCoordinate: n.coordinate }),
            );
        }
      },
    }));
  var ei = (0, o.VP)("externalEvent"),
    ea = (0, o.Nc)(),
    eo = new Map(),
    el = new Map(),
    eu = new Map();
  ea.startListening({
    actionCreator: ei,
    effect: (e, t) => {
      var r = e.payload,
        n = r.handler,
        i = r.reactEvent;
      if (null != n) {
        var a = i.type,
          o = en(i);
        eu.set(a, { handler: n, reactEvent: o });
        var l = eo.get(a);
        void 0 !== l && (cancelAnimationFrame(l), eo.delete(a));
        var u = t.getState().eventSettings,
          c = u.throttleDelay,
          s = u.throttledEvents,
          f = "all" === s || (null == s ? void 0 : s.includes(a)),
          d = el.get(a);
        void 0 === d || ("number" == typeof c && f) || (clearTimeout(d), el.delete(a));
        var p = () => {
          var e = eu.get(a);
          try {
            if (!e) return;
            var r = e.handler,
              n = e.reactEvent,
              i = t.getState(),
              o = {
                activeCoordinate: (0, h.eE)(i),
                activeDataKey: (0, h.Xb)(i),
                activeIndex: (0, h.A2)(i),
                activeLabel: (0, h.BZ)(i),
                activeTooltipIndex: (0, h.A2)(i),
                isTooltipActive: (0, h.yn)(i),
              };
            r && r(o, n);
          } finally {
            (eo.delete(a), el.delete(a), eu.delete(a));
          }
        };
        if (!f) return void p();
        if ("raf" === c) {
          var v = requestAnimationFrame(p);
          eo.set(a, v);
        } else if ("number" == typeof c) {
          if (!el.has(a)) {
            p();
            var y = setTimeout(p, c);
            el.set(a, y);
          }
        } else p();
      }
    },
  });
  var ec = r(71615),
    es = r(5364),
    ef = (0, f.Mz)([es.J], (e) => e.tooltipItemPayloads),
    ed = (0, f.Mz)([ef, (e, t) => t, (e, t, r) => r], (e, t, r) => {
      if (null != t) {
        var n = e.find((e) => e.settings.graphicalItemId === r);
        if (null != n) {
          var i = n.getPosition;
          if (null != i) return i(t);
        }
      }
    }),
    eh = (0, o.VP)("touchMove"),
    ep = (0, o.Nc)(),
    ev = null,
    ey = null,
    eg = null,
    em = null;
  ep.startListening({
    actionCreator: eh,
    effect: (e, t) => {
      var r = e.payload;
      if (null != r.touches && 0 !== r.touches.length) {
        em = en(r);
        var n = t.getState().eventSettings,
          i = n.throttleDelay,
          a = n.throttledEvents,
          o = "all" === a || a.includes("touchmove");
        (null !== ev && (cancelAnimationFrame(ev), (ev = null)),
          null === ey || ("number" == typeof i && o) || (clearTimeout(ey), (ey = null)),
          (eg = Array.from(r.touches).map((e) =>
            x({ clientX: e.clientX, clientY: e.clientY, currentTarget: r.currentTarget }),
          )));
        var l = () => {
          if (null != em) {
            var e = t.getState(),
              r = (0, b.au)(e, e.tooltip.settings.shared);
            if ("axis" === r) {
              var n,
                i = null == (n = eg) ? void 0 : n[0];
              if (null == i) {
                ((ev = null), (ey = null));
                return;
              }
              var a = m(e, i);
              (null == a ? void 0 : a.activeIndex) != null &&
                t.dispatch(
                  (0, u.Nt)({
                    activeIndex: a.activeIndex,
                    activeDataKey: void 0,
                    activeCoordinate: a.activeCoordinate,
                  }),
                );
            } else if ("item" === r) {
              var o,
                l = em.touches[0];
              if (null == document.elementFromPoint || null == l) return;
              var c = document.elementFromPoint(l.clientX, l.clientY);
              if (!c || !c.getAttribute) return;
              var s = c.getAttribute(ec.F0),
                f = null != (o = c.getAttribute(ec.yU)) ? o : void 0,
                d = (0, h.AA)(e).find((e) => e.id === f);
              if (null == s || null == d || null == f) return;
              var p = d.dataKey,
                v = ed(e, s, f);
              t.dispatch(
                (0, u.RD)({
                  activeDataKey: p,
                  activeIndex: s,
                  activeCoordinate: v,
                  activeGraphicalItemId: f,
                }),
              );
            }
            ((ev = null), (ey = null));
          }
        };
        if (!o) return void l();
        "raf" === i
          ? (ev = requestAnimationFrame(l))
          : "number" == typeof i &&
            null === ey &&
            (l(),
            (em = null),
            (ey = setTimeout(() => {
              em ? l() : ((ey = null), (ev = null));
            }, i)));
      }
    },
  });
  var eb = (0, o.Z0)({
      name: "errorBars",
      initialState: {},
      reducers: {
        addErrorBar: (e, t) => {
          var r = t.payload,
            n = r.itemId,
            i = r.errorBar;
          (e[n] || (e[n] = []), e[n].push(i));
        },
        replaceErrorBar: (e, t) => {
          var r = t.payload,
            n = r.itemId,
            i = r.prev,
            a = r.next;
          e[n] &&
            (e[n] = e[n].map((e) =>
              e.dataKey === i.dataKey && e.direction === i.direction ? a : e,
            ));
        },
        removeErrorBar: (e, t) => {
          var r = t.payload,
            n = r.itemId,
            i = r.errorBar;
          e[n] &&
            (e[n] = e[n].filter((e) => e.dataKey !== i.dataKey || e.direction !== i.direction));
        },
      },
    }),
    ex = eb.actions;
  (ex.addErrorBar, ex.replaceErrorBar, ex.removeErrorBar);
  var ew = eb.reducer,
    eO = r(89933),
    eA = r(80997),
    ej = {
      throttleDelay: "raf",
      throttledEvents: ["mousemove", "touchmove", "pointermove", "scroll", "wheel"],
    },
    eE = (0, o.Z0)({
      name: "eventSettings",
      initialState: ej,
      reducers: {
        setEventSettings: (e, t) => {
          (null != t.payload.throttleDelay && (e.throttleDelay = t.payload.throttleDelay),
            null != t.payload.throttledEvents &&
              (e.throttledEvents = (0, I.h4)(t.payload.throttledEvents)));
        },
      },
    }),
    eM = eE.actions.setEventSettings,
    eS = eE.reducer,
    eP = r(10254),
    ek = (0, a.HY)({
      brush: L,
      cartesianAxis: k.CA,
      chartData: c.LV,
      errorBars: ew,
      eventSettings: eS,
      graphicalItems: _.iZ,
      layout: s.Vp,
      legend: R.CU,
      options: l.lJ,
      polarAxis: Z,
      polarOptions: K,
      referenceElements: T,
      renderedTicks: eP.ut,
      rootProps: F,
      tooltip: u.En,
      zIndex: eA.v3,
    }),
    e_ = function (e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "Chart";
      return (0, o.U1)({
        reducer: ek,
        preloadedState: e,
        middleware: (e) =>
          e({
            serializableCheck: !1,
            immutableCheck: !["commonjs", "es6", "production"].includes("es6"),
          }).concat([O.middleware, j.middleware, Q.middleware, ea.middleware, ep.middleware]),
        enhancers: (e) => {
          var t = e;
          return ("function" == typeof e && (t = e()), t.concat((0, o.CF)({ type: "raf" })));
        },
        devTools: eO.m.devToolsEnabled && {
          serialize: { replacer: P },
          name: "recharts-".concat(t),
        },
      });
    },
    eI = r(64105),
    eC = r(95334);
  function eD(e) {
    var t = e.preloadedState,
      r = e.children,
      a = e.reduxStoreName,
      o = (0, eI.r)(),
      l = (0, n.useRef)(null);
    if (o) return r;
    null == l.current && (l.current = e_(t, a));
    var u = eC.E;
    return n.createElement(i.Kq, { context: u, store: l.current }, r);
  }
  var eT = r(10365),
    ez = (e) => {
      var t = e.chartData,
        r = (0, eT.j)(),
        i = (0, eI.r)();
      return (
        (0, n.useEffect)(
          () =>
            i
              ? () => {}
              : (r((0, c.hq)(t)),
                () => {
                  r((0, c.hq)(void 0));
                }),
          [t, r, i],
        ),
        null
      );
    },
    eN = r(46574),
    eL = (0, n.memo)(function (e) {
      var t = e.layout,
        r = e.margin,
        i = (0, eT.j)(),
        a = (0, eI.r)();
      return (
        (0, n.useEffect)(() => {
          a || (i((0, s.JK)(t)), i((0, s.B_)(r)));
        }, [i, a, t, r]),
        null
      );
    }, eN.P);
  function eR(e) {
    var t = (0, eT.j)();
    return (
      (0, n.useEffect)(() => {
        t(B(e));
      }, [t, e]),
      null
    );
  }
  var eU = (0, n.memo)((e) => {
      var t = (0, eT.j)();
      return (
        (0, n.useEffect)(() => {
          t(eM(e));
        }, [t, e]),
        null
      );
    }, eN.P),
    e$ = r(12614),
    eF = r(29722),
    eB = r(55359),
    eH = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];
  function eG() {
    return (eG = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  var eZ = (0, n.forwardRef)((e, t) => {
      var r = e.children,
        i = e.width,
        a = e.height,
        o = e.viewBox,
        l = e.className,
        u = e.style,
        c = e.title,
        s = e.desc,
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
        })(e, eH),
        d = o || { width: i, height: a, x: 0, y: 0 },
        h = (0, eF.$)("recharts-surface", l);
      return n.createElement(
        "svg",
        eG({}, (0, eB.a)(f), {
          className: h,
          width: i,
          height: a,
          style: u,
          viewBox: "".concat(d.x, " ").concat(d.y, " ").concat(d.width, " ").concat(d.height),
          ref: t,
        }),
        n.createElement("title", null, c),
        n.createElement("desc", null, s),
        r,
      );
    }),
    eW = r(41106),
    eK = r(99498),
    eV = r(59464);
  function eq(e) {
    var t = e.zIndex,
      r = e.isPanorama,
      i = (0, n.useRef)(null),
      a = (0, eT.j)();
    return (
      (0, n.useLayoutEffect)(
        () => (
          i.current && a((0, eA.WO)({ zIndex: t, element: i.current, isPanorama: r })),
          () => {
            a((0, eA.B8)({ zIndex: t, isPanorama: r }));
          }
        ),
        [a, t, r],
      ),
      n.createElement("g", { tabIndex: -1, ref: i, className: "recharts-zIndex-layer_".concat(t) })
    );
  }
  function eY(e) {
    var t = e.children,
      r = e.isPanorama,
      i = (0, eT.G)(eV.I);
    if (!i || 0 === i.length) return t;
    var a = i.filter((e) => e < 0),
      o = i.filter((e) => e > 0);
    return n.createElement(
      n.Fragment,
      null,
      a.map((e) => n.createElement(eq, { key: e, zIndex: e, isPanorama: r })),
      t,
      o.map((e) => n.createElement(eq, { key: e, zIndex: e, isPanorama: r })),
    );
  }
  var eX = ["children"];
  function eJ() {
    return (eJ = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  var eQ = { width: "100%", height: "100%", display: "block" },
    e0 = (0, n.forwardRef)((e, t) => {
      var r,
        i,
        a = (0, d.yi)(),
        o = (0, d.rY)(),
        l = (0, e$.$)();
      if (!(0, eK.F)(a) || !(0, eK.F)(o)) return null;
      var u = e.children,
        c = e.otherAttributes,
        s = e.title,
        f = e.desc;
      return (
        null != c &&
          ((r = "number" == typeof c.tabIndex ? c.tabIndex : l ? 0 : void 0),
          (i = "string" == typeof c.role ? c.role : l ? "application" : void 0)),
        n.createElement(
          eZ,
          eJ({}, c, {
            title: s,
            desc: f,
            role: i,
            tabIndex: r,
            width: a,
            height: o,
            style: eQ,
            ref: t,
          }),
          u,
        )
      );
    }),
    e1 = (e) => {
      var t = e.children,
        r = (0, eT.G)(eW.U);
      if (!r) return null;
      var i = r.width,
        a = r.height,
        o = r.y,
        l = r.x;
      return n.createElement(eZ, { width: i, height: a, x: l, y: o }, t);
    },
    e2 = (0, n.forwardRef)((e, t) => {
      var r = e.children,
        i = (function (e, t) {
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
        })(e, eX);
      return (0, eI.r)()
        ? n.createElement(e1, null, n.createElement(eY, { isPanorama: !0 }, r))
        : n.createElement(e0, eJ({ ref: t }, i), n.createElement(eY, { isPanorama: !1 }, r));
    }),
    e5 = r(37417),
    e3 = r(30451);
  function e4(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  var e9 = r(35885),
    e7 = (0, n.createContext)(null),
    e6 = r(21742);
  function e8(e, t) {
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
  function te() {
    return (te = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  function tt(e, t) {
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
          if ("string" == typeof e) return tr(e, t);
          var r = {}.toString.call(e).slice(8, -1);
          return (
            "Object" === r && e.constructor && (r = e.constructor.name),
            "Map" === r || "Set" === r
              ? Array.from(e)
              : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                ? tr(e, t)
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
  function tr(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  var tn = () => ((0, e5.l3)(), null);
  function ti(e) {
    if ("number" == typeof e) return e;
    if ("string" == typeof e) {
      var t = parseFloat(e);
      if (!Number.isNaN(t)) return t;
    }
    return 0;
  }
  var ta = (0, n.forwardRef)((e, t) => {
      var r,
        i,
        a = (0, n.useRef)(null),
        o = tt(
          (0, n.useState)({
            containerWidth: ti(null == (r = e.style) ? void 0 : r.width),
            containerHeight: ti(null == (i = e.style) ? void 0 : i.height),
          }),
          2,
        ),
        l = o[0],
        u = o[1],
        c = (0, n.useCallback)((e, t) => {
          u((r) => {
            var n = Math.round(e),
              i = Math.round(t);
            return r.containerWidth === n && r.containerHeight === i
              ? r
              : { containerWidth: n, containerHeight: i };
          });
        }, []),
        s = (0, n.useCallback)(
          (e) => {
            if (
              ("function" == typeof t && t(e),
              null != a.current && (a.current.disconnect(), (a.current = null)),
              null != e && "u" > typeof ResizeObserver)
            ) {
              var r = e.getBoundingClientRect();
              c(r.width, r.height);
              var n = new ResizeObserver((e) => {
                var t = e[0];
                if (null != t) {
                  var r = t.contentRect;
                  c(r.width, r.height);
                }
              });
              (n.observe(e), (a.current = n));
            }
          },
          [t, c],
        );
      return (
        (0, n.useEffect)(
          () => () => {
            var e = a.current;
            null != e && e.disconnect();
          },
          [c],
        ),
        n.createElement(
          n.Fragment,
          null,
          n.createElement(d.A3, { width: l.containerWidth, height: l.containerHeight }),
          n.createElement("div", te({ ref: s }, e)),
        )
      );
    }),
    to = (0, n.forwardRef)((e, t) => {
      var r = e.width,
        i = e.height,
        a = tt((0, n.useState)({ containerWidth: ti(r), containerHeight: ti(i) }), 2),
        o = a[0],
        l = a[1],
        u = (0, n.useCallback)((e, t) => {
          l((r) => {
            var n = Math.round(e),
              i = Math.round(t);
            return r.containerWidth === n && r.containerHeight === i
              ? r
              : { containerWidth: n, containerHeight: i };
          });
        }, []),
        c = (0, n.useCallback)(
          (e) => {
            if (("function" == typeof t && t(e), null != e)) {
              var r = e.getBoundingClientRect();
              u(r.width, r.height);
            }
          },
          [t, u],
        );
      return n.createElement(
        n.Fragment,
        null,
        n.createElement(d.A3, { width: o.containerWidth, height: o.containerHeight }),
        n.createElement("div", te({ ref: c }, e)),
      );
    }),
    tl = (0, n.forwardRef)((e, t) => {
      var r = e.width,
        i = e.height;
      return n.createElement(
        n.Fragment,
        null,
        n.createElement(d.A3, { width: r, height: i }),
        n.createElement("div", te({ ref: t }, e)),
      );
    }),
    tu = (0, n.forwardRef)((e, t) => {
      var r = e.width,
        i = e.height;
      return "string" == typeof r || "string" == typeof i
        ? n.createElement(to, te({}, e, { ref: t }))
        : "number" == typeof r && "number" == typeof i
          ? n.createElement(tl, te({}, e, { width: r, height: i, ref: t }))
          : n.createElement(
              n.Fragment,
              null,
              n.createElement(d.A3, { width: r, height: i }),
              n.createElement("div", te({ ref: t }, e)),
            );
    }),
    tc = (0, n.forwardRef)((e, t) => {
      var r,
        i,
        a,
        o,
        l,
        c,
        f = e.children,
        d = e.className,
        h = e.height,
        p = e.onClick,
        v = e.onContextMenu,
        y = e.onDoubleClick,
        g = e.onMouseDown,
        m = e.onMouseEnter,
        b = e.onMouseLeave,
        x = e.onMouseMove,
        O = e.onMouseUp,
        j = e.onTouchEnd,
        E = e.onTouchMove,
        M = e.onTouchStart,
        S = e.style,
        P = e.width,
        k = e.responsive,
        _ = e.dispatchTouchEvents,
        I = void 0 === _ || _,
        C = (0, n.useRef)(null),
        D = (0, eT.j)(),
        T = tt((0, n.useState)(null), 2),
        z = T[0],
        N = T[1],
        L = tt((0, n.useState)(null), 2),
        R = L[0],
        U = L[1],
        $ =
          ((r = (0, eT.j)()),
          (o = (a =
            (function (e) {
              if (Array.isArray(e)) return e;
            })((i = (0, n.useState)(null))) ||
            (function (e) {
              var t =
                null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
              if (null != t) {
                var r,
                  n,
                  i,
                  a,
                  o = [],
                  l = !0,
                  u = !1;
                try {
                  ((i = (t = t.call(e)).next), !1);
                  for (; !(l = (r = i.call(t)).done) && (o.push(r.value), 2 !== o.length); l = !0);
                } catch (e) {
                  ((u = !0), (n = e));
                } finally {
                  try {
                    if (!l && null != t.return && ((a = t.return()), Object(a) !== a)) return;
                  } finally {
                    if (u) throw n;
                  }
                }
                return o;
              }
            })(i) ||
            (function (e) {
              if (e) {
                if ("string" == typeof e) return e4(e, 2);
                var t = {}.toString.call(e).slice(8, -1);
                return (
                  "Object" === t && e.constructor && (t = e.constructor.name),
                  "Map" === t || "Set" === t
                    ? Array.from(e)
                    : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? e4(e, 2)
                      : void 0
                );
              }
            })(i) ||
            (function () {
              throw TypeError(
                "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
              );
            })())[0]),
          (l = a[1]),
          (c = (0, eT.G)(e3.et)),
          (0, n.useEffect)(() => {
            if (null != o) {
              var e = o.getBoundingClientRect().width / o.offsetWidth;
              (0, eK.H)(e) && e !== c && r((0, s.hF)(e));
            }
          }, [o, r, c]),
          l),
        F = (0, e6.w)(),
        B = (null == F ? void 0 : F.width) > 0 ? F.width : P,
        H = (null == F ? void 0 : F.height) > 0 ? F.height : h,
        G = (0, n.useCallback)(
          (e) => {
            ($(e), "function" == typeof t && t(e), N(e), U(e), null != e && (C.current = e));
          },
          [$, t, N, U],
        ),
        Z = (0, n.useCallback)(
          (e) => {
            (D(w(e)), D(ei({ handler: p, reactEvent: e })));
          },
          [D, p],
        ),
        W = (0, n.useCallback)(
          (e) => {
            (D(A(e)), D(ei({ handler: m, reactEvent: e })));
          },
          [D, m],
        ),
        K = (0, n.useCallback)(
          (e) => {
            (D((0, u.xS)()), D(ei({ handler: b, reactEvent: e })));
          },
          [D, b],
        ),
        V = (0, n.useCallback)(
          (e) => {
            (D(A(e)), D(ei({ handler: x, reactEvent: e })));
          },
          [D, x],
        ),
        q = (0, n.useCallback)(() => {
          D(X());
        }, [D]),
        Q = (0, n.useCallback)(() => {
          D(J());
        }, [D]),
        ee = (0, n.useCallback)(
          (e) => {
            D(Y(e.key));
          },
          [D],
        ),
        et = (0, n.useCallback)(
          (e) => {
            D(ei({ handler: v, reactEvent: e }));
          },
          [D, v],
        ),
        er = (0, n.useCallback)(
          (e) => {
            D(ei({ handler: y, reactEvent: e }));
          },
          [D, y],
        ),
        en = (0, n.useCallback)(
          (e) => {
            D(ei({ handler: g, reactEvent: e }));
          },
          [D, g],
        ),
        ea = (0, n.useCallback)(
          (e) => {
            D(ei({ handler: O, reactEvent: e }));
          },
          [D, O],
        ),
        eo = (0, n.useCallback)(
          (e) => {
            D(ei({ handler: M, reactEvent: e }));
          },
          [D, M],
        ),
        el = (0, n.useCallback)(
          (e) => {
            (I && D(eh(e)), D(ei({ handler: E, reactEvent: e })));
          },
          [D, I, E],
        ),
        eu = (0, n.useCallback)(
          (e) => {
            D(ei({ handler: j, reactEvent: e }));
          },
          [D, j],
        );
      return n.createElement(
        e9.$.Provider,
        { value: z },
        n.createElement(
          e7.Provider,
          { value: R },
          n.createElement(
            k ? ta : tu,
            {
              width: null != B ? B : null == S ? void 0 : S.width,
              height: null != H ? H : null == S ? void 0 : S.height,
              className: (0, eF.$)("recharts-wrapper", d),
              style: (function (e) {
                for (var t = 1; t < arguments.length; t++) {
                  var r = null != arguments[t] ? arguments[t] : {};
                  t % 2
                    ? e8(Object(r), !0).forEach(function (t) {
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
                      : e8(Object(r)).forEach(function (t) {
                          Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
                        });
                }
                return e;
              })({ position: "relative", cursor: "default", width: B, height: H }, S),
              onClick: Z,
              onContextMenu: et,
              onDoubleClick: er,
              onFocus: q,
              onBlur: Q,
              onKeyDown: ee,
              onMouseDown: en,
              onMouseEnter: W,
              onMouseLeave: K,
              onMouseMove: V,
              onMouseUp: ea,
              onTouchEnd: eu,
              onTouchMove: el,
              onTouchStart: eo,
              ref: G,
            },
            n.createElement(tn, null),
            f,
          ),
        ),
      );
    }),
    ts = r(92191),
    tf = r(57747);
  function td(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  var th = (0, n.createContext)(void 0),
    tp = (e) => {
      var t,
        r = e.children,
        i = ((function (e) {
          if (Array.isArray(e)) return e;
        })((t = (0, n.useState)("".concat((0, ts.NF)("recharts"), "-clip")))) ||
          (function (e) {
            var t =
              null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
            if (null != t) {
              var r,
                n,
                i,
                a,
                o = [],
                l = !0,
                u = !1;
              try {
                ((i = (t = t.call(e)).next), !1);
                for (; !(l = (r = i.call(t)).done) && (o.push(r.value), 1 !== o.length); l = !0);
              } catch (e) {
                ((u = !0), (n = e));
              } finally {
                try {
                  if (!l && null != t.return && ((a = t.return()), Object(a) !== a)) return;
                } finally {
                  if (u) throw n;
                }
              }
              return o;
            }
          })(t) ||
          (function (e) {
            if (e) {
              if ("string" == typeof e) return td(e, 1);
              var t = {}.toString.call(e).slice(8, -1);
              return (
                "Object" === t && e.constructor && (t = e.constructor.name),
                "Map" === t || "Set" === t
                  ? Array.from(e)
                  : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                    ? td(e, 1)
                    : void 0
              );
            }
          })(t) ||
          (function () {
            throw TypeError(
              "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
            );
          })())[0],
        a = (0, tf.oM)();
      if (null == a) return null;
      var o = a.x,
        l = a.y,
        u = a.width,
        c = a.height;
      return n.createElement(
        th.Provider,
        { value: i },
        n.createElement(
          "defs",
          null,
          n.createElement(
            "clipPath",
            { id: i },
            n.createElement("rect", { x: o, y: l, height: c, width: u }),
          ),
        ),
        r,
      );
    },
    tv = r(23651),
    ty = [
      "width",
      "height",
      "responsive",
      "children",
      "className",
      "style",
      "compact",
      "title",
      "desc",
    ],
    tg = (0, n.forwardRef)((e, t) => {
      var r = e.width,
        i = e.height,
        a = e.responsive,
        o = e.children,
        l = e.className,
        u = e.style,
        c = e.compact,
        s = e.title,
        f = e.desc,
        h = (function (e, t) {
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
        })(e, ty),
        p = (0, tv.uZ)(h);
      return c
        ? n.createElement(
            n.Fragment,
            null,
            n.createElement(d.A3, { width: r, height: i }),
            n.createElement(e2, { otherAttributes: p, title: s, desc: f }, o),
          )
        : n.createElement(
            tc,
            {
              className: l,
              style: u,
              width: r,
              height: i,
              responsive: null != a && a,
              onClick: e.onClick,
              onMouseLeave: e.onMouseLeave,
              onMouseEnter: e.onMouseEnter,
              onMouseMove: e.onMouseMove,
              onMouseDown: e.onMouseDown,
              onMouseUp: e.onMouseUp,
              onContextMenu: e.onContextMenu,
              onDoubleClick: e.onDoubleClick,
              onTouchStart: e.onTouchStart,
              onTouchMove: e.onTouchMove,
              onTouchEnd: e.onTouchEnd,
            },
            n.createElement(
              e2,
              { otherAttributes: p, title: s, desc: f, ref: t },
              n.createElement(tp, null, o),
            ),
          );
    }),
    tm = r(43527);
  function tb() {
    return (tb = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  function tx(e, t) {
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
  var tw = (function (e) {
      for (var t = 1; t < arguments.length; t++) {
        var r = null != arguments[t] ? arguments[t] : {};
        t % 2
          ? tx(Object(r), !0).forEach(function (t) {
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
            : tx(Object(r)).forEach(function (t) {
                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
              });
      }
      return e;
    })(
      {
        accessibilityLayer: !0,
        barCategoryGap: "10%",
        barGap: 4,
        layout: "horizontal",
        margin: { top: 5, right: 5, bottom: 5, left: 5 },
        responsive: !1,
        reverseStackOrder: !1,
        stackOffset: "none",
        syncMethod: "index",
      },
      ej,
    ),
    tO = (0, n.forwardRef)(function (e, t) {
      var r,
        i = (0, tm.e)(e.categoricalChartProps, tw),
        a = e.chartName,
        o = e.defaultTooltipEventType,
        l = e.validateTooltipEventTypes,
        u = e.tooltipPayloadSearcher,
        c = e.categoricalChartProps;
      return n.createElement(
        eD,
        {
          preloadedState: {
            options: {
              chartName: a,
              defaultTooltipEventType: o,
              validateTooltipEventTypes: l,
              tooltipPayloadSearcher: u,
              eventEmitter: void 0,
            },
          },
          reduxStoreName: null != (r = c.id) ? r : a,
        },
        n.createElement(ez, { chartData: c.data }),
        n.createElement(eL, { layout: i.layout, margin: i.margin }),
        n.createElement(eU, { throttleDelay: i.throttleDelay, throttledEvents: i.throttledEvents }),
        n.createElement(eR, {
          baseValue: i.baseValue,
          accessibilityLayer: i.accessibilityLayer,
          barCategoryGap: i.barCategoryGap,
          maxBarSize: i.maxBarSize,
          stackOffset: i.stackOffset,
          barGap: i.barGap,
          barSize: i.barSize,
          syncId: i.syncId,
          syncMethod: i.syncMethod,
          className: i.className,
          reverseStackOrder: i.reverseStackOrder,
        }),
        n.createElement(tg, tb({}, i, { ref: t })),
      );
    });
};
export default factory;
