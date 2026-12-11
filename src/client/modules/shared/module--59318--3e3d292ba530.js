// Webpack 59318
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { y: () => l });
  var n = r(12115),
    i = r(11058);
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
  function l(e) {
    var t,
      r,
      a = e.option,
      l = e.DefaultShape,
      u = e.shapeProps,
      c = e.activeClassName,
      s = e.inActiveClassName,
      f = (function (e) {
        if ("index" in e) {
          var t = e.index;
          return "number" == typeof t || "string" == typeof t ? t : void 0;
        }
      })(u);
    return (
      (r = (0, n.isValidElement)(a)
        ? (0, n.cloneElement)(a, ((t = (0, n.isValidElement)(a) ? a.props : a), o(o({}, u), t)))
        : a === l
          ? n.createElement(l, u)
          : "function" == typeof a
            ? a(u, f)
            : "object" == typeof a
              ? n.createElement(l, o(o({}, u), a))
              : n.createElement(l, u)),
      "isActive" in u && !0 === u.isActive
        ? n.createElement(i.W, { className: void 0 === c ? "recharts-active-shape" : c }, r)
        : n.createElement(i.W, { className: void 0 === s ? "recharts-shape" : s }, r)
    );
  }
};
export default factory;
