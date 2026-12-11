// Webpack 58322
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Ip: () => V });
  var n = r(12115);
  function i() {}
  function a(e, t, r) {
    e._context.bezierCurveTo(
      (2 * e._x0 + e._x1) / 3,
      (2 * e._y0 + e._y1) / 3,
      (e._x0 + 2 * e._x1) / 3,
      (e._y0 + 2 * e._y1) / 3,
      (e._x0 + 4 * e._x1 + t) / 6,
      (e._y0 + 4 * e._y1 + r) / 6,
    );
  }
  function o(e) {
    this._context = e;
  }
  function l(e) {
    this._context = e;
  }
  function u(e) {
    this._context = e;
  }
  ((o.prototype = {
    areaStart: function () {
      this._line = 0;
    },
    areaEnd: function () {
      this._line = 0 / 0;
    },
    lineStart: function () {
      ((this._x0 = this._x1 = this._y0 = this._y1 = 0 / 0), (this._point = 0));
    },
    lineEnd: function () {
      switch (this._point) {
        case 3:
          a(this, this._x1, this._y1);
        case 2:
          this._context.lineTo(this._x1, this._y1);
      }
      ((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
        (this._line = 1 - this._line));
    },
    point: function (e, t) {
      switch (((e *= 1), (t *= 1), this._point)) {
        case 0:
          ((this._point = 1), this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          ((this._point = 3),
            this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6));
        default:
          a(this, e, t);
      }
      ((this._x0 = this._x1), (this._x1 = e), (this._y0 = this._y1), (this._y1 = t));
    },
  }),
    (l.prototype = {
      areaStart: i,
      areaEnd: i,
      lineStart: function () {
        ((this._x0 =
          this._x1 =
          this._x2 =
          this._x3 =
          this._x4 =
          this._y0 =
          this._y1 =
          this._y2 =
          this._y3 =
          this._y4 =
            0 / 0),
          (this._point = 0));
      },
      lineEnd: function () {
        switch (this._point) {
          case 1:
            (this._context.moveTo(this._x2, this._y2), this._context.closePath());
            break;
          case 2:
            (this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3),
              this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3),
              this._context.closePath());
            break;
          case 3:
            (this.point(this._x2, this._y2),
              this.point(this._x3, this._y3),
              this.point(this._x4, this._y4));
        }
      },
      point: function (e, t) {
        switch (((e *= 1), (t *= 1), this._point)) {
          case 0:
            ((this._point = 1), (this._x2 = e), (this._y2 = t));
            break;
          case 1:
            ((this._point = 2), (this._x3 = e), (this._y3 = t));
            break;
          case 2:
            ((this._point = 3),
              (this._x4 = e),
              (this._y4 = t),
              this._context.moveTo(
                (this._x0 + 4 * this._x1 + e) / 6,
                (this._y0 + 4 * this._y1 + t) / 6,
              ));
            break;
          default:
            a(this, e, t);
        }
        ((this._x0 = this._x1), (this._x1 = e), (this._y0 = this._y1), (this._y1 = t));
      },
    }),
    (u.prototype = {
      areaStart: function () {
        this._line = 0;
      },
      areaEnd: function () {
        this._line = 0 / 0;
      },
      lineStart: function () {
        ((this._x0 = this._x1 = this._y0 = this._y1 = 0 / 0), (this._point = 0));
      },
      lineEnd: function () {
        ((this._line || (0 !== this._line && 3 === this._point)) && this._context.closePath(),
          (this._line = 1 - this._line));
      },
      point: function (e, t) {
        switch (((e *= 1), (t *= 1), this._point)) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var r = (this._x0 + 4 * this._x1 + e) / 6,
              n = (this._y0 + 4 * this._y1 + t) / 6;
            this._line ? this._context.lineTo(r, n) : this._context.moveTo(r, n);
            break;
          case 3:
            this._point = 4;
          default:
            a(this, e, t);
        }
        ((this._x0 = this._x1), (this._x1 = e), (this._y0 = this._y1), (this._y1 = t));
      },
    }));
  class c {
    constructor(e, t) {
      ((this._context = e), (this._x = t));
    }
    areaStart() {
      this._line = 0;
    }
    areaEnd() {
      this._line = 0 / 0;
    }
    lineStart() {
      this._point = 0;
    }
    lineEnd() {
      ((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
        (this._line = 1 - this._line));
    }
    point(e, t) {
      switch (((e *= 1), (t *= 1), this._point)) {
        case 0:
          ((this._point = 1), this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
          break;
        case 1:
          this._point = 2;
        default:
          this._x
            ? this._context.bezierCurveTo(
                (this._x0 = (this._x0 + e) / 2),
                this._y0,
                this._x0,
                t,
                e,
                t,
              )
            : this._context.bezierCurveTo(
                this._x0,
                (this._y0 = (this._y0 + t) / 2),
                e,
                this._y0,
                e,
                t,
              );
      }
      ((this._x0 = e), (this._y0 = t));
    }
  }
  function s(e) {
    this._context = e;
  }
  function f(e) {
    this._context = e;
  }
  function d(e) {
    return new f(e);
  }
  s.prototype = {
    areaStart: i,
    areaEnd: i,
    lineStart: function () {
      this._point = 0;
    },
    lineEnd: function () {
      this._point && this._context.closePath();
    },
    point: function (e, t) {
      ((e *= 1),
        (t *= 1),
        this._point ? this._context.lineTo(e, t) : ((this._point = 1), this._context.moveTo(e, t)));
    },
  };
  function h(e, t, r) {
    var n = e._x1 - e._x0,
      i = t - e._x1,
      a = (e._y1 - e._y0) / (n || (i < 0 && -0)),
      o = (r - e._y1) / (i || (n < 0 && -0));
    return (
      ((a < 0 ? -1 : 1) + (o < 0 ? -1 : 1)) *
        Math.min(Math.abs(a), Math.abs(o), 0.5 * Math.abs((a * i + o * n) / (n + i))) || 0
    );
  }
  function p(e, t) {
    var r = e._x1 - e._x0;
    return r ? ((3 * (e._y1 - e._y0)) / r - t) / 2 : t;
  }
  function v(e, t, r) {
    var n = e._x0,
      i = e._y0,
      a = e._x1,
      o = e._y1,
      l = (a - n) / 3;
    e._context.bezierCurveTo(n + l, i + l * t, a - l, o - l * r, a, o);
  }
  function y(e) {
    this._context = e;
  }
  function g(e) {
    this._context = new m(e);
  }
  function m(e) {
    this._context = e;
  }
  function b(e) {
    this._context = e;
  }
  function x(e) {
    var t,
      r,
      n = e.length - 1,
      i = Array(n),
      a = Array(n),
      o = Array(n);
    for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < n - 1; ++t)
      ((i[t] = 1), (a[t] = 4), (o[t] = 4 * e[t] + 2 * e[t + 1]));
    for (i[n - 1] = 2, a[n - 1] = 7, o[n - 1] = 8 * e[n - 1] + e[n], t = 1; t < n; ++t)
      ((r = i[t] / a[t - 1]), (a[t] -= r), (o[t] -= r * o[t - 1]));
    for (i[n - 1] = o[n - 1] / a[n - 1], t = n - 2; t >= 0; --t) i[t] = (o[t] - i[t + 1]) / a[t];
    for (a[n - 1] = (e[n] + i[n - 1]) / 2, t = 0; t < n - 1; ++t) a[t] = 2 * e[t + 1] - i[t + 1];
    return [i, a];
  }
  function w(e, t) {
    ((this._context = e), (this._t = t));
  }
  ((f.prototype = {
    areaStart: function () {
      this._line = 0;
    },
    areaEnd: function () {
      this._line = 0 / 0;
    },
    lineStart: function () {
      this._point = 0;
    },
    lineEnd: function () {
      ((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
        (this._line = 1 - this._line));
    },
    point: function (e, t) {
      switch (((e *= 1), (t *= 1), this._point)) {
        case 0:
          ((this._point = 1), this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
          break;
        case 1:
          this._point = 2;
        default:
          this._context.lineTo(e, t);
      }
    },
  }),
    (y.prototype = {
      areaStart: function () {
        this._line = 0;
      },
      areaEnd: function () {
        this._line = 0 / 0;
      },
      lineStart: function () {
        ((this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = 0 / 0), (this._point = 0));
      },
      lineEnd: function () {
        switch (this._point) {
          case 2:
            this._context.lineTo(this._x1, this._y1);
            break;
          case 3:
            v(this, this._t0, p(this, this._t0));
        }
        ((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
          (this._line = 1 - this._line));
      },
      point: function (e, t) {
        var r = 0 / 0;
        if (((t *= 1), (e *= 1) !== this._x1 || t !== this._y1)) {
          switch (this._point) {
            case 0:
              ((this._point = 1),
                this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              ((this._point = 3), v(this, p(this, (r = h(this, e, t))), r));
              break;
            default:
              v(this, this._t0, (r = h(this, e, t)));
          }
          ((this._x0 = this._x1),
            (this._x1 = e),
            (this._y0 = this._y1),
            (this._y1 = t),
            (this._t0 = r));
        }
      },
    }),
    ((g.prototype = Object.create(y.prototype)).point = function (e, t) {
      y.prototype.point.call(this, t, e);
    }),
    (m.prototype = {
      moveTo: function (e, t) {
        this._context.moveTo(t, e);
      },
      closePath: function () {
        this._context.closePath();
      },
      lineTo: function (e, t) {
        this._context.lineTo(t, e);
      },
      bezierCurveTo: function (e, t, r, n, i, a) {
        this._context.bezierCurveTo(t, e, n, r, a, i);
      },
    }),
    (b.prototype = {
      areaStart: function () {
        this._line = 0;
      },
      areaEnd: function () {
        this._line = 0 / 0;
      },
      lineStart: function () {
        ((this._x = []), (this._y = []));
      },
      lineEnd: function () {
        var e = this._x,
          t = this._y,
          r = e.length;
        if (r)
          if (
            (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]),
            2 === r)
          )
            this._context.lineTo(e[1], t[1]);
          else
            for (var n = x(e), i = x(t), a = 0, o = 1; o < r; ++a, ++o)
              this._context.bezierCurveTo(n[0][a], i[0][a], n[1][a], i[1][a], e[o], t[o]);
        ((this._line || (0 !== this._line && 1 === r)) && this._context.closePath(),
          (this._line = 1 - this._line),
          (this._x = this._y = null));
      },
      point: function (e, t) {
        (this._x.push(+e), this._y.push(+t));
      },
    }),
    (w.prototype = {
      areaStart: function () {
        this._line = 0;
      },
      areaEnd: function () {
        this._line = 0 / 0;
      },
      lineStart: function () {
        ((this._x = this._y = 0 / 0), (this._point = 0));
      },
      lineEnd: function () {
        (0 < this._t && this._t < 1 && 2 === this._point && this._context.lineTo(this._x, this._y),
          (this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
          this._line >= 0 && ((this._t = 1 - this._t), (this._line = 1 - this._line)));
      },
      point: function (e, t) {
        switch (((e *= 1), (t *= 1), this._point)) {
          case 0:
            ((this._point = 1),
              this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) (this._context.lineTo(this._x, t), this._context.lineTo(e, t));
            else {
              var r = this._x * (1 - this._t) + e * this._t;
              (this._context.lineTo(r, this._y), this._context.lineTo(r, t));
            }
        }
        ((this._x = e), (this._y = t));
      },
    }));
  var O = r(62517),
    A = r(74592);
  let j = Math.PI,
    E = 2 * j,
    M = E - 1e-6;
  function S(e) {
    this._ += e[0];
    for (let t = 1, r = e.length; t < r; ++t) this._ += arguments[t] + e[t];
  }
  class P {
    constructor(e) {
      ((this._x0 = this._y0 = this._x1 = this._y1 = null),
        (this._ = ""),
        (this._append =
          null == e
            ? S
            : (function (e) {
                let t = Math.floor(e);
                if (!(t >= 0)) throw Error(`invalid digits: ${e}`);
                if (t > 15) return S;
                let r = 10 ** t;
                return function (e) {
                  this._ += e[0];
                  for (let t = 1, n = e.length; t < n; ++t)
                    this._ += Math.round(arguments[t] * r) / r + e[t];
                };
              })(e)));
    }
    moveTo(e, t) {
      this._append`M${(this._x0 = this._x1 = +e)},${(this._y0 = this._y1 = +t)}`;
    }
    closePath() {
      null !== this._x1 && ((this._x1 = this._x0), (this._y1 = this._y0), this._append`Z`);
    }
    lineTo(e, t) {
      this._append`L${(this._x1 = +e)},${(this._y1 = +t)}`;
    }
    quadraticCurveTo(e, t, r, n) {
      this._append`Q${+e},${+t},${(this._x1 = +r)},${(this._y1 = +n)}`;
    }
    bezierCurveTo(e, t, r, n, i, a) {
      this._append`C${+e},${+t},${+r},${+n},${(this._x1 = +i)},${(this._y1 = +a)}`;
    }
    arcTo(e, t, r, n, i) {
      if (((e *= 1), (t *= 1), (r *= 1), (n *= 1), (i *= 1) < 0))
        throw Error(`negative radius: ${i}`);
      let a = this._x1,
        o = this._y1,
        l = r - e,
        u = n - t,
        c = a - e,
        s = o - t,
        f = c * c + s * s;
      if (null === this._x1) this._append`M${(this._x1 = e)},${(this._y1 = t)}`;
      else if (f > 1e-6)
        if (Math.abs(s * l - u * c) > 1e-6 && i) {
          let d = r - a,
            h = n - o,
            p = l * l + u * u,
            v = Math.sqrt(p),
            y = Math.sqrt(f),
            g = i * Math.tan((j - Math.acos((p + f - (d * d + h * h)) / (2 * v * y))) / 2),
            m = g / y,
            b = g / v;
          (Math.abs(m - 1) > 1e-6 && this._append`L${e + m * c},${t + m * s}`,
            this
              ._append`A${i},${i},0,0,${+(s * d > c * h)},${(this._x1 = e + b * l)},${(this._y1 = t + b * u)}`);
        } else this._append`L${(this._x1 = e)},${(this._y1 = t)}`;
    }
    arc(e, t, r, n, i, a) {
      if (((e *= 1), (t *= 1), (r *= 1), (a = !!a), r < 0)) throw Error(`negative radius: ${r}`);
      let o = r * Math.cos(n),
        l = r * Math.sin(n),
        u = e + o,
        c = t + l,
        s = 1 ^ a,
        f = a ? n - i : i - n;
      (null === this._x1
        ? this._append`M${u},${c}`
        : (Math.abs(this._x1 - u) > 1e-6 || Math.abs(this._y1 - c) > 1e-6) &&
          this._append`L${u},${c}`,
        r &&
          (f < 0 && (f = (f % E) + E),
          f > M
            ? this
                ._append`A${r},${r},0,1,${s},${e - o},${t - l}A${r},${r},0,1,${s},${(this._x1 = u)},${(this._y1 = c)}`
            : f > 1e-6 &&
              this
                ._append`A${r},${r},0,${+(f >= j)},${s},${(this._x1 = e + r * Math.cos(i))},${(this._y1 = t + r * Math.sin(i))}`));
    }
    rect(e, t, r, n) {
      this
        ._append`M${(this._x0 = this._x1 = +e)},${(this._y0 = this._y1 = +t)}h${(r *= 1)}v${+n}h${-r}Z`;
    }
    toString() {
      return this._;
    }
  }
  function k(e) {
    let t = 3;
    return (
      (e.digits = function (r) {
        if (!arguments.length) return t;
        if (null == r) t = null;
        else {
          let e = Math.floor(r);
          if (!(e >= 0)) throw RangeError(`invalid digits: ${r}`);
          t = e;
        }
        return e;
      }),
      () => new P(t)
    );
  }
  function _(e) {
    return e[0];
  }
  function I(e) {
    return e[1];
  }
  function C(e, t) {
    var r = (0, A.A)(!0),
      n = null,
      i = d,
      a = null,
      o = k(l);
    function l(l) {
      var u,
        c,
        s,
        f = (l = (0, O.A)(l)).length,
        d = !1;
      for (null == n && (a = i((s = o()))), u = 0; u <= f; ++u)
        (!(u < f && r((c = l[u]), u, l)) === d && ((d = !d) ? a.lineStart() : a.lineEnd()),
          d && a.point(+e(c, u, l), +t(c, u, l)));
      if (s) return ((a = null), s + "" || null);
    }
    return (
      (e = "function" == typeof e ? e : void 0 === e ? _ : (0, A.A)(e)),
      (t = "function" == typeof t ? t : void 0 === t ? I : (0, A.A)(t)),
      (l.x = function (t) {
        return arguments.length ? ((e = "function" == typeof t ? t : (0, A.A)(+t)), l) : e;
      }),
      (l.y = function (e) {
        return arguments.length ? ((t = "function" == typeof e ? e : (0, A.A)(+e)), l) : t;
      }),
      (l.defined = function (e) {
        return arguments.length ? ((r = "function" == typeof e ? e : (0, A.A)(!!e)), l) : r;
      }),
      (l.curve = function (e) {
        return arguments.length ? ((i = e), null != n && (a = i(n)), l) : i;
      }),
      (l.context = function (e) {
        return arguments.length ? (null == e ? (n = a = null) : (a = i((n = e))), l) : n;
      }),
      l
    );
  }
  function D(e, t, r) {
    var n = null,
      i = (0, A.A)(!0),
      a = null,
      o = d,
      l = null,
      u = k(c);
    function c(c) {
      var s,
        f,
        d,
        h,
        p,
        v = (c = (0, O.A)(c)).length,
        y = !1,
        g = Array(v),
        m = Array(v);
      for (null == a && (l = o((p = u()))), s = 0; s <= v; ++s) {
        if (!(s < v && i((h = c[s]), s, c)) === y)
          if ((y = !y)) ((f = s), l.areaStart(), l.lineStart());
          else {
            for (l.lineEnd(), l.lineStart(), d = s - 1; d >= f; --d) l.point(g[d], m[d]);
            (l.lineEnd(), l.areaEnd());
          }
        y &&
          ((g[s] = +e(h, s, c)),
          (m[s] = +t(h, s, c)),
          l.point(n ? +n(h, s, c) : g[s], r ? +r(h, s, c) : m[s]));
      }
      if (p) return ((l = null), p + "" || null);
    }
    function s() {
      return C().defined(i).curve(o).context(a);
    }
    return (
      (e = "function" == typeof e ? e : void 0 === e ? _ : (0, A.A)(+e)),
      (t = "function" == typeof t ? t : void 0 === t ? (0, A.A)(0) : (0, A.A)(+t)),
      (r = "function" == typeof r ? r : void 0 === r ? I : (0, A.A)(+r)),
      (c.x = function (t) {
        return arguments.length
          ? ((e = "function" == typeof t ? t : (0, A.A)(+t)), (n = null), c)
          : e;
      }),
      (c.x0 = function (t) {
        return arguments.length ? ((e = "function" == typeof t ? t : (0, A.A)(+t)), c) : e;
      }),
      (c.x1 = function (e) {
        return arguments.length
          ? ((n = null == e ? null : "function" == typeof e ? e : (0, A.A)(+e)), c)
          : n;
      }),
      (c.y = function (e) {
        return arguments.length
          ? ((t = "function" == typeof e ? e : (0, A.A)(+e)), (r = null), c)
          : t;
      }),
      (c.y0 = function (e) {
        return arguments.length ? ((t = "function" == typeof e ? e : (0, A.A)(+e)), c) : t;
      }),
      (c.y1 = function (e) {
        return arguments.length
          ? ((r = null == e ? null : "function" == typeof e ? e : (0, A.A)(+e)), c)
          : r;
      }),
      (c.lineX0 = c.lineY0 =
        function () {
          return s().x(e).y(t);
        }),
      (c.lineY1 = function () {
        return s().x(e).y(r);
      }),
      (c.lineX1 = function () {
        return s().x(n).y(t);
      }),
      (c.defined = function (e) {
        return arguments.length ? ((i = "function" == typeof e ? e : (0, A.A)(!!e)), c) : i;
      }),
      (c.curve = function (e) {
        return arguments.length ? ((o = e), null != a && (l = o(a)), c) : o;
      }),
      (c.context = function (e) {
        return arguments.length ? (null == e ? (a = l = null) : (l = o((a = e))), c) : a;
      }),
      c
    );
  }
  P.prototype;
  var T = r(29722),
    z = r(18387),
    N = r(92191),
    L = r(99498),
    R = r(23651),
    U = r(65372);
  function $() {
    return ($ = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r) ({}).hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }).apply(null, arguments);
  }
  function F(e, t) {
    var r = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var n = Object.getOwnPropertySymbols(e);
      (t &&
        (n = n.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        r.push.apply(r, n));
    }
    return r;
  }
  function B(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? F(Object(r), !0).forEach(function (t) {
            var n, i, a;
            ((n = e),
              (i = t),
              (a = r[t]),
              (i = (function (e) {
                var t = (function (e, t) {
                  if ("object" != typeof e || !e) return e;
                  var r = e[Symbol.toPrimitive];
                  if (void 0 !== r) {
                    var n = r.call(e, t || "default");
                    if ("object" != typeof n) return n;
                    throw TypeError("@@toPrimitive must return a primitive value.");
                  }
                  return ("string" === t ? String : Number)(e);
                })(e, "string");
                return "symbol" == typeof t ? t : t + "";
              })(i)) in n
                ? Object.defineProperty(n, i, {
                    value: a,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0,
                  })
                : (n[i] = a));
          })
        : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
          : F(Object(r)).forEach(function (t) {
              Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
            });
    }
    return e;
  }
  var H = {
      curveBasisClosed: function (e) {
        return new l(e);
      },
      curveBasisOpen: function (e) {
        return new u(e);
      },
      curveBasis: function (e) {
        return new o(e);
      },
      curveBumpX: function (e) {
        return new c(e, !0);
      },
      curveBumpY: function (e) {
        return new c(e, !1);
      },
      curveLinearClosed: function (e) {
        return new s(e);
      },
      curveLinear: d,
      curveMonotoneX: function (e) {
        return new y(e);
      },
      curveMonotoneY: function (e) {
        return new g(e);
      },
      curveNatural: function (e) {
        return new b(e);
      },
      curveStep: function (e) {
        return new w(e, 0.5);
      },
      curveStepAfter: function (e) {
        return new w(e, 1);
      },
      curveStepBefore: function (e) {
        return new w(e, 0);
      },
    },
    G = (e) => (0, L.H)(e.x) && (0, L.H)(e.y),
    Z = (e) => null != e.base && G(e.base) && G(e),
    W = (e) => e.x,
    K = (e) => e.y,
    V = (e) => {
      var t = e.className,
        r = e.points,
        i = e.path,
        a = e.pathRef,
        o = (0, U.WX)();
      if ((!r || !r.length) && !i) return null;
      var l = {
          type: e.type,
          points: e.points,
          baseLine: e.baseLine,
          layout: e.layout || o,
          connectNulls: e.connectNulls,
        },
        u =
          r && r.length
            ? ((e) => {
                var t = e.type,
                  r = e.points,
                  n = void 0 === r ? [] : r,
                  i = e.baseLine,
                  a = e.layout,
                  o = e.connectNulls,
                  l = void 0 !== o && o,
                  u = ((e, t) => {
                    if ("function" == typeof e) return e;
                    var r = "curve".concat((0, N.Zb)(e));
                    if (("curveMonotone" === r || "curveBump" === r) && t) {
                      var n = H["".concat(r).concat("vertical" === t ? "Y" : "X")];
                      if (n) return n;
                    }
                    return H[r] || d;
                  })(void 0 === t ? "linear" : t, a),
                  c = l ? n.filter(G) : n;
                if (Array.isArray(i)) {
                  var s = n.map((e, t) => B(B({}, e), {}, { base: i[t] }));
                  return (
                    "vertical" === a
                      ? D()
                          .y(K)
                          .x1(W)
                          .x0((e) => e.base.x)
                      : D()
                          .x(W)
                          .y1(K)
                          .y0((e) => e.base.y)
                  )
                    .defined(Z)
                    .curve(u)(l ? s.filter(Z) : s);
                }
                return (
                  "vertical" === a && (0, N.Et)(i)
                    ? D().y(K).x1(W).x0(i)
                    : (0, N.Et)(i)
                      ? D().x(W).y1(K).y0(i)
                      : C().x(W).y(K)
                )
                  .defined(G)
                  .curve(u)(c);
              })(l)
            : i;
      return n.createElement(
        "path",
        $({}, (0, R.uZ)(e), (0, z._U)(e), {
          className: (0, T.$)("recharts-curve", t),
          d: null === u ? void 0 : u,
          ref: a,
        }),
      );
    };
};
export default factory;
