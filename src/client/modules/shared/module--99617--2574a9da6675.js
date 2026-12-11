// Webpack 99617
const factory = (e, t, n) => {
  var r = n(12115),
    i = n(8039),
    o =
      "function" == typeof Object.is
        ? Object.is
        : function (e, t) {
            return (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t);
          },
    l = i.useSyncExternalStore,
    u = r.useRef,
    s = r.useEffect,
    c = r.useMemo,
    a = r.useDebugValue;
  t.useSyncExternalStoreWithSelector = function (e, t, n, r, i) {
    var f = u(null);
    if (null === f.current) {
      var d = { hasValue: !1, value: null };
      f.current = d;
    } else d = f.current;
    var p = l(
      e,
      (f = c(
        function () {
          function e(e) {
            if (!s) {
              if (((s = !0), (l = e), (e = r(e)), void 0 !== i && d.hasValue)) {
                var t = d.value;
                if (i(t, e)) return (u = t);
              }
              return (u = e);
            }
            if (((t = u), o(l, e))) return t;
            var n = r(e);
            return void 0 !== i && i(t, n) ? ((l = e), t) : ((l = e), (u = n));
          }
          var l,
            u,
            s = !1,
            c = void 0 === n ? null : n;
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
        [t, n, r, i],
      ))[0],
      f[1],
    );
    return (
      s(
        function () {
          ((d.hasValue = !0), (d.value = p));
        },
        [p],
      ),
      a(p),
      p
    );
  };
};
export default factory;
