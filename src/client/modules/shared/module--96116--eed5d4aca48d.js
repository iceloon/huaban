// Webpack 96116
const factory = (e, t, n) => {
  var r,
    i = "__lodash_hash_undefined__",
    o = /^\[object .+?Constructor\]$/,
    s = "object" == typeof n.g && n.g && n.g.Object === Object && n.g,
    a = "object" == typeof self && self && self.Object === Object && self,
    l = s || a || Function("return this")();
  function d(e, t) {
    return (
      !!(e ? e.length : 0) &&
      (function (e, t) {
        if (t != t) {
          for (var n = c, r = e.length, i = -1; ++i < r; ) if (n(e[i], i, e)) return i;
          return -1;
        }
        for (var o = -1, s = e.length; ++o < s; ) if (e[o] === t) return o;
        return -1;
      })(e, t) > -1
    );
  }
  function c(e) {
    return e != e;
  }
  function u(e, t) {
    return e.has(t);
  }
  function h(e) {
    var t = -1,
      n = Array(e.size);
    return (
      e.forEach(function (e) {
        n[++t] = e;
      }),
      n
    );
  }
  var p = Array.prototype,
    f = Function.prototype,
    g = Object.prototype,
    m = l["__core-js_shared__"],
    y = (r = /[^.]+$/.exec((m && m.keys && m.keys.IE_PROTO) || "")) ? "Symbol(src)_1." + r : "",
    b = f.toString,
    x = g.hasOwnProperty,
    v = g.toString,
    w = RegExp(
      "^" +
        b
          .call(x)
          .replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")
          .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") +
        "$",
    ),
    S = p.splice,
    k = O(l, "Map"),
    C = O(l, "Set"),
    T = O(Object, "create");
  function P(e) {
    var t = -1,
      n = e ? e.length : 0;
    for (this.clear(); ++t < n; ) {
      var r = e[t];
      this.set(r[0], r[1]);
    }
  }
  function E(e) {
    var t = -1,
      n = e ? e.length : 0;
    for (this.clear(); ++t < n; ) {
      var r = e[t];
      this.set(r[0], r[1]);
    }
  }
  function _(e) {
    var t = -1,
      n = e ? e.length : 0;
    for (this.clear(); ++t < n; ) {
      var r = e[t];
      this.set(r[0], r[1]);
    }
  }
  function I(e) {
    var t = -1,
      n = e ? e.length : 0;
    for (this.__data__ = new _(); ++t < n; ) this.add(e[t]);
  }
  function M(e, t) {
    for (var n, r, i = e.length; i--; ) {
      if (((n = e[i][0]), n === (r = t) || (n != n && r != r))) return i;
    }
    return -1;
  }
  ((P.prototype.clear = function () {
    this.__data__ = T ? T(null) : {};
  }),
    (P.prototype.delete = function (e) {
      return this.has(e) && delete this.__data__[e];
    }),
    (P.prototype.get = function (e) {
      var t = this.__data__;
      if (T) {
        var n = t[e];
        return n === i ? void 0 : n;
      }
      return x.call(t, e) ? t[e] : void 0;
    }),
    (P.prototype.has = function (e) {
      var t = this.__data__;
      return T ? void 0 !== t[e] : x.call(t, e);
    }),
    (P.prototype.set = function (e, t) {
      return ((this.__data__[e] = T && void 0 === t ? i : t), this);
    }),
    (E.prototype.clear = function () {
      this.__data__ = [];
    }),
    (E.prototype.delete = function (e) {
      var t = this.__data__,
        n = M(t, e);
      return !(n < 0) && (n == t.length - 1 ? t.pop() : S.call(t, n, 1), !0);
    }),
    (E.prototype.get = function (e) {
      var t = this.__data__,
        n = M(t, e);
      return n < 0 ? void 0 : t[n][1];
    }),
    (E.prototype.has = function (e) {
      return M(this.__data__, e) > -1;
    }),
    (E.prototype.set = function (e, t) {
      var n = this.__data__,
        r = M(n, e);
      return (r < 0 ? n.push([e, t]) : (n[r][1] = t), this);
    }),
    (_.prototype.clear = function () {
      this.__data__ = { hash: new P(), map: new (k || E)(), string: new P() };
    }),
    (_.prototype.delete = function (e) {
      return j(this, e).delete(e);
    }),
    (_.prototype.get = function (e) {
      return j(this, e).get(e);
    }),
    (_.prototype.has = function (e) {
      return j(this, e).has(e);
    }),
    (_.prototype.set = function (e, t) {
      return (j(this, e).set(e, t), this);
    }),
    (I.prototype.add = I.prototype.push =
      function (e) {
        return (this.__data__.set(e, i), this);
      }),
    (I.prototype.has = function (e) {
      return this.__data__.has(e);
    }));
  var A =
    C && 1 / h(new C([, -0]))[1] == 1 / 0
      ? function (e) {
          return new C(e);
        }
      : function () {};
  function j(e, t) {
    var n,
      r,
      i = e.__data__;
    return (
      "string" == (r = typeof (n = t)) || "number" == r || "symbol" == r || "boolean" == r
        ? "__proto__" !== n
        : null === n
    )
      ? i["string" == typeof t ? "string" : "hash"]
      : i.map;
  }
  function O(e, t) {
    var n,
      r,
      i,
      s = null == e ? void 0 : e[t];
    return !(!z(s) || ((n = s), y && y in n)) &&
      ("[object Function]" == (i = z((r = s)) ? v.call(r) : "") ||
      "[object GeneratorFunction]" == i ||
      (function (e) {
        var t = !1;
        if (null != e && "function" != typeof e.toString)
          try {
            t = !!(e + "");
          } catch (e) {}
        return t;
      })(s)
        ? w
        : o
      ).test(
        (function (e) {
          if (null != e) {
            try {
              return b.call(e);
            } catch (e) {}
            try {
              return e + "";
            } catch (e) {}
          }
          return "";
        })(s),
      )
      ? s
      : void 0;
  }
  function z(e) {
    var t = typeof e;
    return !!e && ("object" == t || "function" == t);
  }
  e.exports = function (e) {
    return e && e.length
      ? (function (e) {
          var t = -1,
            n = d,
            r = e.length,
            i = !0,
            o = [],
            s = o;
          if (r >= 200) {
            var a = A(e);
            if (a) return h(a);
            ((i = !1), (n = u), (s = new I()));
          } else s = o;
          i: for (; ++t < r; ) {
            var l = e[t],
              c = l;
            if (((l = 0 !== l ? l : 0), i && c == c)) {
              for (var p = s.length; p--; ) if (s[p] === c) continue i;
              o.push(l);
            } else n(s, c, void 0) || (s !== o && s.push(c), o.push(l));
          }
          return o;
        })(e)
      : [];
  };
};
export default factory;
