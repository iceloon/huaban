// Webpack 12590
const factory = (e, t) => {
  function r({
    widthInt: e,
    heightInt: t,
    blurWidth: n,
    blurHeight: i,
    blurDataURL: o,
    objectFit: l,
  }) {
    let a = n ? 40 * n : e,
      s = i ? 40 * i : t,
      u = a && s ? `viewBox='0 0 ${a} ${s}'` : "";
    return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${u}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${u ? "none" : "contain" === l ? "xMidYMid" : "cover" === l ? "xMidYMid slice" : "none"}' style='filter: url(%23b);' href='${o}'/%3E%3C/svg%3E`;
  }
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "getImageBlurSvg", {
      enumerable: !0,
      get: function () {
        return r;
      },
    }));
};
export default factory;
