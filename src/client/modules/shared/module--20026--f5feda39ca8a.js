// Webpack 20026
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { _: () => a, f: () => s });
  var r = n(24167),
    i = n(93286),
    o = n(46195);
  function s({ editor: e, ids: t }) {
    let n = (0, r.oE)(t.map((t) => e.getShape(t))),
      i = e.getShapesSharedRotation(t),
      o = e.getShapesRotatedPageBounds(t);
    if (!o) return null;
    let a = o.center.clone().rotWith(o.point, i);
    return {
      initialPageCenter: a,
      initialCursorAngle: a.angle(e.inputs.getOriginPagePoint()),
      initialShapesRotation: i,
      shapeSnapshots: n.map((t) => ({
        shape: t,
        initialPagePoint: e.getShapePageTransform(t.id).point(),
      })),
    };
  }
  function a({ delta: e, editor: t, snapshot: n, stage: r, centerOverride: s }) {
    let { initialPageCenter: l, shapeSnapshots: d } = n;
    t.updateShapes(
      d.map(({ shape: n, initialPagePoint: r }) => {
        let a = o.l.RotWith(r, s ?? l, e),
          d = t.getPointInParentSpace(n.id, a),
          c = (0, i.rg)(n.rotation + e);
        return { id: n.id, type: n.type, x: d.x, y: d.y, rotation: c };
      }),
    );
    let c = [];
    (d.forEach(({ shape: e }) => {
      let n = t.getShape(e.id);
      if (!n) return;
      let i = t.getShapeUtil(e);
      if ("start" === r || "one-off" === r) {
        let t = i.onRotateStart?.(e);
        t && c.push(t);
      }
      let o = i.onRotate?.(e, n);
      if ((o && c.push(o), "end" === r || "one-off" === r)) {
        let t = i.onRotateEnd?.(e, n);
        t && c.push(t);
      }
    }),
      c.length > 0 && t.updateShapes(c));
  }
};
export default factory;
