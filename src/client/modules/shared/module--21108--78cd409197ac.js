// Webpack 21108
const factory = function (e, t, r) {
  var n;
  !(function () {
    "use strict";
    var i,
      a = {
        precision: 20,
        rounding: 4,
        toExpNeg: -7,
        toExpPos: 21,
        LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286",
      },
      o = !0,
      l = "[DecimalError] ",
      u = l + "Invalid argument: ",
      c = l + "Exponent out of range: ",
      s = Math.floor,
      f = Math.pow,
      d = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
      h = s(1286742750677284.5),
      p = {};
    function v(e, t) {
      var r,
        n,
        i,
        a,
        l,
        u,
        c,
        s,
        f = e.constructor,
        d = f.precision;
      if (!e.s || !t.s) return (t.s || (t = new f(e)), o ? E(t, d) : t);
      if (((c = e.d), (s = t.d), (l = e.e), (i = t.e), (c = c.slice()), (a = l - i))) {
        for (
          a < 0 ? ((n = c), (a = -a), (u = s.length)) : ((n = s), (i = l), (u = c.length)),
            a > (u = (l = Math.ceil(d / 7)) > u ? l + 1 : u + 1) && ((a = u), (n.length = 1)),
            n.reverse();
          a--;

        )
          n.push(0);
        n.reverse();
      }
      for ((u = c.length) - (a = s.length) < 0 && ((a = u), (n = s), (s = c), (c = n)), r = 0; a; )
        ((r = ((c[--a] = c[a] + s[a] + r) / 1e7) | 0), (c[a] %= 1e7));
      for (r && (c.unshift(r), ++i), u = c.length; 0 == c[--u]; ) c.pop();
      return ((t.d = c), (t.e = i), o ? E(t, d) : t);
    }
    function y(e, t, r) {
      if (e !== ~~e || e < t || e > r) throw Error(u + e);
    }
    function g(e) {
      var t,
        r,
        n,
        i = e.length - 1,
        a = "",
        o = e[0];
      if (i > 0) {
        for (a += o, t = 1; t < i; t++) ((r = 7 - (n = e[t] + "").length) && (a += O(r)), (a += n));
        (r = 7 - (n = (o = e[t]) + "").length) && (a += O(r));
      } else if (0 === o) return "0";
      for (; o % 10 == 0; ) o /= 10;
      return a + o;
    }
    ((p.absoluteValue = p.abs =
      function () {
        var e = new this.constructor(this);
        return (e.s && (e.s = 1), e);
      }),
      (p.comparedTo = p.cmp =
        function (e) {
          var t, r, n, i;
          if (((e = new this.constructor(e)), this.s !== e.s)) return this.s || -e.s;
          if (this.e !== e.e) return (this.e > e.e) ^ (this.s < 0) ? 1 : -1;
          for (n = this.d.length, t = 0, r = n < (i = e.d.length) ? n : i; t < r; ++t)
            if (this.d[t] !== e.d[t]) return (this.d[t] > e.d[t]) ^ (this.s < 0) ? 1 : -1;
          return n === i ? 0 : (n > i) ^ (this.s < 0) ? 1 : -1;
        }),
      (p.decimalPlaces = p.dp =
        function () {
          var e = this.d.length - 1,
            t = (e - this.e) * 7;
          if ((e = this.d[e])) for (; e % 10 == 0; e /= 10) t--;
          return t < 0 ? 0 : t;
        }),
      (p.dividedBy = p.div =
        function (e) {
          return m(this, new this.constructor(e));
        }),
      (p.dividedToIntegerBy = p.idiv =
        function (e) {
          var t = this.constructor;
          return E(m(this, new t(e), 0, 1), t.precision);
        }),
      (p.equals = p.eq =
        function (e) {
          return !this.cmp(e);
        }),
      (p.exponent = function () {
        return x(this);
      }),
      (p.greaterThan = p.gt =
        function (e) {
          return this.cmp(e) > 0;
        }),
      (p.greaterThanOrEqualTo = p.gte =
        function (e) {
          return this.cmp(e) >= 0;
        }),
      (p.isInteger = p.isint =
        function () {
          return this.e > this.d.length - 2;
        }),
      (p.isNegative = p.isneg =
        function () {
          return this.s < 0;
        }),
      (p.isPositive = p.ispos =
        function () {
          return this.s > 0;
        }),
      (p.isZero = function () {
        return 0 === this.s;
      }),
      (p.lessThan = p.lt =
        function (e) {
          return 0 > this.cmp(e);
        }),
      (p.lessThanOrEqualTo = p.lte =
        function (e) {
          return 1 > this.cmp(e);
        }),
      (p.logarithm = p.log =
        function (e) {
          var t,
            r = this.constructor,
            n = r.precision,
            a = n + 5;
          if (void 0 === e) e = new r(10);
          else if ((e = new r(e)).s < 1 || e.eq(i)) throw Error(l + "NaN");
          if (this.s < 1) throw Error(l + (this.s ? "NaN" : "-Infinity"));
          return this.eq(i)
            ? new r(0)
            : ((o = !1), (t = m(A(this, a), A(e, a), a)), (o = !0), E(t, n));
        }),
      (p.minus = p.sub =
        function (e) {
          return (
            (e = new this.constructor(e)),
            this.s == e.s ? M(this, e) : v(this, ((e.s = -e.s), e))
          );
        }),
      (p.modulo = p.mod =
        function (e) {
          var t,
            r = this.constructor,
            n = r.precision;
          if (!(e = new r(e)).s) throw Error(l + "NaN");
          return this.s
            ? ((o = !1), (t = m(this, e, 0, 1).times(e)), (o = !0), this.minus(t))
            : E(new r(this), n);
        }),
      (p.naturalExponential = p.exp =
        function () {
          return b(this);
        }),
      (p.naturalLogarithm = p.ln =
        function () {
          return A(this);
        }),
      (p.negated = p.neg =
        function () {
          var e = new this.constructor(this);
          return ((e.s = -e.s || 0), e);
        }),
      (p.plus = p.add =
        function (e) {
          return (
            (e = new this.constructor(e)),
            this.s == e.s ? v(this, e) : M(this, ((e.s = -e.s), e))
          );
        }),
      (p.precision = p.sd =
        function (e) {
          var t, r, n;
          if (void 0 !== e && !!e !== e && 1 !== e && 0 !== e) throw Error(u + e);
          if (((t = x(this) + 1), (r = 7 * (n = this.d.length - 1) + 1), (n = this.d[n]))) {
            for (; n % 10 == 0; n /= 10) r--;
            for (n = this.d[0]; n >= 10; n /= 10) r++;
          }
          return e && t > r ? t : r;
        }),
      (p.squareRoot = p.sqrt =
        function () {
          var e,
            t,
            r,
            n,
            i,
            a,
            u,
            c = this.constructor;
          if (this.s < 1) {
            if (!this.s) return new c(0);
            throw Error(l + "NaN");
          }
          for (
            e = x(this),
              o = !1,
              0 == (i = Math.sqrt(+this)) || 1 / 0 == i
                ? (((t = g(this.d)).length + e) % 2 == 0 && (t += "0"),
                  (i = Math.sqrt(t)),
                  (e = s((e + 1) / 2) - (e < 0 || e % 2)),
                  (n = new c(
                    (t =
                      1 / 0 == i
                        ? "5e" + e
                        : (t = i.toExponential()).slice(0, t.indexOf("e") + 1) + e),
                  )))
                : (n = new c(i.toString())),
              i = u = (r = c.precision) + 3;
            ;

          )
            if (
              ((n = (a = n).plus(m(this, a, u + 2)).times(0.5)),
              g(a.d).slice(0, u) === (t = g(n.d)).slice(0, u))
            ) {
              if (((t = t.slice(u - 3, u + 1)), i == u && "4999" == t)) {
                if ((E(a, r + 1, 0), a.times(a).eq(this))) {
                  n = a;
                  break;
                }
              } else if ("9999" != t) break;
              u += 4;
            }
          return ((o = !0), E(n, r));
        }),
      (p.times = p.mul =
        function (e) {
          var t,
            r,
            n,
            i,
            a,
            l,
            u,
            c,
            s,
            f = this.constructor,
            d = this.d,
            h = (e = new f(e)).d;
          if (!this.s || !e.s) return new f(0);
          for (
            e.s *= this.s,
              r = this.e + e.e,
              (c = d.length) < (s = h.length) &&
                ((a = d), (d = h), (h = a), (l = c), (c = s), (s = l)),
              a = [],
              n = l = c + s;
            n--;

          )
            a.push(0);
          for (n = s; --n >= 0; ) {
            for (t = 0, i = c + n; i > n; )
              ((u = a[i] + h[n] * d[i - n - 1] + t), (a[i--] = u % 1e7 | 0), (t = (u / 1e7) | 0));
            a[i] = (a[i] + t) % 1e7 | 0;
          }
          for (; !a[--l]; ) a.pop();
          return (t ? ++r : a.shift(), (e.d = a), (e.e = r), o ? E(e, f.precision) : e);
        }),
      (p.toDecimalPlaces = p.todp =
        function (e, t) {
          var r = this,
            n = r.constructor;
          return ((r = new n(r)), void 0 === e)
            ? r
            : (y(e, 0, 1e9), void 0 === t ? (t = n.rounding) : y(t, 0, 8), E(r, e + x(r) + 1, t));
        }),
      (p.toExponential = function (e, t) {
        var r,
          n = this,
          i = n.constructor;
        return (
          void 0 === e
            ? (r = S(n, !0))
            : (y(e, 0, 1e9),
              void 0 === t ? (t = i.rounding) : y(t, 0, 8),
              (r = S((n = E(new i(n), e + 1, t)), !0, e + 1))),
          r
        );
      }),
      (p.toFixed = function (e, t) {
        var r,
          n,
          i = this.constructor;
        return void 0 === e
          ? S(this)
          : (y(e, 0, 1e9),
            void 0 === t ? (t = i.rounding) : y(t, 0, 8),
            (r = S((n = E(new i(this), e + x(this) + 1, t)).abs(), !1, e + x(n) + 1)),
            this.isneg() && !this.isZero() ? "-" + r : r);
      }),
      (p.toInteger = p.toint =
        function () {
          var e = this.constructor;
          return E(new e(this), x(this) + 1, e.rounding);
        }),
      (p.toNumber = function () {
        return +this;
      }),
      (p.toPower = p.pow =
        function (e) {
          var t,
            r,
            n,
            a,
            u,
            c,
            f = this,
            d = f.constructor,
            h = +(e = new d(e));
          if (!e.s) return new d(i);
          if (!(f = new d(f)).s) {
            if (e.s < 1) throw Error(l + "Infinity");
            return f;
          }
          if (f.eq(i)) return f;
          if (((n = d.precision), e.eq(i))) return E(f, n);
          if (((c = (t = e.e) >= (r = e.d.length - 1)), (u = f.s), c)) {
            if ((r = h < 0 ? -h : h) <= 0x1fffffffffffff) {
              for (
                a = new d(i), t = Math.ceil(n / 7 + 4), o = !1;
                r % 2 && P((a = a.times(f)).d, t), 0 !== (r = s(r / 2));

              )
                P((f = f.times(f)).d, t);
              return ((o = !0), e.s < 0 ? new d(i).div(a) : E(a, n));
            }
          } else if (u < 0) throw Error(l + "NaN");
          return (
            (u = u < 0 && 1 & e.d[Math.max(t, r)] ? -1 : 1),
            (f.s = 1),
            (o = !1),
            (a = e.times(A(f, n + 12))),
            (o = !0),
            ((a = b(a)).s = u),
            a
          );
        }),
      (p.toPrecision = function (e, t) {
        var r,
          n,
          i = this,
          a = i.constructor;
        return (
          void 0 === e
            ? ((r = x(i)), (n = S(i, r <= a.toExpNeg || r >= a.toExpPos)))
            : (y(e, 1, 1e9),
              void 0 === t ? (t = a.rounding) : y(t, 0, 8),
              (r = x((i = E(new a(i), e, t)))),
              (n = S(i, e <= r || r <= a.toExpNeg, e))),
          n
        );
      }),
      (p.toSignificantDigits = p.tosd =
        function (e, t) {
          var r = this.constructor;
          return (
            void 0 === e
              ? ((e = r.precision), (t = r.rounding))
              : (y(e, 1, 1e9), void 0 === t ? (t = r.rounding) : y(t, 0, 8)),
            E(new r(this), e, t)
          );
        }),
      (p.toString =
        p.valueOf =
        p.val =
        p.toJSON =
          function () {
            var e = x(this),
              t = this.constructor;
            return S(this, e <= t.toExpNeg || e >= t.toExpPos);
          }));
    var m = (function () {
      function e(e, t) {
        var r,
          n = 0,
          i = e.length;
        for (e = e.slice(); i--; ) ((r = e[i] * t + n), (e[i] = r % 1e7 | 0), (n = (r / 1e7) | 0));
        return (n && e.unshift(n), e);
      }
      function t(e, t, r, n) {
        var i, a;
        if (r != n) a = r > n ? 1 : -1;
        else
          for (i = a = 0; i < r; i++)
            if (e[i] != t[i]) {
              a = e[i] > t[i] ? 1 : -1;
              break;
            }
        return a;
      }
      function r(e, t, r) {
        for (var n = 0; r--; ) ((e[r] -= n), (n = +(e[r] < t[r])), (e[r] = 1e7 * n + e[r] - t[r]));
        for (; !e[0] && e.length > 1; ) e.shift();
      }
      return function (n, i, a, o) {
        var u,
          c,
          s,
          f,
          d,
          h,
          p,
          v,
          y,
          g,
          m,
          b,
          w,
          O,
          A,
          j,
          M,
          S,
          P = n.constructor,
          k = n.s == i.s ? 1 : -1,
          _ = n.d,
          I = i.d;
        if (!n.s) return new P(n);
        if (!i.s) throw Error(l + "Division by zero");
        for (
          c = n.e - i.e, M = I.length, A = _.length, v = (p = new P(k)).d = [], s = 0;
          I[s] == (_[s] || 0);

        )
          ++s;
        if (
          (I[s] > (_[s] || 0) && --c,
          (b = null == a ? (a = P.precision) : o ? a + (x(n) - x(i)) + 1 : a) < 0)
        )
          return new P(0);
        if (((b = (b / 7 + 2) | 0), (s = 0), 1 == M))
          for (f = 0, I = I[0], b++; (s < A || f) && b--; s++)
            ((w = 1e7 * f + (_[s] || 0)), (v[s] = (w / I) | 0), (f = w % I | 0));
        else {
          for (
            (f = (1e7 / (I[0] + 1)) | 0) > 1 &&
              ((I = e(I, f)), (_ = e(_, f)), (M = I.length), (A = _.length)),
              O = M,
              g = (y = _.slice(0, M)).length;
            g < M;

          )
            y[g++] = 0;
          ((S = I.slice()).unshift(0), (j = I[0]), I[1] >= 5e6 && ++j);
          do
            ((f = 0),
              (u = t(I, y, M, g)) < 0
                ? ((m = y[0]),
                  M != g && (m = 1e7 * m + (y[1] || 0)),
                  (f = (m / j) | 0) > 1
                    ? (f >= 1e7 && (f = 1e7 - 1),
                      (h = (d = e(I, f)).length),
                      (g = y.length),
                      1 == (u = t(d, y, h, g)) && (f--, r(d, M < h ? S : I, h)))
                    : (0 == f && (u = f = 1), (d = I.slice())),
                  (h = d.length) < g && d.unshift(0),
                  r(y, d, g),
                  -1 == u &&
                    ((g = y.length), (u = t(I, y, M, g)) < 1 && (f++, r(y, M < g ? S : I, g))),
                  (g = y.length))
                : 0 === u && (f++, (y = [0])),
              (v[s++] = f),
              u && y[0] ? (y[g++] = _[O] || 0) : ((y = [_[O]]), (g = 1)));
          while ((O++ < A || void 0 !== y[0]) && b--);
        }
        return (v[0] || v.shift(), (p.e = c), E(p, o ? a + x(p) + 1 : a));
      };
    })();
    function b(e, t) {
      var r,
        n,
        a,
        l,
        u,
        s = 0,
        d = 0,
        h = e.constructor,
        p = h.precision;
      if (x(e) > 16) throw Error(c + x(e));
      if (!e.s) return new h(i);
      for (null == t ? ((o = !1), (u = p)) : (u = t), l = new h(0.03125); e.abs().gte(0.1); )
        ((e = e.times(l)), (d += 5));
      for (
        u += ((Math.log(f(2, d)) / Math.LN10) * 2 + 5) | 0, r = n = a = new h(i), h.precision = u;
        ;

      ) {
        if (
          ((n = E(n.times(e), u)),
          (r = r.times(++s)),
          g((l = a.plus(m(n, r, u))).d).slice(0, u) === g(a.d).slice(0, u))
        ) {
          for (; d--; ) a = E(a.times(a), u);
          return ((h.precision = p), null == t ? ((o = !0), E(a, p)) : a);
        }
        a = l;
      }
    }
    function x(e) {
      for (var t = 7 * e.e, r = e.d[0]; r >= 10; r /= 10) t++;
      return t;
    }
    function w(e, t, r) {
      if (t > e.LN10.sd())
        throw ((o = !0), r && (e.precision = r), Error(l + "LN10 precision limit exceeded"));
      return E(new e(e.LN10), t);
    }
    function O(e) {
      for (var t = ""; e--; ) t += "0";
      return t;
    }
    function A(e, t) {
      var r,
        n,
        a,
        u,
        c,
        s,
        f,
        d,
        h,
        p = 1,
        v = e,
        y = v.d,
        b = v.constructor,
        O = b.precision;
      if (v.s < 1) throw Error(l + (v.s ? "NaN" : "-Infinity"));
      if (v.eq(i)) return new b(0);
      if ((null == t ? ((o = !1), (d = O)) : (d = t), v.eq(10)))
        return (null == t && (o = !0), w(b, d));
      if (((b.precision = d += 10), (n = (r = g(y)).charAt(0)), !(15e14 > Math.abs((u = x(v))))))
        return (
          (f = w(b, d + 2, O).times(u + "")),
          (v = A(new b(n + "." + r.slice(1)), d - 10).plus(f)),
          (b.precision = O),
          null == t ? ((o = !0), E(v, O)) : v
        );
      for (; (n < 7 && 1 != n) || (1 == n && r.charAt(1) > 3); )
        ((n = (r = g((v = v.times(e)).d)).charAt(0)), p++);
      for (
        u = x(v),
          n > 1 ? ((v = new b("0." + r)), u++) : (v = new b(n + "." + r.slice(1))),
          s = c = v = m(v.minus(i), v.plus(i), d),
          h = E(v.times(v), d),
          a = 3;
        ;

      ) {
        if (
          ((c = E(c.times(h), d)),
          g((f = s.plus(m(c, new b(a), d))).d).slice(0, d) === g(s.d).slice(0, d))
        )
          return (
            (s = s.times(2)),
            0 !== u && (s = s.plus(w(b, d + 2, O).times(u + ""))),
            (s = m(s, new b(p), d)),
            (b.precision = O),
            null == t ? ((o = !0), E(s, O)) : s
          );
        ((s = f), (a += 2));
      }
    }
    function j(e, t) {
      var r, n, i;
      for (
        (r = t.indexOf(".")) > -1 && (t = t.replace(".", "")),
          (n = t.search(/e/i)) > 0
            ? (r < 0 && (r = n), (r += +t.slice(n + 1)), (t = t.substring(0, n)))
            : r < 0 && (r = t.length),
          n = 0;
        48 === t.charCodeAt(n);

      )
        ++n;
      for (i = t.length; 48 === t.charCodeAt(i - 1); ) --i;
      if ((t = t.slice(n, i))) {
        if (
          ((i -= n),
          (e.e = s((r = r - n - 1) / 7)),
          (e.d = []),
          (n = (r + 1) % 7),
          r < 0 && (n += 7),
          n < i)
        ) {
          for (n && e.d.push(+t.slice(0, n)), i -= 7; n < i; ) e.d.push(+t.slice(n, (n += 7)));
          n = 7 - (t = t.slice(n)).length;
        } else n -= i;
        for (; n--; ) t += "0";
        if ((e.d.push(+t), o && (e.e > h || e.e < -h))) throw Error(c + r);
      } else ((e.s = 0), (e.e = 0), (e.d = [0]));
      return e;
    }
    function E(e, t, r) {
      var n,
        i,
        a,
        l,
        u,
        d,
        p,
        v,
        y = e.d;
      for (l = 1, a = y[0]; a >= 10; a /= 10) l++;
      if ((n = t - l) < 0) ((n += 7), (i = t), (p = y[(v = 0)]));
      else {
        if ((v = Math.ceil((n + 1) / 7)) >= (a = y.length)) return e;
        for (p = a = y[v], l = 1; a >= 10; a /= 10) l++;
        ((n %= 7), (i = n - 7 + l));
      }
      if (
        (void 0 !== r &&
          ((u = (p / (a = f(10, l - i - 1))) % 10 | 0),
          (d = t < 0 || void 0 !== y[v + 1] || p % a),
          (d =
            r < 4
              ? (u || d) && (0 == r || r == (e.s < 0 ? 3 : 2))
              : u > 5 ||
                (5 == u &&
                  (4 == r ||
                    d ||
                    (6 == r && (n > 0 ? (i > 0 ? p / f(10, l - i) : 0) : y[v - 1]) % 10 & 1) ||
                    r == (e.s < 0 ? 8 : 7))))),
        t < 1 || !y[0])
      )
        return (
          d
            ? ((a = x(e)),
              (y.length = 1),
              (t = t - a - 1),
              (y[0] = f(10, (7 - (t % 7)) % 7)),
              (e.e = s(-t / 7) || 0))
            : ((y.length = 1), (y[0] = e.e = e.s = 0)),
          e
        );
      if (
        (0 == n
          ? ((y.length = v), (a = 1), v--)
          : ((y.length = v + 1),
            (a = f(10, 7 - n)),
            (y[v] = i > 0 ? ((p / f(10, l - i)) % f(10, i) | 0) * a : 0)),
        d)
      )
        for (;;)
          if (0 == v) {
            1e7 == (y[0] += a) && ((y[0] = 1), ++e.e);
            break;
          } else {
            if (((y[v] += a), 1e7 != y[v])) break;
            ((y[v--] = 0), (a = 1));
          }
      for (n = y.length; 0 === y[--n]; ) y.pop();
      if (o && (e.e > h || e.e < -h)) throw Error(c + x(e));
      return e;
    }
    function M(e, t) {
      var r,
        n,
        i,
        a,
        l,
        u,
        c,
        s,
        f,
        d,
        h = e.constructor,
        p = h.precision;
      if (!e.s || !t.s) return (t.s ? (t.s = -t.s) : (t = new h(e)), o ? E(t, p) : t);
      if (((c = e.d), (d = t.d), (n = t.e), (s = e.e), (c = c.slice()), (l = s - n))) {
        for (
          (f = l < 0) ? ((r = c), (l = -l), (u = d.length)) : ((r = d), (n = s), (u = c.length)),
            l > (i = Math.max(Math.ceil(p / 7), u) + 2) && ((l = i), (r.length = 1)),
            r.reverse(),
            i = l;
          i--;

        )
          r.push(0);
        r.reverse();
      } else {
        for ((f = (i = c.length) < (u = d.length)) && (u = i), i = 0; i < u; i++)
          if (c[i] != d[i]) {
            f = c[i] < d[i];
            break;
          }
        l = 0;
      }
      for (
        f && ((r = c), (c = d), (d = r), (t.s = -t.s)), u = c.length, i = d.length - u;
        i > 0;
        --i
      )
        c[u++] = 0;
      for (i = d.length; i > l; ) {
        if (c[--i] < d[i]) {
          for (a = i; a && 0 === c[--a]; ) c[a] = 1e7 - 1;
          (--c[a], (c[i] += 1e7));
        }
        c[i] -= d[i];
      }
      for (; 0 === c[--u]; ) c.pop();
      for (; 0 === c[0]; c.shift()) --n;
      return c[0] ? ((t.d = c), (t.e = n), o ? E(t, p) : t) : new h(0);
    }
    function S(e, t, r) {
      var n,
        i = x(e),
        a = g(e.d),
        o = a.length;
      return (
        t
          ? (r && (n = r - o) > 0
              ? (a = a.charAt(0) + "." + a.slice(1) + O(n))
              : o > 1 && (a = a.charAt(0) + "." + a.slice(1)),
            (a = a + (i < 0 ? "e" : "e+") + i))
          : i < 0
            ? ((a = "0." + O(-i - 1) + a), r && (n = r - o) > 0 && (a += O(n)))
            : i >= o
              ? ((a += O(i + 1 - o)), r && (n = r - i - 1) > 0 && (a = a + "." + O(n)))
              : ((n = i + 1) < o && (a = a.slice(0, n) + "." + a.slice(n)),
                r && (n = r - o) > 0 && (i + 1 === o && (a += "."), (a += O(n)))),
        e.s < 0 ? "-" + a : a
      );
    }
    function P(e, t) {
      if (e.length > t) return ((e.length = t), !0);
    }
    function k(e) {
      if (!e || "object" != typeof e) throw Error(l + "Object expected");
      var t,
        r,
        n,
        i = ["precision", 1, 1e9, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
      for (t = 0; t < i.length; t += 3)
        if (void 0 !== (n = e[(r = i[t])]))
          if (s(n) === n && n >= i[t + 1] && n <= i[t + 2]) this[r] = n;
          else throw Error(u + r + ": " + n);
      if (void 0 !== (n = e[(r = "LN10")]))
        if (n == Math.LN10) this[r] = new this(n);
        else throw Error(u + r + ": " + n);
      return this;
    }
    (((a = (function e(t) {
      var r, n, i;
      function a(e) {
        if (!(this instanceof a)) return new a(e);
        if (((this.constructor = a), e instanceof a)) {
          ((this.s = e.s), (this.e = e.e), (this.d = (e = e.d) ? e.slice() : e));
          return;
        }
        if ("number" == typeof e) {
          if (0 * e != 0) throw Error(u + e);
          if (e > 0) this.s = 1;
          else if (e < 0) ((e = -e), (this.s = -1));
          else {
            ((this.s = 0), (this.e = 0), (this.d = [0]));
            return;
          }
          if (e === ~~e && e < 1e7) {
            ((this.e = 0), (this.d = [e]));
            return;
          }
          return j(this, e.toString());
        }
        if ("string" != typeof e) throw Error(u + e);
        if ((45 === e.charCodeAt(0) ? ((e = e.slice(1)), (this.s = -1)) : (this.s = 1), d.test(e)))
          j(this, e);
        else throw Error(u + e);
      }
      if (
        ((a.prototype = p),
        (a.ROUND_UP = 0),
        (a.ROUND_DOWN = 1),
        (a.ROUND_CEIL = 2),
        (a.ROUND_FLOOR = 3),
        (a.ROUND_HALF_UP = 4),
        (a.ROUND_HALF_DOWN = 5),
        (a.ROUND_HALF_EVEN = 6),
        (a.ROUND_HALF_CEIL = 7),
        (a.ROUND_HALF_FLOOR = 8),
        (a.clone = e),
        (a.config = a.set = k),
        void 0 === t && (t = {}),
        t)
      )
        for (r = 0, i = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"]; r < i.length; )
          t.hasOwnProperty((n = i[r++])) || (t[n] = this[n]);
      return (a.config(t), a);
    })(a)).default = a.Decimal =
      a),
      (i = new a(1)),
      void 0 ===
        (n = function () {
          return a;
        }.call(t, r, t, e)) || (e.exports = n));
  })();
};
export default factory;
