// Webpack 40060
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { j: () => o });
  var n = r(12115),
    i = r(89933);
  function a(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  function o() {
    var e,
      t =
        (function (e) {
          if (Array.isArray(e)) return e;
        })(
          (e = (0, n.useState)(
            () =>
              !i.m.isSsr &&
              !!window.matchMedia &&
              window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          )),
        ) ||
        (function (e) {
          var t = null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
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
        })(e) ||
        (function (e) {
          if (e) {
            if ("string" == typeof e) return a(e, 2);
            var t = {}.toString.call(e).slice(8, -1);
            return (
              "Object" === t && e.constructor && (t = e.constructor.name),
              "Map" === t || "Set" === t
                ? Array.from(e)
                : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                  ? a(e, 2)
                  : void 0
            );
          }
        })(e) ||
        (function () {
          throw TypeError(
            "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
          );
        })(),
      r = t[0],
      o = t[1];
    return (
      (0, n.useEffect)(() => {
        if (window.matchMedia) {
          var e = window.matchMedia("(prefers-reduced-motion: reduce)"),
            t = () => {
              o(e.matches);
            };
          return (
            e.addEventListener("change", t),
            () => {
              e.removeEventListener("change", t);
            }
          );
        }
      }, []),
      r
    );
  }
};
export default factory;
