// Webpack 4103
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    createInitialRSCPayloadFromFallbackPrerender: function () {
      return o;
    },
    getNextFlightSegmentPath: function () {
      return i;
    },
    prepareFlightRouterStateForRequest: function () {
      return s;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(84536),
    l = r(29453);
  function o(e, t) {
    let r = (0, u.getRenderedPathname)(e),
      n = (0, u.getRenderedSearch)(e),
      a = (0, l.createHrefFromUrl)(new URL(location.href)),
      o = t.t,
      i = {
        c: a.split("/"),
        q: n,
        i: t.i,
        t: {
          t: (function e(t, r, n) {
            let a,
              l,
              o,
              i = t.s;
            if ("string" == typeof i) ((a = i), (l = (0, u.doesStaticSegmentAppearInURL)(i)));
            else {
              let e = (0, u.parseDynamicParamFromURLPart)(i.t, r, n);
              ((a = { n: i.n, t: i.t, k: (0, u.getCacheKeyForDynamicParam)(e), s: i.s }), (l = !0));
            }
            let s = l ? n + 1 : n,
              c = t.c;
            if (void 0 !== c) for (let [t, n] of ((o = new Map()), c)) o.set(t, e(n, r, s));
            let f = { s: a, d: t.d };
            return (void 0 !== t.h && (f.h = t.h), void 0 !== o && (f.c = o), f);
          })(
            o.t,
            r.split("/").filter((e) => "" !== e),
            0,
          ),
          h: o.h,
        },
        m: t.m,
        G: t.G,
        S: t.S,
      };
    return (t.b && (i.b = t.b), i);
  }
  function i(e) {
    return e.slice(2);
  }
  function s(e, t) {
    return t
      ? encodeURIComponent(JSON.stringify(e))
      : encodeURIComponent(
          JSON.stringify(
            (function e(t) {
              let [r, n, a, u, l] = t,
                o = (function (e) {
                  if ("string" == typeof e) return e;
                  let [t, r, n] = e;
                  return [t, r, n, null];
                })(r),
                i = {};
              for (let [t, r] of Object.entries(n)) i[t] = e(r);
              let s = [o, i];
              return (u && ((s[2] = null), (s[3] = u)), void 0 !== l && (s[4] = l), s);
            })(e),
          ),
        );
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
