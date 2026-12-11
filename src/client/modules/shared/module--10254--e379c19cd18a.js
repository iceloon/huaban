// Webpack 10254
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Sr: () => u, ut: () => c, y0: () => l });
  var n = r(11785),
    i = r(99050),
    a = (0, n.Z0)({
      name: "renderedTicks",
      initialState: { xAxis: {}, yAxis: {} },
      reducers: {
        setRenderedTicks: (e, t) => {
          var r = t.payload,
            n = r.axisType,
            a = r.axisId,
            o = r.ticks;
          e[n][a] = (0, i.h4)(o);
        },
        removeRenderedTicks: (e, t) => {
          var r = t.payload,
            n = r.axisType,
            i = r.axisId;
          delete e[n][i];
        },
      },
    }),
    o = a.actions,
    l = o.setRenderedTicks,
    u = o.removeRenderedTicks,
    c = a.reducer;
};
export default factory;
