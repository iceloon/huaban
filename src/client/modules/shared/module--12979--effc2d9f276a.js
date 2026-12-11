// Webpack 12979
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { P: () => o });
  var n = r(99498),
    i = r(39168),
    a = r(29482),
    o = (e, t, r, o) => {
      var l = null == e ? void 0 : e.index;
      if (null == l) return null;
      var u = Number(l);
      if (!(0, n.H)(u)) return l;
      var c = 1 / 0;
      t.length > 0 && (c = t.length - 1);
      var s = Math.max(0, Math.min(u, c)),
        f = t[s];
      return null == f
        ? String(s)
        : !(function (e, t, r) {
              if (null == r || null == t) return !0;
              var n = (0, i.kr)(e, t);
              return (
                !(null != n && (0, a.JH)(r)) ||
                (function (e, t) {
                  var r = (function (e) {
                      if ("number" == typeof e) return Number.isFinite(e) ? e : void 0;
                      if (e instanceof Date) {
                        var t = e.valueOf();
                        return Number.isFinite(t) ? t : void 0;
                      }
                      var r = Number(e);
                      return Number.isFinite(r) ? r : void 0;
                    })(e),
                    n = t[0],
                    i = t[1];
                  if (void 0 === r) return !1;
                  var a = Math.min(n, i),
                    o = Math.max(n, i);
                  return r >= a && r <= o;
                })(n, r)
              );
            })(f, r, o)
          ? null
          : String(s);
    };
};
export default factory;
