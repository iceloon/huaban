// Webpack 89226
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    compareAppPaths: function () {
      return i;
    },
    normalizeAppPath: function () {
      return o;
    },
    normalizeRscURL: function () {
      return f;
    },
    selectAppPageEntry: function () {
      return c;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(21315),
    l = r(78237);
  function o(e) {
    return (0, u.ensureLeadingSlash)(
      e
        .split("/")
        .reduce(
          (e, t, r, n) =>
            !t ||
            (0, l.isGroupSegment)(t) ||
            "@" === t[0] ||
            (("page" === t || "route" === t) && r === n.length - 1)
              ? e
              : `${e}/${t}`,
          "",
        ),
    );
  }
  function i(e, t) {
    let r = e.includes("/@"),
      n = t.includes("/@");
    return r && !n ? -1 : !r && n ? 1 : e.localeCompare(t);
  }
  function s(e) {
    return o(e).replace(/%5F/g, "_");
  }
  function c(e, t, r = s) {
    let n;
    for (let a of t) r(a) === e && (void 0 === n || 0 > i(n, a)) && (n = a);
    if (void 0 === n) throw Error(`Invariant: no direct app page entry found for ${e}`);
    return n;
  }
  function f(e) {
    return e.replace(/\.rsc($|\?)/, "$1");
  }
};
export default factory;
