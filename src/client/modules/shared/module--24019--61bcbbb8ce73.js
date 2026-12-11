// Webpack 24019
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { J: () => i, w: () => n });
  let s = new Set(["$$typeof", "nodeType", "then"]),
    i = (e, t) =>
      e === Symbol.toStringTag
        ? t
        : "symbol" == typeof e
          ? void 0
          : "toJSON" === e
            ? () => t
            : !!s.has(e) && void 0;
  var n = class {
    getOwnPropertyDescriptor(e, t) {
      let r = this.get(e, t);
      if (void 0 !== r) return { value: r, writable: !1, enumerable: !0, configurable: !1 };
    }
    set() {
      return !1;
    }
    setPrototypeOf() {
      return !1;
    }
    defineProperty() {
      return !1;
    }
    deleteProperty() {
      return !1;
    }
    preventExtensions() {
      return !1;
    }
  };
};
export default factory;
