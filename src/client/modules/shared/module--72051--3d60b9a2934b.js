// Webpack 72051
const factory = (e, t) => {
  "use strict";
  let r, n, a;
  Object.defineProperty(t, "__esModule", { value: !0 });
  var u = {
    actionAsyncStorage: function () {
      return r;
    },
    workAsyncStorage: function () {
      return n;
    },
    workUnitAsyncStorage: function () {
      return a;
    },
  };
  for (var l in u) Object.defineProperty(t, l, { enumerable: !0, get: u[l] });
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
