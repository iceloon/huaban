// Webpack 38509
const factory = (e, t, r) => {
  let n = r(66388),
    i = r(55762),
    o = r(95413),
    l = Reflect.get(n._(r(36095)), "default"),
    a = (0, i.prepareImageConfig)({
      deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
      imageSizes: [32, 48, 64, 96, 128, 256, 384],
      qualities: [75],
      path: "/_next/image",
      loader: "default",
      dangerouslyAllowSVG: !1,
      unoptimized: !1,
    });
};
export default factory;
