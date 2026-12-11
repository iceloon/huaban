// Webpack 94062
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    initializeRouterTransitionModules: function () {
      return l;
    },
    startRouterTransition: function () {
      return o;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  (r(78237), r(62496));
  let u = [];
  function l(e) {
    u = e.filter((e) => null != e);
  }
  function o(e, t, r, n) {
    for (let r of u)
      try {
        let n;
        ((n = r), n.onRouterTransitionStart?.(e, t, null));
      } catch (e) {
        console.error("An instrumentation-client router transition hook failed", e);
      }
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
