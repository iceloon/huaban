// Webpack 21433
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { $g: () => o, Hw: () => a, Td: () => u, au: () => l, xH: () => i });
  var n = r(10365),
    i = (e) => e.options.defaultTooltipEventType,
    a = (e) => e.options.validateTooltipEventTypes;
  function o(e, t, r) {
    if (null == e) return t;
    var n = e ? "axis" : "item";
    return null == r ? t : r.includes(n) ? n : t;
  }
  function l(e, t) {
    return o(t, i(e), a(e));
  }
  function u(e) {
    return (0, n.G)((t) => l(t, e));
  }
};
export default factory;
