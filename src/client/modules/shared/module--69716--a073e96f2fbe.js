// Webpack 69716
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { I: () => i });
  var s = Object.defineProperty,
    i = (e, t) => {
      let r = {};
      for (var i in e) s(r, i, { get: e[i], enumerable: !0 });
      return (t || s(r, Symbol.toStringTag, { value: "Module" }), r);
    };
};
export default factory;
