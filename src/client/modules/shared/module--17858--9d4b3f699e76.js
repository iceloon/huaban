// Webpack 17858
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { m: () => c });
  var r = n(83102),
    i = n(81467),
    o = n(58929),
    s = n(66122),
    a = Object.defineProperty,
    l = Object.getOwnPropertyDescriptor,
    d = (e, t, n, r) => {
      for (var i, o = r > 1 ? void 0 : r ? l(t, n) : t, s = e.length - 1; s >= 0; s--)
        (i = e[s]) && (o = (r ? i(t, n, o) : i(o)) || o);
      return (r && o && a(t, n, o), o);
    };
  class c {
    constructor(e) {
      ((this.editor = e), (this.shapeBounds = new o.N(this)), (this.handles = new s.O(this)));
    }
    editor;
    shapeBounds;
    handles;
    _snapIndicators = (0, r.eU)("snapLines", void 0);
    getIndicators() {
      return this._snapIndicators.get() ?? r.Ml;
    }
    clearIndicators() {
      this.getIndicators().length && this._snapIndicators.set(void 0);
    }
    setIndicators(e) {
      this._snapIndicators.set(e);
    }
    getSnapThreshold() {
      return this.editor.options.snapThreshold / this.editor.getZoomLevel();
    }
    getSnappableShapes() {
      let { editor: e } = this,
        t = e.getViewportPageBounds(),
        n = new Set(e.getSelectedShapeIds()),
        r = new Set(),
        o = (s) => {
          if ((0, i.vc)(s)) {
            let t = e.getShape(s);
            t && e.isShapeFrameLike(t) && !e.isShapeHidden(t) && r.add(s);
          }
          for (let i of e.getSortedChildIdsForParent(s)) {
            if (n.has(i)) continue;
            let s = e.getShape(i);
            if (!s || !e.getShapeUtil(s).canSnap(s)) continue;
            let a = e.getShapePageBounds(i);
            if (a && t.includes(a)) {
              if (e.isShapeOfType(s, "group")) {
                o(i);
                continue;
              }
              e.isShapeHidden(s) || r.add(i);
            }
          }
        };
      return (o(this.getCurrentCommonAncestor() ?? e.getCurrentPageId()), r);
    }
    getCurrentCommonAncestor() {
      return this.editor.findCommonAncestor(this.editor.getSelectedShapes());
    }
  }
  (d([r.EW], c.prototype, "getSnapThreshold", 1),
    d([r.EW], c.prototype, "getSnappableShapes", 1),
    d([r.EW], c.prototype, "getCurrentCommonAncestor", 1));
};
export default factory;
