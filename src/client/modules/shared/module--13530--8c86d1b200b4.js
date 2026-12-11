// Webpack 13530
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { o: () => n });
  var n = (e, t, r, n, i, a, o) => {
    if (null != a) {
      var l = o[0],
        u = null == l ? void 0 : l.getPosition(a);
      if (null != u) return u;
      var c = null == i ? void 0 : i[Number(a)];
      if (c)
        if ("horizontal" === r) return { x: c.coordinate, y: (n.top + t) / 2 };
        else return { x: (n.left + e) / 2, y: c.coordinate };
    }
  };
};
export default factory;
