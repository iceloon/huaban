// Webpack 26028
const factory = (e, t, r) => {
  "use strict";
  r.d(t, {
    CA: () => m,
    G5: () => g,
    MC: () => d,
    QG: () => y,
    Vi: () => s,
    W3: () => l,
    cU: () => h,
    fR: () => v,
    hd: () => p,
    m2: () => f,
  });
  var n = r(11785),
    i = r(99050);
  function a(e, t) {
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
  function o(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? a(Object(r), !0).forEach(function (t) {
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
          : a(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  var l = 0,
    u = (0, n.Z0)({
      name: "cartesianAxis",
      initialState: { xAxis: {}, yAxis: {}, zAxis: {} },
      reducers: {
        addXAxis: {
          reducer(e, t) {
            e.xAxis[t.payload.id] = (0, i.h4)(t.payload);
          },
          prepare: (0, n.aA)(),
        },
        replaceXAxis: {
          reducer(e, t) {
            var r = t.payload,
              n = r.prev,
              a = r.next;
            void 0 !== e.xAxis[n.id] &&
              (n.id !== a.id && delete e.xAxis[n.id], (e.xAxis[a.id] = (0, i.h4)(a)));
          },
          prepare: (0, n.aA)(),
        },
        removeXAxis: {
          reducer(e, t) {
            delete e.xAxis[t.payload.id];
          },
          prepare: (0, n.aA)(),
        },
        addYAxis: {
          reducer(e, t) {
            e.yAxis[t.payload.id] = (0, i.h4)(t.payload);
          },
          prepare: (0, n.aA)(),
        },
        replaceYAxis: {
          reducer(e, t) {
            var r = t.payload,
              n = r.prev,
              a = r.next;
            void 0 !== e.yAxis[n.id] &&
              (n.id !== a.id && delete e.yAxis[n.id], (e.yAxis[a.id] = (0, i.h4)(a)));
          },
          prepare: (0, n.aA)(),
        },
        removeYAxis: {
          reducer(e, t) {
            delete e.yAxis[t.payload.id];
          },
          prepare: (0, n.aA)(),
        },
        addZAxis: {
          reducer(e, t) {
            e.zAxis[t.payload.id] = (0, i.h4)(t.payload);
          },
          prepare: (0, n.aA)(),
        },
        replaceZAxis: {
          reducer(e, t) {
            var r = t.payload,
              n = r.prev,
              a = r.next;
            void 0 !== e.zAxis[n.id] &&
              (n.id !== a.id && delete e.zAxis[n.id], (e.zAxis[a.id] = (0, i.h4)(a)));
          },
          prepare: (0, n.aA)(),
        },
        removeZAxis: {
          reducer(e, t) {
            delete e.zAxis[t.payload.id];
          },
          prepare: (0, n.aA)(),
        },
        updateYAxisWidth(e, t) {
          var r = t.payload,
            n = r.id,
            i = r.width,
            a = e.yAxis[n];
          if (a) {
            var l,
              u = a.widthHistory || [];
            if (
              3 === u.length &&
              u[0] === u[2] &&
              i === u[1] &&
              i !== a.width &&
              1 >= Math.abs(i - (null != (l = u[0]) ? l : 0))
            )
              return;
            var c = [...u, i].slice(-3);
            e.yAxis[n] = o(o({}, a), {}, { width: i, widthHistory: c });
          }
        },
        updateXAxisHeight(e, t) {
          var r = t.payload,
            n = r.id,
            i = r.height,
            a = e.xAxis[n];
          if (a) {
            var l,
              u = a.heightHistory || [];
            if (
              3 === u.length &&
              u[0] === u[2] &&
              i === u[1] &&
              i !== a.height &&
              1 >= Math.abs(i - (null != (l = u[0]) ? l : 0))
            )
              return;
            var c = [...u, i].slice(-3);
            e.xAxis[n] = o(o({}, a), {}, { height: i, heightHistory: c });
          }
        },
      },
    }),
    c = u.actions,
    s = c.addXAxis,
    f = c.replaceXAxis,
    d = c.removeXAxis,
    h = c.addYAxis,
    p = c.replaceYAxis,
    v = c.removeYAxis,
    y = (c.addZAxis, c.replaceZAxis, c.removeZAxis, c.updateYAxisWidth),
    g = c.updateXAxisHeight,
    m = u.reducer;
};
export default factory;
