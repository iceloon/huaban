// Webpack 65538
const factory = (e, t, r) => {
  var n = r(12115),
    i =
      "function" == typeof Object.is
        ? Object.is
        : function (e, t) {
            return (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t);
          },
    o = n.useState,
    l = n.useEffect,
    a = n.useLayoutEffect,
    s = n.useDebugValue;
  function u(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var r = t();
      return !i(e, r);
    } catch (e) {
      return !0;
    }
  }
  var d =
    "u" < typeof window || void 0 === window.document || void 0 === window.document.createElement
      ? function (e, t) {
          return t();
        }
      : function (e, t) {
          var r = t(),
            n = o({ inst: { value: r, getSnapshot: t } }),
            i = n[0].inst,
            d = n[1];
          return (
            a(
              function () {
                ((i.value = r), (i.getSnapshot = t), u(i) && d({ inst: i }));
              },
              [e, r, t],
            ),
            l(
              function () {
                return (
                  u(i) && d({ inst: i }),
                  e(function () {
                    u(i) && d({ inst: i });
                  })
                );
              },
              [e],
            ),
            s(r),
            r
          );
        };
  t.useSyncExternalStore = void 0 !== n.useSyncExternalStore ? n.useSyncExternalStore : d;
};
export default factory;
