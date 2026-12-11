// Webpack 61840
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    ActionDidNotRevalidate: function () {
      return a;
    },
    ActionDidRevalidateDynamicOnly: function () {
      return l;
    },
    ActionDidRevalidateStaticAndDynamic: function () {
      return u;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let a = 0,
    u = 1,
    l = 2;
};
export default factory;
