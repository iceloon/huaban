// Webpack 57747
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { EI: () => f, oM: () => s });
  var n = r(10365),
    i = r(541),
    a = r(23742),
    o = r(21877),
    l = (0, a.Mz)([o.HZ], (e) => ({ top: e.top, bottom: e.bottom, left: e.left, right: e.right })),
    u = r(30451),
    c = (0, a.Mz)([l, u.Lp, u.A$], (e, t, r) => {
      if (e && null != t && null != r)
        return {
          x: e.left,
          y: e.top,
          width: Math.max(0, t - e.left - e.right),
          height: Math.max(0, r - e.top - e.bottom),
        };
    }),
    s = () => (0, n.G)(c),
    f = () => (0, n.G)(i.JG);
};
export default factory;
