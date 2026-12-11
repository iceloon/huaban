// Webpack 15727
const factory = (e, t, n) => {
  "use strict";
  n.d(t, {
    BV: () => l,
    EI: () => c,
    IR: () => a,
    R_: () => u,
    Tf: () => h,
    bH: () => d,
    mp: () => o,
    zd: () => i,
    zm: () => s,
  });
  var r = n(58347);
  let i = {
      isLocked: !1,
      wheelBehavior: "pan",
      panSpeed: 1,
      zoomSpeed: 1,
      zoomSteps: [0.05, 0.1, 0.25, 0.5, 1, 2, 4, 8],
    },
    o = { duration: 0, easing: r.Z.easeInOutCubic },
    s = { CAMERA_MOVE: -10 },
    a = 1e3 / 60,
    l = ["top", "right", "bottom", "left"],
    d = 0,
    c = 2,
    u = 1,
    h = 5;
};
export default factory;
