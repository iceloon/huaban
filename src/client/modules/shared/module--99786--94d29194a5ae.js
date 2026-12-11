// Webpack 99786
const factory = (e, t) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "RedirectStatusCode", {
      enumerable: !0,
      get: function () {
        return n;
      },
    }));
  var r,
    n =
      (((r = {})[(r.SeeOther = 303)] = "SeeOther"),
      (r[(r.TemporaryRedirect = 307)] = "TemporaryRedirect"),
      (r[(r.PermanentRedirect = 308)] = "PermanentRedirect"),
      r);
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
