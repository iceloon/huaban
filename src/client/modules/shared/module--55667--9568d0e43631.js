// Webpack 55667
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { A: () => o });
  var r = n(46195),
    i = n(27164);
  class o extends i.vq {
    _start;
    _end;
    _dx;
    _dy;
    _len2;
    constructor(e) {
      super({ ...e, isClosed: !1, isFilled: !1 });
      let { start: t, end: n } = e;
      ((this._start = t),
        (this._end = n),
        (this._dx = n.x - t.x),
        (this._dy = n.y - t.y),
        (this._len2 = this._dx * this._dx + this._dy * this._dy));
    }
    getLength() {
      return Math.sqrt(this._len2);
    }
    getVertices() {
      return [this._start, this._end];
    }
    nearestPoint(e) {
      let { _start: t, _end: n, _dx: i, _dy: o, _len2: s } = this;
      if (0 === s) return t;
      let a = ((e.x - t.x) * i + (e.y - t.y) * o) / s;
      return a <= 0 ? t : a >= 1 ? n : new r.l(t.x + i * a, t.y + o * a);
    }
    distanceToPoint(e, t = !1) {
      let n,
        i,
        { _start: o, _end: s, _dx: a, _dy: l, _len2: d } = this;
      if (0 === d) return r.l.Dist(e, o);
      let c = ((e.x - o.x) * a + (e.y - o.y) * l) / d;
      c <= 0
        ? ((n = o.x), (i = o.y))
        : c >= 1
          ? ((n = s.x), (i = s.y))
          : ((n = o.x + a * c), (i = o.y + l * c));
      let u = e.x - n,
        h = e.y - i;
      return Math.sqrt(u * u + h * h);
    }
    getSvgPathData(e = !0) {
      let { _start: t, _end: n } = this;
      return `${e ? `M${t}` : ""} L${n}`;
    }
  }
};
export default factory;
