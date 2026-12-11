// Webpack 53177 · Exports scaleBand
const factory = (e, t, r) => {
  "use strict";
  function n(e, t) {
    switch (arguments.length) {
      case 0:
        break;
      case 1:
        this.range(e);
        break;
      default:
        this.range(t).domain(e);
    }
    return this;
  }
  function i(e, t) {
    switch (arguments.length) {
      case 0:
        break;
      case 1:
        "function" == typeof e ? this.interpolator(e) : this.range(e);
        break;
      default:
        (this.domain(e), "function" == typeof t ? this.interpolator(t) : this.range(t));
    }
    return this;
  }
  (r.r(t),
    r.d(t, {
      scaleBand: () => s,
      scaleDiverging: () =>
        function e() {
          var t = er(rg()(R));
          return (
            (t.copy = function () {
              return rp(t, e());
            }),
            i.apply(t, arguments)
          );
        },
      scaleDivergingLog: () =>
        function e() {
          var t = es(rg()).domain([0.1, 1, 10]);
          return (
            (t.copy = function () {
              return rp(t, e()).base(t.base());
            }),
            i.apply(t, arguments)
          );
        },
      scaleDivergingPow: () => rm,
      scaleDivergingSqrt: () => rb,
      scaleDivergingSymlog: () =>
        function e() {
          var t = eh(rg());
          return (
            (t.copy = function () {
              return rp(t, e()).constant(t.constant());
            }),
            i.apply(t, arguments)
          );
        },
      scaleIdentity: () =>
        function e(t) {
          var r;
          function n(e) {
            return null == e || isNaN((e *= 1)) ? r : e;
          }
          return (
            (n.invert = n),
            (n.domain = n.range =
              function (e) {
                return arguments.length ? ((t = Array.from(e, N)), n) : t.slice();
              }),
            (n.unknown = function (e) {
              return arguments.length ? ((r = e), n) : r;
            }),
            (n.copy = function () {
              return e(t).unknown(r);
            }),
            (t = arguments.length ? Array.from(t, N) : [0, 1]),
            er(n)
          );
        },
      scaleImplicit: () => u,
      scaleLinear: () =>
        function e() {
          var t = G();
          return (
            (t.copy = function () {
              return B(t, e());
            }),
            n.apply(t, arguments),
            er(t)
          );
        },
      scaleLog: () =>
        function e() {
          let t = es(H()).domain([1, 10]);
          return ((t.copy = () => B(t, e()).base(t.base())), n.apply(t, arguments), t);
        },
      scaleOrdinal: () => c,
      scalePoint: () => f,
      scalePow: () => em,
      scaleQuantile: () =>
        function e() {
          var t,
            r = [],
            i = [],
            a = [];
          function o() {
            var e = 0,
              t = Math.max(1, i.length);
            for (a = Array(t - 1); ++e < t; )
              a[e - 1] = (function (e, t, r = A) {
                if (!(!(n = e.length) || isNaN((t *= 1)))) {
                  if (t <= 0 || n < 2) return +r(e[0], 0, e);
                  if (t >= 1) return +r(e[n - 1], n - 1, e);
                  var n,
                    i = (n - 1) * t,
                    a = Math.floor(i),
                    o = +r(e[a], a, e);
                  return o + (r(e[a + 1], a + 1, e) - o) * (i - a);
                }
              })(r, e / t);
            return l;
          }
          function l(e) {
            return null == e || isNaN((e *= 1)) ? t : i[E(a, e)];
          }
          return (
            (l.invertExtent = function (e) {
              var t = i.indexOf(e);
              return t < 0
                ? [0 / 0, 0 / 0]
                : [t > 0 ? a[t - 1] : r[0], t < a.length ? a[t] : r[r.length - 1]];
            }),
            (l.domain = function (e) {
              if (!arguments.length) return r.slice();
              for (let t of ((r = []), e)) null == t || isNaN((t *= 1)) || r.push(t);
              return (r.sort(b), o());
            }),
            (l.range = function (e) {
              return arguments.length ? ((i = Array.from(e)), o()) : i.slice();
            }),
            (l.unknown = function (e) {
              return arguments.length ? ((t = e), l) : t;
            }),
            (l.quantiles = function () {
              return a.slice();
            }),
            (l.copy = function () {
              return e().domain(r).range(i).unknown(t);
            }),
            n.apply(l, arguments)
          );
        },
      scaleQuantize: () =>
        function e() {
          var t,
            r = 0,
            i = 1,
            a = 1,
            o = [0.5],
            l = [0, 1];
          function u(e) {
            return null != e && e <= e ? l[E(o, e, 0, a)] : t;
          }
          function c() {
            var e = -1;
            for (o = Array(a); ++e < a; ) o[e] = ((e + 1) * i - (e - a) * r) / (a + 1);
            return u;
          }
          return (
            (u.domain = function (e) {
              return arguments.length ? (([r, i] = e), (r *= 1), (i *= 1), c()) : [r, i];
            }),
            (u.range = function (e) {
              return arguments.length ? ((a = (l = Array.from(e)).length - 1), c()) : l.slice();
            }),
            (u.invertExtent = function (e) {
              var t = l.indexOf(e);
              return t < 0
                ? [0 / 0, 0 / 0]
                : t < 1
                  ? [r, o[0]]
                  : t >= a
                    ? [o[a - 1], i]
                    : [o[t - 1], o[t]];
            }),
            (u.unknown = function (e) {
              return (arguments.length && (t = e), u);
            }),
            (u.thresholds = function () {
              return o.slice();
            }),
            (u.copy = function () {
              return e().domain([r, i]).range(l).unknown(t);
            }),
            n.apply(er(u), arguments)
          );
        },
      scaleRadial: () =>
        function e() {
          var t,
            r = G(),
            i = [0, 1],
            a = !1;
          function o(e) {
            var n,
              i = Math.sign((n = r(e))) * Math.sqrt(Math.abs(n));
            return isNaN(i) ? t : a ? Math.round(i) : i;
          }
          return (
            (o.invert = function (e) {
              return r.invert(ex(e));
            }),
            (o.domain = function (e) {
              return arguments.length ? (r.domain(e), o) : r.domain();
            }),
            (o.range = function (e) {
              return arguments.length ? (r.range((i = Array.from(e, N)).map(ex)), o) : i.slice();
            }),
            (o.rangeRound = function (e) {
              return o.range(e).round(!0);
            }),
            (o.round = function (e) {
              return arguments.length ? ((a = !!e), o) : a;
            }),
            (o.clamp = function (e) {
              return arguments.length ? (r.clamp(e), o) : r.clamp();
            }),
            (o.unknown = function (e) {
              return arguments.length ? ((t = e), o) : t;
            }),
            (o.copy = function () {
              return e(r.domain(), i).round(a).clamp(r.clamp()).unknown(t);
            }),
            n.apply(o, arguments),
            er(o)
          );
        },
      scaleSequential: () =>
        function e() {
          var t = er(rh()(R));
          return (
            (t.copy = function () {
              return rp(t, e());
            }),
            i.apply(t, arguments)
          );
        },
      scaleSequentialLog: () =>
        function e() {
          var t = es(rh()).domain([1, 10]);
          return (
            (t.copy = function () {
              return rp(t, e()).base(t.base());
            }),
            i.apply(t, arguments)
          );
        },
      scaleSequentialPow: () => rv,
      scaleSequentialQuantile: () =>
        function e() {
          var t = [],
            r = R;
          function n(e) {
            if (null != e && !isNaN((e *= 1))) return r((E(t, e, 1) - 1) / (t.length - 1));
          }
          return (
            (n.domain = function (e) {
              if (!arguments.length) return t.slice();
              for (let r of ((t = []), e)) null == r || isNaN((r *= 1)) || t.push(r);
              return (t.sort(b), n);
            }),
            (n.interpolator = function (e) {
              return arguments.length ? ((r = e), n) : r;
            }),
            (n.range = function () {
              return t.map((e, n) => r(n / (t.length - 1)));
            }),
            (n.quantiles = function (e) {
              return Array.from({ length: e + 1 }, (r, n) =>
                (function (e, t) {
                  if (
                    !(
                      !(r = (e = Float64Array.from(
                        (function* (e, t) {
                          if (void 0 === t)
                            for (let t of e) null != t && (t *= 1) >= t && (yield t);
                          else {
                            let r = -1;
                            for (let n of e)
                              null != (n = t(n, ++r, e)) && (n *= 1) >= n && (yield n);
                          }
                        })(e, void 0),
                      )).length) || isNaN((t *= 1))
                    )
                  ) {
                    if (t <= 0 || r < 2) return eO(e);
                    if (t >= 1) return ew(e);
                    var r,
                      n = (r - 1) * t,
                      i = Math.floor(n),
                      a = ew(
                        (function e(t, r, n = 0, i = 1 / 0, a) {
                          if (
                            ((r = Math.floor(r)),
                            (n = Math.floor(Math.max(0, n))),
                            (i = Math.floor(Math.min(t.length - 1, i))),
                            !(n <= r && r <= i))
                          )
                            return t;
                          for (
                            a =
                              void 0 === a
                                ? eA
                                : (function (e = b) {
                                    if (e === b) return eA;
                                    if ("function" != typeof e)
                                      throw TypeError("compare is not a function");
                                    return (t, r) => {
                                      let n = e(t, r);
                                      return n || 0 === n ? n : (0 === e(r, r)) - (0 === e(t, t));
                                    };
                                  })(a);
                            i > n;

                          ) {
                            if (i - n > 600) {
                              let o = i - n + 1,
                                l = r - n + 1,
                                u = Math.log(o),
                                c = 0.5 * Math.exp((2 * u) / 3),
                                s =
                                  0.5 * Math.sqrt((u * c * (o - c)) / o) * (l - o / 2 < 0 ? -1 : 1),
                                f = Math.max(n, Math.floor(r - (l * c) / o + s)),
                                d = Math.min(i, Math.floor(r + ((o - l) * c) / o + s));
                              e(t, r, f, d, a);
                            }
                            let o = t[r],
                              l = n,
                              u = i;
                            for (ej(t, n, r), a(t[i], o) > 0 && ej(t, n, i); l < u; ) {
                              for (ej(t, l, u), ++l, --u; 0 > a(t[l], o); ) ++l;
                              for (; a(t[u], o) > 0; ) --u;
                            }
                            (0 === a(t[n], o) ? ej(t, n, u) : ej(t, ++u, i),
                              u <= r && (n = u + 1),
                              r <= u && (i = u - 1));
                          }
                          return t;
                        })(e, i).subarray(0, i + 1),
                      );
                    return a + (eO(e.subarray(i + 1)) - a) * (n - i);
                  }
                })(t, n / e),
              );
            }),
            (n.copy = function () {
              return e(r).domain(t);
            }),
            i.apply(n, arguments)
          );
        },
      scaleSequentialSqrt: () => ry,
      scaleSequentialSymlog: () =>
        function e() {
          var t = eh(rh());
          return (
            (t.copy = function () {
              return rp(t, e()).constant(t.constant());
            }),
            i.apply(t, arguments)
          );
        },
      scaleSqrt: () => eb,
      scaleSymlog: () =>
        function e() {
          var t = eh(H());
          return (
            (t.copy = function () {
              return B(t, e()).constant(t.constant());
            }),
            n.apply(t, arguments)
          );
        },
      scaleThreshold: () =>
        function e() {
          var t,
            r = [0.5],
            i = [0, 1],
            a = 1;
          function o(e) {
            return null != e && e <= e ? i[E(r, e, 0, a)] : t;
          }
          return (
            (o.domain = function (e) {
              return arguments.length
                ? ((a = Math.min((r = Array.from(e)).length, i.length - 1)), o)
                : r.slice();
            }),
            (o.range = function (e) {
              return arguments.length
                ? ((i = Array.from(e)), (a = Math.min(r.length, i.length - 1)), o)
                : i.slice();
            }),
            (o.invertExtent = function (e) {
              var t = i.indexOf(e);
              return [r[t - 1], r[t]];
            }),
            (o.unknown = function (e) {
              return arguments.length ? ((t = e), o) : t;
            }),
            (o.copy = function () {
              return e().domain(r).range(i).unknown(t);
            }),
            n.apply(o, arguments)
          );
        },
      scaleTime: () => rf,
      scaleUtc: () => rd,
      tickFormat: () => et,
    }));
  class a extends Map {
    constructor(e, t = l) {
      if (
        (super(),
        Object.defineProperties(this, { _intern: { value: new Map() }, _key: { value: t } }),
        null != e)
      )
        for (let [t, r] of e) this.set(t, r);
    }
    get(e) {
      return super.get(o(this, e));
    }
    has(e) {
      return super.has(o(this, e));
    }
    set(e, t) {
      return super.set(
        (function ({ _intern: e, _key: t }, r) {
          let n = t(r);
          return e.has(n) ? e.get(n) : (e.set(n, r), r);
        })(this, e),
        t,
      );
    }
    delete(e) {
      return super.delete(
        (function ({ _intern: e, _key: t }, r) {
          let n = t(r);
          return (e.has(n) && ((r = e.get(n)), e.delete(n)), r);
        })(this, e),
      );
    }
  }
  function o({ _intern: e, _key: t }, r) {
    let n = t(r);
    return e.has(n) ? e.get(n) : r;
  }
  function l(e) {
    return null !== e && "object" == typeof e ? e.valueOf() : e;
  }
  let u = Symbol("implicit");
  function c() {
    var e = new a(),
      t = [],
      r = [],
      i = u;
    function o(n) {
      let a = e.get(n);
      if (void 0 === a) {
        if (i !== u) return i;
        e.set(n, (a = t.push(n) - 1));
      }
      return r[a % r.length];
    }
    return (
      (o.domain = function (r) {
        if (!arguments.length) return t.slice();
        for (let n of ((t = []), (e = new a()), r)) e.has(n) || e.set(n, t.push(n) - 1);
        return o;
      }),
      (o.range = function (e) {
        return arguments.length ? ((r = Array.from(e)), o) : r.slice();
      }),
      (o.unknown = function (e) {
        return arguments.length ? ((i = e), o) : i;
      }),
      (o.copy = function () {
        return c(t, r).unknown(i);
      }),
      n.apply(o, arguments),
      o
    );
  }
  function s() {
    var e,
      t,
      r = c().unknown(void 0),
      i = r.domain,
      a = r.range,
      o = 0,
      l = 1,
      u = !1,
      f = 0,
      d = 0,
      h = 0.5;
    function p() {
      var r = i().length,
        n = l < o,
        c = n ? l : o,
        s = n ? o : l;
      ((e = (s - c) / Math.max(1, r - f + 2 * d)),
        u && (e = Math.floor(e)),
        (c += (s - c - e * (r - f)) * h),
        (t = e * (1 - f)),
        u && ((c = Math.round(c)), (t = Math.round(t))));
      var p = (function (e, t, r) {
        ((e *= 1),
          (t *= 1),
          (r = (i = arguments.length) < 2 ? ((t = e), (e = 0), 1) : i < 3 ? 1 : +r));
        for (var n = -1, i = 0 | Math.max(0, Math.ceil((t - e) / r)), a = Array(i); ++n < i; )
          a[n] = e + n * r;
        return a;
      })(r).map(function (t) {
        return c + e * t;
      });
      return a(n ? p.reverse() : p);
    }
    return (
      delete r.unknown,
      (r.domain = function (e) {
        return arguments.length ? (i(e), p()) : i();
      }),
      (r.range = function (e) {
        return arguments.length ? (([o, l] = e), (o *= 1), (l *= 1), p()) : [o, l];
      }),
      (r.rangeRound = function (e) {
        return (([o, l] = e), (o *= 1), (l *= 1), (u = !0), p());
      }),
      (r.bandwidth = function () {
        return t;
      }),
      (r.step = function () {
        return e;
      }),
      (r.round = function (e) {
        return arguments.length ? ((u = !!e), p()) : u;
      }),
      (r.padding = function (e) {
        return arguments.length ? ((f = Math.min(1, (d = +e))), p()) : f;
      }),
      (r.paddingInner = function (e) {
        return arguments.length ? ((f = Math.min(1, e)), p()) : f;
      }),
      (r.paddingOuter = function (e) {
        return arguments.length ? ((d = +e), p()) : d;
      }),
      (r.align = function (e) {
        return arguments.length ? ((h = Math.max(0, Math.min(1, e))), p()) : h;
      }),
      (r.copy = function () {
        return s(i(), [o, l]).round(u).paddingInner(f).paddingOuter(d).align(h);
      }),
      n.apply(p(), arguments)
    );
  }
  function f() {
    return (function e(t) {
      var r = t.copy;
      return (
        (t.padding = t.paddingOuter),
        delete t.paddingInner,
        delete t.paddingOuter,
        (t.copy = function () {
          return e(r());
        }),
        t
      );
    })(s.apply(null, arguments).paddingInner(1));
  }
  let d = Math.sqrt(50),
    h = Math.sqrt(10),
    p = Math.sqrt(2);
  function v(e, t, r) {
    let n,
      i,
      a,
      o = (t - e) / Math.max(0, r),
      l = Math.floor(Math.log10(o)),
      u = o / Math.pow(10, l),
      c = u >= d ? 10 : u >= h ? 5 : u >= p ? 2 : 1;
    return (l < 0
      ? ((n = Math.round(e * (a = Math.pow(10, -l) / c))),
        (i = Math.round(t * a)),
        n / a < e && ++n,
        i / a > t && --i,
        (a = -a))
      : ((n = Math.round(e / (a = Math.pow(10, l) * c))),
        (i = Math.round(t / a)),
        n * a < e && ++n,
        i * a > t && --i),
    i < n && 0.5 <= r && r < 2)
      ? v(e, t, 2 * r)
      : [n, i, a];
  }
  function y(e, t, r) {
    if (((t *= 1), (e *= 1), !((r *= 1) > 0))) return [];
    if (e === t) return [e];
    let n = t < e,
      [i, a, o] = n ? v(t, e, r) : v(e, t, r);
    if (!(a >= i)) return [];
    let l = a - i + 1,
      u = Array(l);
    if (n)
      if (o < 0) for (let e = 0; e < l; ++e) u[e] = -((a - e) / o);
      else for (let e = 0; e < l; ++e) u[e] = (a - e) * o;
    else if (o < 0) for (let e = 0; e < l; ++e) u[e] = -((i + e) / o);
    else for (let e = 0; e < l; ++e) u[e] = (i + e) * o;
    return u;
  }
  function g(e, t, r) {
    return v((e *= 1), (t *= 1), (r *= 1))[2];
  }
  function m(e, t, r) {
    ((t *= 1), (e *= 1), (r *= 1));
    let n = t < e,
      i = n ? g(t, e, r) : g(e, t, r);
    return (n ? -1 : 1) * (i < 0 ? -(1 / i) : i);
  }
  function b(e, t) {
    return null == e || null == t ? 0 / 0 : e < t ? -1 : e > t ? 1 : e >= t ? 0 : 0 / 0;
  }
  function x(e, t) {
    return null == e || null == t ? 0 / 0 : t < e ? -1 : t > e ? 1 : t >= e ? 0 : 0 / 0;
  }
  function w(e) {
    let t, r, n;
    function i(e, n, a = 0, o = e.length) {
      if (a < o) {
        if (0 !== t(n, n)) return o;
        do {
          let t = (a + o) >>> 1;
          0 > r(e[t], n) ? (a = t + 1) : (o = t);
        } while (a < o);
      }
      return a;
    }
    return (
      2 !== e.length
        ? ((t = b), (r = (t, r) => b(e(t), r)), (n = (t, r) => e(t) - r))
        : ((t = e === b || e === x ? e : O), (r = e), (n = e)),
      {
        left: i,
        center: function (e, t, r = 0, a = e.length) {
          let o = i(e, t, r, a - 1);
          return o > r && n(e[o - 1], t) > -n(e[o], t) ? o - 1 : o;
        },
        right: function (e, n, i = 0, a = e.length) {
          if (i < a) {
            if (0 !== t(n, n)) return a;
            do {
              let t = (i + a) >>> 1;
              0 >= r(e[t], n) ? (i = t + 1) : (a = t);
            } while (i < a);
          }
          return i;
        },
      }
    );
  }
  function O() {
    return 0;
  }
  function A(e) {
    return null === e ? 0 / 0 : +e;
  }
  let j = w(b),
    E = j.right;
  (j.left, w(A).center);
  var M,
    S,
    P,
    k,
    _,
    I,
    C,
    D = r(67282),
    T = r(83859);
  function z(e, t) {
    return (
      (e *= 1),
      (t *= 1),
      function (r) {
        return Math.round(e * (1 - r) + t * r);
      }
    );
  }
  function N(e) {
    return +e;
  }
  var L = [0, 1];
  function R(e) {
    return e;
  }
  function U(e, t) {
    var r;
    return (t -= e *= 1)
      ? function (r) {
          return (r - e) / t;
        }
      : ((r = isNaN(t) ? 0 / 0 : 0.5),
        function () {
          return r;
        });
  }
  function $(e, t, r) {
    var n = e[0],
      i = e[1],
      a = t[0],
      o = t[1];
    return (
      i < n ? ((n = U(i, n)), (a = r(o, a))) : ((n = U(n, i)), (a = r(a, o))),
      function (e) {
        return a(n(e));
      }
    );
  }
  function F(e, t, r) {
    var n = Math.min(e.length, t.length) - 1,
      i = Array(n),
      a = Array(n),
      o = -1;
    for (e[n] < e[0] && ((e = e.slice().reverse()), (t = t.slice().reverse())); ++o < n; )
      ((i[o] = U(e[o], e[o + 1])), (a[o] = r(t[o], t[o + 1])));
    return function (t) {
      var r = E(e, t, 1, n) - 1;
      return a[r](i[r](t));
    };
  }
  function B(e, t) {
    return t
      .domain(e.domain())
      .range(e.range())
      .interpolate(e.interpolate())
      .clamp(e.clamp())
      .unknown(e.unknown());
  }
  function H() {
    var e,
      t,
      r,
      n,
      i,
      a,
      o = L,
      l = L,
      u = D.A,
      c = R;
    function s() {
      var e,
        t,
        r,
        u = Math.min(o.length, l.length);
      return (
        c !== R &&
          ((e = o[0]),
          (t = o[u - 1]),
          e > t && ((r = e), (e = t), (t = r)),
          (c = function (r) {
            return Math.max(e, Math.min(t, r));
          })),
        (n = u > 2 ? F : $),
        (i = a = null),
        f
      );
    }
    function f(t) {
      return null == t || isNaN((t *= 1)) ? r : (i || (i = n(o.map(e), l, u)))(e(c(t)));
    }
    return (
      (f.invert = function (r) {
        return c(t((a || (a = n(l, o.map(e), T.A)))(r)));
      }),
      (f.domain = function (e) {
        return arguments.length ? ((o = Array.from(e, N)), s()) : o.slice();
      }),
      (f.range = function (e) {
        return arguments.length ? ((l = Array.from(e)), s()) : l.slice();
      }),
      (f.rangeRound = function (e) {
        return ((l = Array.from(e)), (u = z), s());
      }),
      (f.clamp = function (e) {
        return arguments.length ? ((c = !!e || R), s()) : c !== R;
      }),
      (f.interpolate = function (e) {
        return arguments.length ? ((u = e), s()) : u;
      }),
      (f.unknown = function (e) {
        return arguments.length ? ((r = e), f) : r;
      }),
      function (r, n) {
        return ((e = r), (t = n), s());
      }
    );
  }
  function G() {
    return H()(R, R);
  }
  var Z = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
  function W(e) {
    var t;
    if (!(t = Z.exec(e))) throw Error("invalid format: " + e);
    return new K({
      fill: t[1],
      align: t[2],
      sign: t[3],
      symbol: t[4],
      zero: t[5],
      width: t[6],
      comma: t[7],
      precision: t[8] && t[8].slice(1),
      trim: t[9],
      type: t[10],
    });
  }
  function K(e) {
    ((this.fill = void 0 === e.fill ? " " : e.fill + ""),
      (this.align = void 0 === e.align ? ">" : e.align + ""),
      (this.sign = void 0 === e.sign ? "-" : e.sign + ""),
      (this.symbol = void 0 === e.symbol ? "" : e.symbol + ""),
      (this.zero = !!e.zero),
      (this.width = void 0 === e.width ? void 0 : +e.width),
      (this.comma = !!e.comma),
      (this.precision = void 0 === e.precision ? void 0 : +e.precision),
      (this.trim = !!e.trim),
      (this.type = void 0 === e.type ? "" : e.type + ""));
  }
  function V(e, t) {
    if (!isFinite(e) || 0 === e) return null;
    var r = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e"),
      n = e.slice(0, r);
    return [n.length > 1 ? n[0] + n.slice(2) : n, +e.slice(r + 1)];
  }
  function q(e) {
    return (e = V(Math.abs(e))) ? e[1] : 0 / 0;
  }
  function Y(e, t) {
    var r = V(e, t);
    if (!r) return e + "";
    var n = r[0],
      i = r[1];
    return i < 0
      ? "0." + Array(-i).join("0") + n
      : n.length > i + 1
        ? n.slice(0, i + 1) + "." + n.slice(i + 1)
        : n + Array(i - n.length + 2).join("0");
  }
  ((W.prototype = K.prototype),
    (K.prototype.toString = function () {
      return (
        this.fill +
        this.align +
        this.sign +
        this.symbol +
        (this.zero ? "0" : "") +
        (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) +
        (this.comma ? "," : "") +
        (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) +
        (this.trim ? "~" : "") +
        this.type
      );
    }));
  let X = {
    "%": (e, t) => (100 * e).toFixed(t),
    b: (e) => Math.round(e).toString(2),
    c: (e) => e + "",
    d: function (e) {
      return Math.abs((e = Math.round(e))) >= 1e21
        ? e.toLocaleString("en").replace(/,/g, "")
        : e.toString(10);
    },
    e: (e, t) => e.toExponential(t),
    f: (e, t) => e.toFixed(t),
    g: (e, t) => e.toPrecision(t),
    o: (e) => Math.round(e).toString(8),
    p: (e, t) => Y(100 * e, t),
    r: Y,
    s: function (e, t) {
      var r = V(e, t);
      if (!r) return ((M = void 0), e.toPrecision(t));
      var n = r[0],
        i = r[1],
        a = i - (M = 3 * Math.max(-8, Math.min(8, Math.floor(i / 3)))) + 1,
        o = n.length;
      return a === o
        ? n
        : a > o
          ? n + Array(a - o + 1).join("0")
          : a > 0
            ? n.slice(0, a) + "." + n.slice(a)
            : "0." + Array(1 - a).join("0") + V(e, Math.max(0, t + a - 1))[0];
    },
    X: (e) => Math.round(e).toString(16).toUpperCase(),
    x: (e) => Math.round(e).toString(16),
  };
  function J(e) {
    return e;
  }
  var Q = Array.prototype.map,
    ee = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
  function et(e, t, r, n) {
    var i,
      a,
      o = m(e, t, r);
    switch ((n = W(null == n ? ",f" : n)).type) {
      case "s":
        var l = Math.max(Math.abs(e), Math.abs(t));
        return (
          null != n.precision ||
            isNaN(
              (a = Math.max(
                0,
                3 * Math.max(-8, Math.min(8, Math.floor(q(l) / 3))) - q(Math.abs(o)),
              )),
            ) ||
            (n.precision = a),
          k(n, l)
        );
      case "":
      case "e":
      case "g":
      case "p":
      case "r":
        null != n.precision ||
          isNaN(
            (a =
              Math.max(
                0,
                q(Math.abs(Math.max(Math.abs(e), Math.abs(t))) - (i = Math.abs((i = o)))) - q(i),
              ) + 1),
          ) ||
          (n.precision = a - ("e" === n.type));
        break;
      case "f":
      case "%":
        null != n.precision ||
          isNaN((a = Math.max(0, -q(Math.abs(o))))) ||
          (n.precision = a - ("%" === n.type) * 2);
    }
    return P(n);
  }
  function er(e) {
    var t = e.domain;
    return (
      (e.ticks = function (e) {
        var r = t();
        return y(r[0], r[r.length - 1], null == e ? 10 : e);
      }),
      (e.tickFormat = function (e, r) {
        var n = t();
        return et(n[0], n[n.length - 1], null == e ? 10 : e, r);
      }),
      (e.nice = function (r) {
        null == r && (r = 10);
        var n,
          i,
          a = t(),
          o = 0,
          l = a.length - 1,
          u = a[o],
          c = a[l],
          s = 10;
        for (c < u && ((i = u), (u = c), (c = i), (i = o), (o = l), (l = i)); s-- > 0; ) {
          if ((i = g(u, c, r)) === n) return ((a[o] = u), (a[l] = c), t(a));
          if (i > 0) ((u = Math.floor(u / i) * i), (c = Math.ceil(c / i) * i));
          else if (i < 0) ((u = Math.ceil(u * i) / i), (c = Math.floor(c * i) / i));
          else break;
          n = i;
        }
        return e;
      }),
      e
    );
  }
  function en(e, t) {
    e = e.slice();
    var r,
      n = 0,
      i = e.length - 1,
      a = e[n],
      o = e[i];
    return (
      o < a && ((r = n), (n = i), (i = r), (r = a), (a = o), (o = r)),
      (e[n] = t.floor(a)),
      (e[i] = t.ceil(o)),
      e
    );
  }
  function ei(e) {
    return Math.log(e);
  }
  function ea(e) {
    return Math.exp(e);
  }
  function eo(e) {
    return -Math.log(-e);
  }
  function el(e) {
    return -Math.exp(-e);
  }
  function eu(e) {
    return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e;
  }
  function ec(e) {
    return (t, r) => -e(-t, r);
  }
  function es(e) {
    let t,
      r,
      n = e(ei, ea),
      i = n.domain,
      a = 10;
    function o() {
      var o, l;
      return (
        (t =
          (o = a) === Math.E
            ? Math.log
            : (10 === o && Math.log10) ||
              (2 === o && Math.log2) ||
              ((o = Math.log(o)), (e) => Math.log(e) / o)),
        (r = 10 === (l = a) ? eu : l === Math.E ? Math.exp : (e) => Math.pow(l, e)),
        i()[0] < 0 ? ((t = ec(t)), (r = ec(r)), e(eo, el)) : e(ei, ea),
        n
      );
    }
    return (
      (n.base = function (e) {
        return arguments.length ? ((a = +e), o()) : a;
      }),
      (n.domain = function (e) {
        return arguments.length ? (i(e), o()) : i();
      }),
      (n.ticks = (e) => {
        let n,
          o,
          l = i(),
          u = l[0],
          c = l[l.length - 1],
          s = c < u;
        s && ([u, c] = [c, u]);
        let f = t(u),
          d = t(c),
          h = null == e ? 10 : +e,
          p = [];
        if (!(a % 1) && d - f < h) {
          if (((f = Math.floor(f)), (d = Math.ceil(d)), u > 0)) {
            for (; f <= d; ++f)
              for (n = 1; n < a; ++n)
                if (!((o = f < 0 ? n / r(-f) : n * r(f)) < u)) {
                  if (o > c) break;
                  p.push(o);
                }
          } else
            for (; f <= d; ++f)
              for (n = a - 1; n >= 1; --n)
                if (!((o = f > 0 ? n / r(-f) : n * r(f)) < u)) {
                  if (o > c) break;
                  p.push(o);
                }
          2 * p.length < h && (p = y(u, c, h));
        } else p = y(f, d, Math.min(d - f, h)).map(r);
        return s ? p.reverse() : p;
      }),
      (n.tickFormat = (e, i) => {
        if (
          (null == e && (e = 10),
          null == i && (i = 10 === a ? "s" : ","),
          "function" != typeof i &&
            (a % 1 || null != (i = W(i)).precision || (i.trim = !0), (i = P(i))),
          1 / 0 === e)
        )
          return i;
        let o = Math.max(1, (a * e) / n.ticks().length);
        return (e) => {
          let n = e / r(Math.round(t(e)));
          return (n * a < a - 0.5 && (n *= a), n <= o ? i(e) : "");
        };
      }),
      (n.nice = () =>
        i(en(i(), { floor: (e) => r(Math.floor(t(e))), ceil: (e) => r(Math.ceil(t(e))) }))),
      n
    );
  }
  function ef(e) {
    return function (t) {
      return Math.sign(t) * Math.log1p(Math.abs(t / e));
    };
  }
  function ed(e) {
    return function (t) {
      return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
    };
  }
  function eh(e) {
    var t = 1,
      r = e(ef(1), ed(t));
    return (
      (r.constant = function (r) {
        return arguments.length ? e(ef((t = +r)), ed(t)) : t;
      }),
      er(r)
    );
  }
  function ep(e) {
    return function (t) {
      return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e);
    };
  }
  function ev(e) {
    return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
  }
  function ey(e) {
    return e < 0 ? -e * e : e * e;
  }
  function eg(e) {
    var t = e(R, R),
      r = 1;
    return (
      (t.exponent = function (t) {
        return arguments.length
          ? 1 == (r = +t)
            ? e(R, R)
            : 0.5 === r
              ? e(ev, ey)
              : e(ep(r), ep(1 / r))
          : r;
      }),
      er(t)
    );
  }
  function em() {
    var e = eg(H());
    return (
      (e.copy = function () {
        return B(e, em()).exponent(e.exponent());
      }),
      n.apply(e, arguments),
      e
    );
  }
  function eb() {
    return em.apply(null, arguments).exponent(0.5);
  }
  function ex(e) {
    return Math.sign(e) * e * e;
  }
  function ew(e, t) {
    let r;
    if (void 0 === t) for (let t of e) null != t && (r < t || (void 0 === r && t >= t)) && (r = t);
    else {
      let n = -1;
      for (let i of e) null != (i = t(i, ++n, e)) && (r < i || (void 0 === r && i >= i)) && (r = i);
    }
    return r;
  }
  function eO(e, t) {
    let r;
    if (void 0 === t) for (let t of e) null != t && (r > t || (void 0 === r && t >= t)) && (r = t);
    else {
      let n = -1;
      for (let i of e) null != (i = t(i, ++n, e)) && (r > i || (void 0 === r && i >= i)) && (r = i);
    }
    return r;
  }
  function eA(e, t) {
    return (null == e || !(e >= e)) - (null == t || !(t >= t)) || (e < t ? -1 : +(e > t));
  }
  function ej(e, t, r) {
    let n = e[t];
    ((e[t] = e[r]), (e[r] = n));
  }
  ((P = (S = (function (e) {
    var t,
      r,
      n,
      i =
        void 0 === e.grouping || void 0 === e.thousands
          ? J
          : ((t = Q.call(e.grouping, Number)),
            (r = e.thousands + ""),
            function (e, n) {
              for (
                var i = e.length, a = [], o = 0, l = t[0], u = 0;
                i > 0 &&
                l > 0 &&
                (u + l + 1 > n && (l = Math.max(1, n - u)),
                a.push(e.substring((i -= l), i + l)),
                !((u += l + 1) > n));

              )
                l = t[(o = (o + 1) % t.length)];
              return a.reverse().join(r);
            }),
      a = void 0 === e.currency ? "" : e.currency[0] + "",
      o = void 0 === e.currency ? "" : e.currency[1] + "",
      l = void 0 === e.decimal ? "." : e.decimal + "",
      u =
        void 0 === e.numerals
          ? J
          : ((n = Q.call(e.numerals, String)),
            function (e) {
              return e.replace(/[0-9]/g, function (e) {
                return n[+e];
              });
            }),
      c = void 0 === e.percent ? "%" : e.percent + "",
      s = void 0 === e.minus ? "−" : e.minus + "",
      f = void 0 === e.nan ? "NaN" : e.nan + "";
    function d(e, t) {
      var r = (e = W(e)).fill,
        n = e.align,
        d = e.sign,
        h = e.symbol,
        p = e.zero,
        v = e.width,
        y = e.comma,
        g = e.precision,
        m = e.trim,
        b = e.type;
      ("n" === b ? ((y = !0), (b = "g")) : X[b] || (void 0 === g && (g = 12), (m = !0), (b = "g")),
        (p || ("0" === r && "=" === n)) && ((p = !0), (r = "0"), (n = "=")));
      var x =
          (t && void 0 !== t.prefix ? t.prefix : "") +
          ("$" === h ? a : "#" === h && /[boxX]/.test(b) ? "0" + b.toLowerCase() : ""),
        w = ("$" === h ? o : /[%p]/.test(b) ? c : "") + (t && void 0 !== t.suffix ? t.suffix : ""),
        O = X[b],
        A = /[defgprs%]/.test(b);
      function j(e) {
        var t,
          a,
          o,
          c = x,
          h = w;
        if ("c" === b) ((h = O(e) + h), (e = ""));
        else {
          var j = (e *= 1) < 0 || 1 / e < 0;
          if (
            ((e = isNaN(e) ? f : O(Math.abs(e), g)),
            m &&
              (e = (function (e) {
                e: for (var t, r = e.length, n = 1, i = -1; n < r; ++n)
                  switch (e[n]) {
                    case ".":
                      i = t = n;
                      break;
                    case "0":
                      (0 === i && (i = n), (t = n));
                      break;
                    default:
                      if (!+e[n]) break e;
                      i > 0 && (i = 0);
                  }
                return i > 0 ? e.slice(0, i) + e.slice(t + 1) : e;
              })(e)),
            j && 0 == +e && "+" !== d && (j = !1),
            (c = (j ? ("(" === d ? d : s) : "-" === d || "(" === d ? "" : d) + c),
            (h =
              ("s" !== b || isNaN(e) || void 0 === M ? "" : ee[8 + M / 3]) +
              h +
              (j && "(" === d ? ")" : "")),
            A)
          ) {
            for (t = -1, a = e.length; ++t < a; )
              if (48 > (o = e.charCodeAt(t)) || o > 57) {
                ((h = (46 === o ? l + e.slice(t + 1) : e.slice(t)) + h), (e = e.slice(0, t)));
                break;
              }
          }
        }
        y && !p && (e = i(e, 1 / 0));
        var E = c.length + e.length + h.length,
          S = E < v ? Array(v - E + 1).join(r) : "";
        switch ((y && p && ((e = i(S + e, S.length ? v - h.length : 1 / 0)), (S = "")), n)) {
          case "<":
            e = c + e + h + S;
            break;
          case "=":
            e = c + S + e + h;
            break;
          case "^":
            e = S.slice(0, (E = S.length >> 1)) + c + e + h + S.slice(E);
            break;
          default:
            e = S + c + e + h;
        }
        return u(e);
      }
      return (
        (g =
          void 0 === g
            ? 6
            : /[gprs]/.test(b)
              ? Math.max(1, Math.min(21, g))
              : Math.max(0, Math.min(20, g))),
        (j.toString = function () {
          return e + "";
        }),
        j
      );
    }
    return {
      format: d,
      formatPrefix: function (e, t) {
        var r = 3 * Math.max(-8, Math.min(8, Math.floor(q(t) / 3))),
          n = Math.pow(10, -r),
          i = d((((e = W(e)).type = "f"), e), { suffix: ee[8 + r / 3] });
        return function (e) {
          return i(n * e);
        };
      },
    };
  })({ thousands: ",", grouping: [3], currency: ["$", ""] })).format),
    (k = S.formatPrefix));
  let eE = new Date(),
    eM = new Date();
  function eS(e, t, r, n) {
    function i(t) {
      return (e((t = 0 == arguments.length ? new Date() : new Date(+t))), t);
    }
    return (
      (i.floor = (t) => (e((t = new Date(+t))), t)),
      (i.ceil = (r) => (e((r = new Date(r - 1))), t(r, 1), e(r), r)),
      (i.round = (e) => {
        let t = i(e),
          r = i.ceil(e);
        return e - t < r - e ? t : r;
      }),
      (i.offset = (e, r) => (t((e = new Date(+e)), null == r ? 1 : Math.floor(r)), e)),
      (i.range = (r, n, a) => {
        let o,
          l = [];
        if (((r = i.ceil(r)), (a = null == a ? 1 : Math.floor(a)), !(r < n) || !(a > 0))) return l;
        do (l.push((o = new Date(+r))), t(r, a), e(r));
        while (o < r && r < n);
        return l;
      }),
      (i.filter = (r) =>
        eS(
          (t) => {
            if (t >= t) for (; e(t), !r(t); ) t.setTime(t - 1);
          },
          (e, n) => {
            if (e >= e)
              if (n < 0) for (; ++n <= 0; ) for (; t(e, -1), !r(e); );
              else for (; --n >= 0; ) for (; t(e, 1), !r(e); );
          },
        )),
      r &&
        ((i.count = (t, n) => (
          eE.setTime(+t),
          eM.setTime(+n),
          e(eE),
          e(eM),
          Math.floor(r(eE, eM))
        )),
        (i.every = (e) =>
          isFinite((e = Math.floor(e))) && e > 0
            ? e > 1
              ? i.filter(n ? (t) => n(t) % e == 0 : (t) => i.count(0, t) % e == 0)
              : i
            : null)),
      i
    );
  }
  let eP = eS(
    () => {},
    (e, t) => {
      e.setTime(+e + t);
    },
    (e, t) => t - e,
  );
  ((eP.every = (e) =>
    isFinite((e = Math.floor(e))) && e > 0
      ? e > 1
        ? eS(
            (t) => {
              t.setTime(Math.floor(t / e) * e);
            },
            (t, r) => {
              t.setTime(+t + r * e);
            },
            (t, r) => (r - t) / e,
          )
        : eP
      : null),
    eP.range);
  let ek = eS(
    (e) => {
      e.setTime(e - e.getMilliseconds());
    },
    (e, t) => {
      e.setTime(+e + 1e3 * t);
    },
    (e, t) => (t - e) / 1e3,
    (e) => e.getUTCSeconds(),
  );
  ek.range;
  let e_ = eS(
    (e) => {
      e.setTime(e - e.getMilliseconds() - 1e3 * e.getSeconds());
    },
    (e, t) => {
      e.setTime(+e + 6e4 * t);
    },
    (e, t) => (t - e) / 6e4,
    (e) => e.getMinutes(),
  );
  e_.range;
  let eI = eS(
    (e) => {
      e.setUTCSeconds(0, 0);
    },
    (e, t) => {
      e.setTime(+e + 6e4 * t);
    },
    (e, t) => (t - e) / 6e4,
    (e) => e.getUTCMinutes(),
  );
  eI.range;
  let eC = eS(
    (e) => {
      e.setTime(e - e.getMilliseconds() - 1e3 * e.getSeconds() - 6e4 * e.getMinutes());
    },
    (e, t) => {
      e.setTime(+e + 36e5 * t);
    },
    (e, t) => (t - e) / 36e5,
    (e) => e.getHours(),
  );
  eC.range;
  let eD = eS(
    (e) => {
      e.setUTCMinutes(0, 0, 0);
    },
    (e, t) => {
      e.setTime(+e + 36e5 * t);
    },
    (e, t) => (t - e) / 36e5,
    (e) => e.getUTCHours(),
  );
  eD.range;
  let eT = eS(
    (e) => e.setHours(0, 0, 0, 0),
    (e, t) => e.setDate(e.getDate() + t),
    (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 864e5,
    (e) => e.getDate() - 1,
  );
  eT.range;
  let ez = eS(
    (e) => {
      e.setUTCHours(0, 0, 0, 0);
    },
    (e, t) => {
      e.setUTCDate(e.getUTCDate() + t);
    },
    (e, t) => (t - e) / 864e5,
    (e) => e.getUTCDate() - 1,
  );
  ez.range;
  let eN = eS(
    (e) => {
      e.setUTCHours(0, 0, 0, 0);
    },
    (e, t) => {
      e.setUTCDate(e.getUTCDate() + t);
    },
    (e, t) => (t - e) / 864e5,
    (e) => Math.floor(e / 864e5),
  );
  function eL(e) {
    return eS(
      (t) => {
        (t.setDate(t.getDate() - ((t.getDay() + 7 - e) % 7)), t.setHours(0, 0, 0, 0));
      },
      (e, t) => {
        e.setDate(e.getDate() + 7 * t);
      },
      (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * 6e4) / 6048e5,
    );
  }
  eN.range;
  let eR = eL(0),
    eU = eL(1),
    e$ = eL(2),
    eF = eL(3),
    eB = eL(4),
    eH = eL(5),
    eG = eL(6);
  function eZ(e) {
    return eS(
      (t) => {
        (t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 7 - e) % 7)), t.setUTCHours(0, 0, 0, 0));
      },
      (e, t) => {
        e.setUTCDate(e.getUTCDate() + 7 * t);
      },
      (e, t) => (t - e) / 6048e5,
    );
  }
  (eR.range, eU.range, e$.range, eF.range, eB.range, eH.range, eG.range);
  let eW = eZ(0),
    eK = eZ(1),
    eV = eZ(2),
    eq = eZ(3),
    eY = eZ(4),
    eX = eZ(5),
    eJ = eZ(6);
  (eW.range, eK.range, eV.range, eq.range, eY.range, eX.range, eJ.range);
  let eQ = eS(
    (e) => {
      (e.setDate(1), e.setHours(0, 0, 0, 0));
    },
    (e, t) => {
      e.setMonth(e.getMonth() + t);
    },
    (e, t) => t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12,
    (e) => e.getMonth(),
  );
  eQ.range;
  let e0 = eS(
    (e) => {
      (e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0));
    },
    (e, t) => {
      e.setUTCMonth(e.getUTCMonth() + t);
    },
    (e, t) => t.getUTCMonth() - e.getUTCMonth() + (t.getUTCFullYear() - e.getUTCFullYear()) * 12,
    (e) => e.getUTCMonth(),
  );
  e0.range;
  let e1 = eS(
    (e) => {
      (e.setMonth(0, 1), e.setHours(0, 0, 0, 0));
    },
    (e, t) => {
      e.setFullYear(e.getFullYear() + t);
    },
    (e, t) => t.getFullYear() - e.getFullYear(),
    (e) => e.getFullYear(),
  );
  ((e1.every = (e) =>
    isFinite((e = Math.floor(e))) && e > 0
      ? eS(
          (t) => {
            (t.setFullYear(Math.floor(t.getFullYear() / e) * e),
              t.setMonth(0, 1),
              t.setHours(0, 0, 0, 0));
          },
          (t, r) => {
            t.setFullYear(t.getFullYear() + r * e);
          },
        )
      : null),
    e1.range);
  let e2 = eS(
    (e) => {
      (e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0));
    },
    (e, t) => {
      e.setUTCFullYear(e.getUTCFullYear() + t);
    },
    (e, t) => t.getUTCFullYear() - e.getUTCFullYear(),
    (e) => e.getUTCFullYear(),
  );
  function e5(e, t, r, n, i, a) {
    let o = [
      [ek, 1, 1e3],
      [ek, 5, 5e3],
      [ek, 15, 15e3],
      [ek, 30, 3e4],
      [a, 1, 6e4],
      [a, 5, 3e5],
      [a, 15, 9e5],
      [a, 30, 18e5],
      [i, 1, 36e5],
      [i, 3, 108e5],
      [i, 6, 216e5],
      [i, 12, 432e5],
      [n, 1, 864e5],
      [n, 2, 1728e5],
      [r, 1, 6048e5],
      [t, 1, 2592e6],
      [t, 3, 7776e6],
      [e, 1, 31536e6],
    ];
    function l(t, r, n) {
      let i = Math.abs(r - t) / n,
        a = w(([, , e]) => e).right(o, i);
      if (a === o.length) return e.every(m(t / 31536e6, r / 31536e6, n));
      if (0 === a) return eP.every(Math.max(m(t, r, n), 1));
      let [l, u] = o[i / o[a - 1][2] < o[a][2] / i ? a - 1 : a];
      return l.every(u);
    }
    return [
      function (e, t, r) {
        let n = t < e;
        n && ([e, t] = [t, e]);
        let i = r && "function" == typeof r.range ? r : l(e, t, r),
          a = i ? i.range(e, +t + 1) : [];
        return n ? a.reverse() : a;
      },
      l,
    ];
  }
  ((e2.every = (e) =>
    isFinite((e = Math.floor(e))) && e > 0
      ? eS(
          (t) => {
            (t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e),
              t.setUTCMonth(0, 1),
              t.setUTCHours(0, 0, 0, 0));
          },
          (t, r) => {
            t.setUTCFullYear(t.getUTCFullYear() + r * e);
          },
        )
      : null),
    e2.range);
  let [e3, e4] = e5(e2, e0, eW, eN, eD, eI),
    [e9, e7] = e5(e1, eQ, eR, eT, eC, e_);
  function e6(e) {
    if (0 <= e.y && e.y < 100) {
      var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
      return (t.setFullYear(e.y), t);
    }
    return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
  }
  function e8(e) {
    if (0 <= e.y && e.y < 100) {
      var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
      return (t.setUTCFullYear(e.y), t);
    }
    return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
  }
  function te(e, t, r) {
    return { y: e, m: t, d: r, H: 0, M: 0, S: 0, L: 0 };
  }
  var tt = { "-": "", _: " ", 0: "0" },
    tr = /^\s*\d+/,
    tn = /^%/,
    ti = /[\\^$*+?|[\]().{}]/g;
  function ta(e, t, r) {
    var n = e < 0 ? "-" : "",
      i = (n ? -e : e) + "",
      a = i.length;
    return n + (a < r ? Array(r - a + 1).join(t) + i : i);
  }
  function to(e) {
    return e.replace(ti, "\\$&");
  }
  function tl(e) {
    return RegExp("^(?:" + e.map(to).join("|") + ")", "i");
  }
  function tu(e) {
    return new Map(e.map((e, t) => [e.toLowerCase(), t]));
  }
  function tc(e, t, r) {
    var n = tr.exec(t.slice(r, r + 1));
    return n ? ((e.w = +n[0]), r + n[0].length) : -1;
  }
  function ts(e, t, r) {
    var n = tr.exec(t.slice(r, r + 1));
    return n ? ((e.u = +n[0]), r + n[0].length) : -1;
  }
  function tf(e, t, r) {
    var n = tr.exec(t.slice(r, r + 2));
    return n ? ((e.U = +n[0]), r + n[0].length) : -1;
  }
  function td(e, t, r) {
    var n = tr.exec(t.slice(r, r + 2));
    return n ? ((e.V = +n[0]), r + n[0].length) : -1;
  }
  function th(e, t, r) {
    var n = tr.exec(t.slice(r, r + 2));
    return n ? ((e.W = +n[0]), r + n[0].length) : -1;
  }
  function tp(e, t, r) {
    var n = tr.exec(t.slice(r, r + 4));
    return n ? ((e.y = +n[0]), r + n[0].length) : -1;
  }
  function tv(e, t, r) {
    var n = tr.exec(t.slice(r, r + 2));
    return n ? ((e.y = +n[0] + (+n[0] > 68 ? 1900 : 2e3)), r + n[0].length) : -1;
  }
  function ty(e, t, r) {
    var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(r, r + 6));
    return n ? ((e.Z = n[1] ? 0 : -(n[2] + (n[3] || "00"))), r + n[0].length) : -1;
  }
  function tg(e, t, r) {
    var n = tr.exec(t.slice(r, r + 1));
    return n ? ((e.q = 3 * n[0] - 3), r + n[0].length) : -1;
  }
  function tm(e, t, r) {
    var n = tr.exec(t.slice(r, r + 2));
    return n ? ((e.m = n[0] - 1), r + n[0].length) : -1;
  }
  function tb(e, t, r) {
    var n = tr.exec(t.slice(r, r + 2));
    return n ? ((e.d = +n[0]), r + n[0].length) : -1;
  }
  function tx(e, t, r) {
    var n = tr.exec(t.slice(r, r + 3));
    return n ? ((e.m = 0), (e.d = +n[0]), r + n[0].length) : -1;
  }
  function tw(e, t, r) {
    var n = tr.exec(t.slice(r, r + 2));
    return n ? ((e.H = +n[0]), r + n[0].length) : -1;
  }
  function tO(e, t, r) {
    var n = tr.exec(t.slice(r, r + 2));
    return n ? ((e.M = +n[0]), r + n[0].length) : -1;
  }
  function tA(e, t, r) {
    var n = tr.exec(t.slice(r, r + 2));
    return n ? ((e.S = +n[0]), r + n[0].length) : -1;
  }
  function tj(e, t, r) {
    var n = tr.exec(t.slice(r, r + 3));
    return n ? ((e.L = +n[0]), r + n[0].length) : -1;
  }
  function tE(e, t, r) {
    var n = tr.exec(t.slice(r, r + 6));
    return n ? ((e.L = Math.floor(n[0] / 1e3)), r + n[0].length) : -1;
  }
  function tM(e, t, r) {
    var n = tn.exec(t.slice(r, r + 1));
    return n ? r + n[0].length : -1;
  }
  function tS(e, t, r) {
    var n = tr.exec(t.slice(r));
    return n ? ((e.Q = +n[0]), r + n[0].length) : -1;
  }
  function tP(e, t, r) {
    var n = tr.exec(t.slice(r));
    return n ? ((e.s = +n[0]), r + n[0].length) : -1;
  }
  function tk(e, t) {
    return ta(e.getDate(), t, 2);
  }
  function t_(e, t) {
    return ta(e.getHours(), t, 2);
  }
  function tI(e, t) {
    return ta(e.getHours() % 12 || 12, t, 2);
  }
  function tC(e, t) {
    return ta(1 + eT.count(e1(e), e), t, 3);
  }
  function tD(e, t) {
    return ta(e.getMilliseconds(), t, 3);
  }
  function tT(e, t) {
    return tD(e, t) + "000";
  }
  function tz(e, t) {
    return ta(e.getMonth() + 1, t, 2);
  }
  function tN(e, t) {
    return ta(e.getMinutes(), t, 2);
  }
  function tL(e, t) {
    return ta(e.getSeconds(), t, 2);
  }
  function tR(e) {
    var t = e.getDay();
    return 0 === t ? 7 : t;
  }
  function tU(e, t) {
    return ta(eR.count(e1(e) - 1, e), t, 2);
  }
  function t$(e) {
    var t = e.getDay();
    return t >= 4 || 0 === t ? eB(e) : eB.ceil(e);
  }
  function tF(e, t) {
    return ((e = t$(e)), ta(eB.count(e1(e), e) + (4 === e1(e).getDay()), t, 2));
  }
  function tB(e) {
    return e.getDay();
  }
  function tH(e, t) {
    return ta(eU.count(e1(e) - 1, e), t, 2);
  }
  function tG(e, t) {
    return ta(e.getFullYear() % 100, t, 2);
  }
  function tZ(e, t) {
    return ta((e = t$(e)).getFullYear() % 100, t, 2);
  }
  function tW(e, t) {
    return ta(e.getFullYear() % 1e4, t, 4);
  }
  function tK(e, t) {
    var r = e.getDay();
    return ta((e = r >= 4 || 0 === r ? eB(e) : eB.ceil(e)).getFullYear() % 1e4, t, 4);
  }
  function tV(e) {
    var t = e.getTimezoneOffset();
    return (t > 0 ? "-" : ((t *= -1), "+")) + ta((t / 60) | 0, "0", 2) + ta(t % 60, "0", 2);
  }
  function tq(e, t) {
    return ta(e.getUTCDate(), t, 2);
  }
  function tY(e, t) {
    return ta(e.getUTCHours(), t, 2);
  }
  function tX(e, t) {
    return ta(e.getUTCHours() % 12 || 12, t, 2);
  }
  function tJ(e, t) {
    return ta(1 + ez.count(e2(e), e), t, 3);
  }
  function tQ(e, t) {
    return ta(e.getUTCMilliseconds(), t, 3);
  }
  function t0(e, t) {
    return tQ(e, t) + "000";
  }
  function t1(e, t) {
    return ta(e.getUTCMonth() + 1, t, 2);
  }
  function t2(e, t) {
    return ta(e.getUTCMinutes(), t, 2);
  }
  function t5(e, t) {
    return ta(e.getUTCSeconds(), t, 2);
  }
  function t3(e) {
    var t = e.getUTCDay();
    return 0 === t ? 7 : t;
  }
  function t4(e, t) {
    return ta(eW.count(e2(e) - 1, e), t, 2);
  }
  function t9(e) {
    var t = e.getUTCDay();
    return t >= 4 || 0 === t ? eY(e) : eY.ceil(e);
  }
  function t7(e, t) {
    return ((e = t9(e)), ta(eY.count(e2(e), e) + (4 === e2(e).getUTCDay()), t, 2));
  }
  function t6(e) {
    return e.getUTCDay();
  }
  function t8(e, t) {
    return ta(eK.count(e2(e) - 1, e), t, 2);
  }
  function re(e, t) {
    return ta(e.getUTCFullYear() % 100, t, 2);
  }
  function rt(e, t) {
    return ta((e = t9(e)).getUTCFullYear() % 100, t, 2);
  }
  function rr(e, t) {
    return ta(e.getUTCFullYear() % 1e4, t, 4);
  }
  function rn(e, t) {
    var r = e.getUTCDay();
    return ta((e = r >= 4 || 0 === r ? eY(e) : eY.ceil(e)).getUTCFullYear() % 1e4, t, 4);
  }
  function ri() {
    return "+0000";
  }
  function ra() {
    return "%";
  }
  function ro(e) {
    return +e;
  }
  function rl(e) {
    return Math.floor(e / 1e3);
  }
  function ru(e) {
    return new Date(e);
  }
  function rc(e) {
    return e instanceof Date ? +e : +new Date(+e);
  }
  function rs(e, t, r, n, i, a, o, l, u, c) {
    var s = G(),
      f = s.invert,
      d = s.domain,
      h = c(".%L"),
      p = c(":%S"),
      v = c("%I:%M"),
      y = c("%I %p"),
      g = c("%a %d"),
      m = c("%b %d"),
      b = c("%B"),
      x = c("%Y");
    function w(e) {
      return (
        u(e) < e
          ? h
          : l(e) < e
            ? p
            : o(e) < e
              ? v
              : a(e) < e
                ? y
                : n(e) < e
                  ? i(e) < e
                    ? g
                    : m
                  : r(e) < e
                    ? b
                    : x
      )(e);
    }
    return (
      (s.invert = function (e) {
        return new Date(f(e));
      }),
      (s.domain = function (e) {
        return arguments.length ? d(Array.from(e, rc)) : d().map(ru);
      }),
      (s.ticks = function (t) {
        var r = d();
        return e(r[0], r[r.length - 1], null == t ? 10 : t);
      }),
      (s.tickFormat = function (e, t) {
        return null == t ? w : c(t);
      }),
      (s.nice = function (e) {
        var r = d();
        return (
          (e && "function" == typeof e.range) || (e = t(r[0], r[r.length - 1], null == e ? 10 : e)),
          e ? d(en(r, e)) : s
        );
      }),
      (s.copy = function () {
        return B(s, rs(e, t, r, n, i, a, o, l, u, c));
      }),
      s
    );
  }
  function rf() {
    return n.apply(
      rs(e9, e7, e1, eQ, eR, eT, eC, e_, ek, I).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]),
      arguments,
    );
  }
  function rd() {
    return n.apply(
      rs(e3, e4, e2, e0, eW, ez, eD, eI, ek, C).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]),
      arguments,
    );
  }
  function rh() {
    var e,
      t,
      r,
      n,
      i,
      a = 0,
      o = 1,
      l = R,
      u = !1;
    function c(t) {
      return null == t || isNaN((t *= 1))
        ? i
        : l(0 === r ? 0.5 : ((t = (n(t) - e) * r), u ? Math.max(0, Math.min(1, t)) : t));
    }
    function s(e) {
      return function (t) {
        var r, n;
        return arguments.length ? (([r, n] = t), (l = e(r, n)), c) : [l(0), l(1)];
      };
    }
    return (
      (c.domain = function (i) {
        return arguments.length
          ? (([a, o] = i), (e = n((a *= 1))), (t = n((o *= 1))), (r = e === t ? 0 : 1 / (t - e)), c)
          : [a, o];
      }),
      (c.clamp = function (e) {
        return arguments.length ? ((u = !!e), c) : u;
      }),
      (c.interpolator = function (e) {
        return arguments.length ? ((l = e), c) : l;
      }),
      (c.range = s(D.A)),
      (c.rangeRound = s(z)),
      (c.unknown = function (e) {
        return arguments.length ? ((i = e), c) : i;
      }),
      function (i) {
        return ((n = i), (e = i(a)), (t = i(o)), (r = e === t ? 0 : 1 / (t - e)), c);
      }
    );
  }
  function rp(e, t) {
    return t
      .domain(e.domain())
      .interpolator(e.interpolator())
      .clamp(e.clamp())
      .unknown(e.unknown());
  }
  function rv() {
    var e = eg(rh());
    return (
      (e.copy = function () {
        return rp(e, rv()).exponent(e.exponent());
      }),
      i.apply(e, arguments)
    );
  }
  function ry() {
    return rv.apply(null, arguments).exponent(0.5);
  }
  function rg() {
    var e,
      t,
      r,
      n,
      i,
      a,
      o,
      l = 0,
      u = 0.5,
      c = 1,
      s = 1,
      f = R,
      d = !1;
    function h(e) {
      return isNaN((e *= 1))
        ? o
        : ((e = 0.5 + ((e = +a(e)) - t) * (s * e < s * t ? n : i)),
          f(d ? Math.max(0, Math.min(1, e)) : e));
    }
    function p(e) {
      return function (t) {
        var r, n, i;
        return arguments.length
          ? (([r, n, i] = t),
            (f = (function (e, t) {
              void 0 === t && ((t = e), (e = D.A));
              for (var r = 0, n = t.length - 1, i = t[0], a = Array(n < 0 ? 0 : n); r < n; )
                a[r] = e(i, (i = t[++r]));
              return function (e) {
                var t = Math.max(0, Math.min(n - 1, Math.floor((e *= n))));
                return a[t](e - t);
              };
            })(e, [r, n, i])),
            h)
          : [f(0), f(0.5), f(1)];
      };
    }
    return (
      (h.domain = function (o) {
        return arguments.length
          ? (([l, u, c] = o),
            (e = a((l *= 1))),
            (t = a((u *= 1))),
            (r = a((c *= 1))),
            (n = e === t ? 0 : 0.5 / (t - e)),
            (i = t === r ? 0 : 0.5 / (r - t)),
            (s = t < e ? -1 : 1),
            h)
          : [l, u, c];
      }),
      (h.clamp = function (e) {
        return arguments.length ? ((d = !!e), h) : d;
      }),
      (h.interpolator = function (e) {
        return arguments.length ? ((f = e), h) : f;
      }),
      (h.range = p(D.A)),
      (h.rangeRound = p(z)),
      (h.unknown = function (e) {
        return arguments.length ? ((o = e), h) : o;
      }),
      function (o) {
        return (
          (a = o),
          (e = o(l)),
          (t = o(u)),
          (r = o(c)),
          (n = e === t ? 0 : 0.5 / (t - e)),
          (i = t === r ? 0 : 0.5 / (r - t)),
          (s = t < e ? -1 : 1),
          h
        );
      }
    );
  }
  function rm() {
    var e = eg(rg());
    return (
      (e.copy = function () {
        return rp(e, rm()).exponent(e.exponent());
      }),
      i.apply(e, arguments)
    );
  }
  function rb() {
    return rm.apply(null, arguments).exponent(0.5);
  }
  ((I = (_ = (function (e) {
    var t = e.dateTime,
      r = e.date,
      n = e.time,
      i = e.periods,
      a = e.days,
      o = e.shortDays,
      l = e.months,
      u = e.shortMonths,
      c = tl(i),
      s = tu(i),
      f = tl(a),
      d = tu(a),
      h = tl(o),
      p = tu(o),
      v = tl(l),
      y = tu(l),
      g = tl(u),
      m = tu(u),
      b = {
        a: function (e) {
          return o[e.getDay()];
        },
        A: function (e) {
          return a[e.getDay()];
        },
        b: function (e) {
          return u[e.getMonth()];
        },
        B: function (e) {
          return l[e.getMonth()];
        },
        c: null,
        d: tk,
        e: tk,
        f: tT,
        g: tZ,
        G: tK,
        H: t_,
        I: tI,
        j: tC,
        L: tD,
        m: tz,
        M: tN,
        p: function (e) {
          return i[+(e.getHours() >= 12)];
        },
        q: function (e) {
          return 1 + ~~(e.getMonth() / 3);
        },
        Q: ro,
        s: rl,
        S: tL,
        u: tR,
        U: tU,
        V: tF,
        w: tB,
        W: tH,
        x: null,
        X: null,
        y: tG,
        Y: tW,
        Z: tV,
        "%": ra,
      },
      x = {
        a: function (e) {
          return o[e.getUTCDay()];
        },
        A: function (e) {
          return a[e.getUTCDay()];
        },
        b: function (e) {
          return u[e.getUTCMonth()];
        },
        B: function (e) {
          return l[e.getUTCMonth()];
        },
        c: null,
        d: tq,
        e: tq,
        f: t0,
        g: rt,
        G: rn,
        H: tY,
        I: tX,
        j: tJ,
        L: tQ,
        m: t1,
        M: t2,
        p: function (e) {
          return i[+(e.getUTCHours() >= 12)];
        },
        q: function (e) {
          return 1 + ~~(e.getUTCMonth() / 3);
        },
        Q: ro,
        s: rl,
        S: t5,
        u: t3,
        U: t4,
        V: t7,
        w: t6,
        W: t8,
        x: null,
        X: null,
        y: re,
        Y: rr,
        Z: ri,
        "%": ra,
      },
      w = {
        a: function (e, t, r) {
          var n = h.exec(t.slice(r));
          return n ? ((e.w = p.get(n[0].toLowerCase())), r + n[0].length) : -1;
        },
        A: function (e, t, r) {
          var n = f.exec(t.slice(r));
          return n ? ((e.w = d.get(n[0].toLowerCase())), r + n[0].length) : -1;
        },
        b: function (e, t, r) {
          var n = g.exec(t.slice(r));
          return n ? ((e.m = m.get(n[0].toLowerCase())), r + n[0].length) : -1;
        },
        B: function (e, t, r) {
          var n = v.exec(t.slice(r));
          return n ? ((e.m = y.get(n[0].toLowerCase())), r + n[0].length) : -1;
        },
        c: function (e, r, n) {
          return j(e, t, r, n);
        },
        d: tb,
        e: tb,
        f: tE,
        g: tv,
        G: tp,
        H: tw,
        I: tw,
        j: tx,
        L: tj,
        m: tm,
        M: tO,
        p: function (e, t, r) {
          var n = c.exec(t.slice(r));
          return n ? ((e.p = s.get(n[0].toLowerCase())), r + n[0].length) : -1;
        },
        q: tg,
        Q: tS,
        s: tP,
        S: tA,
        u: ts,
        U: tf,
        V: td,
        w: tc,
        W: th,
        x: function (e, t, n) {
          return j(e, r, t, n);
        },
        X: function (e, t, r) {
          return j(e, n, t, r);
        },
        y: tv,
        Y: tp,
        Z: ty,
        "%": tM,
      };
    function O(e, t) {
      return function (r) {
        var n,
          i,
          a,
          o = [],
          l = -1,
          u = 0,
          c = e.length;
        for (r instanceof Date || (r = new Date(+r)); ++l < c; )
          37 === e.charCodeAt(l) &&
            (o.push(e.slice(u, l)),
            null != (i = tt[(n = e.charAt(++l))])
              ? (n = e.charAt(++l))
              : (i = "e" === n ? " " : "0"),
            (a = t[n]) && (n = a(r, i)),
            o.push(n),
            (u = l + 1));
        return (o.push(e.slice(u, l)), o.join(""));
      };
    }
    function A(e, t) {
      return function (r) {
        var n,
          i,
          a = te(1900, void 0, 1);
        if (j(a, e, (r += ""), 0) != r.length) return null;
        if ("Q" in a) return new Date(a.Q);
        if ("s" in a) return new Date(1e3 * a.s + ("L" in a ? a.L : 0));
        if (
          (!t || "Z" in a || (a.Z = 0),
          "p" in a && (a.H = (a.H % 12) + 12 * a.p),
          void 0 === a.m && (a.m = "q" in a ? a.q : 0),
          "V" in a)
        ) {
          if (a.V < 1 || a.V > 53) return null;
          ("w" in a || (a.w = 1),
            "Z" in a
              ? ((n =
                  (i = (n = e8(te(a.y, 0, 1))).getUTCDay()) > 4 || 0 === i ? eK.ceil(n) : eK(n)),
                (n = ez.offset(n, (a.V - 1) * 7)),
                (a.y = n.getUTCFullYear()),
                (a.m = n.getUTCMonth()),
                (a.d = n.getUTCDate() + ((a.w + 6) % 7)))
              : ((n = (i = (n = e6(te(a.y, 0, 1))).getDay()) > 4 || 0 === i ? eU.ceil(n) : eU(n)),
                (n = eT.offset(n, (a.V - 1) * 7)),
                (a.y = n.getFullYear()),
                (a.m = n.getMonth()),
                (a.d = n.getDate() + ((a.w + 6) % 7))));
        } else
          ("W" in a || "U" in a) &&
            ("w" in a || (a.w = "u" in a ? a.u % 7 : +("W" in a)),
            (i = "Z" in a ? e8(te(a.y, 0, 1)).getUTCDay() : e6(te(a.y, 0, 1)).getDay()),
            (a.m = 0),
            (a.d =
              "W" in a
                ? ((a.w + 6) % 7) + 7 * a.W - ((i + 5) % 7)
                : a.w + 7 * a.U - ((i + 6) % 7)));
        return "Z" in a ? ((a.H += (a.Z / 100) | 0), (a.M += a.Z % 100), e8(a)) : e6(a);
      };
    }
    function j(e, t, r, n) {
      for (var i, a, o = 0, l = t.length, u = r.length; o < l; ) {
        if (n >= u) return -1;
        if (37 === (i = t.charCodeAt(o++))) {
          if (!(a = w[(i = t.charAt(o++)) in tt ? t.charAt(o++) : i]) || (n = a(e, r, n)) < 0)
            return -1;
        } else if (i != r.charCodeAt(n++)) return -1;
      }
      return n;
    }
    return (
      (b.x = O(r, b)),
      (b.X = O(n, b)),
      (b.c = O(t, b)),
      (x.x = O(r, x)),
      (x.X = O(n, x)),
      (x.c = O(t, x)),
      {
        format: function (e) {
          var t = O((e += ""), b);
          return (
            (t.toString = function () {
              return e;
            }),
            t
          );
        },
        parse: function (e) {
          var t = A((e += ""), !1);
          return (
            (t.toString = function () {
              return e;
            }),
            t
          );
        },
        utcFormat: function (e) {
          var t = O((e += ""), x);
          return (
            (t.toString = function () {
              return e;
            }),
            t
          );
        },
        utcParse: function (e) {
          var t = A((e += ""), !0);
          return (
            (t.toString = function () {
              return e;
            }),
            t
          );
        },
      }
    );
  })({
    dateTime: "%x, %X",
    date: "%-m/%-d/%Y",
    time: "%-I:%M:%S %p",
    periods: ["AM", "PM"],
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    months: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    shortMonths: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
  })).format),
    _.parse,
    (C = _.utcFormat),
    _.utcParse);
};
export default factory;
