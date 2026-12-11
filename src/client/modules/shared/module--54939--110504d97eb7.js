// Webpack 54939
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { V: () => s });
  var r = n(59830),
    i = n(93286),
    o = n(46195);
  class s {
    constructor(e, t, n, r, i, o) {
      ((this.a = e), (this.b = t), (this.c = n), (this.d = r), (this.e = i), (this.f = o));
    }
    a = 1;
    b = 0;
    c = 0;
    d = 1;
    e = 0;
    f = 0;
    equals(e) {
      return (
        this === e ||
        (this.a === e.a &&
          this.b === e.b &&
          this.c === e.c &&
          this.d === e.d &&
          this.e === e.e &&
          this.f === e.f)
      );
    }
    identity() {
      return (
        (this.a = 1),
        (this.b = 0),
        (this.c = 0),
        (this.d = 1),
        (this.e = 0),
        (this.f = 0),
        this
      );
    }
    multiply(e) {
      let { a: t, b: n, c: r, d: i, e: o, f: s } = this;
      return (
        (this.a = t * e.a + r * e.b),
        (this.c = t * e.c + r * e.d),
        (this.e = t * e.e + r * e.f + o),
        (this.b = n * e.a + i * e.b),
        (this.d = n * e.c + i * e.d),
        (this.f = n * e.e + i * e.f + s),
        this
      );
    }
    rotate(e, t, n) {
      return 0 === e
        ? this
        : void 0 === t
          ? this.multiply(s.Rotate(e))
          : this.translate(t, n).multiply(s.Rotate(e)).translate(-t, -n);
    }
    translate(e, t) {
      return this.multiply(s.Translate(e, t));
    }
    scale(e, t) {
      return this.multiply(s.Scale(e, t));
    }
    invert() {
      let { a: e, b: t, c: n, d: r, e: i, f: o } = this,
        s = e * r - t * n;
      return (
        (this.a = r / s),
        (this.b = -(t / s)),
        (this.c = -(n / s)),
        (this.d = e / s),
        (this.e = -((r * i - n * o) / s)),
        (this.f = (t * i - e * o) / s),
        this
      );
    }
    applyToPoint(e) {
      return s.applyToPoint(this, e);
    }
    applyToPoints(e) {
      return s.applyToPoints(this, e);
    }
    rotation() {
      return s.Rotation(this);
    }
    point() {
      return s.Point(this);
    }
    decomposed() {
      return s.Decompose(this);
    }
    toCssString() {
      return s.toCssString(this);
    }
    setTo(e) {
      return (Object.assign(this, e), this);
    }
    decompose() {
      return s.Decompose(this);
    }
    clone() {
      return new s(this.a, this.b, this.c, this.d, this.e, this.f);
    }
    static Identity() {
      return new s(1, 0, 0, 1, 0, 0);
    }
    static Translate(e, t) {
      return new s(1, 0, 0, 1, e, t);
    }
    static Rotate(e, t, n) {
      if (0 === e) return s.Identity();
      let r = Math.cos(e),
        i = Math.sin(e),
        o = new s(r, i, -i, r, 0, 0);
      return void 0 === t ? o : s.Compose(s.Translate(t, n), o, s.Translate(-t, -n));
    }
    static Scale(e, t, n, r) {
      let i = new s(e, 0, 0, t, 0, 0);
      return void 0 === n ? i : s.Translate(n, r).multiply(i).translate(-n, -r);
    }
    static Multiply(e, t) {
      return {
        a: e.a * t.a + e.c * t.b,
        c: e.a * t.c + e.c * t.d,
        e: e.a * t.e + e.c * t.f + e.e,
        b: e.b * t.a + e.d * t.b,
        d: e.b * t.c + e.d * t.d,
        f: e.b * t.e + e.d * t.f + e.f,
      };
    }
    static Inverse(e) {
      let t = e.a * e.d - e.b * e.c;
      return {
        a: e.d / t,
        b: -(e.b / t),
        c: -(e.c / t),
        d: e.a / t,
        e: -((e.d * e.e - e.c * e.f) / t),
        f: (e.b * e.e - e.a * e.f) / t,
      };
    }
    static Absolute(e) {
      let t = e.a * e.d - e.b * e.c;
      return {
        a: e.d / t,
        b: -(e.b / t),
        c: -(e.c / t),
        d: e.a / t,
        e: (e.d * e.e - e.c * e.f) / t,
        f: -((e.b * e.e - e.a * e.f) / t),
      };
    }
    static Compose(...e) {
      let t = s.Identity();
      for (let n = 0, r = e.length; n < r; n++) t.multiply(e[n]);
      return t;
    }
    static Point(e) {
      return new o.l(e.e, e.f);
    }
    static Rotation(e) {
      let t;
      if (0 !== e.a || 0 !== e.c) {
        let n = (e.a * e.a + e.c * e.c) ** 0.5;
        t = Math.acos(e.a / n) * (e.c > 0 ? -1 : 1);
      } else if (0 !== e.b || 0 !== e.d) {
        let n = (e.b * e.b + e.d * e.d) ** 0.5;
        t = i.sK + Math.acos(e.b / n) * (e.d > 0 ? -1 : 1);
      } else t = 0;
      return (0, i.yD)(t);
    }
    static Decompose(e) {
      let t, n, r;
      if (0 !== e.a || 0 !== e.c) {
        let i = (e.a * e.a + e.c * e.c) ** 0.5;
        ((t = i), (n = (e.a * e.d - e.b * e.c) / i), (r = Math.acos(e.a / i) * (e.c > 0 ? -1 : 1)));
      } else if (0 !== e.b || 0 !== e.d) {
        let o = (e.b * e.b + e.d * e.d) ** 0.5;
        ((t = (e.a * e.d - e.b * e.c) / o),
          (n = o),
          (r = i.sK + Math.acos(e.b / o) * (e.d > 0 ? -1 : 1)));
      } else ((t = 0), (n = 0), (r = 0));
      return { x: e.e, y: e.f, scaleX: t, scaleY: n, rotation: (0, i.yD)(r) };
    }
    static Smooth(e, t = 1e10) {
      return (
        (e.a = Math.round(e.a * t) / t),
        (e.b = Math.round(e.b * t) / t),
        (e.c = Math.round(e.c * t) / t),
        (e.d = Math.round(e.d * t) / t),
        (e.e = Math.round(e.e * t) / t),
        (e.f = Math.round(e.f * t) / t),
        e
      );
    }
    static toCssString(e) {
      return `matrix(${(0, i.WM)(e.a)}, ${(0, i.WM)(e.b)}, ${(0, i.WM)(e.c)}, ${(0, i.WM)(e.d)}, ${(0, i.WM)(e.e)}, ${(0, i.WM)(e.f)})`;
    }
    static applyToPoint(e, t) {
      return new o.l(e.a * t.x + e.c * t.y + e.e, e.b * t.x + e.d * t.y + e.f, t.z);
    }
    static applyToXY(e, t, n) {
      return [e.a * t + e.c * n + e.e, e.b * t + e.d * n + e.f];
    }
    static applyToPoints(e, t) {
      return t.map((t) => new o.l(e.a * t.x + e.c * t.y + e.e, e.b * t.x + e.d * t.y + e.f, t.z));
    }
    static applyToBounds(e, t) {
      return new r.az(e.e + t.minX, e.f + t.minY, t.width, t.height);
    }
    static From(e) {
      return new s(e.a, e.b, e.c, e.d, e.e, e.f);
    }
    static Cast(e) {
      return e instanceof s ? e : s.From(e);
    }
  }
};
export default factory;
