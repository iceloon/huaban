// Webpack 48746
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { s: () => a });
  var n = r(53177),
    i = r(92191),
    a = (e, t, r) => {
      if (null != e) {
        var a = e.scale,
          o = e.type;
        if ("auto" === a)
          return "category" === o &&
            r &&
            (r.indexOf("LineChart") >= 0 ||
              r.indexOf("AreaChart") >= 0 ||
              (r.indexOf("ComposedChart") >= 0 && !t))
            ? "point"
            : "category" === o
              ? "band"
              : "linear";
        if ("string" == typeof a) return "scale".concat((0, i.Zb)(a)) in n ? a : "point";
      }
    };
};
export default factory;
