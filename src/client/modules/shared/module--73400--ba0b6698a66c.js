// Webpack 73400
const factory = (e, t, r) => {
  "use strict";
  function n(e, t, r) {
    return Array.isArray(e) && e && t + r !== 0 ? e.slice(t, r + 1) : e;
  }
  r.d(t, { v: () => n });
};
export default factory;
