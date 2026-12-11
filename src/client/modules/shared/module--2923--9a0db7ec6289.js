// Webpack 2923
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { Ay: () => a });
  var r = n(46166);
  function i(e, t, n, r, i) {
    var o = e * e,
      s = o * e;
    return (
      ((1 - 3 * e + 3 * o - s) * t +
        (4 - 6 * o + 3 * s) * n +
        (1 + 3 * e + 3 * o - 3 * s) * r +
        s * i) /
      6
    );
  }
  var o = n(95682);
  function s(e, t) {
    var n = t - e;
    return n
      ? function (t) {
          return e + t * n;
        }
      : (0, o.A)(isNaN(e) ? t : e);
  }
  let a = (function e(t) {
    var n,
      i =
        1 == (n = +t)
          ? s
          : function (e, t) {
              var r, i, s;
              return t - e
                ? ((r = e),
                  (i = t),
                  (r = Math.pow(r, (s = n))),
                  (i = Math.pow(i, s) - r),
                  (s = 1 / s),
                  function (e) {
                    return Math.pow(r + e * i, s);
                  })
                : (0, o.A)(isNaN(e) ? t : e);
            };
    function a(e, t) {
      var n = i((e = (0, r.Qh)(e)).r, (t = (0, r.Qh)(t)).r),
        o = i(e.g, t.g),
        a = i(e.b, t.b),
        l = s(e.opacity, t.opacity);
      return function (t) {
        return ((e.r = n(t)), (e.g = o(t)), (e.b = a(t)), (e.opacity = l(t)), e + "");
      };
    }
    return ((a.gamma = e), a);
  })(1);
  function l(e) {
    return function (t) {
      var n,
        i,
        o = t.length,
        s = Array(o),
        a = Array(o),
        l = Array(o);
      for (n = 0; n < o; ++n)
        ((i = (0, r.Qh)(t[n])), (s[n] = i.r || 0), (a[n] = i.g || 0), (l[n] = i.b || 0));
      return (
        (s = e(s)),
        (a = e(a)),
        (l = e(l)),
        (i.opacity = 1),
        function (e) {
          return ((i.r = s(e)), (i.g = a(e)), (i.b = l(e)), i + "");
        }
      );
    };
  }
  (l(function (e) {
    var t = e.length - 1;
    return function (n) {
      var r = n <= 0 ? (n = 0) : n >= 1 ? ((n = 1), t - 1) : Math.floor(n * t),
        o = e[r],
        s = e[r + 1],
        a = r > 0 ? e[r - 1] : 2 * o - s,
        l = r < t - 1 ? e[r + 2] : 2 * s - o;
      return i((n - r / t) * t, a, o, s, l);
    };
  }),
    l(function (e) {
      var t = e.length;
      return function (n) {
        var r = Math.floor(((n %= 1) < 0 ? ++n : n) * t),
          o = e[(r + t - 1) % t],
          s = e[r % t],
          a = e[(r + 1) % t],
          l = e[(r + 2) % t];
        return i((n - r / t) * t, o, s, a, l);
      };
    }));
};
export default factory;
