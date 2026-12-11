// Webpack 59830
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { UB: () => c, Wj: () => d, az: () => o, mB: () => a, tU: () => s });
  var r = n(93286),
    i = n(46195);
  class o {
    constructor(e = 0, t = 0, n = 0, r = 0) {
      ((this.x = e), (this.y = t), (this.w = n), (this.h = r));
    }
    x = 0;
    y = 0;
    w = 0;
    h = 0;
    get point() {
      return new i.l(this.x, this.y);
    }
    set point(e) {
      ((this.x = e.x), (this.y = e.y));
    }
    get minX() {
      return this.x;
    }
    set minX(e) {
      this.x = e;
    }
    get left() {
      return this.x;
    }
    get midX() {
      return this.x + this.w / 2;
    }
    get maxX() {
      return this.x + this.w;
    }
    get right() {
      return this.x + this.w;
    }
    get minY() {
      return this.y;
    }
    set minY(e) {
      this.y = e;
    }
    get top() {
      return this.y;
    }
    get midY() {
      return this.y + this.h / 2;
    }
    get maxY() {
      return this.y + this.h;
    }
    get bottom() {
      return this.y + this.h;
    }
    get width() {
      return this.w;
    }
    set width(e) {
      this.w = e;
    }
    get height() {
      return this.h;
    }
    set height(e) {
      this.h = e;
    }
    get aspectRatio() {
      return this.width / this.height;
    }
    get center() {
      return new i.l(this.x + this.w / 2, this.y + this.h / 2);
    }
    set center(e) {
      ((this.x = e.x - this.w / 2), (this.y = e.y - this.h / 2));
    }
    get corners() {
      return [
        new i.l(this.x, this.y),
        new i.l(this.x + this.w, this.y),
        new i.l(this.x + this.w, this.y + this.h),
        new i.l(this.x, this.y + this.h),
      ];
    }
    get cornersAndCenter() {
      return [
        new i.l(this.x, this.y),
        new i.l(this.x + this.w, this.y),
        new i.l(this.x + this.w, this.y + this.h),
        new i.l(this.x, this.y + this.h),
        new i.l(this.x + this.w / 2, this.y + this.h / 2),
      ];
    }
    get sides() {
      let { corners: e } = this;
      return [
        [e[0], e[1]],
        [e[1], e[2]],
        [e[2], e[3]],
        [e[3], e[0]],
      ];
    }
    get size() {
      return new i.l(this.w, this.h);
    }
    isValid() {
      return (
        Number.isFinite(this.x) &&
        Number.isFinite(this.y) &&
        Number.isFinite(this.w) &&
        Number.isFinite(this.h)
      );
    }
    toFixed() {
      return (
        (this.x = (0, r.QX)(this.x)),
        (this.y = (0, r.QX)(this.y)),
        (this.w = (0, r.QX)(this.w)),
        (this.h = (0, r.QX)(this.h)),
        this
      );
    }
    setTo(e) {
      return ((this.x = e.x), (this.y = e.y), (this.w = e.w), (this.h = e.h), this);
    }
    set(e = 0, t = 0, n = 0, r = 0) {
      return ((this.x = e), (this.y = t), (this.w = n), (this.h = r), this);
    }
    expand(e) {
      let t = Math.min(this.x, e.x),
        n = Math.min(this.y, e.y),
        r = Math.max(this.x + this.w, e.x + e.w),
        i = Math.max(this.y + this.h, e.y + e.h);
      return ((this.x = t), (this.y = n), (this.w = r - t), (this.h = i - n), this);
    }
    expandBy(e) {
      return ((this.x -= e), (this.y -= e), (this.w += 2 * e), (this.h += 2 * e), this);
    }
    scale(e) {
      return ((this.x /= e), (this.y /= e), (this.w /= e), (this.h /= e), this);
    }
    clone() {
      let { x: e, y: t, w: n, h: r } = this;
      return new o(e, t, n, r);
    }
    translate(e) {
      return ((this.x += e.x), (this.y += e.y), this);
    }
    snapToGrid(e) {
      let t = Math.round(this.x / e) * e,
        n = Math.round(this.y / e) * e,
        r = Math.round((this.x + this.w) / e) * e,
        i = Math.round((this.y + this.h) / e) * e;
      ((this.minX = t),
        (this.minY = n),
        (this.width = Math.max(1, r - t)),
        (this.height = Math.max(1, i - n)));
    }
    collides(e) {
      return o.Collides(this, e);
    }
    contains(e) {
      return o.Contains(this, e);
    }
    includes(e) {
      return o.Includes(this, e);
    }
    containsPoint(e, t = 0) {
      return o.ContainsPoint(this, e, t);
    }
    getHandlePoint(e) {
      switch (e) {
        case "top_left":
          return new i.l(this.x, this.y);
        case "top_right":
          return new i.l(this.x + this.w, this.y);
        case "bottom_left":
          return new i.l(this.x, this.y + this.h);
        case "bottom_right":
          return new i.l(this.x + this.w, this.y + this.h);
        case "top":
          return new i.l(this.x + this.w / 2, this.y);
        case "right":
          return new i.l(this.x + this.w, this.y + this.h / 2);
        case "bottom":
          return new i.l(this.x + this.w / 2, this.y + this.h);
        case "left":
          return new i.l(this.x, this.y + this.h / 2);
      }
    }
    toJson() {
      return { x: this.x, y: this.y, w: this.w, h: this.h };
    }
    resize(e, t, n) {
      let { minX: r, minY: i, maxX: o, maxY: s } = this,
        { minX: a, minY: l, maxX: d, maxY: c } = this;
      switch (e) {
        case "left":
        case "top_left":
        case "bottom_left":
          a += t;
          break;
        case "right":
        case "top_right":
        case "bottom_right":
          d += t;
      }
      switch (e) {
        case "top":
        case "top_left":
        case "top_right":
          l += n;
          break;
        case "bottom":
        case "bottom_left":
        case "bottom_right":
          c += n;
      }
      let u = (c - l) / (s - i);
      if ((d - a) / (o - r) < 0) {
        let e = d;
        ((d = a), (a = e));
      }
      if (u < 0) {
        let e = c;
        ((c = l), (l = e));
      }
      ((this.minX = a),
        (this.minY = l),
        (this.width = Math.abs(d - a)),
        (this.height = Math.abs(c - l)));
    }
    union(e) {
      let t = Math.min(this.x, e.x),
        n = Math.min(this.y, e.y),
        r = Math.max(this.x + this.w, e.x + e.w),
        i = Math.max(this.y + this.h, e.y + e.h);
      return ((this.x = t), (this.y = n), (this.width = r - t), (this.height = i - n), this);
    }
    static From(e) {
      return new o(e.x, e.y, e.w, e.h);
    }
    static FromCenter(e, t) {
      return new o(e.x - t.x / 2, e.y - t.y / 2, t.x, t.y);
    }
    static FromPoints(e) {
      let t;
      if (0 === e.length) return new o();
      let n = 1 / 0,
        r = 1 / 0,
        i = -1 / 0,
        s = -1 / 0;
      for (let o = 0, a = e.length; o < a; o++)
        ((n = Math.min((t = e[o]).x, n)),
          (r = Math.min(t.y, r)),
          (i = Math.max(t.x, i)),
          (s = Math.max(t.y, s)));
      return new o(n, r, i - n, s - r);
    }
    static Expand(e, t) {
      let n = Math.min(t.minX, e.minX),
        r = Math.min(t.minY, e.minY);
      return new o(n, r, Math.max(t.maxX, e.maxX) - n, Math.max(t.maxY, e.maxY) - r);
    }
    static ExpandBy(e, t) {
      return new o(e.minX - t, e.minY - t, e.width + 2 * t, e.height + 2 * t);
    }
    static Collides(e, t) {
      return !(e.maxX < t.minX || e.minX > t.maxX || e.maxY < t.minY || e.minY > t.maxY);
    }
    static Contains(e, t) {
      return e.minX < t.minX && e.minY < t.minY && e.maxY > t.maxY && e.maxX > t.maxX;
    }
    static ContainsApproximately(e, t, n) {
      return (
        (0, r.rT)(e.minX, t.minX, n) &&
        (0, r.rT)(e.minY, t.minY, n) &&
        (0, r.rT)(t.maxX, e.maxX, n) &&
        (0, r.rT)(t.maxY, e.maxY, n)
      );
    }
    static Includes(e, t) {
      return o.Collides(e, t) || o.Contains(e, t);
    }
    static ContainsPoint(e, t, n = 0) {
      return !(t.x < e.minX - n || t.y < e.minY - n || t.x > e.maxX + n || t.y > e.maxY + n);
    }
    static Common(e) {
      let t = 1 / 0,
        n = 1 / 0,
        r = -1 / 0,
        i = -1 / 0;
      for (let o = 0; o < e.length; o++) {
        let s = e[o];
        ((t = Math.min(t, s.minX)),
          (n = Math.min(n, s.minY)),
          (r = Math.max(r, s.maxX)),
          (i = Math.max(i, s.maxY)));
      }
      return new o(t, n, r - t, i - n);
    }
    static Sides(e, t = 0) {
      let { corners: n } = e;
      return [
        [n[0], n[1]],
        [n[1], n[2]],
        [n[2], n[3]],
        [n[3], n[0]],
      ];
    }
    static Resize(e, t, n, r, i = !1) {
      let { minX: s, minY: a, maxX: l, maxY: d } = e,
        { minX: c, minY: u, maxX: h, maxY: p } = e;
      switch (t) {
        case "left":
        case "top_left":
        case "bottom_left":
          c += n;
          break;
        case "right":
        case "top_right":
        case "bottom_right":
          h += n;
      }
      switch (t) {
        case "top":
        case "top_left":
        case "top_right":
          u += r;
          break;
        case "bottom":
        case "bottom_left":
        case "bottom_right":
          p += r;
      }
      let f = (h - c) / (l - s),
        g = (p - u) / (d - a);
      if (i) {
        let e = (l - s) / (d - a),
          n = Math.abs(h - c),
          r = Math.abs(p - u),
          i = n * (g < 0 ? 1 : -1) * (1 / e),
          o = r * (f < 0 ? 1 : -1) * e,
          m = e < n / r;
        switch (t) {
          case "top_left":
            m ? (u = p + i) : (c = h + o);
            break;
          case "top_right":
            m ? (u = p + i) : (h = c - o);
            break;
          case "bottom_right":
            m ? (p = u - i) : (h = c - o);
            break;
          case "bottom_left":
            m ? (p = u - i) : (c = h + o);
            break;
          case "bottom":
          case "top": {
            let t = (c + h) / 2,
              n = r * e;
            ((c = t - n / 2), (h = t + n / 2));
            break;
          }
          case "left":
          case "right": {
            let t = (u + p) / 2,
              r = n / e;
            ((u = t - r / 2), (p = t + r / 2));
          }
        }
      }
      if (f < 0) {
        let e = h;
        ((h = c), (c = e));
      }
      if (g < 0) {
        let e = p;
        ((p = u), (u = e));
      }
      let m = new o(c, u, Math.abs(h - c), Math.abs(p - u));
      return {
        box: m,
        scaleX: +((m.width / e.width) * (f > 0 ? 1 : -1)).toFixed(5),
        scaleY: +((m.height / e.height) * (g > 0 ? 1 : -1)).toFixed(5),
      };
    }
    equals(e) {
      return o.Equals(this, e);
    }
    static Equals(e, t) {
      return t.x === e.x && t.y === e.y && t.w === e.w && t.h === e.h;
    }
    zeroFix() {
      return ((this.w = Math.max(1, this.w)), (this.h = Math.max(1, this.h)), this);
    }
    static ZeroFix(e) {
      return new o(e.x, e.y, Math.max(1, e.w), Math.max(1, e.h));
    }
  }
  function s(e) {
    switch (e) {
      case "top":
        return "bottom";
      case "bottom":
        return "top";
      case "top_left":
        return "bottom_left";
      case "top_right":
        return "bottom_right";
      case "bottom_left":
        return "top_left";
      case "bottom_right":
        return "top_right";
      default:
        return e;
    }
  }
  function a(e) {
    switch (e) {
      case "left":
        return "right";
      case "right":
        return "left";
      case "top_left":
        return "top_right";
      case "top_right":
        return "top_left";
      case "bottom_left":
        return "bottom_right";
      case "bottom_right":
        return "bottom_left";
      default:
        return e;
    }
  }
  let l = [
    "top",
    "top_right",
    "right",
    "bottom_right",
    "bottom",
    "bottom_left",
    "left",
    "top_left",
  ];
  function d(e, t) {
    let n = Math.round((t %= r.uA) / (r.PI / 4)),
      i = l.indexOf(e),
      o = l.length;
    return l[(((i + n) % o) + o) % o];
  }
  function c(e) {
    return "top_left" === e || "top_right" === e || "bottom_right" === e || "bottom_left" === e;
  }
};
export default factory;
