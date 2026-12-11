// Webpack 49930 · LegacyCanvasPage: previous canvas entry
const factory = (e, s, r) => {
  "use strict";
  r.d(s, { LegacyCanvasPage: () => a });
  var t = r(95155);
  let n = (0, r(37206).default)(
    () =>
      Promise.all([
        r.e(5450),
        r.e(6393),
        r.e(277),
        r.e(3051),
        r.e(3862),
        r.e(5004),
        r.e(8409),
        r.e(5119),
        r.e(7547),
        r.e(8263),
        r.e(2555),
        r.e(3735),
        r.e(3268),
        r.e(2806),
        r.e(4143),
        r.e(4734),
        r.e(7484),
        r.e(9438),
        r.e(9540),
        r.e(4127),
      ])
        .then(r.bind(r, 49540))
        .then((e) => e.AiCanvas),
    {
      loadableGenerated: { webpack: () => [49540] },
      ssr: !1,
      loading: () =>
        (0, t.jsx)("main", {
          className:
            "flex min-h-screen items-center justify-center bg-muted text-sm text-muted-foreground",
          children: "正在准备无限画布…",
        }),
    },
  );
  function a() {
    return (0, t.jsx)(n, { engine: "tldraw" });
  }
};
export default factory;
