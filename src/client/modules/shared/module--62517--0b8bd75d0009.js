// Webpack 62517
const factory = (e, t, r) => {
  "use strict";
  function n(e) {
    return "object" == typeof e && "length" in e ? e : Array.from(e);
  }
  (r.d(t, { A: () => n }), Array.prototype.slice);
};
export default factory;
