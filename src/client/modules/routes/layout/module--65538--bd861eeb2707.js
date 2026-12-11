// Webpack 65538
const factory = (e, t, n) => {
  "use strict";
  var a = n(12115),
    i =
      "function" == typeof Object.is
        ? Object.is
        : function (e, t) {
            return (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t);
          },
    r = a.useState,
    o = a.useEffect,
    s = a.useLayoutEffect,
    d = a.useDebugValue;
  function l(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !i(e, n);
    } catch (e) {
      return !0;
    }
  }
  var u =
    "u" < typeof window || void 0 === window.document || void 0 === window.document.createElement
      ? function (e, t) {
          return t();
        }
      : function (e, t) {
          var n = t(),
            a = r({ inst: { value: n, getSnapshot: t } }),
            i = a[0].inst,
            u = a[1];
          return (
            s(
              function () {
                ((i.value = n), (i.getSnapshot = t), l(i) && u({ inst: i }));
              },
              [e, n, t],
            ),
            o(
              function () {
                return (
                  l(i) && u({ inst: i }),
                  e(function () {
                    l(i) && u({ inst: i });
                  })
                );
              },
              [e],
            ),
            d(n),
            n
          );
        };
  t.useSyncExternalStore = void 0 !== a.useSyncExternalStore ? a.useSyncExternalStore : u;
};
export default factory;
