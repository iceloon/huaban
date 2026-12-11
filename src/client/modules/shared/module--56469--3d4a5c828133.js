// Webpack 56469
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    INTERCEPTION_ROUTE_MARKERS: function () {
      return l;
    },
    extractInterceptionRouteInformation: function () {
      return d;
    },
    findMissingCanonicalInterceptionRoutes: function () {
      return p;
    },
    isInterceptionRouteAppPath: function () {
      return f;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(89226),
    l = ["(..)(..)", "(.)", "(..)", "(...)"];
  function o(e) {
    let t = e.split("/").filter(Boolean),
      r = t.at(-1),
      n = void 0 !== r && r.startsWith("[[...") && r.endsWith("]]"),
      a = void 0 !== r && r.startsWith("[...") && r.endsWith("]"),
      u = n || a,
      l = u ? t.slice(0, -1) : t;
    return {
      prefix: l.map((e) => (e.startsWith("[") && e.endsWith("]") ? null : e)),
      minLength: l.length + (a && !n ? 1 : 0),
      unbounded: u,
    };
  }
  function i(e, t) {
    return e.unbounded ? t >= e.minLength : t === e.minLength;
  }
  function s(e, t) {
    return e.prefix.every((e, r) => {
      if (null === e) return !0;
      let n = t.prefix[r];
      return null != n && e === n;
    });
  }
  function c(e, t, r) {
    return i(e, r) && i(t, r) && s(e, t);
  }
  function f(e) {
    return void 0 !== e.split("/").find((e) => l.find((t) => e.startsWith(t)));
  }
  function d(e) {
    let t, r, n;
    for (let a of e.split("/"))
      if ((r = l.find((e) => a.startsWith(e)))) {
        [t, n] = e.split(r, 2);
        break;
      }
    if (!t || !r || !n)
      throw Error(
        `Invalid interception route: ${e}. Must be in the format /<intercepting route>/(..|...|..)(..)/<intercepted route>`,
      );
    switch (((t = (0, u.normalizeAppPath)(t)), r)) {
      case "(.)":
        n = "/" === t ? `/${n}` : t + "/" + n;
        break;
      case "(..)":
        if ("/" === t)
          throw Error(
            `Invalid interception route: ${e}. Cannot use (..) marker at the root level, use (.) instead.`,
          );
        n = t.split("/").slice(0, -1).concat(n).join("/");
        break;
      case "(...)":
        n = "/" + n;
        break;
      case "(..)(..)":
        let a = t.split("/");
        if (a.length <= 2)
          throw Error(
            `Invalid interception route: ${e}. Cannot use (..)(..) marker at the root level or one level up.`,
          );
        n = a.slice(0, -2).concat(n).join("/");
        break;
      default:
        throw Error("Invariant: unexpected marker");
    }
    return { interceptingRoute: t, interceptedRoute: n };
  }
  function p(e) {
    let t = Object.keys(e)
      .filter((e) => !f(e))
      .map(o);
    return Object.keys(e)
      .filter(f)
      .map((e) => ({ interceptionRoute: e, canonicalRoute: d(e).interceptedRoute }))
      .filter(
        ({ canonicalRoute: e }) =>
          !(function (e, t) {
            let r = o(e);
            if (!r.unbounded) return t.some((e) => c(e, r, r.minLength));
            let n = 1 / 0;
            for (let e of t)
              e.unbounded && s(e, r) && (n = Math.min(n, Math.max(r.minLength, e.minLength)));
            if (1 / 0 === n) return !1;
            for (let e = r.minLength; e < n; e++) if (!t.some((t) => c(t, r, e))) return !1;
            return !0;
          })(e, t),
      )
      .sort((e, t) => e.interceptionRoute.localeCompare(t.interceptionRoute));
  }
};
export default factory;
