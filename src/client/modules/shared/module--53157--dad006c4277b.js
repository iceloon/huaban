// Webpack 53157
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Pu: () => f });
  var n = r(89933);
  class i {
    constructor(e) {
      var t, r, n;
      ((t = "cache"),
        (r = new Map()),
        (t =
          "symbol" ==
          typeof (n = (function (e, t) {
            if ("object" != typeof e || !e) return e;
            var r = e[Symbol.toPrimitive];
            if (void 0 !== r) {
              var n = r.call(e, t || "default");
              if ("object" != typeof n) return n;
              throw TypeError("@@toPrimitive must return a primitive value.");
            }
            return ("string" === t ? String : Number)(e);
          })(t, "string"))
            ? n
            : n + "") in this
          ? Object.defineProperty(this, t, {
              value: r,
              enumerable: !0,
              configurable: !0,
              writable: !0,
            })
          : (this[t] = r),
        (this.maxSize = e));
    }
    get(e) {
      var t = this.cache.get(e);
      return (void 0 !== t && (this.cache.delete(e), this.cache.set(e, t)), t);
    }
    set(e, t) {
      if (this.cache.has(e)) this.cache.delete(e);
      else if (this.cache.size >= this.maxSize) {
        var r = this.cache.keys().next().value;
        null != r && this.cache.delete(r);
      }
      this.cache.set(e, t);
    }
    clear() {
      this.cache.clear();
    }
    size() {
      return this.cache.size;
    }
  }
  function a(e, t) {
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
  var o = (function (e) {
      for (var t = 1; t < arguments.length; t++) {
        var r = null != arguments[t] ? arguments[t] : {};
        t % 2
          ? a(Object(r), !0).forEach(function (t) {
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
            : a(Object(r)).forEach(function (t) {
                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
              });
      }
      return e;
    })({}, { cacheSize: 2e3, enableCache: !0 }),
    l = new i(o.cacheSize),
    u = {
      position: "absolute",
      top: "-20000px",
      left: 0,
      padding: 0,
      margin: 0,
      border: "none",
      whiteSpace: "pre",
    },
    c = "recharts_measurement_span",
    s = (e, t) => {
      try {
        var r = document.getElementById(c);
        (r ||
          ((r = document.createElement("span")).setAttribute("id", c),
          r.setAttribute("aria-hidden", "true"),
          document.body.appendChild(r)),
          Object.assign(r.style, u, t),
          (r.textContent = "".concat(e)));
        var n = r.getBoundingClientRect();
        return { width: n.width, height: n.height };
      } catch (e) {
        return { width: 0, height: 0 };
      }
    },
    f = function (e) {
      var t,
        r,
        i,
        a,
        u,
        c,
        f = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      if (null == e || n.m.isSsr) return { width: 0, height: 0 };
      if (!o.enableCache) return s(e, f);
      var d =
          ((t = f.fontSize || ""),
          (r = f.fontFamily || ""),
          (i = f.fontWeight || ""),
          (a = f.fontStyle || ""),
          (u = f.letterSpacing || ""),
          (c = f.textTransform || ""),
          ""
            .concat(e, "|")
            .concat(t, "|")
            .concat(r, "|")
            .concat(i, "|")
            .concat(a, "|")
            .concat(u, "|")
            .concat(c)),
        h = l.get(d);
      if (h) return h;
      var p = s(e, f);
      return (l.set(d, p), p);
    };
};
export default factory;
