// Webpack 57080
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    REDIRECT_ERROR_CODE: function () {
      return l;
    },
    isRedirectError: function () {
      return o;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(99786),
    l = "NEXT_REDIRECT";
  function o(e) {
    if ("object" != typeof e || null === e || !("digest" in e) || "string" != typeof e.digest)
      return !1;
    let t = e.digest.split(";"),
      [r, n] = t,
      a = t.slice(2, -2).join(";"),
      o = Number(t.at(-2));
    return (
      r === l &&
      ("replace" === n || "push" === n) &&
      "string" == typeof a &&
      !isNaN(o) &&
      o in u.RedirectStatusCode
    );
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
