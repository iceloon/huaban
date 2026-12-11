// Webpack 89908
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { t: () => i });
  var r = Object.defineProperty,
    i = (e, t) => {
      let n = {};
      for (var i in e) r(n, i, { get: e[i], enumerable: !0 });
      return (t || r(n, Symbol.toStringTag, { value: "Module" }), n);
    };
};
export default factory;
