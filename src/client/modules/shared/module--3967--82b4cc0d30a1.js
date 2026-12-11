// Webpack 3967
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    getObjectClassLabel: function () {
      return a;
    },
    isPlainObject: function () {
      return u;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  function a(e) {
    return Object.prototype.toString.call(e);
  }
  function u(e) {
    if ("[object Object]" !== a(e)) return !1;
    let t = Object.getPrototypeOf(e);
    return null === t || t.hasOwnProperty("isPrototypeOf");
  }
};
export default factory;
