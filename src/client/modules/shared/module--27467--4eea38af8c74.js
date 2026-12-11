// Webpack 27467
const factory = (e, t, r) => {
  "use strict";
  function n(e, t) {
    return (
      (!!(Array.isArray(e) && Array.isArray(t)) && 0 === e.length && 0 === t.length) || e === t
    );
  }
  function i(e, t) {
    if (e.length === t.length) {
      for (var r = 0; r < e.length; r++) if (e[r] !== t[r]) return !1;
      return !0;
    }
    return !1;
  }
  r.d(t, { O: () => n, W: () => i });
};
export default factory;
