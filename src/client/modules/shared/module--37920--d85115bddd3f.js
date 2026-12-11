// Webpack 37920
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { L: () => p });
  var r = n(95155),
    i = n(81467),
    o = n(20172),
    s = n(75567),
    a = n(93097),
    l = n(26614),
    d = n(71136),
    c = n(27394),
    u = n(67863);
  function h({ bounds: e, className: t }) {
    let n = (0, u.hG)(),
      i = (0, c.h)("zoom level", () => n.getEfficientZoomLevel(), [n]);
    return (0, r.jsx)("g", {
      className: t,
      pointerEvents: "none",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: e.sides.map((e, t) => {
        let { strokeDasharray: n, strokeDashoffset: o } = (0, d.E)(e[0].dist(e[1]), 1 / i, {
          style: "dashed",
          lengthRatio: 4,
        });
        return (0, r.jsx)(
          "line",
          {
            x1: e[0].x,
            y1: e[0].y,
            x2: e[1].x,
            y2: e[1].y,
            strokeDasharray: n,
            strokeDashoffset: o,
          },
          t,
        );
      }),
    });
  }
  class p extends l.i {
    static type = "group";
    static props = i.h4;
    static migrations = i.gf;
    hideSelectionBoundsFg(e) {
      return !0;
    }
    canBind() {
      return !1;
    }
    canResize() {
      return !0;
    }
    canResizeChildren() {
      return !0;
    }
    getDefaultProps() {
      return {};
    }
    getGeometry(e) {
      let t = this.editor.getSortedChildIdsForParent(e.id);
      if (0 === t.length) return new a.k({ width: 1, height: 1, isFilled: !1 });
      let n = [];
      for (let e of t) {
        let t = this.editor.getShape(e);
        if (!t) continue;
        let r = this.editor.getShapeGeometry(e);
        if (!r) continue;
        let i = this.editor.getShapeLocalTransform(t);
        i && n.push(r.transform(i, { isLabel: !1 }));
      }
      return 0 === n.length
        ? new a.k({ width: 1, height: 1, isFilled: !1 })
        : new s.I({ children: n });
    }
    component(e) {
      let t = this.editor.getErasingShapeIds().includes(e.id),
        { hintingShapeIds: n } = this.editor.getCurrentPageState(),
        i =
          n.length > 0 &&
          n.some((t) => t !== e.id && this.editor.isShapeOfType(this.editor.getShape(t), "group")),
        s = this.editor.getCurrentPageState().focusedGroupId !== e.id;
      if (!t && (s || i)) return null;
      let a = this.editor.getShapeGeometry(e).bounds;
      return (0, r.jsx)(o.U, { children: (0, r.jsx)(h, { className: "tl-group", bounds: a }) });
    }
    getIndicatorPath(e) {
      let t = this.editor.getShapeGeometry(e).bounds,
        n = this.editor.getEfficientZoomLevel(),
        r = new Path2D();
      for (let e of t.sides) {
        let [t, i] = e,
          o = t.dist(i);
        if (o <= 0) continue;
        let { strokeDasharray: s, strokeDashoffset: a } = (0, d.E)(o, 1 / n, {
          style: "dashed",
          lengthRatio: 4,
        });
        if ("none" === s) {
          (r.moveTo(t.x, t.y), r.lineTo(i.x, i.y));
          continue;
        }
        let [l, c] = s.split(" ").map(Number),
          u = Number(a),
          h = l + c;
        if (!Number.isFinite(h) || h <= 0) continue;
        let p = (i.x - t.x) / o,
          f = (i.y - t.y) / o;
        for (let e = -u; e < o; e += h) {
          let n = Math.min(o, e + l),
            i = Math.max(0, e);
          n <= i || (r.moveTo(t.x + p * i, t.y + f * i), r.lineTo(t.x + p * n, t.y + f * n));
        }
      }
      return r;
    }
    onChildrenChange(e) {
      let t = this.editor.getSortedChildIdsForParent(e.id);
      if (0 === t.length) {
        (this.editor.getCurrentPageState().focusedGroupId === e.id &&
          this.editor.popFocusedGroupId(),
          this.editor.deleteShapes([e.id]));
        return;
      }
      if (1 === t.length) {
        (this.editor.getCurrentPageState().focusedGroupId === e.id &&
          this.editor.popFocusedGroupId(),
          this.editor.reparentShapes(t, e.parentId, e.index),
          this.editor.deleteShapes([e.id]));
        return;
      }
    }
  }
};
export default factory;
