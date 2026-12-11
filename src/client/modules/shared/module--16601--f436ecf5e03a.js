// Webpack 16601
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "notFound", {
      enumerable: !0,
      get: function () {
        return u;
      },
    }));
  let n = r(87016),
    a = `${n.HTTP_ERROR_FALLBACK_ERROR_CODE};404`;
  function u() {
    let e = Error(a);
    throw ((e.digest = a), e);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
