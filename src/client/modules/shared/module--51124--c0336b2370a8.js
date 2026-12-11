// Webpack 51124
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { CU: () => s, Lx: () => l, c5: () => u, u3: () => c });
  var n = r(11785),
    i = r(99050),
    a = (0, n.Z0)({
      name: "legend",
      initialState: {
        settings: {
          layout: "horizontal",
          align: "center",
          verticalAlign: "bottom",
          itemSorter: "value",
          position: void 0,
          offset: 0,
        },
        size: { width: 0, height: 0 },
        payload: [],
      },
      reducers: {
        setLegendSize(e, t) {
          ((e.size.width = t.payload.width), (e.size.height = t.payload.height));
        },
        setLegendSettings(e, t) {
          ((e.settings.align = t.payload.align),
            (e.settings.layout = t.payload.layout),
            (e.settings.verticalAlign = t.payload.verticalAlign),
            (e.settings.itemSorter = t.payload.itemSorter),
            (e.settings.position = t.payload.position),
            (e.settings.offset = t.payload.offset));
        },
        addLegendPayload: {
          reducer(e, t) {
            e.payload.push((0, i.h4)(t.payload));
          },
          prepare: (0, n.aA)(),
        },
        replaceLegendPayload: {
          reducer(e, t) {
            var r = t.payload,
              n = r.prev,
              a = r.next,
              o = (0, i.ss)(e).payload.indexOf((0, i.h4)(n));
            o > -1 && (e.payload[o] = (0, i.h4)(a));
          },
          prepare: (0, n.aA)(),
        },
        removeLegendPayload: {
          reducer(e, t) {
            var r = (0, i.ss)(e).payload.indexOf((0, i.h4)(t.payload));
            r > -1 && e.payload.splice(r, 1);
          },
          prepare: (0, n.aA)(),
        },
      },
    }),
    o = a.actions,
    l = (o.setLegendSize, o.setLegendSettings, o.addLegendPayload),
    u = o.replaceLegendPayload,
    c = o.removeLegendPayload,
    s = a.reducer;
};
export default factory;
