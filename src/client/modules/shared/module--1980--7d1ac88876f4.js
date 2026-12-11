// Webpack 1980
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    BailoutToCSRError: function () {
      return u;
    },
    isBailoutToCSRError: function () {
      return l;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let a = "BAILOUT_TO_CLIENT_SIDE_RENDERING";
  class u extends Error {
    constructor(e) {
      (super(`Bail out to client-side rendering: ${e}`), (this.reason = e), (this.digest = a));
    }
  }
  function l(e) {
    return "object" == typeof e && null !== e && "digest" in e && e.digest === a;
  }
};
export default factory;
