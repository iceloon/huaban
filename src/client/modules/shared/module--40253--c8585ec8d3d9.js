// Webpack 40253
const factory = (e, t, n) => {
  n.d(t, { PT: () => p, VN: () => h, lZ: () => a, v6: () => o });
  var r = n(51909);
  let i = {};
  function o(e, t, n, r, i) {
    if (!n && !r && !i && !e) return s(t);
    let o = s(e);
    return (t && (o = u(o, t)), n && (o = u(o, n)), r && (o = u(o, r)), i && (o = u(o, i)), o);
  }
  function a(e) {
    if (0 === e.length) return i;
    if (1 === e.length) return s(e[0]);
    let t = s(e[0]);
    for (let n = 1; n < e.length; n += 1) t = u(t, e[n]);
    return t;
  }
  function s(e) {
    return c(e)
      ? { ...d(e, i) }
      : (function (e) {
          let t = { ...e };
          for (let e in t) {
            let n = t[e];
            l(e, n) && (t[e] = f(n));
          }
          return t;
        })(e);
  }
  function u(e, t) {
    return c(t)
      ? d(t, e)
      : (function (e, t) {
          if (!t) return e;
          for (let n in t) {
            let i = t[n];
            switch (n) {
              case "style":
                e[n] = (0, r.r)(e.style, i);
                break;
              case "className":
                e[n] = h(e.className, i);
                break;
              default:
                l(n, i)
                  ? (e[n] = (function (e, t) {
                      return t
                        ? e
                          ? (...n) => {
                              let r = n[0];
                              if (m(r)) {
                                p(r);
                                let i = t(...n);
                                return (r.baseUIHandlerPrevented || e?.(...n), i);
                              }
                              let i = t(...n);
                              return (e?.(...n), i);
                            }
                          : f(t)
                        : e;
                    })(e[n], i))
                  : (e[n] = i);
            }
          }
          return e;
        })(e, t);
  }
  function l(e, t) {
    let n = e.charCodeAt(0),
      r = e.charCodeAt(1),
      i = e.charCodeAt(2);
    return 111 === n && 110 === r && i >= 65 && i <= 90 && ("function" == typeof t || void 0 === t);
  }
  function c(e) {
    return "function" == typeof e;
  }
  function d(e, t) {
    return c(e) ? e(t) : (e ?? i);
  }
  function f(e) {
    return e
      ? (...t) => {
          let n = t[0];
          return (m(n) && p(n), e(...t));
        }
      : e;
  }
  function p(e) {
    return (
      (e.preventBaseUIHandler = () => {
        e.baseUIHandlerPrevented = !0;
      }),
      e
    );
  }
  function h(e, t) {
    return t ? (e ? t + " " + e : t) : e;
  }
  function m(e) {
    return null != e && "object" == typeof e && "nativeEvent" in e;
  }
};
export default factory;
