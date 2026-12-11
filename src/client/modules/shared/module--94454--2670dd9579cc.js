// Webpack 94454
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    UnrecognizedActionError: function () {
      return a;
    },
    unstable_isUnrecognizedActionError: function () {
      return u;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  class a extends Error {
    constructor(...e) {
      (super(...e), (this.name = "UnrecognizedActionError"));
    }
  }
  function u(e) {
    return !!(e && "object" == typeof e && e instanceof a);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
