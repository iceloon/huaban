// Webpack 65538
const factory = (e, r, t) => {
  "use strict";
  var a = t(12115),
    s =
      "function" == typeof Object.is
        ? Object.is
        : function (e, r) {
            return (e === r && (0 !== e || 1 / e == 1 / r)) || (e != e && r != r);
          },
    n = a.useState,
    c = a.useEffect,
    i = a.useLayoutEffect,
    o = a.useDebugValue;
  function l(e) {
    var r = e.getSnapshot;
    e = e.value;
    try {
      var t = r();
      return !s(e, t);
    } catch (e) {
      return !0;
    }
  }
  var d =
    "u" < typeof window || void 0 === window.document || void 0 === window.document.createElement
      ? function (e, r) {
          return r();
        }
      : function (e, r) {
          var t = r(),
            a = n({ inst: { value: t, getSnapshot: r } }),
            s = a[0].inst,
            d = a[1];
          return (
            i(
              function () {
                ((s.value = t), (s.getSnapshot = r), l(s) && d({ inst: s }));
              },
              [e, t, r],
            ),
            c(
              function () {
                return (
                  l(s) && d({ inst: s }),
                  e(function () {
                    l(s) && d({ inst: s });
                  })
                );
              },
              [e],
            ),
            o(t),
            t
          );
        };
  r.useSyncExternalStore = void 0 !== a.useSyncExternalStore ? a.useSyncExternalStore : d;
};
export default factory;
