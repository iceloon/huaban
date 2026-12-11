// Webpack 48661
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { n: () => y });
  var n = r(12115),
    i = r(29722),
    a = r(72858),
    o = r(11058),
    l = r(21966),
    u = r(55359),
    c = r(10483),
    s = r(51531),
    f = ["points"];
  function d(e, t) {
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
  function h(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? d(Object(r), !0).forEach(function (t) {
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
          : d(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  function p() {
    return (p = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  function v(e) {
    var t = e.option,
      r = e.dotProps,
      o = e.className;
    if ((0, n.isValidElement)(t)) return (0, n.cloneElement)(t, r);
    if ("function" == typeof t) return t(r);
    var l = (0, i.$)(o, "boolean" != typeof t ? t.className : ""),
      u = null != r ? r : {},
      c =
        (u.points,
        (function (e, t) {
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
        })(u, f));
    return n.createElement(a.c, p({}, c, { className: l }));
  }
  function y(e) {
    var t = e.points,
      r = e.dot,
      i = e.className,
      a = e.dotClassName,
      f = e.dataKey,
      d = e.baseProps,
      y = e.needClip,
      g = e.clipPathId,
      m = e.zIndex,
      b = void 0 === m ? s.I.scatter : m;
    if (null == t || (!r && 1 !== t.length)) return null;
    var x = (0, l.y$)(r),
      w = (0, u.y)(r),
      O = t.map((e, i) => {
        var o,
          l,
          u = h(
            h(h({ r: 3 }, d), w),
            {},
            {
              index: i,
              cx: null != (o = e.x) ? o : void 0,
              cy: null != (l = e.y) ? l : void 0,
              dataKey: f,
              value: e.value,
              payload: e.payload,
              points: t,
            },
          );
        return n.createElement(v, { key: "dot-".concat(i), option: r, dotProps: u, className: a });
      }),
      A = {};
    return (
      y && null != g && (A.clipPath = "url(#clipPath-".concat(x ? "" : "dots-").concat(g, ")")),
      n.createElement(c.g, { zIndex: b }, n.createElement(o.W, p({ className: i }, A), O))
    );
  }
};
export default factory;
