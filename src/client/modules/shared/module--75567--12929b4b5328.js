// Webpack 75567
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { I: () => a });
  var r = n(24167),
    i = n(59830),
    o = n(46195),
    s = n(27164);
  class a extends s.vq {
    children = [];
    ignoredChildren = [];
    constructor(e) {
      super({ ...e, isClosed: !0, isFilled: !1 });
      let t = (e) => {
        for (let n of e)
          n instanceof a
            ? t(n.children)
            : n.ignore
              ? this.ignoredChildren.push(n)
              : this.children.push(n);
      };
      if ((t(e.children), 0 === this.children.length))
        throw Error("Group2d must have at least one child");
    }
    getVertices(e) {
      if (this.isExcludedByFilter(e)) return [];
      let t = [];
      for (let n of this.children) {
        if (n.isExcludedByFilter(e)) continue;
        let r = n.getVertices(e);
        for (let e = 0, n = r.length; e < n; e++) t.push(r[e]);
      }
      return t;
    }
    nearestPoint(e, t) {
      let n,
        r,
        i,
        s = 1 / 0,
        { children: a } = this;
      if (0 === a.length) throw Error("no children");
      for (let l of a)
        !l.isExcludedByFilter(t) &&
          ((r = l.nearestPoint(e, t)), (i = o.l.Dist2(r, e)) < s && ((s = i), (n = r)));
      if (!n) throw Error("nearest point not found");
      return n;
    }
    distanceToPoint(e, t = !1, n) {
      let r = 1 / 0;
      for (let i of this.children) {
        if (i.isExcludedByFilter(n)) continue;
        let o = i.distanceToPoint(e, t, n);
        o < r && (r = o);
      }
      return r;
    }
    hitTestPoint(e, t, n, r = s.MI.EXCLUDE_LABELS) {
      for (let i of this.children)
        if (!i.isExcludedByFilter(r) && i.hitTestPoint(e, t, n)) return !0;
      return !1;
    }
    hitTestLineSegment(e, t, n, r = s.MI.EXCLUDE_LABELS) {
      for (let i of this.children)
        if (!i.isExcludedByFilter(r) && i.hitTestLineSegment(e, t, n)) return !0;
      return !1;
    }
    intersectLineSegment(e, t, n) {
      let r = [];
      for (let i of this.children) {
        if (i.isExcludedByFilter(n)) continue;
        let o = i.intersectLineSegment(e, t, n);
        for (let e = 0, t = o.length; e < t; e++) r.push(o[e]);
      }
      return r;
    }
    intersectCircle(e, t, n) {
      let r = [];
      for (let i of this.children) {
        if (i.isExcludedByFilter(n)) continue;
        let o = i.intersectCircle(e, t, n);
        for (let e = 0, t = o.length; e < t; e++) r.push(o[e]);
      }
      return r;
    }
    getBoundsVertices() {
      if (this.excludeFromShapeBounds) return [];
      let e = [];
      for (let t of this.children) {
        let n = t.getBoundsVertices();
        for (let t = 0, r = n.length; t < r; t++) e.push(n[t]);
      }
      return e;
    }
    intersectPolygon(e, t) {
      let n = [];
      for (let r of this.children) {
        if (r.isExcludedByFilter(t)) continue;
        let i = r.intersectPolygon(e, t);
        for (let e = 0, t = i.length; e < t; e++) n.push(i[e]);
      }
      return n;
    }
    intersectPolyline(e, t) {
      let n = [];
      for (let r of this.children) {
        if (r.isExcludedByFilter(t)) continue;
        let i = r.intersectPolyline(e, t);
        for (let e = 0, t = i.length; e < t; e++) n.push(i[e]);
      }
      return n;
    }
    interpolateAlongEdge(e, t) {
      let n = e * this.getLength(t),
        i = 0;
      for (let e of this.children) {
        if (e.isExcludedByFilter(t)) continue;
        let o = i + e.length;
        if (o >= n) return e.interpolateAlongEdge((0, r.Fg)(i, o, n), t);
        i = o;
      }
      return this.children[this.children.length - 1].interpolateAlongEdge(1, t);
    }
    uninterpolateAlongEdge(e, t) {
      let n = this.getLength(t),
        i = null,
        o = 1 / 0,
        s = 0;
      for (let n of this.children) {
        if (n.isExcludedByFilter(t)) continue;
        let r = s + n.getLength(t),
          a = n.distanceToPoint(e, !1, t);
        (a < o && ((o = a), (i = { startLength: s, endLength: r, child: n })), (s = r));
      }
      (0, r.vA)(i);
      let a = i.child.uninterpolateAlongEdge(e, t);
      return (0, r.Cc)(i.startLength, i.endLength, a) / n;
    }
    transform(e, t) {
      return new a({
        children: [...this.children, ...this.ignoredChildren].map((t) => t.transform(e)),
        isLabel: t?.isLabel ?? this.isLabel,
        isEmptyLabel: this.isEmptyLabel,
        isInternal: t?.isInternal ?? this.isInternal,
        debugColor: t?.debugColor ?? this.debugColor,
        ignore: t?.ignore ?? this.ignore,
        excludeFromShapeBounds: this.excludeFromShapeBounds,
      });
    }
    getArea() {
      return this.children[0].area;
    }
    toSimpleSvgPath() {
      let e = "";
      for (let t of this.children) e += t.toSimpleSvgPath();
      let t = i.az.FromPoints(this.boundsVertices).corners;
      for (let n = 0, r = t.length; n < r; n++) {
        let i = t[n],
          o = t[(n - 1 + r) % r],
          s = i.dist(o),
          a = t[(n + 1) % r],
          l = i.dist(a),
          d = i.clone().lrp(o, 4 / s),
          c = i.clone().lrp(a, 4 / l);
        e += `M${d.x},${d.y} L${i.x},${i.y} L${c.x},${c.y} `;
      }
      return e;
    }
    getLength(e) {
      let t = 0;
      for (let n of this.children) n.isExcludedByFilter(e) || (t += n.length);
      return t;
    }
    getSvgPathData() {
      return this.children.map((e, t) => (e.isLabel ? "" : e.getSvgPathData(0 === t))).join(" ");
    }
    overlapsPolygon(e) {
      return this.children.some((t) => t.overlapsPolygon(e));
    }
  }
};
export default factory;
