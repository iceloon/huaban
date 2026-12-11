// Webpack 90738
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { i: () => o });
  var n = r(74624);
  function i(e, t) {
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
  function a(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? i(Object(r), !0).forEach(function (t) {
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
          : i(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  var o = (e, t, r, i) => {
    if (null == t) return n.k_;
    var o,
      l,
      u,
      c =
        ((o = e),
        (l = t),
        (u = r),
        "axis" === l
          ? "click" === u
            ? o.axisInteraction.click
            : o.axisInteraction.hover
          : "click" === u
            ? o.itemInteraction.click
            : o.itemInteraction.hover);
    if (null == c) return n.k_;
    if (c.active) return c;
    if (e.keyboardInteraction.active) return e.keyboardInteraction;
    if (e.syncInteraction.active && null != e.syncInteraction.index) return e.syncInteraction;
    var s = !0 === e.settings.active;
    if (null != c.index) {
      if (s) return a(a({}, c), {}, { active: !0 });
    } else if (null != i)
      return { active: !0, coordinate: void 0, dataKey: void 0, index: i, graphicalItemId: void 0 };
    return a(a({}, n.k_), {}, { coordinate: c.coordinate });
  };
};
export default factory;
