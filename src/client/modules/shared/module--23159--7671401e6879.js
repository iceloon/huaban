// Webpack 23159
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    getRedirectError: function () {
      return i;
    },
    getRedirectStatusCodeFromError: function () {
      return p;
    },
    getRedirectTypeFromError: function () {
      return d;
    },
    getURLFromRedirectError: function () {
      return f;
    },
    permanentRedirect: function () {
      return c;
    },
    redirect: function () {
      return s;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(99786),
    l = r(57080),
    o = r(72051);
  function i(e, t, r = u.RedirectStatusCode.TemporaryRedirect) {
    let n = Error(l.REDIRECT_ERROR_CODE);
    return ((n.digest = `${l.REDIRECT_ERROR_CODE};${t};${e};${r};`), n);
  }
  function s(e, t) {
    throw i(
      e,
      (t ??= o.actionAsyncStorage?.getStore()?.isAction ? "push" : "replace"),
      u.RedirectStatusCode.TemporaryRedirect,
    );
  }
  function c(e, t = "replace") {
    throw i(e, t, u.RedirectStatusCode.PermanentRedirect);
  }
  function f(e) {
    return (0, l.isRedirectError)(e) ? e.digest.split(";").slice(2, -2).join(";") : null;
  }
  function d(e) {
    if (!(0, l.isRedirectError)(e)) throw Error("Not a redirect error");
    return e.digest.split(";", 2)[1];
  }
  function p(e) {
    if (!(0, l.isRedirectError)(e)) throw Error("Not a redirect error");
    return Number(e.digest.split(";").at(-2));
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
