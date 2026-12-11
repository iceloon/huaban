// Webpack 93286
const factory = (e, t, n) => {
  "use strict";
  n.d(t, {
    $C: () => E,
    AQ: () => C,
    G8: () => o,
    IM: () => y,
    KM: () => m,
    Mg: () => A,
    PI: () => s,
    QX: () => u,
    VM: () => f,
    WM: () => M,
    YY: () => h,
    _B: () => j,
    cL: () => v,
    dw: () => d,
    g6: () => P,
    jw: () => w,
    nv: () => k,
    oj: () => L,
    qE: () => c,
    qe: () => b,
    rT: () => p,
    rg: () => g,
    rq: () => z,
    s3: () => I,
    sK: () => a,
    tR: () => S,
    uA: () => l,
    ul: () => i,
    yD: () => x,
    ye: () => T,
    yi: () => O,
  });
  var r = n(46195);
  function i(e) {
    return `${M(e.x)},${M(e.y)} `;
  }
  function o(e, t) {
    return `${M((e.x + t.x) / 2)},${M((e.y + t.y) / 2)} `;
  }
  let s = Math.PI,
    a = s / 2,
    l = 2 * s,
    d = Math.sin;
  function c(e, t, n) {
    return Math.max(t, void 0 !== n ? Math.min(e, n) : e);
  }
  function u(e, t = 1e10) {
    return e ? Math.round(e * t) / t : 0;
  }
  function h(e, t, n = 1e-6) {
    return Math.abs(e - t) <= n;
  }
  function p(e, t, n = 1e-6) {
    return e < t || h(e, t, n);
  }
  function f(e, t) {
    let n = Math.pow(e - t, 2) / Math.pow(e + t, 2);
    return s * (e + t) * (1 + (3 * n) / (10 + Math.sqrt(4 - 3 * n)));
  }
  function g(e) {
    return ((e %= l) < 0 ? (e += l) : 0 === e && (e = 0), e);
  }
  function m(e, t) {
    return ((e = g(e)) > (t = g(t)) && (t += l), t - e);
  }
  function y(e, t) {
    return l - m(e, t);
  }
  function b(e, t) {
    let n = (t - e) % l;
    return ((2 * n) % l) - n;
  }
  function x(e) {
    return (l + e) % l;
  }
  function v(e, t) {
    let n = l / t,
      r = (Math.floor((x(e) + n / 2) / n) * n) % l;
    return (r < s && (r += l), r > s && (r -= l), r);
  }
  function w(e, t) {
    let n = Math.abs(e - t) % (Math.PI / 2);
    return h(n, 0) || h(n, Math.PI / 2);
  }
  function S(e) {
    return (e * s) / 180;
  }
  function k(e) {
    return (180 * e) / s;
  }
  function C(e, t, n) {
    return new r.l(e.x, e.y).add(r.l.FromAngle(n, t));
  }
  function T(e, t, n) {
    let i = e / 2,
      o = t / 2,
      s = [],
      d = 1 / 0,
      c = -1 / 0,
      u = 1 / 0,
      h = -1 / 0;
    for (let e = 0; e < n; e++) {
      let t = -a + (l / n) * e,
        p = i + i * Math.cos(t),
        f = o + o * Math.sin(t);
      (p < d && (d = p),
        f < u && (u = f),
        p > c && (c = p),
        f > h && (h = f),
        s.push(new r.l(p, f)));
    }
    let p = c - d,
      f = h - u;
    if (0 != e - p || 0 != t - f)
      for (let n = 0; n < s.length; n++) {
        let r = s[n];
        ((r.x = ((r.x - d) / p) * e), (r.y = ((r.y - u) / f) * t));
      }
    return s;
  }
  function P(e, t, n, r) {
    return e < r && n < t;
  }
  function E(e, t, n, r) {
    let i = Math.max(e, n),
      o = Math.min(t, r);
    return i <= o ? [i, o] : null;
  }
  function _(e, t, n) {
    return (t.x - e.x) * (n.y - e.y) - (n.x - e.x) * (t.y - e.y);
  }
  function I(e, t) {
    let n,
      r,
      i = 0;
    for (let o = 0; o < t.length; o++) {
      if ((n = t[o]).x === e.x && n.y === e.y) return !0;
      ((r = t[(o + 1) % t.length]),
        n.y <= e.y
          ? r.y > e.y && _(n, r, e) > 0 && (i += 1)
          : r.y <= e.y && 0 > _(n, r, e) && (i -= 1));
    }
    return 0 !== i;
  }
  function M(e) {
    return Math.round(1e4 * e) / 1e4;
  }
  function A(e) {
    return Math.round(100 * e) / 100;
  }
  function j(e) {
    return Math.abs(e) < Number.MAX_SAFE_INTEGER;
  }
  function O(e, t, n, r) {
    let i;
    if (Math.abs(e) > s) {
      i = b(t, r);
      let o = b(r, n);
      return Math.abs(i) < Math.abs(o) ? i / e : (e - o) / e;
    }
    {
      let n = (i = b(t, r)) / e;
      return Math.sign(i) !== Math.sign(e) ? +(Math.abs(n) > 0.5) : n;
    }
  }
  function z(e, t, n, r) {
    let i = ((((t - e) % l) * 2) % l) - ((t - e) % l);
    return r ? (l - Math.abs(i)) * (n ? 1 : -1) : i;
  }
  function L(e, t, n) {
    let i = -2 * (e.x * (t.y - n.y) - e.y * (t.x - n.x) + t.x * n.y - n.x * t.y),
      o =
        ((e.x * e.x + e.y * e.y) * (n.y - t.y) +
          (t.x * t.x + t.y * t.y) * (e.y - n.y) +
          (n.x * n.x + n.y * n.y) * (t.y - e.y)) /
        i,
      s =
        ((e.x * e.x + e.y * e.y) * (t.x - n.x) +
          (t.x * t.x + t.y * t.y) * (n.x - e.x) +
          (n.x * n.x + n.y * n.y) * (e.x - t.x)) /
        i;
    return Number.isFinite(o) && Number.isFinite(s) ? new r.l(o, s) : null;
  }
};
export default factory;
