// Webpack 65538
const factory = (e, r, t) => {
  var n = t(12115),
    i =
      "function" == typeof Object.is
        ? Object.is
        : function (e, r) {
            return (e === r && (0 !== e || 1 / e == 1 / r)) || (e != e && r != r);
          },
    a = n.useState,
    o = n.useEffect,
    d = n.useLayoutEffect,
    s = n.useDebugValue;
  function u(e) {
    var r = e.getSnapshot;
    e = e.value;
    try {
      var t = r();
      return !i(e, t);
    } catch (e) {
      return !0;
    }
  }
  var c =
    "u" < typeof window || void 0 === window.document || void 0 === window.document.createElement
      ? function (e, r) {
          return r();
        }
      : function (e, r) {
          var t = r(),
            n = a({ inst: { value: t, getSnapshot: r } }),
            i = n[0].inst,
            c = n[1];
          return (
            d(
              function () {
                ((i.value = t), (i.getSnapshot = r), u(i) && c({ inst: i }));
              },
              [e, t, r],
            ),
            o(
              function () {
                return (
                  u(i) && c({ inst: i }),
                  e(function () {
                    u(i) && c({ inst: i });
                  })
                );
              },
              [e],
            ),
            s(t),
            t
          );
        };
  r.useSyncExternalStore = void 0 !== n.useSyncExternalStore ? n.useSyncExternalStore : c;
};
export default factory;
