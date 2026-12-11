// Webpack 46342
const factory = (e, t, r) => {
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "useImageConfig", {
      enumerable: !0,
      get: function () {
        return a;
      },
    }));
  let n = r(12115),
    i = r(55762),
    o = r(17150),
    l = {
      deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
      imageSizes: [32, 48, 64, 96, 128, 256, 384],
      qualities: [75],
      path: "/_next/image",
      loader: "default",
      dangerouslyAllowSVG: !1,
      unoptimized: !1,
    };
  function a() {
    let e = (0, n.useContext)(o.ImageConfigContext);
    return (0, i.prepareImageConfig)(l, e);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
