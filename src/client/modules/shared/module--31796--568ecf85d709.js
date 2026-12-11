// Webpack 31796
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { H: () => a });
  var r = n(93286),
    i = n(46195),
    o = n(55667),
    s = n(27164);
  class a extends s.vq {
    _points;
    _segments;
    constructor(e) {
      super({ isClosed: !1, isFilled: !1, ...e });
      let { points: t } = e;
      if (((this._points = t), t.length < 2))
        throw Error("Polyline2d: points must be an array of at least 2 points");
    }
    get segments() {
      if (!this._segments) {
        this._segments = [];
        let { vertices: e } = this;
        for (let t = 0, n = e.length - 1; t < n; t++) {
          let n = e[t],
            r = e[t + 1];
          this._segments.push(new o.A({ start: n, end: r }));
        }
        this.isClosed && this._segments.push(new o.A({ start: e[e.length - 1], end: e[0] }));
      }
      return this._segments;
    }
    getLength() {
      return this.segments.reduce((e, t) => e + t.length, 0);
    }
    getVertices() {
      return this._points;
    }
    nearestPoint(e) {
      let { vertices: t } = this,
        n = t[0].x,
        r = t[0].y,
        o = (e.x - n) * (e.x - n) + (e.y - r) * (e.y - r),
        s = this.isClosed ? t.length : t.length - 1;
      for (let i = 0; i < s; i++) {
        let s,
          a,
          l = t[i],
          d = t[(i + 1) % t.length],
          c = d.x - l.x,
          u = d.y - l.y,
          h = c * c + u * u;
        if (0 === h) ((s = l.x), (a = l.y));
        else {
          let t = ((e.x - l.x) * c + (e.y - l.y) * u) / h;
          t <= 0
            ? ((s = l.x), (a = l.y))
            : t >= 1
              ? ((s = d.x), (a = d.y))
              : ((s = l.x + c * t), (a = l.y + u * t));
        }
        let p = e.x - s,
          f = e.y - a,
          g = p * p + f * f;
        g < o && ((n = s), (r = a), (o = g));
      }
      return new i.l(n, r);
    }
    hitTestPoint(e, t = 0, n = !1) {
      return this.distanceToPoint(e, n) <= t;
    }
    distanceToPoint(e, t = !1) {
      let { segments: n } = this,
        i = 1 / 0;
      for (let t = 0; t < n.length; t++) {
        let r = n[t].distanceToPoint(e);
        r < i && (i = r);
      }
      return this.isClosed && (this.isFilled || t) && (0, r.s3)(e, this.vertices) ? -i : i;
    }
    hitTestLineSegment(e, t, n = 0) {
      let { segments: r } = this;
      for (let i = 0, o = r.length; i < o; i++) if (r[i].hitTestLineSegment(e, t, n)) return !0;
      return !1;
    }
    getSvgPathData() {
      let { vertices: e } = this;
      return e.length < 2
        ? ""
        : e.reduce((e, t, n) => (0 === n ? `M ${t.x} ${t.y}` : `${e} L ${t.x} ${t.y}`), "");
    }
  }
};
export default factory;
