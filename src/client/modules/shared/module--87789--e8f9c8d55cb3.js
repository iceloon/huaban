// Webpack 87789
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { P: () => i });
  let n =
    ("object" == typeof globalThis && globalThis) ||
    ("object" == typeof window && window) ||
    ("object" == typeof self && self) ||
    ("object" == typeof global && global) ||
    (function () {
      return this;
    })();
  function i(e) {
    return void 0 !== n.Buffer && n.Buffer.isBuffer(e);
  }
};
export default factory;
