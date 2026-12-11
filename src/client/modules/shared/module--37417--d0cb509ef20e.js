// Webpack 37417
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { l3: () => x, m7: () => w });
  var n = r(12115),
    i = r(10365),
    a = r(90744),
    o = new (r(73667))(),
    l = "recharts.syncEvent.tooltip",
    u = "recharts.syncEvent.brush",
    c = r(95295),
    s = r(74624),
    f = r(64289),
    d = r(541);
  function h(e) {
    return e.tooltip.syncInteraction;
  }
  var p = r(65372),
    v = r(10301),
    y = r(92191),
    g = ["x", "y"];
  function m(e, t) {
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
  function b(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? m(Object(r), !0).forEach(function (t) {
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
          : m(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  function x() {
    var e,
      t,
      r,
      f,
      h,
      m,
      x,
      w,
      O,
      A,
      j,
      E = (0, i.j)();
    ((0, n.useEffect)(() => {
      E((0, c.dl)());
    }, [E]),
      (e = (0, i.G)(a.lZ)),
      (t = (0, i.G)(a.pH)),
      (r = (0, i.j)()),
      (f = (0, i.G)(a.hX)),
      (h = (0, i.G)(d.R4)),
      (m = (0, p.WX)()),
      (x = (0, p.sk)()),
      (w = (0, i.G)((e) => e.rootProps.className)),
      (0, n.useEffect)(() => {
        if (null == e) return y.lQ;
        var n = (n, i, a) => {
          if (t !== a && e === n) {
            if (!1 === i.payload.active)
              return void r(
                (0, s.E1)({
                  active: !1,
                  coordinate: void 0,
                  dataKey: void 0,
                  index: null,
                  label: void 0,
                  sourceViewBox: void 0,
                  graphicalItemId: void 0,
                }),
              );
            if ("index" === f) {
              if (
                x &&
                null != i &&
                null != (o = i.payload) &&
                o.coordinate &&
                i.payload.sourceViewBox
              ) {
                var o,
                  l,
                  u = i.payload.coordinate,
                  c = u.x,
                  d = u.y,
                  p = (function (e, t) {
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
                          -1 === t.indexOf(r) &&
                            {}.propertyIsEnumerable.call(e, r) &&
                            (i[r] = e[r]));
                    }
                    return i;
                  })(u, g),
                  v = i.payload.sourceViewBox,
                  y = v.x,
                  w = v.y,
                  O = v.width,
                  A = v.height,
                  j = b(
                    b({}, p),
                    {},
                    {
                      x: x.x + (O ? (c - y) / O : 0) * x.width,
                      y: x.y + (A ? (d - w) / A : 0) * x.height,
                    },
                  );
                r(b(b({}, i), {}, { payload: b(b({}, i.payload), {}, { coordinate: j }) }));
              } else r(i);
              return;
            }
            if (null != h) {
              if ("function" == typeof f) {
                var E = f(h, {
                  activeTooltipIndex: null == i.payload.index ? void 0 : Number(i.payload.index),
                  isTooltipActive: i.payload.active,
                  activeIndex: null == i.payload.index ? void 0 : Number(i.payload.index),
                  activeLabel: i.payload.label,
                  activeDataKey: i.payload.dataKey,
                  activeCoordinate: i.payload.coordinate,
                });
                l = h[E];
              } else "value" === f && (l = h.find((e) => String(e.value) === i.payload.label));
              var M = i.payload.coordinate;
              if (null == M || null == x)
                return void r(
                  (0, s.E1)({
                    active: !1,
                    coordinate: void 0,
                    dataKey: void 0,
                    index: null,
                    label: void 0,
                    sourceViewBox: void 0,
                    graphicalItemId: void 0,
                  }),
                );
              if (null == l)
                return void r(
                  (0, s.E1)({
                    active: !1,
                    coordinate: void 0,
                    dataKey: void 0,
                    index: null,
                    label: void 0,
                    sourceViewBox: i.payload.sourceViewBox,
                    graphicalItemId: void 0,
                  }),
                );
              var S = M.x,
                P = M.y,
                k = Math.min(S, x.x + x.width),
                _ = Math.min(P, x.y + x.height),
                I = {
                  x: "horizontal" === m ? l.coordinate : k,
                  y: "horizontal" === m ? _ : l.coordinate,
                };
              r(
                (0, s.E1)({
                  active: i.payload.active,
                  coordinate: I,
                  dataKey: i.payload.dataKey,
                  index: String(l.index),
                  label: i.payload.label,
                  sourceViewBox: i.payload.sourceViewBox,
                  graphicalItemId: i.payload.graphicalItemId,
                }),
              );
            }
          }
        };
        return (
          o.on(l, n),
          () => {
            o.off(l, n);
          }
        );
      }, [w, r, t, e, f, h, m, x]),
      (O = (0, i.G)(a.lZ)),
      (A = (0, i.G)(a.pH)),
      (j = (0, i.j)()),
      (0, n.useEffect)(() => {
        if (null == O) return y.lQ;
        var e = (e, t, r) => {
          A !== r && O === e && j((0, v.M)(t));
        };
        return (
          o.on(u, e),
          () => {
            o.off(u, e);
          }
        );
      }, [j, A, O]));
  }
  function w(e, t, r, u, c, v) {
    var y = (0, i.G)((r) => (0, f.dp)(r, e, t)),
      g = (0, i.G)(d.fx),
      m = (0, i.G)(a.pH),
      b = (0, i.G)(a.lZ),
      x = (0, i.G)(a.hX),
      w = (0, i.G)(h),
      O = (null == w ? void 0 : w.sourceViewBox) != null,
      A = (0, p.sk)();
    (0, n.useEffect)(() => {
      if (!O && null != b && null != m) {
        var e = (0, s.E1)({
          active: v,
          coordinate: r,
          dataKey: y,
          index: c,
          label: "number" == typeof u ? String(u) : u,
          sourceViewBox: A,
          graphicalItemId: g,
        });
        o.emit(l, b, e, m);
      }
    }, [O, r, y, g, c, u, m, b, x, v, A]);
  }
};
export default factory;
