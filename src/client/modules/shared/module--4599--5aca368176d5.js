// Webpack 4599
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { I: () => s, d: () => a });
  var r = n(83102),
    i = n(24167),
    o = n(81962);
  function s(e, t, n) {
    let s = new Set();
    for (let n of t) {
      let t = e.getShape(n);
      if (!t) continue;
      s.add(t);
      let r = e.getShape(t.parentId);
      r && s.add(r);
    }
    let l = new Map();
    for (let t of s) {
      let i = e.getSortedChildIdsForParent(t);
      if (n?.filter && !n.filter(t)) l.set(t, i);
      else {
        let n = (function (e, t, n) {
          if (0 === n.length) return r.Ml;
          let i = e.getShapePageBounds(t);
          if (!i) return r.Ml;
          let s = e.getShape(t);
          if (!s) return r.Ml;
          let a = e.getShapeGeometry(t),
            l = e.getShapePageTransform(t),
            d = l.applyToPoints(a.vertices),
            c = e.getShapeUtil(s.type).getClipPath?.(s),
            u = c ? l.applyToPoints(c) : void 0,
            h = u ? (0, o.oQ)(u, d) : d;
          return h
            ? n.filter((t) => {
                let n = e.getShapePageBounds(t);
                if (!n || !i.includes(n)) return !1;
                let r = e.getShapePageTransform(t).clone().invert().applyToPoints(h);
                return e.getShapeGeometry(t).overlapsPolygon(r);
              })
            : r.Ml;
        })(e, t.id, i);
        if (n.length < i.length) {
          let r = e.getShapeUtil(t),
            o = i.filter((i) => {
              if (n.includes(i)) return !1;
              let o = e.getShape(i);
              return !!o && r.canRemoveChildrenOfType(t, o.type);
            });
          o.length > 0 && l.set(t, o);
        }
      }
    }
    let d = e.getCurrentPageShapesSorted().map((e) => e.id),
      c = {};
    for (let [t, r] of l) {
      let o = (0, i.oE)(r.map((t) => e.getShape(t))),
        { reparenting: s, remainingShapesToReparent: l } = a(
          e,
          o,
          (e, r) =>
            (!n?.filter || !!n.filter(r)) && r.id !== t.id && d.indexOf(r.id) < d.indexOf(e.id),
        );
      if (
        (s.forEach((e, t) => {
          0 !== e.length &&
            (c[t] || (c[t] = { parentId: t, shapeIds: [] }),
            c[t].shapeIds.push(...e.map((e) => e.id)));
        }),
        l.size > 0)
      ) {
        let n =
          e.findShapeAncestor(t, (t) => e.isShapeOfType(t, "group"))?.id ?? e.getCurrentPageId();
        l.forEach((r) => {
          if (!c[n]) {
            let r,
              o = e.getSortedChildIdsForParent(n),
              s = o.indexOf(t.id);
            if (s > -1) {
              let n = o[s + 1],
                a = n ? e.getShape(n).index : void 0,
                l = a && a > t.index ? a : (0, i.AQ)(t.index);
              r = (0, i.HE)(t.index, l);
            }
            c[n] = { parentId: n, shapeIds: [], index: r };
          }
          c[n].shapeIds.push(r.id);
        });
      }
    }
    e.run(() => {
      Object.values(c).forEach(({ parentId: t, shapeIds: n, index: r }) => {
        0 !== n.length &&
          (n.sort((e, t) => (d.indexOf(e) < d.indexOf(t) ? -1 : 1)), e.reparentShapes(n, t, r));
      });
    });
  }
  function a(e, t, n) {
    let r = new Set(t),
      s = new Set();
    for (let n of t) {
      let t = e.getShapeParent(n);
      t && e.isShapeOfType(t, "group") && !s.has(t) && s.add(t);
    }
    for (let t of s) {
      for (let n of (0, i.oE)(e.getSortedChildIdsForParent(t).map((t) => e.getShape(t))))
        r.delete(n);
      r.add(t);
    }
    let a = new Map(),
      l = new Map(),
      d = new Set(r),
      c = e.getCurrentPageShapesSorted().filter((t) => {
        if (d.has(t)) return !1;
        let n = e.getShapeUtil(t);
        for (let e of d) if (n.canReceiveNewChildrenOfType(t, e.type)) return !0;
        return !1;
      });
    for (let t = c.length - 1; t >= 0; t--) {
      let r = c[t],
        i = e.findShapeAncestor(r, (t) => e.isShapeOfType(t, "group"))?.id,
        s = e.getShapeGeometry(r),
        u = e.getShapePageTransform(r),
        h = e.getShapeMask(r),
        p = u.applyToPoints(s.vertices),
        f = h ? (0, o.oQ)(h, p) : p;
      if (!f) continue;
      let g = [];
      for (let t of d) {
        if (
          r.id === t.id ||
          (n && !n(t, r)) ||
          (a.has(t.id) ||
            a.set(t.id, e.findShapeAncestor(t, (t) => e.isShapeOfType(t, "group"))?.id),
          a.get(t.id) !== i || e.findShapeAncestor(r, (e) => t.id === e.id))
        )
          continue;
        let o = e.getShapePageTransform(t).clone().invert().applyToPoints(f);
        if (e.getShapeGeometry(t).overlapsPolygon(o)) {
          if (!e.getShapeUtil(r).canReceiveNewChildrenOfType?.(r, t.type)) continue;
          (t.parentId !== r.id && g.push(t), d.delete(t));
          continue;
        }
      }
      g.length && l.set(r.id, g);
    }
    return { reparenting: l, remainingShapesToReparent: d };
  }
};
export default factory;
