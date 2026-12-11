// Webpack 59190
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { R: () => i });
  var n = r(65372),
    i = (e) => {
      var t = (0, n.fz)(e);
      return "horizontal" === t
        ? "xAxis"
        : "vertical" === t
          ? "yAxis"
          : "centric" === t
            ? "angleAxis"
            : "radiusAxis";
    };
};
export default factory;
