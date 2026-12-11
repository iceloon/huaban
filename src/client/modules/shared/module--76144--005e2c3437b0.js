// Webpack 76144
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { B: () => u });
  var n,
    i,
    a = r(12115),
    o = r(92191);
  function l(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  var u =
    null != (i = (n || (n = r.t(a, 2)))["useId".toString()])
      ? i
      : () => {
          var e;
          return ((function (e) {
            if (Array.isArray(e)) return e;
          })((e = a.useState(() => (0, o.NF)("uid-")))) ||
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
            })(e) ||
            (function (e) {
              if (e) {
                if ("string" == typeof e) return l(e, 1);
                var t = {}.toString.call(e).slice(8, -1);
                return (
                  "Object" === t && e.constructor && (t = e.constructor.name),
                  "Map" === t || "Set" === t
                    ? Array.from(e)
                    : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                      ? l(e, 1)
                      : void 0
                );
              }
            })(e) ||
            (function () {
              throw TypeError(
                "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
              );
            })())[0];
        };
};
export default factory;
