// Webpack 80997
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { B8: () => v, WO: () => p, ZV: () => h, v3: () => y, wR: () => d });
  var n = r(11785),
    i = r(99050),
    a = r(51531);
  function o(e, t) {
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
  function l(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? o(Object(r), !0).forEach(function (t) {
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
          : o(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  var u = {
      zIndexMap: Object.values(a.I).reduce(
        (e, t) =>
          l(l({}, e), {}, { [t]: { element: void 0, panoramaElement: void 0, consumers: 0 } }),
        {},
      ),
    },
    c = new Set(Object.values(a.I)),
    s = (0, n.Z0)({
      name: "zIndex",
      initialState: u,
      reducers: {
        registerZIndexPortal: {
          reducer: (e, t) => {
            var r = t.payload.zIndex;
            e.zIndexMap[r]
              ? (e.zIndexMap[r].consumers += 1)
              : (e.zIndexMap[r] = { consumers: 1, element: void 0, panoramaElement: void 0 });
          },
          prepare: (0, n.aA)(),
        },
        unregisterZIndexPortal: {
          reducer: (e, t) => {
            var r = t.payload.zIndex;
            e.zIndexMap[r] &&
              ((e.zIndexMap[r].consumers -= 1),
              e.zIndexMap[r].consumers <= 0 && !c.has(r) && delete e.zIndexMap[r]);
          },
          prepare: (0, n.aA)(),
        },
        registerZIndexPortalElement: {
          reducer: (e, t) => {
            var r = t.payload,
              n = r.zIndex,
              a = r.element,
              o = r.isPanorama;
            e.zIndexMap[n]
              ? o
                ? (e.zIndexMap[n].panoramaElement = (0, i.h4)(a))
                : (e.zIndexMap[n].element = (0, i.h4)(a))
              : (e.zIndexMap[n] = {
                  consumers: 0,
                  element: o ? void 0 : (0, i.h4)(a),
                  panoramaElement: o ? (0, i.h4)(a) : void 0,
                });
          },
          prepare: (0, n.aA)(),
        },
        unregisterZIndexPortalElement: {
          reducer: (e, t) => {
            var r = t.payload.zIndex;
            e.zIndexMap[r] &&
              (t.payload.isPanorama
                ? (e.zIndexMap[r].panoramaElement = void 0)
                : (e.zIndexMap[r].element = void 0));
          },
          prepare: (0, n.aA)(),
        },
      },
    }),
    f = s.actions,
    d = f.registerZIndexPortal,
    h = f.unregisterZIndexPortal,
    p = f.registerZIndexPortalElement,
    v = f.unregisterZIndexPortalElement,
    y = s.reducer;
};
export default factory;
