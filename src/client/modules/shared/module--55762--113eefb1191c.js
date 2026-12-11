// Webpack 55762
const factory = (e, t) => {
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    VALID_LOADERS: function () {
      return i;
    },
    imageConfigDefault: function () {
      return s;
    },
    prepareImageConfig: function () {
      return a;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let i = ["default", "imgix", "cloudinary", "akamai", "custom"],
    o = {},
    l = new WeakMap();
  function a(e, t) {
    let r = e ?? o,
      n = t ?? o,
      i = l.get(r);
    if (i) {
      let e = i.get(n);
      if (e) return e;
    }
    let a = e || t || s,
      u = [...a.deviceSizes].sort((e, t) => e - t),
      d = [...a.imageSizes],
      c = {
        deviceSizes: u,
        imageSizes: d,
        allSizes: [...u, ...d].sort((e, t) => e - t),
        qualities: void 0 === a.qualities ? void 0 : [...a.qualities].sort((e, t) => e - t),
        path: a.path,
        loader: a.loader,
        dangerouslyAllowSVG: a.dangerouslyAllowSVG,
        unoptimized: a.unoptimized,
        domains: a.domains,
        remotePatterns: a.remotePatterns,
        localPatterns: a.localPatterns,
        output: a.output,
      };
    return (i || ((i = new WeakMap()), l.set(r, i)), i.set(n, c), c);
  }
  let s = {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    path: "/_next/image",
    loader: "default",
    loaderFile: "",
    domains: [],
    disableStaticImages: !1,
    minimumCacheTTL: 14400,
    formats: ["image/webp"],
    maximumDiskCacheSize: void 0,
    maximumRedirects: 3,
    maximumResponseBody: 5e7,
    dangerouslyAllowLocalIP: !1,
    dangerouslyAllowSVG: !1,
    contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
    contentDispositionType: "attachment",
    localPatterns: void 0,
    remotePatterns: [],
    qualities: [75],
    unoptimized: !1,
    customCacheHandler: !1,
  };
};
export default factory;
