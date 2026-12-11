// Webpack 65538
const factory = (e, s, a) => {
  "use strict";
  var t = a(12115),
    r =
      "function" == typeof Object.is
        ? Object.is
        : function (e, s) {
            return (e === s && (0 !== e || 1 / e == 1 / s)) || (e != e && s != s);
          },
    i = t.useState,
    l = t.useEffect,
    n = t.useLayoutEffect,
    o = t.useDebugValue;
  function c(e) {
    var s = e.getSnapshot;
    e = e.value;
    try {
      var a = s();
      return !r(e, a);
    } catch (e) {
      return !0;
    }
  }
  var d =
    "u" < typeof window || void 0 === window.document || void 0 === window.document.createElement
      ? function (e, s) {
          return s();
        }
      : function (e, s) {
          var a = s(),
            t = i({ inst: { value: a, getSnapshot: s } }),
            r = t[0].inst,
            d = t[1];
          return (
            n(
              function () {
                ((r.value = a), (r.getSnapshot = s), c(r) && d({ inst: r }));
              },
              [e, a, s],
            ),
            l(
              function () {
                return (
                  c(r) && d({ inst: r }),
                  e(function () {
                    c(r) && d({ inst: r });
                  })
                );
              },
              [e],
            ),
            o(a),
            a
          );
        };
  s.useSyncExternalStore = void 0 !== t.useSyncExternalStore ? t.useSyncExternalStore : d;
};
export default factory;
