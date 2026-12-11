// Webpack 65538
const factory = (e, t, r) => {
  "use strict";
  var a = r(12115),
    l =
      "function" == typeof Object.is
        ? Object.is
        : function (e, t) {
            return (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t);
          },
    i = a.useState,
    n = a.useEffect,
    s = a.useLayoutEffect,
    o = a.useDebugValue;
  function c(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var r = t();
      return !l(e, r);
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
          var r = t(),
            a = i({ inst: { value: r, getSnapshot: t } }),
            l = a[0].inst,
            u = a[1];
          return (
            s(
              function () {
                ((l.value = r), (l.getSnapshot = t), c(l) && u({ inst: l }));
              },
              [e, r, t],
            ),
            n(
              function () {
                return (
                  c(l) && u({ inst: l }),
                  e(function () {
                    c(l) && u({ inst: l });
                  })
                );
              },
              [e],
            ),
            o(r),
            r
          );
        };
  t.useSyncExternalStore = void 0 !== a.useSyncExternalStore ? a.useSyncExternalStore : u;
};
export default factory;
