// Webpack 75707
const factory = (e, t, r) => {
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "default", {
      enumerable: !0,
      get: function () {
        return i;
      },
    }));
  let n = r(73623)._(r(68635));
  function i(e, t) {
    let r = {};
    "function" == typeof e && (r.loader = e);
    let i = { ...r, ...t };
    return (0, n.default)({ ...i, modules: i.loadableGenerated?.modules });
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
