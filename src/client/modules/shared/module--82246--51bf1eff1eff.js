// Webpack 82246
const factory = function (e) {
  e.exports = (function () {
    "use strict";
    function e(e, t, n) {
      var r = e[t];
      ((e[t] = e[n]), (e[n] = r));
    }
    function t(e, t) {
      return e < t ? -1 : +(e > t);
    }
    var n = function (e) {
      (void 0 === e && (e = 9),
        (this._maxEntries = Math.max(4, e)),
        (this._minEntries = Math.max(2, Math.ceil(0.4 * this._maxEntries))),
        this.clear());
    };
    function r(e, t) {
      i(e, 0, e.children.length, t, e);
    }
    function i(e, t, n, r, i) {
      (i || (i = h(null)),
        (i.minX = 1 / 0),
        (i.minY = 1 / 0),
        (i.maxX = -1 / 0),
        (i.maxY = -1 / 0));
      for (var s = t; s < n; s++) {
        var a = e.children[s];
        o(i, e.leaf ? r(a) : a);
      }
      return i;
    }
    function o(e, t) {
      return (
        (e.minX = Math.min(e.minX, t.minX)),
        (e.minY = Math.min(e.minY, t.minY)),
        (e.maxX = Math.max(e.maxX, t.maxX)),
        (e.maxY = Math.max(e.maxY, t.maxY)),
        e
      );
    }
    function s(e, t) {
      return e.minX - t.minX;
    }
    function a(e, t) {
      return e.minY - t.minY;
    }
    function l(e) {
      return (e.maxX - e.minX) * (e.maxY - e.minY);
    }
    function d(e) {
      return e.maxX - e.minX + (e.maxY - e.minY);
    }
    function c(e, t) {
      return e.minX <= t.minX && e.minY <= t.minY && t.maxX <= e.maxX && t.maxY <= e.maxY;
    }
    function u(e, t) {
      return t.minX <= e.maxX && t.minY <= e.maxY && t.maxX >= e.minX && t.maxY >= e.minY;
    }
    function h(e) {
      return {
        children: e,
        height: 1,
        leaf: !0,
        minX: 1 / 0,
        minY: 1 / 0,
        maxX: -1 / 0,
        maxY: -1 / 0,
      };
    }
    function p(n, r, i, o, s) {
      for (var a = [r, i]; a.length; )
        if (!((i = a.pop()) - (r = a.pop()) <= o)) {
          var l = r + Math.ceil((i - r) / o / 2) * o;
          ((function t(n, r, i, o, s) {
            for (; o > i; ) {
              if (o - i > 600) {
                var a = o - i + 1,
                  l = r - i + 1,
                  d = Math.log(a),
                  c = 0.5 * Math.exp((2 * d) / 3),
                  u = 0.5 * Math.sqrt((d * c * (a - c)) / a) * (l - a / 2 < 0 ? -1 : 1),
                  h = Math.max(i, Math.floor(r - (l * c) / a + u)),
                  p = Math.min(o, Math.floor(r + ((a - l) * c) / a + u));
                t(n, r, h, p, s);
              }
              var f = n[r],
                g = i,
                m = o;
              for (e(n, i, r), s(n[o], f) > 0 && e(n, i, o); g < m; ) {
                for (e(n, g, m), g++, m--; 0 > s(n[g], f); ) g++;
                for (; s(n[m], f) > 0; ) m--;
              }
              (0 === s(n[i], f) ? e(n, i, m) : e(n, ++m, o),
                m <= r && (i = m + 1),
                r <= m && (o = m - 1));
            }
          })(n, l, r || 0, i || n.length - 1, s || t),
            a.push(r, l, l, i));
        }
    }
    return (
      (n.prototype.all = function () {
        return this._all(this.data, []);
      }),
      (n.prototype.search = function (e) {
        var t = this.data,
          n = [];
        if (!u(e, t)) return n;
        for (var r = this.toBBox, i = []; t; ) {
          for (var o = 0; o < t.children.length; o++) {
            var s = t.children[o],
              a = t.leaf ? r(s) : s;
            u(e, a) && (t.leaf ? n.push(s) : c(e, a) ? this._all(s, n) : i.push(s));
          }
          t = i.pop();
        }
        return n;
      }),
      (n.prototype.collides = function (e) {
        var t = this.data;
        if (!u(e, t)) return !1;
        for (var n = []; t; ) {
          for (var r = 0; r < t.children.length; r++) {
            var i = t.children[r],
              o = t.leaf ? this.toBBox(i) : i;
            if (u(e, o)) {
              if (t.leaf || c(e, o)) return !0;
              n.push(i);
            }
          }
          t = n.pop();
        }
        return !1;
      }),
      (n.prototype.load = function (e) {
        if (!e || !e.length) return this;
        if (e.length < this._minEntries) {
          for (var t = 0; t < e.length; t++) this.insert(e[t]);
          return this;
        }
        var n = this._build(e.slice(), 0, e.length - 1, 0);
        if (this.data.children.length)
          if (this.data.height === n.height) this._splitRoot(this.data, n);
          else {
            if (this.data.height < n.height) {
              var r = this.data;
              ((this.data = n), (n = r));
            }
            this._insert(n, this.data.height - n.height - 1, !0);
          }
        else this.data = n;
        return this;
      }),
      (n.prototype.insert = function (e) {
        return (e && this._insert(e, this.data.height - 1), this);
      }),
      (n.prototype.clear = function () {
        return ((this.data = h([])), this);
      }),
      (n.prototype.remove = function (e, t) {
        if (!e) return this;
        for (var n, r, i, o = this.data, s = this.toBBox(e), a = [], l = []; o || a.length; ) {
          if ((o || ((o = a.pop()), (r = a[a.length - 1]), (n = l.pop()), (i = !0)), o.leaf)) {
            var d = (function (e, t, n) {
              if (!n) return t.indexOf(e);
              for (var r = 0; r < t.length; r++) if (n(e, t[r])) return r;
              return -1;
            })(e, o.children, t);
            if (-1 !== d) return (o.children.splice(d, 1), a.push(o), this._condense(a), this);
          }
          i || o.leaf || !c(o, s)
            ? r
              ? (n++, (o = r.children[n]), (i = !1))
              : (o = null)
            : (a.push(o), l.push(n), (n = 0), (r = o), (o = o.children[0]));
        }
        return this;
      }),
      (n.prototype.toBBox = function (e) {
        return e;
      }),
      (n.prototype.compareMinX = function (e, t) {
        return e.minX - t.minX;
      }),
      (n.prototype.compareMinY = function (e, t) {
        return e.minY - t.minY;
      }),
      (n.prototype.toJSON = function () {
        return this.data;
      }),
      (n.prototype.fromJSON = function (e) {
        return ((this.data = e), this);
      }),
      (n.prototype._all = function (e, t) {
        for (var n = []; e; )
          (e.leaf ? t.push.apply(t, e.children) : n.push.apply(n, e.children), (e = n.pop()));
        return t;
      }),
      (n.prototype._build = function (e, t, n, i) {
        var o,
          s = n - t + 1,
          a = this._maxEntries;
        if (s <= a) return (r((o = h(e.slice(t, n + 1))), this.toBBox), o);
        (i || ((i = Math.ceil(Math.log(s) / Math.log(a))), (a = Math.ceil(s / Math.pow(a, i - 1)))),
          ((o = h([])).leaf = !1),
          (o.height = i));
        var l = Math.ceil(s / a),
          d = l * Math.ceil(Math.sqrt(a));
        p(e, t, n, d, this.compareMinX);
        for (var c = t; c <= n; c += d) {
          var u = Math.min(c + d - 1, n);
          p(e, c, u, l, this.compareMinY);
          for (var f = c; f <= u; f += l) {
            var g = Math.min(f + l - 1, u);
            o.children.push(this._build(e, f, g, i - 1));
          }
        }
        return (r(o, this.toBBox), o);
      }),
      (n.prototype._chooseSubtree = function (e, t, n, r) {
        for (; r.push(t), !t.leaf && r.length - 1 !== n; ) {
          for (var i = 1 / 0, o = 1 / 0, s = void 0, a = 0; a < t.children.length; a++) {
            var d = t.children[a],
              c = l(d),
              u =
                (Math.max(d.maxX, e.maxX) - Math.min(d.minX, e.minX)) *
                  (Math.max(d.maxY, e.maxY) - Math.min(d.minY, e.minY)) -
                c;
            u < o
              ? ((o = u), (i = c < i ? c : i), (s = d))
              : u === o && c < i && ((i = c), (s = d));
          }
          t = s || t.children[0];
        }
        return t;
      }),
      (n.prototype._insert = function (e, t, n) {
        var r = n ? e : this.toBBox(e),
          i = [],
          s = this._chooseSubtree(r, this.data, t, i);
        for (s.children.push(e), o(s, r); t >= 0 && i[t].children.length > this._maxEntries; )
          (this._split(i, t), t--);
        this._adjustParentBBoxes(r, i, t);
      }),
      (n.prototype._split = function (e, t) {
        var n = e[t],
          i = n.children.length,
          o = this._minEntries;
        this._chooseSplitAxis(n, o, i);
        var s = this._chooseSplitIndex(n, o, i),
          a = h(n.children.splice(s, n.children.length - s));
        ((a.height = n.height),
          (a.leaf = n.leaf),
          r(n, this.toBBox),
          r(a, this.toBBox),
          t ? e[t - 1].children.push(a) : this._splitRoot(n, a));
      }),
      (n.prototype._splitRoot = function (e, t) {
        ((this.data = h([e, t])),
          (this.data.height = e.height + 1),
          (this.data.leaf = !1),
          r(this.data, this.toBBox));
      }),
      (n.prototype._chooseSplitIndex = function (e, t, n) {
        for (var r, o, s, a, d, c = 1 / 0, u = 1 / 0, h = t; h <= n - t; h++) {
          var p = i(e, 0, h, this.toBBox),
            f = i(e, h, n, this.toBBox),
            g =
              ((o = void 0),
              (s = void 0),
              (a = void 0),
              (o = Math.max(p.minX, f.minX)),
              (s = Math.max(p.minY, f.minY)),
              Math.max(0, (a = Math.min(p.maxX, f.maxX)) - o) *
                Math.max(0, Math.min(p.maxY, f.maxY) - s)),
            m = l(p) + l(f);
          g < c ? ((c = g), (r = h), (u = m < u ? m : u)) : g === c && m < u && ((u = m), (r = h));
        }
        return r || n - t;
      }),
      (n.prototype._chooseSplitAxis = function (e, t, n) {
        var r = e.leaf ? this.compareMinX : s,
          i = e.leaf ? this.compareMinY : a;
        this._allDistMargin(e, t, n, r) < this._allDistMargin(e, t, n, i) && e.children.sort(r);
      }),
      (n.prototype._allDistMargin = function (e, t, n, r) {
        e.children.sort(r);
        for (
          var s = this.toBBox, a = i(e, 0, t, s), l = i(e, n - t, n, s), c = d(a) + d(l), u = t;
          u < n - t;
          u++
        ) {
          var h = e.children[u];
          (o(a, e.leaf ? s(h) : h), (c += d(a)));
        }
        for (var p = n - t - 1; p >= t; p--) {
          var f = e.children[p];
          (o(l, e.leaf ? s(f) : f), (c += d(l)));
        }
        return c;
      }),
      (n.prototype._adjustParentBBoxes = function (e, t, n) {
        for (var r = n; r >= 0; r--) o(t[r], e);
      }),
      (n.prototype._condense = function (e) {
        for (var t = e.length - 1, n = void 0; t >= 0; t--)
          0 === e[t].children.length
            ? t > 0
              ? (n = e[t - 1].children).splice(n.indexOf(e[t]), 1)
              : this.clear()
            : r(e[t], this.toBBox);
      }),
      n
    );
  })();
};
export default factory;
