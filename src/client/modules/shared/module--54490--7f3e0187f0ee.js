// Webpack 54490
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Vi: () => c, ZF: () => u, g5: () => l, iZ: () => s });
  var n = r(11785),
    i = r(99050),
    a = (0, n.Z0)({
      name: "graphicalItems",
      initialState: { cartesianItems: [], polarItems: [] },
      reducers: {
        addCartesianGraphicalItem: {
          reducer(e, t) {
            e.cartesianItems.push((0, i.h4)(t.payload));
          },
          prepare: (0, n.aA)(),
        },
        replaceCartesianGraphicalItem: {
          reducer(e, t) {
            var r = t.payload,
              n = r.prev,
              a = r.next,
              o = (0, i.ss)(e).cartesianItems.indexOf((0, i.h4)(n));
            o > -1 && (e.cartesianItems[o] = (0, i.h4)(a));
          },
          prepare: (0, n.aA)(),
        },
        removeCartesianGraphicalItem: {
          reducer(e, t) {
            var r = (0, i.ss)(e).cartesianItems.indexOf((0, i.h4)(t.payload));
            r > -1 && e.cartesianItems.splice(r, 1);
          },
          prepare: (0, n.aA)(),
        },
        addPolarGraphicalItem: {
          reducer(e, t) {
            e.polarItems.push((0, i.h4)(t.payload));
          },
          prepare: (0, n.aA)(),
        },
        removePolarGraphicalItem: {
          reducer(e, t) {
            var r = (0, i.ss)(e).polarItems.indexOf((0, i.h4)(t.payload));
            r > -1 && e.polarItems.splice(r, 1);
          },
          prepare: (0, n.aA)(),
        },
        replacePolarGraphicalItem: {
          reducer(e, t) {
            var r = t.payload,
              n = r.prev,
              a = r.next,
              o = (0, i.ss)(e).polarItems.indexOf((0, i.h4)(n));
            o > -1 && (e.polarItems[o] = (0, i.h4)(a));
          },
          prepare: (0, n.aA)(),
        },
      },
    }),
    o = a.actions,
    l = o.addCartesianGraphicalItem,
    u = o.replaceCartesianGraphicalItem,
    c = o.removeCartesianGraphicalItem;
  (o.addPolarGraphicalItem, o.removePolarGraphicalItem, o.replacePolarGraphicalItem);
  var s = a.reducer;
};
export default factory;
