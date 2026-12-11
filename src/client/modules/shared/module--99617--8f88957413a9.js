// Webpack 99617
const factory = (e, t, r) => {
  "use strict";
  var n = r(12115),
    i = r(8039),
    a =
      "function" == typeof Object.is
        ? Object.is
        : function (e, t) {
            return (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t);
          },
    o = i.useSyncExternalStore,
    l = n.useRef,
    u = n.useEffect,
    c = n.useMemo,
    s = n.useDebugValue;
  t.useSyncExternalStoreWithSelector = function (e, t, r, n, i) {
    var f = l(null);
    if (null === f.current) {
      var d = { hasValue: !1, value: null };
      f.current = d;
    } else d = f.current;
    var h = o(
      e,
      (f = c(
        function () {
          function e(e) {
            if (!u) {
              if (((u = !0), (o = e), (e = n(e)), void 0 !== i && d.hasValue)) {
                var t = d.value;
                if (i(t, e)) return (l = t);
              }
              return (l = e);
            }
            if (((t = l), a(o, e))) return t;
            var r = n(e);
            return void 0 !== i && i(t, r) ? ((o = e), t) : ((o = e), (l = r));
          }
          var o,
            l,
            u = !1,
            c = void 0 === r ? null : r;
          return [
            function () {
              return e(t());
            },
            null === c
              ? void 0
              : function () {
                  return e(c());
                },
          ];
        },
        [t, r, n, i],
      ))[0],
      f[1],
    );
    return (
      u(
        function () {
          ((d.hasValue = !0), (d.value = h));
        },
        [h],
      ),
      s(h),
      h
    );
  };
};
export default factory;
