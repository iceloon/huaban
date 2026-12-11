// Webpack 29482
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { JH: () => u, f5: () => s, v1: () => f });
  var n = r(39168),
    i = r(92191),
    a = r(99498);
  function o(e, t) {
    return (
      (function (e) {
        if (Array.isArray(e)) return e;
      })(e) ||
      (function (e, t) {
        var r = null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
        if (null != r) {
          var n,
            i,
            a,
            o,
            l = [],
            u = !0,
            c = !1;
          try {
            if (((a = (r = r.call(e)).next), 0 === t)) {
              if (Object(r) !== r) return;
              u = !1;
            } else for (; !(u = (n = a.call(r)).done) && (l.push(n.value), l.length !== t); u = !0);
          } catch (e) {
            ((c = !0), (i = e));
          } finally {
            try {
              if (!u && null != r.return && ((o = r.return()), Object(o) !== o)) return;
            } finally {
              if (c) throw i;
            }
          }
          return l;
        }
      })(e, t) ||
      (function (e, t) {
        if (e) {
          if ("string" == typeof e) return l(e, t);
          var r = {}.toString.call(e).slice(8, -1);
          return (
            "Object" === r && e.constructor && (r = e.constructor.name),
            "Map" === r || "Set" === r
              ? Array.from(e)
              : "Arguments" === r || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)
                ? l(e, t)
                : void 0
          );
        }
      })(e, t) ||
      (function () {
        throw TypeError(
          "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
        );
      })()
    );
  }
  function l(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  function u(e) {
    if (Array.isArray(e) && 2 === e.length) {
      var t = o(e, 2),
        r = t[0],
        n = t[1];
      if ((0, a.H)(r) && (0, a.H)(n)) return !0;
    }
    return !1;
  }
  function c(e, t, r) {
    return r ? e : [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
  }
  function s(e, t) {
    if (t && "function" != typeof e && Array.isArray(e) && 2 === e.length) {
      var r,
        n,
        i = o(e, 2),
        l = i[0],
        c = i[1];
      if ((0, a.H)(l)) r = l;
      else if ("function" == typeof l) return;
      if ((0, a.H)(c)) n = c;
      else if ("function" == typeof c) return;
      var s = [r, n];
      if (u(s)) return s;
    }
  }
  function f(e, t, r) {
    if (r || null != t) {
      if ("function" == typeof e && null != t)
        try {
          var a = e(t, r);
          if (u(a)) return c(a, t, r);
        } catch (e) {}
      if (Array.isArray(e) && 2 === e.length) {
        var l,
          s,
          f = o(e, 2),
          d = f[0],
          h = f[1];
        if ("auto" === d) null != t && (l = Math.min(...t));
        else if ((0, i.Et)(d)) l = d;
        else if ("function" == typeof d)
          try {
            null != t && (l = d(null == t ? void 0 : t[0]));
          } catch (e) {}
        else if ("string" == typeof d && n.IH.test(d)) {
          var p = n.IH.exec(d);
          if (null == p || null == p[1] || null == t) l = void 0;
          else {
            var v = +p[1];
            l = t[0] - v;
          }
        } else l = null == t ? void 0 : t[0];
        if ("auto" === h) null != t && (s = Math.max(...t));
        else if ((0, i.Et)(h)) s = h;
        else if ("function" == typeof h)
          try {
            null != t && (s = h(null == t ? void 0 : t[1]));
          } catch (e) {}
        else if ("string" == typeof h && n.qx.test(h)) {
          var y = n.qx.exec(h);
          if (null == y || null == y[1] || null == t) s = void 0;
          else {
            var g = +y[1];
            s = t[1] + g;
          }
        } else s = null == t ? void 0 : t[1];
        var m = [l, s];
        if (u(m)) return null == t ? m : c(m, t, r);
      }
    }
  }
};
export default factory;
