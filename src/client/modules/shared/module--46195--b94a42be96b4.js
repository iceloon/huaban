// Webpack 46195
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { l: () => s });
  let { easeInQuad: r, easeInOutQuad: i } = n(58347).Z;
  function o(e) {
    return Math.round(100 * e) / 100;
  }
  class s {
    constructor(e = 0, t = 0, n = 1) {
      ((this.x = e), (this.y = t), (this.z = n));
    }
    x;
    y;
    z;
    get pressure() {
      return this.z;
    }
    set(e = this.x, t = this.y, n = this.z) {
      return ((this.x = e), (this.y = t), (this.z = n), this);
    }
    setTo({ x: e = 0, y: t = 0, z: n = 1 }) {
      return ((this.x = e), (this.y = t), (this.z = n), this);
    }
    rot(e) {
      if (0 === e) return this;
      let { x: t, y: n } = this,
        r = Math.sin(e),
        i = Math.cos(e);
      return ((this.x = t * i - n * r), (this.y = t * r + n * i), this);
    }
    rotWith(e, t) {
      if (0 === t) return this;
      let n = this.x - e.x,
        r = this.y - e.y,
        i = Math.sin(t),
        o = Math.cos(t);
      return ((this.x = e.x + (n * o - r * i)), (this.y = e.y + (n * i + r * o)), this);
    }
    clone() {
      let { x: e, y: t, z: n } = this;
      return new s(e, t, n);
    }
    sub(e) {
      return ((this.x -= e.x), (this.y -= e.y), this);
    }
    subXY(e, t) {
      return ((this.x -= e), (this.y -= t), this);
    }
    subScalar(e) {
      return ((this.x -= e), (this.y -= e), this);
    }
    add(e) {
      return ((this.x += e.x), (this.y += e.y), this);
    }
    addXY(e, t) {
      return ((this.x += e), (this.y += t), this);
    }
    addScalar(e) {
      return ((this.x += e), (this.y += e), this);
    }
    clamp(e, t) {
      return (
        (this.x = Math.max(this.x, e)),
        (this.y = Math.max(this.y, e)),
        void 0 !== t && ((this.x = Math.min(this.x, t)), (this.y = Math.min(this.y, t))),
        this
      );
    }
    div(e) {
      return ((this.x /= e), (this.y /= e), this);
    }
    divV(e) {
      return ((this.x /= e.x), (this.y /= e.y), this);
    }
    mul(e) {
      return ((this.x *= e), (this.y *= e), this);
    }
    mulV(e) {
      return ((this.x *= e.x), (this.y *= e.y), this);
    }
    abs() {
      return ((this.x = Math.abs(this.x)), (this.y = Math.abs(this.y)), this);
    }
    nudge(e, t) {
      let n = s.Tan(e, this);
      return this.add(n.mul(t));
    }
    neg() {
      return ((this.x *= -1), (this.y *= -1), this);
    }
    cross(e) {
      let { x: t, y: n, z: r } = this;
      return ((this.x = n * e.z - r * e.y), (this.y = r * e.x - t * e.z), this);
    }
    dpr(e) {
      return s.Dpr(this, e);
    }
    cpr(e) {
      return s.Cpr(this, e);
    }
    len2() {
      return s.Len2(this);
    }
    len() {
      return s.Len(this);
    }
    pry(e) {
      return s.Pry(this, e);
    }
    per() {
      let { x: e, y: t } = this;
      return ((this.x = t), (this.y = -e), this);
    }
    uni() {
      let e = this.len();
      return (0 === e || ((this.x /= e), (this.y /= e)), this);
    }
    tan(e) {
      return this.sub(e).uni();
    }
    dist(e) {
      return s.Dist(this, e);
    }
    distanceToLineSegment(e, t) {
      return s.DistanceToLineSegment(e, t, this);
    }
    slope(e) {
      return s.Slope(this, e);
    }
    snapToGrid(e) {
      return ((this.x = Math.round(this.x / e) * e), (this.y = Math.round(this.y / e) * e), this);
    }
    angle(e) {
      return s.Angle(this, e);
    }
    toAngle() {
      return s.ToAngle(this);
    }
    lrp(e, t) {
      return ((this.x = this.x + (e.x - this.x) * t), (this.y = this.y + (e.y - this.y) * t), this);
    }
    equals(e) {
      return s.Equals(this, e);
    }
    equalsXY(e, t) {
      return s.EqualsXY(this, e, t);
    }
    toFixed() {
      return ((this.x = o(this.x)), (this.y = o(this.y)), this);
    }
    toString() {
      return s.ToString(s.ToFixed(this));
    }
    toJson() {
      return s.ToJson(this);
    }
    toArray() {
      return s.ToArray(this);
    }
    static Add(e, t) {
      return new s(e.x + t.x, e.y + t.y);
    }
    static AddXY(e, t, n) {
      return new s(e.x + t, e.y + n);
    }
    static Sub(e, t) {
      return new s(e.x - t.x, e.y - t.y);
    }
    static SubXY(e, t, n) {
      return new s(e.x - t, e.y - n);
    }
    static AddScalar(e, t) {
      return new s(e.x + t, e.y + t);
    }
    static SubScalar(e, t) {
      return new s(e.x - t, e.y - t);
    }
    static Div(e, t) {
      return new s(e.x / t, e.y / t);
    }
    static Mul(e, t) {
      return new s(e.x * t, e.y * t);
    }
    static DivV(e, t) {
      return new s(e.x / t.x, e.y / t.y);
    }
    static MulV(e, t) {
      return new s(e.x * t.x, e.y * t.y);
    }
    static Neg(e) {
      return new s(-e.x, -e.y);
    }
    static Per(e) {
      return new s(e.y, -e.x);
    }
    static Abs(e) {
      return new s(Math.abs(e.x), Math.abs(e.y));
    }
    static Dist(e, t) {
      return ((e.y - t.y) ** 2 + (e.x - t.x) ** 2) ** 0.5;
    }
    static ManhattanDist(e, t) {
      return Math.abs(e.x - t.x) + Math.abs(e.y - t.y);
    }
    static DistMin(e, t, n) {
      return (e.x - t.x) * (e.x - t.x) + (e.y - t.y) * (e.y - t.y) < n ** 2;
    }
    static Dist2(e, t) {
      return (e.x - t.x) * (e.x - t.x) + (e.y - t.y) * (e.y - t.y);
    }
    static Dpr(e, t) {
      return e.x * t.x + e.y * t.y;
    }
    static Cross(e, t) {
      return new s(e.y * t.z - e.z * t.y, e.z * t.x - e.x * t.z);
    }
    static Cpr(e, t) {
      return e.x * t.y - t.x * e.y;
    }
    static Len2(e) {
      return e.x * e.x + e.y * e.y;
    }
    static Len(e) {
      return (e.x * e.x + e.y * e.y) ** 0.5;
    }
    static Pry(e, t) {
      return s.Dpr(e, t) / s.Len(t);
    }
    static Uni(e) {
      let t = s.Len(e);
      return new s(0 === t ? 0 : e.x / t, 0 === t ? 0 : e.y / t);
    }
    static Tan(e, t) {
      return s.Uni(s.Sub(e, t));
    }
    static Min(e, t) {
      return new s(Math.min(e.x, t.x), Math.min(e.y, t.y));
    }
    static Max(e, t) {
      return new s(Math.max(e.x, t.x), Math.max(e.y, t.y));
    }
    static From({ x: e, y: t, z: n = 1 }) {
      return new s(e, t, n);
    }
    static FromArray(e) {
      return new s(e[0], e[1]);
    }
    static Rot(e, t = 0) {
      let n = Math.sin(t),
        r = Math.cos(t);
      return new s(e.x * r - e.y * n, e.x * n + e.y * r);
    }
    static RotWith(e, t, n) {
      let r = e.x - t.x,
        i = e.y - t.y,
        o = Math.sin(n),
        a = Math.cos(n);
      return new s(t.x + (r * a - i * o), t.y + (r * o + i * a));
    }
    static NearestPointOnLineThroughPoint(e, t, n) {
      let r = (n.x - e.x) * t.x + (n.y - e.y) * t.y;
      return new s(e.x + t.x * r, e.y + t.y * r);
    }
    static NearestPointOnLineSegment(e, t, n, r = !0) {
      let i = t.x - e.x,
        o = t.y - e.y,
        a = i * i + o * o;
      if (0 === a) return s.From(e);
      let l = ((n.x - e.x) * i + (n.y - e.y) * o) / a;
      return (r && (l < 0 ? (l = 0) : l > 1 && (l = 1)), new s(e.x + l * i, e.y + l * o));
    }
    static DistanceToLineThroughPoint(e, t, n) {
      let r = n.x - e.x,
        i = n.y - e.y;
      return Math.abs(r * t.y - i * t.x);
    }
    static DistanceToLineSegment(e, t, n, r = !0) {
      let i = t.x - e.x,
        o = t.y - e.y,
        a = i * i + o * o;
      if (0 === a) return s.Dist(e, n);
      let l = ((n.x - e.x) * i + (n.y - e.y) * o) / a;
      r && (l < 0 ? (l = 0) : l > 1 && (l = 1));
      let d = e.x + l * i - n.x,
        c = e.y + l * o - n.y;
      return Math.sqrt(d * d + c * c);
    }
    static Snap(e, t = 1) {
      return new s(Math.round(e.x / t) * t, Math.round(e.y / t) * t);
    }
    static Cast(e) {
      return e instanceof s ? e : s.From(e);
    }
    static Slope(e, t) {
      return e.x === t.x ? 0 / 0 : (e.y - t.y) / (e.x - t.x);
    }
    static IsNaN(e) {
      return isNaN(e.x) || isNaN(e.y);
    }
    static IsFinite(e) {
      return Number.isFinite(e.x) && Number.isFinite(e.y);
    }
    static Angle(e, t) {
      return Math.atan2(t.y - e.y, t.x - e.x);
    }
    static AngleBetween(e, t) {
      let n = e.x * t.x + e.y * t.y,
        r = Math.sqrt((e.x * e.x + e.y * e.y) * (t.x * t.x + t.y * t.y));
      return (e.x * t.y - e.y * t.x < 0 ? -1 : 1) * Math.acos(Math.max(-1, Math.min(n / r, 1)));
    }
    static Lrp(e, t, n) {
      return new s(e.x + (t.x - e.x) * n, e.y + (t.y - e.y) * n);
    }
    static Med(e, t) {
      return new s((e.x + t.x) / 2, (e.y + t.y) / 2);
    }
    static Equals(e, t) {
      return 1e-4 > Math.abs(e.x - t.x) && 1e-4 > Math.abs(e.y - t.y);
    }
    static EqualsXY(e, t, n) {
      return e.x === t && e.y === n;
    }
    static Clockwise(e, t, n) {
      return (n.x - e.x) * (t.y - e.y) - (t.x - e.x) * (n.y - e.y) < 0;
    }
    static Rescale(e, t) {
      let n = s.Len(e);
      return new s((t * e.x) / n, (t * e.y) / n);
    }
    static ScaleWithOrigin(e, t, n) {
      return s.Sub(e, n).mul(t).add(n);
    }
    static ToFixed(e) {
      return new s(o(e.x), o(e.y));
    }
    static ToInt(e) {
      return new s(
        parseInt(e.x.toFixed(0)),
        parseInt(e.y.toFixed(0)),
        parseInt((e.z ?? 0).toFixed(0)),
      );
    }
    static ToCss(e) {
      return `${e.x},${e.y}`;
    }
    static Nudge(e, t, n) {
      return s.Add(e, s.Tan(t, e).mul(n));
    }
    static ToString(e) {
      return `${e.x}, ${e.y}`;
    }
    static ToAngle(e) {
      let t = Math.atan2(e.y, e.x);
      return (t < 0 && (t += 2 * Math.PI), t);
    }
    static FromAngle(e, t = 1) {
      return new s(Math.cos(e) * t, Math.sin(e) * t);
    }
    static ToArray(e) {
      return [e.x, e.y, e.z];
    }
    static ToJson(e) {
      let { x: t, y: n, z: r } = e;
      return { x: t, y: n, z: r };
    }
    static Average(e) {
      let t = e.length,
        n = new s(0, 0);
      if (0 === t) return n;
      for (let r = 0; r < t; r++) n.add(e[r]);
      return n.div(t);
    }
    static Clamp(e, t, n) {
      return void 0 === n
        ? new s(Math.min(Math.max(e.x, t)), Math.min(Math.max(e.y, t)))
        : new s(Math.min(Math.max(e.x, t), n), Math.min(Math.max(e.y, t), n));
    }
    static PointsBetween(e, t, n = 6, o = r) {
      let a = [];
      for (let r = 0; r < n; r++) {
        let l = o(r / (n - 1)),
          d = s.Lrp(e, t, l);
        ((d.z = Math.min(1, 0.5 + 0.65 * Math.abs(0.5 - i(l)))), a.push(d));
      }
      return a;
    }
    static SnapToGrid(e, t = 8) {
      return new s(Math.round(e.x / t) * t, Math.round(e.y / t) * t);
    }
  }
};
export default factory;
