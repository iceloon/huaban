// Webpack 11058
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { W: () => u });
  var n = r(12115),
    i = r(29722),
    a = r(55359),
    o = ["children", "className"];
  function l() {
    return (l = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  var u = n.forwardRef((e, t) => {
    var r = e.children,
      u = e.className,
      c = (function (e, t) {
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
      })(e, o),
      s = (0, i.$)("recharts-layer", u);
    return n.createElement("g", l({ className: s }, (0, a.a)(c), { ref: t }), r);
  });
};
export default factory;
