// Webpack 76592
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { B: () => a, W: () => i });
  var n = r(26028);
  function i(e, t) {
    var r, i;
    return null !=
      (r =
        null == (i = e.graphicalItems.cartesianItems.find((e) => e.id === t)) ? void 0 : i.xAxisId)
      ? r
      : n.W3;
  }
  function a(e, t) {
    var r, i;
    return null !=
      (r =
        null == (i = e.graphicalItems.cartesianItems.find((e) => e.id === t)) ? void 0 : i.yAxisId)
      ? r
      : n.W3;
  }
};
export default factory;
