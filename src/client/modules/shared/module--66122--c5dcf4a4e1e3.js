// Webpack 66122
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { O: () => h });
  var r = n(83102),
    i = n(24167),
    o = n(27164),
    s = n(75567),
    a = n(46195),
    l = Object.defineProperty,
    d = Object.getOwnPropertyDescriptor;
  let c = () => null,
    u = () => [];
  class h {
    constructor(e) {
      ((this.manager = e), (this.editor = e.editor));
    }
    manager;
    editor;
    getSnapGeometryCache() {
      let { editor: e } = this;
      return e.store.createComputedCache("handle snap geometry", (t) => {
        let n = e.getShapeUtil(t).getHandleSnapGeometry(t),
          r = n.getSelfSnapOutline ? n.getSelfSnapOutline.bind(n) : c,
          i = n.getSelfSnapPoints ? n.getSelfSnapPoints.bind(n) : u;
        return {
          outline: void 0 === n.outline ? e.getShapeGeometry(t) : n.outline,
          points: n.points ?? [],
          getSelfSnapOutline: r,
          getSelfSnapPoints: i,
        };
      });
    }
    *iterateSnapPointsInPageSpace(e, t) {
      let n = this.getSnapGeometryCache().get(e)?.getSelfSnapPoints(t);
      if (n && n.length) {
        let t = (0, i.Z1)(this.editor.getShapePageTransform(e));
        for (let e of n) yield t.applyToPoint(e);
      }
      for (let t of this.manager.getSnappableShapes()) {
        if (t === e) continue;
        let n = this.getSnapGeometryCache().get(t)?.points;
        if (!n || !n.length) continue;
        let r = (0, i.Z1)(this.editor.getShapePageTransform(t));
        for (let e of n) yield r.applyToPoint(e);
      }
    }
    *iterateSnapOutlines(e, t) {
      let n = this.getSnapGeometryCache().get(e)?.getSelfSnapOutline(t);
      for (let t of (n && (yield { shapeId: e, outline: n }), this.manager.getSnappableShapes())) {
        if (t === e) continue;
        let n = this.getSnapGeometryCache().get(t)?.outline;
        n && (yield { shapeId: t, outline: n });
      }
    }
    getHandleSnapPosition({ currentShapeId: e, handle: t, handleInPageSpace: n }) {
      let r = this.manager.getSnapThreshold(),
        l = r,
        d = null;
      for (let r of this.iterateSnapPointsInPageSpace(e, t))
        a.l.DistMin(n, r, l) && ((l = a.l.Dist(n, r)), (d = r));
      if (d) return d;
      let c = r,
        u = null,
        h = o.MI.EXCLUDE_NON_STANDARD;
      for (let { shapeId: r, outline: o } of this.iterateSnapOutlines(e, t)) {
        if (o instanceof s.I && o.children.every((e) => e.isExcludedByFilter(h))) continue;
        let e = (0, i.Z1)(this.editor.getShapePageTransform(r)),
          t = this.editor.getPointInShapeSpace(r, n),
          l = o.nearestPoint(t, h),
          d = e.applyToPoint(l);
        a.l.DistMin(n, d, c) && ((c = a.l.Dist(n, d)), (u = d));
      }
      return u || null;
    }
    getHandleSnapData({ handle: e, currentShapeId: t }) {
      let n = this.manager.getSnapThreshold(),
        r = (0, i.Z1)(this.editor.getShapePageTransform(t)).applyToPoint(e),
        o = null,
        s = null,
        l = n,
        d = n;
      for (let n of this.iterateSnapPointsInPageSpace(t, e)) {
        let e = Math.abs(r.x - n.x),
          t = Math.abs(r.y - n.y);
        (e < l && ((l = e), (o = n)), t < d && ((d = t), (s = n)));
      }
      if (!o && !s) return null;
      let c = new a.l(o ? o.x - r.x : 0, s ? s.y - r.y : 0),
        u = a.l.Add(r, c),
        h = [];
      if (o) {
        let e = new a.l(o.x, u.y);
        h.push({ id: (0, i.NF)(), type: "points", points: [o, e] });
      }
      if (s) {
        let e = new a.l(u.x, s.y);
        h.push({ id: (0, i.NF)(), type: "points", points: [s, e] });
      }
      return { snaps: h, nudge: c };
    }
    snapHandle({ currentShapeId: e, handle: t }) {
      let n = (0, i.Z1)(this.editor.getShapePageTransform(e)).applyToPoint(t),
        r = t.canSnap ? "point" : t.snapType;
      if ("point" === r) {
        let r = this.getHandleSnapPosition({ currentShapeId: e, handle: t, handleInPageSpace: n });
        return r
          ? (this.manager.setIndicators([{ id: (0, i.NF)(), type: "points", points: [r] }]),
            { nudge: a.l.Sub(r, n) })
          : null;
      }
      if ("align" === r) {
        let n = this.getHandleSnapData({ handle: t, currentShapeId: e });
        return n ? (this.manager.setIndicators(n.snaps), { nudge: n.nudge }) : null;
      }
      return null;
    }
  }
  ((e, t, n) => {
    for (var r, i = d(t, n), o = e.length - 1; o >= 0; o--) (r = e[o]) && (i = r(t, n, i) || i);
    return i && l(t, n, i);
  })([r.EW], h.prototype, "getSnapGeometryCache");
};
export default factory;
