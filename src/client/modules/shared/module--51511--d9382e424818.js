// Webpack 51511
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { N: () => c });
  var n = r(92191),
    i = r(39168),
    a = r(73400);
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
  function u(e) {
    if ("string" == typeof e) return e;
  }
  var c = (e, t, r, o, c, s, f) => {
    if (null != t && null != s) {
      var d = r.chartData,
        h = r.computedData,
        p = r.dataStartIndex,
        v = r.dataEndIndex;
      return e.reduce((e, r) => {
        var y,
          g,
          m,
          b = r.dataDefinedOnItem,
          x = r.settings,
          w = null != b ? b : d,
          O = Array.isArray(w) ? (0, a.v)(w, p, v) : w,
          A = null != (y = null == x ? void 0 : x.dataKey) ? y : o,
          j = null == x ? void 0 : x.nameKey;
        return (
          o && Array.isArray(O) && !Array.isArray(O[0]) && "axis" === f
            ? null == (g = (0, n.eP)(O, o, c)) && (g = s(O, t, h, j))
            : (g = s(O, t, h, j)),
          Array.isArray(g)
            ? g.forEach((t) => {
                var r,
                  n,
                  a = (function (e) {
                    if (null != e && "object" == typeof e) {
                      var t,
                        r =
                          "name" in e
                            ? (function (e) {
                                if ("string" == typeof e || "number" == typeof e) return e;
                              })(e.name)
                            : void 0,
                        n =
                          "unit" in e
                            ? (function (e) {
                                if (
                                  "string" == typeof e ||
                                  "number" == typeof e ||
                                  "boolean" == typeof e
                                )
                                  return e;
                              })(e.unit)
                            : void 0,
                        i =
                          "dataKey" in e
                            ? "string" == typeof (t = e.dataKey) || "number" == typeof t
                              ? t
                              : "function" == typeof t
                                ? (e) => t(e)
                                : void 0
                            : void 0,
                        a = "payload" in e ? e.payload : void 0;
                      return {
                        name: r,
                        unit: n,
                        dataKey: i,
                        payload: a,
                        color: "color" in e ? u(e.color) : void 0,
                        fill: "fill" in e ? u(e.fill) : void 0,
                      };
                    }
                  })(t),
                  o = null == a ? void 0 : a.name,
                  c = null == a ? void 0 : a.dataKey,
                  s = null == a ? void 0 : a.payload,
                  f = l(
                    l({}, x),
                    {},
                    {
                      name: o,
                      unit: null == a ? void 0 : a.unit,
                      color:
                        null != (r = null == a ? void 0 : a.color)
                          ? r
                          : null == x
                            ? void 0
                            : x.color,
                      fill:
                        null != (n = null == a ? void 0 : a.fill) ? n : null == x ? void 0 : x.fill,
                    },
                  );
                e.push(
                  (0, i.GF)({
                    tooltipEntrySettings: f,
                    dataKey: c,
                    payload: s,
                    value: (0, i.kr)(s, c),
                    name: null == o ? void 0 : String(o),
                  }),
                );
              })
            : e.push(
                (0, i.GF)({
                  tooltipEntrySettings: x,
                  dataKey: A,
                  payload: g,
                  value: (0, i.kr)(g, A),
                  name: null != (m = (0, i.kr)(g, j)) ? m : null == x ? void 0 : x.name,
                }),
              ),
          e
        );
      }, []);
    }
  };
};
export default factory;
