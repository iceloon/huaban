// Webpack 22377
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { B_: () => a, JK: () => o, Vp: () => c, gX: () => l, hF: () => u });
  var n = (0, r(11785).Z0)({
      name: "chartLayout",
      initialState: {
        layoutType: "horizontal",
        width: 0,
        height: 0,
        margin: { top: 5, right: 5, bottom: 5, left: 5 },
        scale: 1,
      },
      reducers: {
        setLayout(e, t) {
          e.layoutType = t.payload;
        },
        setChartSize(e, t) {
          ((e.width = t.payload.width), (e.height = t.payload.height));
        },
        setMargin(e, t) {
          var r, n, i, a;
          ((e.margin.top = null != (r = t.payload.top) ? r : 0),
            (e.margin.right = null != (n = t.payload.right) ? n : 0),
            (e.margin.bottom = null != (i = t.payload.bottom) ? i : 0),
            (e.margin.left = null != (a = t.payload.left) ? a : 0));
        },
        setScale(e, t) {
          e.scale = t.payload;
        },
      },
    }),
    i = n.actions,
    a = i.setMargin,
    o = i.setLayout,
    l = i.setChartSize,
    u = i.setScale,
    c = n.reducer;
};
export default factory;
