// Webpack 98466
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { s: () => o });
  var r = n(83102),
    i = n(26614);
  function o(e) {
    let t = new Set(),
      n = i.i.prototype.canCull;
    return (0, r.EW)("notVisibleShapes", function (i) {
      let o = e.getCurrentPageShapeIds(),
        s = e.getViewportPageBounds(),
        a = e.getShapeIdsInsideBounds(s);
      if (a.size === o.size) return (0, r._O)(i) || i.size > 0 ? t : i;
      let l = new Set();
      for (let t of o) {
        if (a.has(t)) continue;
        let r = e.store.unsafeGetWithoutCapture(t);
        if (!r) continue;
        let i = e.getShapeUtil(r.type);
        if (i.canCull === n) {
          l.add(t);
          continue;
        }
        let o = e.getShape(t);
        o && i.canCull(o) && l.add(t);
      }
      if ((0, r._O)(i)) return l;
      if (l.size === i.size) {
        let e = !0;
        for (let t of l)
          if (!i.has(t)) {
            e = !1;
            break;
          }
        if (e) return i;
      }
      return l;
    });
  }
};
export default factory;
