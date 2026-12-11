// Webpack 44500
const factory = (e, t, n) => {
  n.d(t, { KV: () => b });
  var r = n(95155),
    a = n(12115);
  function i(e, t) {
    let n = 43758.5453 * Math.sin(12.9898 * e + 78.233 * t);
    return n - Math.floor(n);
  }
  function o(e, t, n, r, a) {
    let i = Math.sin(t),
      o = Math.cos(t),
      s = Math.sin(e),
      l = Math.cos(e);
    return (e, t, h) => {
      let u = -e * s + h * l;
      return [n + (e * l + h * s) * a, r - (t * o - u * i) * a, t * i + u * o];
    };
  }
  function s(e, t, n, r = 0.3) {
    for (let a of (t.sort((e, t) => e.z - t.z), t)) {
      let t = a.a ?? 1;
      if (t < 0.02) continue;
      let i = Math.min(1, Math.max(0, a.white)),
        o = Math.round((n ? 1 - i : i) * 255);
      ((e.fillStyle = `rgba(${o},${o},${o},${t})`),
        e.beginPath(),
        e.arc(a.x, a.y, Math.max(r, a.r), 0, 2 * Math.PI),
        e.fill());
    }
  }
  function l(e, t) {
    return (e / 300) ** t;
  }
  function h(e) {
    let t = e.length,
      n = [],
      r = 0;
    for (let a = 0; a < t; a++) {
      let i = e[a],
        o = e[(a + 1) % t],
        s = Math.hypot(o[0] - i[0], o[1] - i[1]);
      (n.push(s), (r += s));
    }
    return (a) => {
      let i = a * r,
        o = 0;
      for (; i > n[o] && o < t - 1; ) ((i -= n[o]), o++);
      let s = e[o],
        l = e[(o + 1) % t],
        h = n[o] ? Math.min(1, i / n[o]) : 0;
      return [s[0] + (l[0] - s[0]) * h, s[1] + (l[1] - s[1]) * h];
    };
  }
  let u = [
      (e) => {
        let t = -Math.PI / 2 + 2 * e * Math.PI;
        return [0.24 * Math.cos(t), 0.24 * Math.sin(t)];
      },
      h([
        [0, -0.26],
        [0.24, 0.16],
        [-0.24, 0.16],
      ]),
      h([
        [0, -0.2],
        [0.2, -0.2],
        [0.2, 0.2],
        [-0.2, 0.2],
        [-0.2, -0.2],
      ]),
    ],
    c = {
      orbits: (e, t, n, r, a) => {
        let h = (t / 2) * 0.82,
          u = o(0.12 * n, 0.3, t / 2, t / 2, 1),
          c = l(t, a.rsPow ?? 0.6),
          d = [],
          f = a.orbitN ?? 12,
          p = a.ghostN ?? 40,
          M = a.particles ?? 3;
        for (let e = 0; e < f; e++) {
          let t = i(e, 1.7),
            r = i(e, 5.2),
            o = i(e, 8.9),
            s = h * (0.45 + 0.52 * t),
            l = 2 * t * Math.PI,
            f = Math.acos(2 * r - 1),
            m = Math.sin(f) * Math.cos(l),
            g = Math.cos(f),
            v = Math.sin(f) * Math.sin(l),
            y = -g,
            x = m,
            b = Math.max(1e-6, Math.sqrt(y * y + x * x));
          y /= b;
          let w = 0 * g - v * (x /= b),
            k = v * y - 0 * m,
            P = m * x - g * y,
            R = (0.25 + 0.55 * o) * (o > 0.5 ? 1 : -1);
          for (let e = 0; e < p; e++) {
            let t = (e / p) * 2 * Math.PI,
              [n, r, i] = u(
                (y * Math.cos(t) + w * Math.sin(t)) * s,
                (x * Math.cos(t) + k * Math.sin(t)) * s,
                (0 * Math.cos(t) + P * Math.sin(t)) * s,
              ),
              o = (i / s + 1) / 2;
            d.push({
              x: n,
              y: r,
              z: i,
              r: (a.ghostR ?? 0.9) * c,
              white: 0.72,
              a: (a.ghostA ?? 0.5) * (0.4 + 0.6 * o),
            });
          }
          for (let e = 0; e < M; e++) {
            let t = n * R + (e / M) * 2 * Math.PI + 6 * r,
              [i, o, l] = u(
                (y * Math.cos(t) + w * Math.sin(t)) * s,
                (x * Math.cos(t) + k * Math.sin(t)) * s,
                (0 * Math.cos(t) + P * Math.sin(t)) * s,
              ),
              h = (l / s + 1) / 2;
            d.push({
              x: i,
              y: o,
              z: l,
              r: ((a.partR ?? 1.2) + (a.partRDepth ?? 1.6) * h) * c,
              white: 0.3 - 0.22 * h,
            });
          }
        }
        s(e, d, r, a.rMin);
      },
      globe: (e, t, n, r, a) => {
        let i = 0.4 + 0.06 * Math.sin(0.35 * n),
          h = o(0.5 * n, i, t / 2, t / 2, (t / 2) * 0.82),
          u = n * (0.5 + 1.2 * (a.scanMul ?? 1)),
          c = l(t, a.rsPow ?? 0.6),
          d = a.dimBase ?? 1,
          f = [],
          p = a.latRings ?? 17,
          M = a.lonDensity ?? 44;
        for (let e = 0; e <= p; e++) {
          let t = -Math.PI / 2 + (e / p) * Math.PI,
            r = Math.cos(t),
            i = Math.sin(t),
            o = Math.max(1, Math.round(Math.abs(r) * M));
          for (let e = 0; e < o; e++) {
            var m;
            let t = (e / o) * 2 * Math.PI,
              [s, l, p] = h(r * Math.cos(t), i, r * Math.sin(t)),
              M = (p + 1) / 2,
              g = Math.atan2(Math.sin((m = t + 0.5 * n) - u), Math.cos(m - u)),
              v = Math.exp(-(g * g) / 0.18) * Math.max(0, p);
            f.push({
              x: s,
              y: l,
              z: p,
              r: ((a.rBase ?? 0.6) + (a.rDepth ?? 1.7) * M + (a.rBoost ?? 1) * v) * c,
              white: (a.inkFar ?? 0.62) - (a.inkSpan ?? 0.54) * M,
              a: d + (1 - d) * Math.min(1, v),
            });
          }
        }
        s(e, f, r, a.rMin);
      },
      rubik: (e, t, n, r, a) => {
        let h = o(0.55 * n, 0.35 + 0.1 * Math.sin(0.9 * n), t / 2, t / 2, (t / 2) * 0.82),
          u = l(t, a.rsPow ?? 0.6),
          c = a.moveCount ?? 14,
          d = (function (e) {
            let t = [];
            for (let n = 0; n < e; n++) {
              let e = Math.min(2, Math.floor(3 * i(n, 2.3))),
                r = -1 + 0.5 * Math.min(3, Math.floor(4 * i(n, 5.9))),
                a = 0.5 > i(n, 7.7) ? 1 : -1;
              t.push({ axis: e, lo: r, hi: r + 0.5, ang: (a * Math.PI) / 2 });
            }
            return t;
          })(c),
          f = (function (e, t) {
            let n = e % (2 * t * 0.42 + 1.2),
              r = Array(t).fill(0),
              a = -1;
            if (n < 2 * t * 0.42) {
              let e = Math.floor(n / 0.42),
                i = 1 - (1 - Math.min(1, (n - 0.42 * e) / 0.42 / 0.7)) ** 3;
              if (e < t) {
                for (let t = 0; t < e; t++) r[t] = 1;
                ((r[e] = i), (a = e));
              } else {
                let n = 2 * t - 1 - e;
                for (let e = 0; e < n; e++) r[e] = 1;
                ((r[n] = 1 - i), (a = n));
              }
            }
            return { amount: r, active: a };
          })(n, c),
          p = [],
          M = a.latRings ?? 15,
          m = a.lonDensity ?? 40;
        for (let e = 0; e <= M; e++) {
          let t = -Math.PI / 2 + (e / M) * Math.PI,
            n = Math.cos(t),
            r = Math.sin(t),
            i = Math.max(1, Math.round(Math.abs(n) * m));
          for (let e = 0; e < i; e++) {
            let t = (e / i) * 2 * Math.PI,
              [o, s, l, c] = (function (e, t, n) {
                let [r, a, i] = e,
                  o = !1;
                for (let e = 0; e < t.length; e++) {
                  if (n.amount[e] <= 0) continue;
                  let s = t[e],
                    l = 0 === s.axis ? r : 1 === s.axis ? a : i;
                  if (l < s.lo || l >= s.hi) continue;
                  e === n.active && (o = !0);
                  let h = s.ang * n.amount[e],
                    u = Math.cos(h),
                    c = Math.sin(h);
                  if (0 === s.axis) {
                    let e = a * u - i * c;
                    ((i = a * c + i * u), (a = e));
                  } else if (1 === s.axis) {
                    let e = r * u + i * c;
                    ((i = -r * c + i * u), (r = e));
                  } else {
                    let e = r * u - a * c;
                    ((a = r * c + a * u), (r = e));
                  }
                }
                return [r, a, i, o];
              })([n * Math.cos(t), r, n * Math.sin(t)], d, f),
              [M, m, g] = h(o, s, l),
              v = (g + 1) / 2;
            p.push({
              x: M,
              y: m,
              z: g,
              r: ((a.rBase ?? 0.6) + (a.rDepth ?? 1.7) * v + (c ? (a.rActive ?? 0.3) : 0)) * u,
              white: (a.inkFar ?? 0.62) - (a.inkSpan ?? 0.54) * v - 0.14 * !!c,
            });
          }
        }
        s(e, p, r, a.rMin);
      },
      wave: (e, t, n, r, a) => {
        let i = (t / 2) * 0.874,
          h = o(0.18 * n, 0.38, t / 2, t / 2, 1),
          u = l(t, a.rsPow ?? 0.6),
          c = [],
          d = a.rings ?? 15,
          f = a.lonDensity ?? 40;
        for (let e = 0; e <= d; e++) {
          let t = -Math.PI / 2 + (e / d) * Math.PI,
            r = Math.cos(t),
            o = Math.sin(t),
            s = 0.62 * Math.sin(2.1 * n - 0.52 * e) + 0.38 * Math.sin(1.27 * n + 0.83 * e),
            l = i * (0.88 + 0.105 * s),
            p = Math.max(1, Math.round(Math.abs(r) * f));
          for (let e = 0; e < p; e++) {
            let t = (e / p) * 2 * Math.PI,
              [n, d, f] = h(r * Math.cos(t) * l, o * l, r * Math.sin(t) * l),
              M = (f / i + 1) / 2,
              m = Math.max(0, s);
            c.push({
              x: n,
              y: d,
              z: f,
              r: ((a.rBase ?? 0.6) + (a.rDepth ?? 1.7) * M) * (1 + 0.4 * m) * u,
              white: 0.66 - 0.56 * M - 0.1 * m,
            });
          }
        }
        s(e, c, r, a.rMin);
      },
      ribbon: (e, t, n, r, a) => {
        let i = (t / 2) * 0.78,
          h = a.spin ?? 1,
          u = o(0.1 * n * h, 0.3, t / 2, t / 2, 1),
          c = l(t, a.rsPow ?? 0.6),
          d = [],
          f = a.ghostN ?? 150;
        for (let e = 0; e < f; e++) {
          let t = (function (e, t) {
              let n = 1 - (2 * (e + 0.5)) / t,
                r = Math.sqrt(1 - n * n),
                a = Math.PI * (3 - Math.sqrt(5)) * e;
              return [r * Math.cos(a), n, r * Math.sin(a)];
            })(e, f),
            [n, r, a] = u(t[0] * i, t[1] * i, t[2] * i),
            o = (a / i + 1) / 2;
          d.push({ x: n, y: r, z: a, r: 0.8 * c, white: 0.78, a: 0.1 + 0.22 * o });
        }
        let p = 0.24 * n * h,
          M = 0.55 + 0.3 * Math.sin(0.18 * n) * h,
          m = Math.cos(p),
          g = Math.sin(p),
          v = -g * Math.sin(M),
          y = Math.cos(M),
          x = m * Math.sin(M),
          b = 0 * x - g * y,
          w = g * v - m * x,
          k = m * y - 0 * v,
          P = a.lanes ?? 5,
          R = a.segs ?? 88,
          z = Math.max(1, Math.round(P * (a.bandMul ?? 1)));
        for (let e = 0; e < z; e++) {
          let t = (e - (z - 1) / 2) * 0.075,
            r = Math.abs(e - (z - 1) / 2) / Math.max(1, (z - 1) / 2);
          for (let o = 0; o < R; o++) {
            let s = (o / R) * 2 * Math.PI,
              l =
                t +
                (0.16 * Math.sin(3 * s - 1.7 * n + 0.22 * e) + 0.07 * Math.sin(5 * s + 1.1 * n)) *
                  (a.wobMul ?? 1),
              h = m * Math.cos(s) + v * Math.sin(s) + b * l,
              f = 0 * Math.cos(s) + y * Math.sin(s) + w * l,
              p = g * Math.cos(s) + x * Math.sin(s) + k * l,
              M = Math.sqrt(h * h + f * f + p * p),
              [P, z, D] = u((h / M) * i, (f / M) * i, (p / M) * i),
              E = (D / i + 1) / 2;
            d.push({
              x: P,
              y: z,
              z: D,
              r: ((a.rBase ?? 1.1) + (a.rDepth ?? 1.7) * E) * (1 - 0.25 * r) * c,
              white: 0.52 - 0.44 * E + 0.18 * r,
              a: 0.4 + 0.6 * E,
            });
          }
        }
        s(e, d, r, a.rMin);
      },
      morph: (e, t, n, r, a) => {
        var i;
        let o = u.length,
          l = n % (2.3 * o),
          h = Math.floor(l / 2.3),
          c = l - 2.3 * h,
          d = c > 1.4 ? (i = (c - 1.4) / 0.9) * i * (3 - 2 * i) : 0,
          f = a.spread ?? 1,
          p = u[h],
          M = u[(h + 1) % o],
          m = [];
        for (let e = 0; e < 160; e++) {
          let t = e / 160,
            n = p(t),
            r = M(t);
          m.push([(n[0] + (r[0] - n[0]) * d) * f, (n[1] + (r[1] - n[1]) * d) * f]);
        }
        let g = [],
          v = 0;
        for (let e = 0; e < 160; e++) {
          let t = m[e],
            n = m[(e + 1) % 160],
            r = Math.hypot(n[0] - t[0], n[1] - t[1]);
          (g.push(r), (v += r));
        }
        let y = Math.max(6, Math.round(34 * (a.iconD ?? 1))),
          x = (a.rDot ?? 0.021) * 1.35 * f,
          b = 1 + 0.02 * Math.sin(3.1 * c),
          w = [],
          k = t / 2,
          P = 0,
          R = 0;
        for (let e = 0; e < y; e++) {
          let n = (e / y) * v;
          for (; R + g[P] < n && P < 159; ) ((R += g[P]), P++);
          let r = m[P],
            a = m[(P + 1) % 160],
            i = g[P] ? Math.min(1, (n - R) / g[P]) : 0,
            o = (r[0] + (a[0] - r[0]) * i) * b,
            s = (r[1] + (a[1] - r[1]) * i) * b;
          w.push({ x: k + o * t, y: k + s * t, z: 0, r: Math.max(0.35, x * t), white: 0.1 });
        }
        s(e, w, r, a.rMin);
      },
    },
    d = [
      ["latRings", "lonDensity"],
      ["rings", "lonDensity"],
      ["lanes", "segs"],
    ],
    f = ["orbitN", "ghostN"],
    p = ["iconD"],
    M = ["rBase", "rDepth", "rActive", "rDot", "ghostR", "partR", "partRDepth"],
    m = {
      globe: {
        latRings: 17,
        lonDensity: 44,
        rBase: 0.6,
        rDepth: 1.7,
        rBoost: 1,
        inkFar: 0.62,
        inkSpan: 0.54,
        rsPow: 0.6,
        rMin: 0.3,
      },
      orbits: {
        orbitN: 12,
        ghostN: 40,
        ghostR: 0.9,
        ghostA: 0.5,
        particles: 3,
        partR: 1.2,
        partRDepth: 1.6,
        rsPow: 0.6,
        rMin: 0.3,
      },
      rubik: {
        latRings: 15,
        lonDensity: 40,
        moveCount: 14,
        rBase: 0.6,
        rDepth: 1.7,
        rActive: 0.3,
        inkFar: 0.62,
        inkSpan: 0.54,
        rsPow: 0.6,
        rMin: 0.3,
      },
      wave: { rings: 15, lonDensity: 40, rBase: 0.6, rDepth: 1.7, rsPow: 0.6, rMin: 0.3 },
      ribbon: { lanes: 5, segs: 88, ghostN: 150, rBase: 1.1, rDepth: 1.7, rsPow: 0.6, rMin: 0.3 },
      morph: { rDot: 0.021, iconD: 1, rMin: 0.25 },
    },
    g = {
      working: "orbits",
      searching: "globe",
      solving: "rubik",
      listening: "wave",
      composing: "ribbon",
      shaping: "morph",
    },
    v = {
      orbits: {
        64: { speed: 1.885, count: 1, size: 1 },
        20: { speed: 3.9, count: 0.238, size: 2.4 },
      },
      globe: {
        64: { speed: 2.015, count: 0.42, size: 1.15, extra: { scanMul: 4.08, dimBase: 0.45 } },
        20: { speed: 2.665, count: 0.105, size: 1.75, extra: { scanMul: 4.335, dimBase: 0.45 } },
      },
      rubik: {
        64: { speed: 1.82, count: 0.35, size: 1.05 },
        20: { speed: 1.95, count: 0.088, size: 1.9 },
      },
      wave: {
        64: { speed: 4.388, count: 0.341, size: 1 },
        20: { speed: 3.998, count: 0.105, size: 1.6 },
      },
      ribbon: {
        64: { speed: 2.34, count: 0.25, size: 0.85, extra: { spin: 0, bandMul: 3.9, wobMul: 1 } },
        20: {
          speed: 3.12,
          count: 0.051,
          size: 1.073,
          extra: { spin: 0, bandMul: 4.94, wobMul: 1 },
        },
      },
      morph: {
        64: { speed: 2.405, count: 0.54, size: 0.395, extra: { spread: 1.45 } },
        20: { speed: 2.08, count: 0.53, size: 1.011, extra: { spread: 1.45 } },
      },
    },
    y = new Map(),
    x = {
      working: "Working…",
      searching: "Searching…",
      solving: "Solving…",
      listening: "Listening…",
      composing: "Composing…",
      shaping: "Shaping…",
    };
  function b({
    state: e = "working",
    size: t = 64,
    theme: n = "auto",
    speed: i = 1,
    paused: o = !1,
    style: s,
    "aria-label": l,
    ...h
  }) {
    let u = (0, a.useRef)(null),
      w = (function (e, t) {
        let [n, r] = (0, a.useState)(!0);
        return (
          (0, a.useEffect)(() => {
            if ("dark" === e) return void r(!0);
            if ("light" === e) return void r(!1);
            let n = () => {
              r(
                (function (e) {
                  let t = e;
                  for (; t; ) {
                    let e = t.getAttribute("data-theme");
                    if ("dark" === e) return !0;
                    if ("light" === e) return !1;
                    if (t.classList.contains("dark")) return !0;
                    if (t.classList.contains("light")) return !1;
                    t = t.parentElement;
                  }
                  return null;
                })(t.current) ??
                  (typeof matchMedia > "u" || matchMedia("(prefers-color-scheme: dark)").matches),
              );
            };
            n();
            let a = "u" > typeof matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null,
              i = () => n();
            null == a || a.addEventListener("change", i);
            let o = null;
            return (
              "u" > typeof MutationObserver &&
                t.current &&
                (o = new MutationObserver(n)).observe(document.documentElement, {
                  attributes: !0,
                  attributeFilter: ["class", "data-theme"],
                  subtree: !0,
                }),
              () => {
                (null == a || a.removeEventListener("change", i), null == o || o.disconnect());
              }
            );
          }, [e, t]),
          n
        );
      })(n, u),
      k = (function () {
        let [e, t] = (0, a.useState)(!1);
        return (
          (0, a.useEffect)(() => {
            if (typeof matchMedia > "u") return;
            let e = matchMedia("(prefers-reduced-motion: reduce)");
            t(e.matches);
            let n = (e) => t(e.matches);
            return (e.addEventListener("change", n), () => e.removeEventListener("change", n));
          }, []),
          e
        );
      })();
    return (
      (0, a.useEffect)(() => {
        let n = u.current;
        if (!n) return;
        let r = Math.min(2, ("u" > typeof devicePixelRatio && devicePixelRatio) || 1);
        ((n.width = Math.round(t * r)), (n.height = Math.round(t * r)));
        let a = n.getContext("2d");
        if (!a) return;
        let {
            mode: s,
            speed: l,
            opts: h,
          } = (function (e, t) {
            let n = `${e}-${t}`,
              r = y.get(n);
            if (r) return r;
            let a = g[e],
              i = v[a][t],
              o = { ...m[a] };
            (1 !== i.count &&
              (o = (function (e, t) {
                let n = { ...e },
                  r = new Set(),
                  a = Math.sqrt(t);
                for (let [e, t] of d) {
                  let i = n[e],
                    o = n[t];
                  null == i ||
                    null == o ||
                    r.has(e) ||
                    r.has(t) ||
                    ((n[e] = Math.max(2, Math.round(i * a))),
                    (n[t] = Math.max(2, Math.round(o * a))),
                    r.add(e),
                    r.add(t));
                }
                for (let e of f) {
                  let a = n[e];
                  null == a || r.has(e) || (n[e] = Math.max(1, Math.round(a * t)));
                }
                for (let e of p) {
                  let r = n[e];
                  null != r && (n[e] = Math.max(0.02, r * t));
                }
                return n;
              })(o, i.count)),
              1 !== i.size &&
                (o = (function (e, t) {
                  let n = { ...e };
                  for (let e of M) {
                    let r = n[e];
                    null != r && (n[e] = r * t);
                  }
                  return ((n.rSizeMul = (n.rSizeMul ?? 1) * t), n);
                })(o, i.size)),
              i.extra && (o = { ...o, ...i.extra }));
            let s = { mode: a, speed: i.speed, opts: o };
            return (y.set(n, s), s);
          })(e, t),
          x = c[s],
          b = l * i,
          P = (e) => {
            (a.setTransform(r, 0, 0, r, 0, 0), a.clearRect(0, 0, t, t), x(a, t, e, w, h));
          };
        if (k) return void P(0.6);
        let R = 0,
          z = !1,
          D = () => {
            (P((performance.now() / 1e3) * b), z && (R = requestAnimationFrame(D)));
          },
          E = () => {
            z || o || ((z = !0), (R = requestAnimationFrame(D)));
          },
          I = () => {
            ((z = !1), cancelAnimationFrame(R));
          };
        P((performance.now() / 1e3) * b);
        let A = !0,
          S =
            "u" > typeof IntersectionObserver
              ? new IntersectionObserver(([e]) => {
                  (A = e.isIntersecting) && "hidden" !== document.visibilityState ? E() : I();
                })
              : null;
        null == S || S.observe(n);
        let C = () => {
          "hidden" === document.visibilityState ? I() : A && E();
        };
        return (
          document.addEventListener("visibilitychange", C),
          S || E(),
          () => {
            (I(), null == S || S.disconnect(), document.removeEventListener("visibilitychange", C));
          }
        );
      }, [e, t, w, i, o, k]),
      (0, r.jsx)("canvas", {
        ref: u,
        role: "img",
        "aria-label": l ?? x[e],
        style: { width: t, height: t, display: "block", ...s },
        ...h,
      })
    );
  }
};
export default factory;
