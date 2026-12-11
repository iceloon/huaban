// Webpack 74624
const factory = (e, t, r) => {
  "use strict";
  r.d(t, {
    E1: () => m,
    En: () => x,
    Ix: () => u,
    ML: () => v,
    Nt: () => y,
    RD: () => d,
    UF: () => f,
    XB: () => s,
    Zp: () => c,
    jF: () => g,
    k_: () => a,
    o4: () => b,
    oP: () => h,
    xS: () => p,
  });
  var n = r(11785),
    i = r(99050),
    a = { active: !1, index: null, dataKey: void 0, graphicalItemId: void 0, coordinate: void 0 },
    o = (0, n.Z0)({
      name: "tooltip",
      initialState: {
        itemInteraction: { click: a, hover: a },
        axisInteraction: { click: a, hover: a },
        keyboardInteraction: a,
        syncInteraction: {
          active: !1,
          index: null,
          dataKey: void 0,
          label: void 0,
          coordinate: void 0,
          sourceViewBox: void 0,
          graphicalItemId: void 0,
        },
        tooltipItemPayloads: [],
        settings: { shared: void 0, trigger: "hover", axisId: 0, active: !1, defaultIndex: void 0 },
      },
      reducers: {
        addTooltipEntrySettings: {
          reducer(e, t) {
            e.tooltipItemPayloads.push((0, i.h4)(t.payload));
          },
          prepare: (0, n.aA)(),
        },
        replaceTooltipEntrySettings: {
          reducer(e, t) {
            var r = t.payload,
              n = r.prev,
              a = r.next,
              o = (0, i.ss)(e).tooltipItemPayloads.indexOf((0, i.h4)(n));
            o > -1 && (e.tooltipItemPayloads[o] = (0, i.h4)(a));
          },
          prepare: (0, n.aA)(),
        },
        removeTooltipEntrySettings: {
          reducer(e, t) {
            var r = (0, i.ss)(e).tooltipItemPayloads.indexOf((0, i.h4)(t.payload));
            r > -1 && e.tooltipItemPayloads.splice(r, 1);
          },
          prepare: (0, n.aA)(),
        },
        setTooltipSettingsState(e, t) {
          e.settings = t.payload;
        },
        setActiveMouseOverItemIndex(e, t) {
          ((e.syncInteraction.active = !1),
            (e.syncInteraction.sourceViewBox = void 0),
            (e.keyboardInteraction.active = !1),
            (e.itemInteraction.hover.active = !0),
            (e.itemInteraction.hover.index = t.payload.activeIndex),
            (e.itemInteraction.hover.dataKey = t.payload.activeDataKey),
            (e.itemInteraction.hover.graphicalItemId = t.payload.activeGraphicalItemId),
            (e.itemInteraction.hover.coordinate = t.payload.activeCoordinate));
        },
        mouseLeaveChart(e) {
          ((e.itemInteraction.hover.active = !1), (e.axisInteraction.hover.active = !1));
        },
        mouseLeaveItem(e) {
          e.itemInteraction.hover.active = !1;
        },
        setActiveClickItemIndex(e, t) {
          ((e.syncInteraction.active = !1),
            (e.syncInteraction.sourceViewBox = void 0),
            (e.itemInteraction.click.active = !0),
            (e.keyboardInteraction.active = !1),
            (e.itemInteraction.click.index = t.payload.activeIndex),
            (e.itemInteraction.click.dataKey = t.payload.activeDataKey),
            (e.itemInteraction.click.graphicalItemId = t.payload.activeGraphicalItemId),
            (e.itemInteraction.click.coordinate = t.payload.activeCoordinate));
        },
        setMouseOverAxisIndex(e, t) {
          ((e.syncInteraction.active = !1),
            (e.syncInteraction.sourceViewBox = void 0),
            (e.axisInteraction.hover.active = !0),
            (e.keyboardInteraction.active = !1),
            (e.axisInteraction.hover.index = t.payload.activeIndex),
            (e.axisInteraction.hover.dataKey = t.payload.activeDataKey),
            (e.axisInteraction.hover.coordinate = t.payload.activeCoordinate));
        },
        setMouseClickAxisIndex(e, t) {
          ((e.syncInteraction.active = !1),
            (e.syncInteraction.sourceViewBox = void 0),
            (e.keyboardInteraction.active = !1),
            (e.axisInteraction.click.active = !0),
            (e.axisInteraction.click.index = t.payload.activeIndex),
            (e.axisInteraction.click.dataKey = t.payload.activeDataKey),
            (e.axisInteraction.click.coordinate = t.payload.activeCoordinate));
        },
        setSyncInteraction(e, t) {
          e.syncInteraction = t.payload;
        },
        setKeyboardInteraction(e, t) {
          ((e.keyboardInteraction.active = t.payload.active),
            (e.keyboardInteraction.index = t.payload.activeIndex),
            (e.keyboardInteraction.coordinate = t.payload.activeCoordinate));
        },
      },
    }),
    l = o.actions,
    u = l.addTooltipEntrySettings,
    c = l.replaceTooltipEntrySettings,
    s = l.removeTooltipEntrySettings,
    f = l.setTooltipSettingsState,
    d = l.setActiveMouseOverItemIndex,
    h = l.mouseLeaveItem,
    p = l.mouseLeaveChart,
    v = l.setActiveClickItemIndex,
    y = l.setMouseOverAxisIndex,
    g = l.setMouseClickAxisIndex,
    m = l.setSyncInteraction,
    b = l.setKeyboardInteraction,
    x = o.reducer;
};
export default factory;
