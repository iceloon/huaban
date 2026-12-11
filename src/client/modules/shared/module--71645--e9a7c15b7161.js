// Webpack 71645
const factory = (e, t, n) => {
  var r = "Expected a function",
    i = /^\s+|\s+$/g,
    o = /^[-+]0x[0-9a-f]+$/i,
    s = /^0b[01]+$/i,
    a = /^0o[0-7]+$/i,
    l = parseInt,
    d = "object" == typeof n.g && n.g && n.g.Object === Object && n.g,
    c = "object" == typeof self && self && self.Object === Object && self,
    u = d || c || Function("return this")(),
    h = Object.prototype.toString,
    p = Math.max,
    f = Math.min,
    g = function () {
      return u.Date.now();
    };
  function m(e) {
    var t = typeof e;
    return !!e && ("object" == t || "function" == t);
  }
  function y(e) {
    if ("number" == typeof e) return e;
    if ("symbol" == typeof (t = e) || (t && "object" == typeof t && "[object Symbol]" == h.call(t)))
      return 0 / 0;
    if (m(e)) {
      var t,
        n = "function" == typeof e.valueOf ? e.valueOf() : e;
      e = m(n) ? n + "" : n;
    }
    if ("string" != typeof e) return 0 === e ? e : +e;
    e = e.replace(i, "");
    var r = s.test(e);
    return r || a.test(e) ? l(e.slice(2), r ? 2 : 8) : o.test(e) ? 0 / 0 : +e;
  }
  e.exports = function (e, t, n) {
    var i = !0,
      o = !0;
    if ("function" != typeof e) throw TypeError(r);
    return (
      m(n) && ((i = "leading" in n ? !!n.leading : i), (o = "trailing" in n ? !!n.trailing : o)),
      (function (e, t, n) {
        var i,
          o,
          s,
          a,
          l,
          d,
          c = 0,
          u = !1,
          h = !1,
          b = !0;
        if ("function" != typeof e) throw TypeError(r);
        function x(t) {
          var n = i,
            r = o;
          return ((i = o = void 0), (c = t), (a = e.apply(r, n)));
        }
        function v(e) {
          var n = e - d,
            r = e - c;
          return void 0 === d || n >= t || n < 0 || (h && r >= s);
        }
        function w() {
          var e,
            n,
            r,
            i = g();
          if (v(i)) return S(i);
          l = setTimeout(w, ((e = i - d), (n = i - c), (r = t - e), h ? f(r, s - n) : r));
        }
        function S(e) {
          return ((l = void 0), b && i) ? x(e) : ((i = o = void 0), a);
        }
        function k() {
          var e,
            n = g(),
            r = v(n);
          if (((i = arguments), (o = this), (d = n), r)) {
            if (void 0 === l) return ((c = e = d), (l = setTimeout(w, t)), u ? x(e) : a);
            if (h) return ((l = setTimeout(w, t)), x(d));
          }
          return (void 0 === l && (l = setTimeout(w, t)), a);
        }
        return (
          (t = y(t) || 0),
          m(n) &&
            ((u = !!n.leading),
            (s = (h = "maxWait" in n) ? p(y(n.maxWait) || 0, t) : s),
            (b = "trailing" in n ? !!n.trailing : b)),
          (k.cancel = function () {
            (void 0 !== l && clearTimeout(l), (c = 0), (i = d = o = l = void 0));
          }),
          (k.flush = function () {
            return void 0 === l ? a : S(g());
          }),
          k
        );
      })(e, t, { leading: i, maxWait: t, trailing: o })
    );
  };
};
export default factory;
