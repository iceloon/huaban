// Webpack 81962
const factory = (e, t, n) => {
  "use strict";
  n.d(t, {
    B8: () => g,
    HV: () => p,
    NC: () => a,
    Op: () => d,
    Rx: () => y,
    SU: () => c,
    j0: () => b,
    lq: () => l,
    oQ: () => f,
    vr: () => s,
    y5: () => u,
  });
  var r = n(93286),
    i = n(46195);
  function o(e, t, n, r, s = 1e-10) {
    let a = e.x - n.x,
      l = e.y - n.y,
      d = r.x - n.x,
      c = r.y - n.y,
      u = t.x - e.x,
      h = t.y - e.y,
      p = d * l - c * a,
      f = u * l - h * a,
      g = c * u - d * h;
    if (Math.abs(p) <= s || Math.abs(f) <= s || Math.abs(g) <= s) return null;
    let m = p / g,
      y = f / g;
    return m >= -s && m <= 1 + s && y >= -s && y <= 1 + s
      ? new i.l(e.x + m * u, e.y + m * h)
      : null;
  }
  function s(e, t, n, r) {
    let o = t.x - e.x,
      s = t.y - e.y,
      a = e.x - n.x,
      l = e.y - n.y,
      d = o * o + s * s,
      c = 2 * (o * a + s * l),
      u = c * c - 4 * d * (a * a + l * l - r * r);
    if (u <= 0) return null;
    let h = Math.sqrt(u),
      p = (-c + h) / (2 * d),
      f = (-c - h) / (2 * d);
    if ((p < 0 || p > 1) && (f < 0 || f > 1)) return null;
    let g = [];
    return (p >= 0 && p <= 1 && g.push(new i.l(e.x + o * p, e.y + s * p)),
    f >= 0 && f <= 1 && g.push(new i.l(e.x + o * f, e.y + s * f)),
    0 === g.length)
      ? null
      : g;
  }
  function a(e, t, n) {
    let r,
      i = [];
    for (let s = 0, a = n.length - 1; s < a; s++) (r = o(e, t, n[s], n[s + 1])) && i.push(r);
    return 0 === i.length ? null : i;
  }
  function l(e, t, n) {
    let r,
      i = [];
    for (let s = 1, a = n.length; s < a + 1; s++)
      (r = o(e, t, n[s - 1], n[s % n.length])) && i.push(r);
    return 0 === i.length ? null : i;
  }
  function d(e, t, n, r) {
    let o = n.x - e.x,
      s = n.y - e.y,
      a = Math.sqrt(o * o + s * s),
      l = (a * a - r * r + t * t) / (2 * a),
      d = Math.sqrt(t * t - l * l);
    return (
      (o /= a),
      (s /= a),
      [
        new i.l(e.x + o * l - s * d, e.y + s * l + o * d),
        new i.l(e.x + o * l + s * d, e.y + s * l - o * d),
      ]
    );
  }
  function c(e, t, n) {
    let r,
      i = [];
    for (let o = 0, a = n.length; o < a; o++)
      (r = s(n[o], n[(o + 1) % n.length], e, t)) && i.push(...r);
    return 0 === i.length ? null : i;
  }
  function u(e, t, n) {
    let r,
      i = [];
    for (let o = 1, a = n.length; o < a; o++) (r = s(n[o - 1], n[o], e, t)) && i.push(...r);
    return 0 === i.length ? null : i;
  }
  function h(e, t, n) {
    return (n.y - e.y) * (t.x - e.x) > (t.y - e.y) * (n.x - e.x);
  }
  function p(e, t, n, r) {
    return h(e, n, r) !== h(t, n, r) && h(e, t, n) !== h(e, t, r);
  }
  function f(e, t) {
    var n;
    let s,
      a,
      l,
      d = new Map();
    for (let n = 0, i = e.length; n < i; n++)
      if (((a = e[n]), (0, r.s3)(a, t))) {
        let e = m(a);
        d.has(e) || d.set(e, a);
      }
    for (let n = 0, i = t.length; n < i; n++)
      if (((a = t[n]), (0, r.s3)(a, e))) {
        let e = m(a);
        d.has(e) || d.set(e, a);
      }
    for (let n = 0, r = e.length; n < r; n++) {
      ((a = e[n]), (l = e[(n + 1) % e.length]));
      for (let e = 0, n = t.length; e < n; e++) {
        let n = o(a, l, t[e], t[(e + 1) % t.length]);
        if (null !== n) {
          let e = m(n);
          d.has(e) || d.set(e, n);
        }
      }
    }
    return 0 === d.size
      ? null
      : ((n = [...d.values()]),
        (s = i.l.Average(n)),
        n.sort((e, t) => i.l.Angle(s, e) - i.l.Angle(s, t)));
  }
  function g(e, t, n, r) {
    let i = new Map();
    for (let s = 0, a = n ? e.length : e.length - 1; s < a; s++) {
      let n = e[s],
        a = e[(s + 1) % e.length];
      for (let e = 0, s = r ? t.length : t.length - 1; e < s; e++) {
        let r = o(n, a, t[e], t[(e + 1) % t.length]);
        if (null !== r) {
          let e = m(r);
          i.has(e) || i.set(e, r);
        }
      }
    }
    return [...i.values()];
  }
  function m(e) {
    return `${e.x},${e.y}`;
  }
  function y(e, t) {
    let n, r;
    for (let i = 0, o = e.length; i < o; i++) {
      ((n = e[i]), (r = e[(i + 1) % o]));
      for (let e = 0, i = t.length; e < i; e++) if (p(n, r, t[e], t[(e + 1) % i])) return !0;
    }
    return !1;
  }
  function b(e, t) {
    let n, r;
    for (let i = 0, o = e.length; i < o; i++) {
      ((n = e[i]), (r = e[(i + 1) % o]));
      for (let e = 1, i = t.length; e < i; e++) if (p(n, r, t[e - 1], t[e])) return !0;
    }
    return !1;
  }
};
export default factory;
