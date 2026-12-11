// Webpack 4542
const factory = (e, t) => {
  "use strict";
  function r() {
    let e,
      t,
      r = new Promise((r, n) => {
        ((e = r), (t = n));
      });
    return { resolve: e, reject: t, promise: r };
  }
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "createPromiseWithResolvers", {
      enumerable: !0,
      get: function () {
        return r;
      },
    }));
};
export default factory;
