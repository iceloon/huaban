// Webpack 77446
const factory = (e, t) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "createRenderSearchParamsFromClient", {
      enumerable: !0,
      get: function () {
        return n;
      },
    }));
  let r = new WeakMap();
  function n(e) {
    let t = r.get(e);
    if (t) return t;
    let n = Promise.resolve(e);
    return ((n.status = "fulfilled"), (n.value = e), r.set(e, n), n);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
