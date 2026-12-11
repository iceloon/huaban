// Webpack 28720
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    createPrefetchURL: function () {
      return i;
    },
    isExternalURL: function () {
      return o;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(98080),
    l = r(70127);
  function o(e) {
    return e.origin !== window.location.origin;
  }
  function i(e) {
    let t;
    if ((0, u.isBot)(window.navigator.userAgent)) return null;
    try {
      t = new URL((0, l.addBasePath)(e), window.location.href);
    } catch (t) {
      throw Error(`Cannot prefetch '${e}' because it cannot be converted to a URL.`);
    }
    return o(t) ? null : t;
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
