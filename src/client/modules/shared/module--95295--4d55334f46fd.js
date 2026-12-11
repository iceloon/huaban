// Webpack 95295
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { dl: () => u, lJ: () => l, uN: () => a });
  var n = r(11785),
    i = r(92191),
    a = (e, t) => {
      if (t && Array.isArray(e)) {
        var r = Number.parseInt(t, 10);
        if (!(0, i.M8)(r)) return e[r];
      }
    },
    o = (0, n.Z0)({
      name: "options",
      initialState: {
        chartName: "",
        tooltipPayloadSearcher: () => void 0,
        eventEmitter: void 0,
        defaultTooltipEventType: "axis",
      },
      reducers: {
        createEventEmitter: (e) => {
          null == e.eventEmitter && (e.eventEmitter = Symbol("rechartsEventEmitter"));
        },
      },
    }),
    l = o.reducer,
    u = o.actions.createEventEmitter;
};
export default factory;
