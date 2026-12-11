// Webpack 10208
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    ReadonlyURLSearchParams: function () {
      return u.ReadonlyURLSearchParams;
    },
    RedirectType: function () {
      return d;
    },
    forbidden: function () {
      return i.forbidden;
    },
    notFound: function () {
      return o.notFound;
    },
    permanentRedirect: function () {
      return l.permanentRedirect;
    },
    redirect: function () {
      return l.redirect;
    },
    unauthorized: function () {
      return s.unauthorized;
    },
    unstable_isUnrecognizedActionError: function () {
      return f;
    },
    unstable_rethrow: function () {
      return c.unstable_rethrow;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(99297),
    l = r(23159),
    o = r(16601),
    i = r(84344),
    s = r(3005),
    c = r(50587);
  function f() {
    throw Error("`unstable_isUnrecognizedActionError` can only be used on the client.");
  }
  let d = { push: "push", replace: "replace" };
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
