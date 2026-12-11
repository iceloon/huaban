// Webpack 78437
const factory = (e, t, r) => {
  "use strict";
  function n(e) {
    return null == e
      ? void 0 === e
        ? "[object Undefined]"
        : "[object Null]"
      : Object.prototype.toString.call(e);
  }
  r.d(t, { b: () => n });
};
export default factory;
