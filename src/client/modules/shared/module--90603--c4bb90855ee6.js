// Webpack 90603
const factory = (e, t) => {
  "use strict";
  function r(e) {
    return 47 === e.charCodeAt(e.length - 1) && e.length > 1 ? e.slice(0, -1) : e;
  }
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "removeTrailingSlash", {
      enumerable: !0,
      get: function () {
        return r;
      },
    }));
};
export default factory;
