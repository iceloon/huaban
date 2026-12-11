// Webpack 41106
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { C: () => l, U: () => u });
  var n = r(23742),
    i = r(21877),
    a = r(30451),
    o = r(92191),
    l = (e) => e.brush,
    u = (0, n.Mz)([l, i.HZ, a.HK], (e, t, r) => ({
      height: e.height,
      x: (0, o.Et)(e.x) ? e.x : t.left,
      y: (0, o.Et)(e.y)
        ? e.y
        : t.top + t.height + t.brushBottom - ((null == r ? void 0 : r.bottom) || 0),
      width: (0, o.Et)(e.width) ? e.width : t.width,
    }));
};
export default factory;
