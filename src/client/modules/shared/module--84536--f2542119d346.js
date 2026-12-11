// Webpack 84536
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    canonicalizeURLPart: function () {
      return y;
    },
    doesStaticSegmentAppearInURL: function () {
      return _;
    },
    getCacheKeyForDynamicParam: function () {
      return v;
    },
    getParamValueFromCacheKey: function () {
      return b;
    },
    getPathnameFromRequestURL: function () {
      return h;
    },
    getRenderedPathname: function () {
      return p;
    },
    getRenderedSearch: function () {
      return d;
    },
    normalizeRenderedSearch: function () {
      return f;
    },
    parseDynamicParamFromURLPart: function () {
      return g;
    },
    urlSearchParamsToParsedUrlQuery: function () {
      return P;
    },
    urlToUrlWithoutFlightMarker: function () {
      return m;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(78237),
    l = r(63534),
    o = r(15563),
    i = r(48512);
  r(50020);
  let s = r(95888),
    c = r(31393);
  function f(e) {
    let t = P(new URLSearchParams(e));
    return (0, c.getRenderedSearch)(t);
  }
  function d(e) {
    let t = e.headers.get(o.NEXT_REWRITTEN_QUERY_HEADER);
    return null !== t ? f(t) : f(m(new URL(e.url)).search);
  }
  function p(e) {
    let t = e.headers.get(o.NEXT_REWRITTEN_PATH_HEADER);
    if (null !== t) return t;
    let r = m(new URL(e.url)).pathname;
    return (0, i.hasBasePath)(r) ? (0, s.removeBasePath)(r) : r;
  }
  function h(e) {
    let t = e.pathname;
    return (0, i.hasBasePath)(t) ? (0, s.removeBasePath)(t) : t;
  }
  function y(e) {
    try {
      return encodeURIComponent(decodeURIComponent(e));
    } catch {
      return e;
    }
  }
  function g(e, t, r) {
    switch (e) {
      case "c":
        return r < t.length ? t.slice(r).map((e) => y(e)) : [];
      case "ci(..)(..)":
      case "ci(.)":
      case "ci(..)":
      case "ci(...)": {
        let n = e.length - 2;
        return r < t.length ? t.slice(r).map((e, t) => (0 === t ? y(e.slice(n)) : y(e))) : [];
      }
      case "oc":
        return r < t.length ? t.slice(r).map((e) => y(e)) : null;
      case "d":
        if (r >= t.length) return "";
        return y(t[r]);
      case "di(..)(..)":
      case "di(.)":
      case "di(..)":
      case "di(...)": {
        let n = e.length - 2;
        if (r >= t.length) return "";
        return y(t[r].slice(n));
      }
      default:
        return "";
    }
  }
  function _(e) {
    return (
      !(
        e === l.ROOT_SEGMENT_REQUEST_KEY ||
        e === u.PAGE_SEGMENT_KEY ||
        ("(" === e[0] && e.endsWith(")"))
      ) &&
      e !== u.DEFAULT_SEGMENT_KEY &&
      "/_not-found" !== e
    );
  }
  function v(e) {
    return "string" == typeof e ? e : null === e ? "" : e.join("/");
  }
  function m(e) {
    let t = new URL(e);
    return (t.searchParams.delete(o.NEXT_RSC_UNION_QUERY), t);
  }
  function b(e, t) {
    return "c" === t || "oc" === t ? e.split("/") : e;
  }
  function P(e) {
    let t = {};
    for (let [r, n] of e.entries())
      void 0 === t[r] ? (t[r] = n) : Array.isArray(t[r]) ? t[r].push(n) : (t[r] = [t[r], n]);
    return t;
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
