// Webpack 38149
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "handleISRError", {
      enumerable: !0,
      get: function () {
        return a;
      },
    }));
  let n = r(72051);
  function a({ error: e }) {
    if (!n.workUnitAsyncStorage) return;
    let t = n.workUnitAsyncStorage.getStore();
    switch (t?.type) {
      case "prerender":
      case "prerender-client":
      case "prerender-legacy":
        throw (e && console.error(e), e);
      case "request":
      case "prerender-runtime":
      case "validation-client":
      case "cache":
      case "private-cache":
      case "unstable-cache":
      case "build-time-generator":
      case void 0:
        return;
    }
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
