// Webpack 2923
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Ay: () => l });
  var n = r(46166);
  function i(e, t, r, n, i) {
    var a = e * e,
      o = a * e;
    return (
      ((1 - 3 * e + 3 * a - o) * t +
        (4 - 6 * a + 3 * o) * r +
        (1 + 3 * e + 3 * a - 3 * o) * n +
        o * i) /
      6
    );
  }
  var a = r(95682);
  function o(e, t) {
    var r = t - e;
    return r
      ? function (t) {
          return e + t * r;
        }
      : (0, a.A)(isNaN(e) ? t : e);
  }
  let l = (function e(t) {
    var r,
      i =
        1 == (r = +t)
          ? o
          : function (e, t) {
              var n, i, o;
              return t - e
                ? ((n = e),
                  (i = t),
                  (n = Math.pow(n, (o = r))),
                  (i = Math.pow(i, o) - n),
                  (o = 1 / o),
                  function (e) {
                    return Math.pow(n + e * i, o);
                  })
                : (0, a.A)(isNaN(e) ? t : e);
            };
    function l(e, t) {
      var r = i((e = (0, n.Qh)(e)).r, (t = (0, n.Qh)(t)).r),
        a = i(e.g, t.g),
        l = i(e.b, t.b),
        u = o(e.opacity, t.opacity);
      return function (t) {
        return ((e.r = r(t)), (e.g = a(t)), (e.b = l(t)), (e.opacity = u(t)), e + "");
      };
    }
    return ((l.gamma = e), l);
  })(1);
  function u(e) {
    return function (t) {
      var r,
        i,
        a = t.length,
        o = Array(a),
        l = Array(a),
        u = Array(a);
      for (r = 0; r < a; ++r)
        ((i = (0, n.Qh)(t[r])), (o[r] = i.r || 0), (l[r] = i.g || 0), (u[r] = i.b || 0));
      return (
        (o = e(o)),
        (l = e(l)),
        (u = e(u)),
        (i.opacity = 1),
        function (e) {
          return ((i.r = o(e)), (i.g = l(e)), (i.b = u(e)), i + "");
        }
      );
    };
  }
  (u(function (e) {
    var t = e.length - 1;
    return function (r) {
      var n = r <= 0 ? (r = 0) : r >= 1 ? ((r = 1), t - 1) : Math.floor(r * t),
        a = e[n],
        o = e[n + 1],
        l = n > 0 ? e[n - 1] : 2 * a - o,
        u = n < t - 1 ? e[n + 2] : 2 * o - a;
      return i((r - n / t) * t, l, a, o, u);
    };
  }),
    u(function (e) {
      var t = e.length;
      return function (r) {
        var n = Math.floor(((r %= 1) < 0 ? ++r : r) * t),
          a = e[(n + t - 1) % t],
          o = e[n % t],
          l = e[(n + 1) % t],
          u = e[(n + 2) % t];
        return i((r - n / t) * t, a, o, l, u);
      };
    }));
};
export default factory;
