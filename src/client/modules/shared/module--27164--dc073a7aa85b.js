// Webpack 27164
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { MI: () => d, vq: () => c });
  var r = n(24167),
    i = n(59830),
    o = n(81962),
    s = n(54939),
    a = n(93286),
    l = n(46195);
  let d = {
    EXCLUDE_NON_STANDARD: { includeLabels: !1, includeInternal: !1 },
    INCLUDE_ALL: { includeLabels: !0, includeInternal: !0 },
    EXCLUDE_LABELS: { includeLabels: !1, includeInternal: !0 },
    EXCLUDE_INTERNAL: { includeLabels: !0, includeInternal: !1 },
  };
  class c {
    isFilled = !1;
    isClosed = !0;
    isLabel = !1;
    isEmptyLabel = !1;
    isInternal = !1;
    excludeFromShapeBounds = !1;
    debugColor;
    ignore;
    constructor(e) {
      let {
        isLabel: t = !1,
        isEmptyLabel: n = !1,
        isInternal: r = !1,
        excludeFromShapeBounds: i = !1,
      } = e;
      ((this.isFilled = e.isFilled),
        (this.isClosed = e.isClosed),
        (this.debugColor = e.debugColor),
        (this.ignore = e.ignore),
        (this.isLabel = t),
        (this.isEmptyLabel = n),
        (this.isInternal = r),
        (this.excludeFromShapeBounds = i));
    }
    isExcludedByFilter(e) {
      return (
        !!e && ((!!this.isLabel && !e.includeLabels) || (!!this.isInternal && !e.includeInternal))
      );
    }
    hitTestPoint(e, t = 0, n = !1, r) {
      return (
        !!(this.isClosed && (this.isFilled || n) && (0, a.s3)(e, this.vertices)) ||
        l.l.Dist2(e, this.nearestPoint(e)) <= t * t
      );
    }
    distanceToPoint(e, t = !1, n) {
      return (
        l.l.Dist(e, this.nearestPoint(e, n)) *
        (this.isClosed && (this.isFilled || t) && (0, a.s3)(e, this.vertices) ? -1 : 1)
      );
    }
    distanceToLineSegment(e, t, n) {
      let r, i, s, d;
      if (l.l.Equals(e, t)) return this.distanceToPoint(e, !1, n);
      let { vertices: c } = this;
      if (0 === c.length) throw Error("nearest point not found");
      if (1 === c.length) return l.l.Dist(e, c[0]);
      let u = 1 / 0,
        h = this.isClosed ? c.length : c.length - 1;
      for (let n = 0; n < c.length; n++) {
        if (((s = c[n]), n < h)) {
          let r = c[(n + 1) % c.length];
          if ((0, o.HV)(e, t, s, r)) return 0;
        }
        ((d = l.l.NearestPointOnLineSegment(e, t, s, !0)),
          (i = l.l.Dist2(s, d)) < u && ((u = i), (r = d)));
      }
      if (!r) throw Error("nearest point not found");
      return (
        (u = Math.sqrt(u)),
        this.isClosed && this.isFilled && (0, a.s3)(r, this.vertices) ? -u : u
      );
    }
    hitTestLineSegment(e, t, n = 0, r) {
      return this.distanceToLineSegment(e, t, r) <= n;
    }
    intersectLineSegment(e, t, n) {
      return (
        (this.isClosed ? (0, o.lq)(e, t, this.vertices) : (0, o.NC)(e, t, this.vertices)) ?? []
      );
    }
    intersectCircle(e, t, n) {
      return (
        (this.isClosed ? (0, o.SU)(e, t, this.vertices) : (0, o.y5)(e, t, this.vertices)) ?? []
      );
    }
    intersectPolygon(e, t) {
      return (0, o.B8)(e, this.vertices, !0, this.isClosed);
    }
    intersectPolyline(e, t) {
      return (0, o.B8)(e, this.vertices, !1, this.isClosed);
    }
    interpolateAlongEdge(e, t) {
      let { vertices: n } = this;
      if (0 === n.length) return new l.l(0, 0);
      if (1 === n.length || e <= 0) return n[0];
      let i = e * this.length,
        o = 0;
      for (let e = 0; e < (this.isClosed ? n.length : n.length - 1); e++) {
        let t = n[e],
          s = n[(e + 1) % n.length],
          a = l.l.Dist(t, s),
          d = o + a;
        if (d >= i) {
          if (0 === a) return t;
          return l.l.Lrp(t, s, (0, r.Fg)(o, d, i));
        }
        o = d;
      }
      return this.isClosed ? n[0] : n[n.length - 1];
    }
    uninterpolateAlongEdge(e, t) {
      let { vertices: n, length: i } = this,
        o = null,
        s = 1 / 0,
        a = 0;
      if (0 === n.length || 1 === n.length) return 0;
      for (let t = 0; t < (this.isClosed ? n.length : n.length - 1); t++) {
        let r = n[t],
          i = n[(t + 1) % n.length],
          d = l.l.NearestPointOnLineSegment(r, i, e, !0),
          c = l.l.Dist(d, e);
        (c < s && ((s = c), (o = { start: r, end: i, nearestPoint: d, distanceToStart: a })),
          (a += l.l.Dist(r, i)));
      }
      (0, r.vA)(o);
      let d = o.distanceToStart + l.l.Dist(o.start, o.nearestPoint);
      return 0 === i ? 0 : d / i;
    }
    isPointInBounds(e, t = 0) {
      let { bounds: n } = this;
      return !(e.x < n.minX - t || e.y < n.minY - t || e.x > n.maxX + t || e.y > n.maxY + t);
    }
    overlapsPolygon(e) {
      let t = e.map((e) => l.l.From(e)),
        { vertices: n, center: r, isFilled: i, isEmptyLabel: s, isClosed: d } = this;
      if (s) return !1;
      if (n.some((e) => (0, a.s3)(e, t))) return !0;
      if (d) {
        if ((i && ((0, a.s3)(r, t) || t.every((e) => (0, a.s3)(e, n)))) || (0, o.Rx)(t, n))
          return !0;
      } else if ((0, o.j0)(t, n)) return !0;
      return !1;
    }
    transform(e, t) {
      return new u(this, e, t);
    }
    _vertices;
    get vertices() {
      return (
        this._vertices || (this._vertices = this.getVertices(d.EXCLUDE_LABELS)),
        this._vertices
      );
    }
    getBoundsVertices() {
      return this.excludeFromShapeBounds ? [] : this.vertices;
    }
    _boundsVertices;
    get boundsVertices() {
      return (
        this._boundsVertices || (this._boundsVertices = this.getBoundsVertices()),
        this._boundsVertices
      );
    }
    getBounds() {
      return i.az.FromPoints(this.boundsVertices);
    }
    _bounds;
    get bounds() {
      return (this._bounds || (this._bounds = this.getBounds()), this._bounds);
    }
    get center() {
      return this.bounds.center;
    }
    _area;
    get area() {
      return (this._area || (this._area = this.getArea()), this._area);
    }
    getArea() {
      if (!this.isClosed) return 0;
      let { vertices: e } = this,
        t = 0;
      for (let n = 0, r = e.length; n < r; n++) {
        let i = e[n],
          o = e[(n + 1) % r];
        t += i.x * o.y - o.x * i.y;
      }
      return t / 2;
    }
    toSimpleSvgPath() {
      let e = "",
        { vertices: t } = this,
        n = t.length;
      if (0 === n) return e;
      e += `M${t[0].x},${t[0].y}`;
      for (let r = 1; r < n; r++) e += `L${t[r].x},${t[r].y}`;
      return (this.isClosed && (e += "Z"), e);
    }
    _length;
    get length() {
      return (this._length || (this._length = this.getLength(d.EXCLUDE_LABELS)), this._length);
    }
    getLength(e) {
      let t = this.getVertices(e ?? d.EXCLUDE_LABELS);
      if (0 === t.length) return 0;
      let n = t[0],
        r = 0;
      for (let e = 1; e < t.length; e++) {
        let i = t[e];
        ((r += l.l.Dist(n, i)), (n = i));
      }
      return (this.isClosed && (r += l.l.Dist(t[t.length - 1], t[0])), r);
    }
    ignoreHit(e) {
      return !1;
    }
  }
  class u extends c {
    constructor(e, t, n) {
      (super(e),
        (this.geometry = e),
        (this.matrix = t),
        (this.inverse = s.V.Inverse(t)),
        (this.decomposed = s.V.Decompose(t)),
        n &&
          (null != n.isLabel && (this.isLabel = n.isLabel),
          null != n.isInternal && (this.isInternal = n.isInternal),
          null != n.debugColor && (this.debugColor = n.debugColor),
          null != n.ignore && (this.ignore = n.ignore)),
        (0, r.vA)(
          (0, a.YY)(this.decomposed.scaleX, this.decomposed.scaleY),
          "non-uniform scaling is not yet supported",
        ));
    }
    geometry;
    matrix;
    inverse;
    decomposed;
    getVertices(e) {
      return this.geometry.getVertices(e).map((e) => s.V.applyToPoint(this.matrix, e));
    }
    getBoundsVertices() {
      return this.geometry.getBoundsVertices().map((e) => s.V.applyToPoint(this.matrix, e));
    }
    nearestPoint(e, t) {
      return s.V.applyToPoint(
        this.matrix,
        this.geometry.nearestPoint(s.V.applyToPoint(this.inverse, e), t),
      );
    }
    hitTestPoint(e, t = 0, n, r) {
      return this.geometry.hitTestPoint(
        s.V.applyToPoint(this.inverse, e),
        t / this.decomposed.scaleX,
        n,
        r,
      );
    }
    distanceToPoint(e, t = !1, n) {
      return (
        this.geometry.distanceToPoint(s.V.applyToPoint(this.inverse, e), t, n) *
        this.decomposed.scaleX
      );
    }
    distanceToLineSegment(e, t, n) {
      return (
        this.geometry.distanceToLineSegment(
          s.V.applyToPoint(this.inverse, e),
          s.V.applyToPoint(this.inverse, t),
          n,
        ) * this.decomposed.scaleX
      );
    }
    hitTestLineSegment(e, t, n = 0, r) {
      return this.geometry.hitTestLineSegment(
        s.V.applyToPoint(this.inverse, e),
        s.V.applyToPoint(this.inverse, t),
        n / this.decomposed.scaleX,
        r,
      );
    }
    intersectLineSegment(e, t, n) {
      return s.V.applyToPoints(
        this.matrix,
        this.geometry.intersectLineSegment(
          s.V.applyToPoint(this.inverse, e),
          s.V.applyToPoint(this.inverse, t),
          n,
        ),
      );
    }
    intersectCircle(e, t, n) {
      return s.V.applyToPoints(
        this.matrix,
        this.geometry.intersectCircle(
          s.V.applyToPoint(this.inverse, e),
          t / this.decomposed.scaleX,
          n,
        ),
      );
    }
    intersectPolygon(e, t) {
      return s.V.applyToPoints(
        this.matrix,
        this.geometry.intersectPolygon(s.V.applyToPoints(this.inverse, e), t),
      );
    }
    intersectPolyline(e, t) {
      return s.V.applyToPoints(
        this.matrix,
        this.geometry.intersectPolyline(s.V.applyToPoints(this.inverse, e), t),
      );
    }
    ignoreHit(e) {
      return this.geometry.ignoreHit(s.V.applyToPoint(this.inverse, e));
    }
    transform(e, t) {
      return new u(this.geometry, s.V.Multiply(e, this.matrix), {
        isLabel: t?.isLabel ?? this.isLabel,
        isInternal: t?.isInternal ?? this.isInternal,
        debugColor: t?.debugColor ?? this.debugColor,
        ignore: t?.ignore ?? this.ignore,
      });
    }
    getSvgPathData() {
      throw Error("Cannot get SVG path data for transformed geometry.");
    }
  }
};
export default factory;
