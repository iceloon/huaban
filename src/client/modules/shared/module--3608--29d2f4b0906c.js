// Webpack 3608
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { q: () => n });
  var n = (e, t, r, n) => {
    if ("axis" === t) return e.tooltipItemPayloads;
    if (0 === e.tooltipItemPayloads.length) return [];
    if (
      ((i =
        "hover" === r
          ? e.itemInteraction.hover.graphicalItemId
          : e.itemInteraction.click.graphicalItemId),
      e.syncInteraction.active && null == i)
    )
      return e.tooltipItemPayloads;
    if (null == i && (null != n || e.keyboardInteraction.active)) {
      var i,
        a = e.tooltipItemPayloads[0];
      return null != a ? [a] : [];
    }
    return e.tooltipItemPayloads.filter((e) => {
      var t;
      return (null == (t = e.settings) ? void 0 : t.graphicalItemId) === i;
    });
  };
};
export default factory;
