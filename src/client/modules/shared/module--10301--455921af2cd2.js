// Webpack 10301
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { LV: () => c, M: () => u, hq: () => l });
  var n = r(11785),
    i = r(99050),
    a = (0, n.Z0)({
      name: "chartData",
      initialState: { chartData: void 0, computedData: void 0, dataStartIndex: 0, dataEndIndex: 0 },
      reducers: {
        setChartData(e, t) {
          if (((e.chartData = (0, i.h4)(t.payload)), null == t.payload)) {
            ((e.dataStartIndex = 0), (e.dataEndIndex = 0));
            return;
          }
          t.payload.length > 0 &&
            e.dataEndIndex !== t.payload.length - 1 &&
            (e.dataEndIndex = t.payload.length - 1);
        },
        setComputedData(e, t) {
          e.computedData = t.payload;
        },
        setDataStartEndIndexes(e, t) {
          var r = t.payload,
            n = r.startIndex,
            i = r.endIndex;
          (null != n && (e.dataStartIndex = n), null != i && (e.dataEndIndex = i));
        },
      },
    }),
    o = a.actions,
    l = o.setChartData,
    u = o.setDataStartEndIndexes;
  o.setComputedData;
  var c = a.reducer;
};
export default factory;
