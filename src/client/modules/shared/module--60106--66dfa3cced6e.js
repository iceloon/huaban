// Webpack 60106
const factory = (e, t, r) => {
  "use strict";
  function n(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
    return n;
  }
  r.d(t, { Um: () => a, hC: () => i, qe: () => l });
  var i = "index",
    a = "append";
  function o(e, t) {
    var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
      n = [];
    for (var i of r) n.push({ status: "removed", prev: i });
    for (var a = 0; a < t.length; a++) {
      var o = e[a],
        l = t[a];
      null != o
        ? n.push({ status: "matched", prev: o, next: l })
        : n.push({ status: "added", next: l });
    }
    return n;
  }
  function l(e, t, r) {
    var l;
    return null == t
      ? null
      : null == e
        ? t.map((e) => ({ status: "added", next: e }))
        : r === i
          ? ((l = e.length / t.length),
            o(
              t.map((t, r) => e[Math.floor(r * l)]),
              t,
            ))
          : r === a
            ? o(
                t.map((t, r) => e[r]),
                t,
              )
            : (function (e, t, r) {
                var i = (function (e, t) {
                    for (var r = new Map(), n = 0; n < e.length; n++) {
                      var i = e[n];
                      if (null != i) {
                        var a = t(i, n);
                        null == a || r.has(a) || r.set(a, i);
                      }
                    }
                    return r;
                  })(e, r),
                  a = new Set(),
                  l = t.map((e, t) => {
                    var n = r(e, t);
                    if (null != n) {
                      var o = i.get(n);
                      if (void 0 !== o) return (a.add(n), o);
                    }
                  }),
                  u = [];
                for (var c of i) {
                  var s =
                      (function (e) {
                        if (Array.isArray(e)) return e;
                      })(c) ||
                      (function (e) {
                        var t =
                          null == e
                            ? null
                            : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"];
                        if (null != t) {
                          var r,
                            n,
                            i,
                            a,
                            o = [],
                            l = !0,
                            u = !1;
                          try {
                            ((i = (t = t.call(e)).next), !1);
                            for (
                              ;
                              !(l = (r = i.call(t)).done) && (o.push(r.value), 2 !== o.length);
                              l = !0
                            );
                          } catch (e) {
                            ((u = !0), (n = e));
                          } finally {
                            try {
                              if (!l && null != t.return && ((a = t.return()), Object(a) !== a))
                                return;
                            } finally {
                              if (u) throw n;
                            }
                          }
                          return o;
                        }
                      })(c) ||
                      (function (e) {
                        if (e) {
                          if ("string" == typeof e) return n(e, 2);
                          var t = {}.toString.call(e).slice(8, -1);
                          return (
                            "Object" === t && e.constructor && (t = e.constructor.name),
                            "Map" === t || "Set" === t
                              ? Array.from(e)
                              : "Arguments" === t ||
                                  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                                ? n(e, 2)
                                : void 0
                          );
                        }
                      })(c) ||
                      (function () {
                        throw TypeError(
                          "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                        );
                      })(),
                    f = s[0],
                    d = s[1];
                  a.has(f) || u.push(d);
                }
                return o(l, t, u);
              })(e, t, r);
  }
};
export default factory;
