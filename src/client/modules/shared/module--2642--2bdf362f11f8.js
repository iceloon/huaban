// Webpack 2642
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { i: () => c });
  var r = n(83102),
    i = n(81467),
    o = n(24167),
    s = n(59830),
    a = n(82246);
  class l extends a {}
  class d {
    rBush;
    elementsInTree;
    constructor() {
      ((this.rBush = new l()), (this.elementsInTree = new Map()));
    }
    search(e) {
      return new Set(
        this.rBush
          .search({ minX: e.minX, minY: e.minY, maxX: e.maxX, maxY: e.maxY })
          .map((e) => e.id),
      );
    }
    remove(e) {
      let t = this.elementsInTree.get(e);
      t && (this.rBush.remove(t), this.elementsInTree.delete(e));
    }
    applyBatch(e, t) {
      for (let t of e) this.remove(t);
      for (let e of t) {
        let t = this.elementsInTree.get(e.id);
        (t && this.rBush.remove(t), this.rBush.insert(e), this.elementsInTree.set(e.id, e));
      }
    }
    bulkLoad(e) {
      for (let t of (this.rBush.load(e), e)) this.elementsInTree.set(t.id, t);
    }
    clear() {
      (this.rBush.clear(), this.elementsInTree.clear());
    }
    has(e) {
      return this.elementsInTree.has(e);
    }
    getSize() {
      return this.elementsInTree.size;
    }
    getElement(e) {
      return this.elementsInTree.get(e);
    }
    dispose() {
      this.clear();
    }
  }
  class c {
    constructor(e) {
      ((this.editor = e),
        (this.rbush = new d()),
        (this.spatialIndexComputed = this.createSpatialIndexComputed()));
    }
    editor;
    rbush;
    spatialIndexComputed;
    lastPageId = null;
    _boundsEpoch = 0;
    rebuildAndBumpEpoch() {
      return (this.buildFromScratch(), this._boundsEpoch++, this._boundsEpoch);
    }
    createSpatialIndexComputed() {
      let e = this.editor.store.query.filterHistory("shape"),
        t = this.editor.store.query.filterHistory("binding");
      return (0, r.EW)("spatialIndex", (n, i) => {
        let o = e.getDiffSince(i),
          s = t.getDiffSince(i),
          a = this.editor.getCurrentPageId();
        return (0, r._O)(n) || o === r.c2 || s === r.c2 || this.lastPageId !== a
          ? (0, r.Pm)(() => this.rebuildAndBumpEpoch())
          : ((0 === o.length && 0 === s.length) ||
              ((0, r.Pm)(() => this.processIncrementalUpdate(o, s)) && this._boundsEpoch++),
            this._boundsEpoch);
      });
    }
    buildFromScratch() {
      (this.rbush.clear(), (this.lastPageId = this.editor.getCurrentPageId()));
      let e = [];
      for (let t of this.editor.getCurrentPageShapes()) {
        let n = this.editor.getShapePageBounds(t.id);
        n &&
          n.isValid() &&
          e.push({ minX: n.minX, minY: n.minY, maxX: n.maxX, maxY: n.maxY, id: t.id });
      }
      this.rbush.bulkLoad(e);
    }
    processIncrementalUpdate(e, t) {
      let n = new Set(),
        r = [],
        s = new Set(),
        a = new Set(),
        l = [],
        d = (e) => {
          a.has(e) || (a.add(e), l.push(e));
        };
      for (let t of e) {
        for (let e of (0, o.Ic)(t.added)) (0, i.o2)(e) && (s.add(e.id), d(e.id));
        for (let e of (0, o.Ic)(t.removed))
          (0, i.o2)(e) &&
            (this.rbush.has(e.id) && n.add(e.id), (0, i.xh)(e.parentId) || d(e.parentId));
        for (let [e, n] of (0, o.Ic)(t.updated))
          (0, i.o2)(n) &&
            (s.add(n.id),
            d(n.id),
            (0, i.o2)(e) && e.parentId !== n.parentId && !(0, i.xh)(e.parentId) && d(e.parentId));
      }
      for (let e of t) {
        for (let t of (0, o.Ic)(e.added)) (0, i.OT)(t) && (d(t.fromId), d(t.toId));
        for (let t of (0, o.Ic)(e.removed)) (0, i.OT)(t) && (d(t.fromId), d(t.toId));
        for (let [t, n] of (0, o.Ic)(e.updated))
          (0, i.OT)(n) &&
            (d(n.fromId),
            d(n.toId),
            (0, i.OT)(t) &&
              (t.fromId !== n.fromId || t.toId !== n.toId) &&
              (d(t.fromId), d(t.toId)));
      }
      let c = [...s];
      for (; c.length; ) {
        let e = c.pop();
        for (let t of this.editor.getSortedChildIdsForParent(e))
          (s.has(t) || (s.add(t), c.push(t)), d(t));
      }
      for (; l.length; ) {
        let e = l.pop(),
          t = this.editor.store.unsafeGetWithoutCapture(e);
        for (let n of (t && (0, i.o2)(t) && !(0, i.xh)(t.parentId) && d(t.parentId),
        this.editor.getBindingsInvolvingShape(e)))
          (d(n.fromId), d(n.toId));
      }
      for (let e of a) {
        let t = n.has(e) ? void 0 : this.rbush.getElement(e),
          o = this.editor.store.unsafeGetWithoutCapture(e);
        if (!o || !(0, i.o2)(o) || this.editor.getAncestorPageId(o) !== this.lastPageId) {
          this.rbush.has(e) && n.add(e);
          continue;
        }
        let s = this.editor.getShapePageBounds(e);
        s && s.isValid()
          ? this.areBoundsEqualToSpatialElement(s, t) ||
            (n.delete(e), r.push({ minX: s.minX, minY: s.minY, maxX: s.maxX, maxY: s.maxY, id: e }))
          : this.rbush.has(e) && n.add(e);
      }
      return (0 !== n.size || 0 !== r.length) && (this.rbush.applyBatch(n, r), !0);
    }
    areBoundsEqualToSpatialElement(e, t) {
      return (
        (!e && !t) ||
        (!!e &&
          !!t &&
          e.minX === t.minX &&
          e.minY === t.minY &&
          e.maxX === t.maxX &&
          e.maxY === t.maxY)
      );
    }
    getShapeIdsInsideBounds(e) {
      return (this.spatialIndexComputed.get(), this.rbush.search(e));
    }
    getShapeIdsAtPoint(e, t = 0) {
      return (
        this.spatialIndexComputed.get(),
        this.rbush.search(new s.az(e.x - t, e.y - t, 2 * t, 2 * t))
      );
    }
    dispose() {
      (this.rbush.dispose(), (this.lastPageId = null));
    }
  }
};
export default factory;
