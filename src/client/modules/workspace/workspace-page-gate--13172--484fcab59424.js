// Webpack 13172 · WorkspacePageGate
const factory = (e, r, t) => {
  t.d(r, { WorkspacePageGate: () => p });
  var s = t(95155),
    n = t(90630),
    i = t(54747),
    a = t(89239),
    o = t(12115);
  let l = 2 * Math.PI,
    d = (0, o.memo)(function ({
      className: e,
      dotRadius: r = 1.5,
      dotSpacing: t = 14,
      cursorRadius: n = 500,
      cursorForce: i = 0.1,
      bulgeOnly: a = !0,
      bulgeStrength: d = 67,
      glowRadius: u = 160,
      sparkle: c = !1,
      waveAmplitude: p = 0,
      gradientFrom: h = "rgba(168, 85, 247, 0.35)",
      gradientTo: g = "rgba(180, 151, 207, 0.25)",
      glowColor: v = "#120F17",
      ...x
    }) {
      let f = (0, o.useId)(),
        m = `dot-field-glow-${f.replace(/:/g, "")}`,
        y = (0, o.useRef)(null),
        b = (0, o.useRef)(null),
        k = (0, o.useRef)([]),
        w = (0, o.useRef)({ x: -9999, y: -9999, prevX: -9999, prevY: -9999, speed: 0 }),
        j = (0, o.useRef)(null),
        _ = (0, o.useRef)({ w: 0, h: 0, offsetX: 0, offsetY: 0 }),
        z = (0, o.useRef)(0),
        R = (0, o.useRef)(0),
        M = (0, o.useRef)({
          dotRadius: r,
          dotSpacing: t,
          cursorRadius: n,
          cursorForce: i,
          bulgeOnly: a,
          bulgeStrength: d,
          sparkle: c,
          waveAmplitude: p,
          gradientFrom: h,
          gradientTo: g,
        });
      M.current = {
        dotRadius: r,
        dotSpacing: t,
        cursorRadius: n,
        cursorForce: i,
        bulgeOnly: a,
        bulgeStrength: d,
        sparkle: c,
        waveAmplitude: p,
        gradientFrom: h,
        gradientTo: g,
      };
      let C = (0, o.useRef)(null);
      return (
        (0, o.useEffect)(() => {
          let e,
            r = y.current;
          if (!r) return;
          let t = r.parentElement;
          if (!t) return;
          let s = r.getContext("2d", { alpha: !0 });
          if (!s) return;
          let n = b.current,
            i = Math.min(window.devicePixelRatio || 1, 2);
          function a() {
            (e && clearTimeout(e), (e = setTimeout(o, 100)));
          }
          function o() {
            let e = t.getBoundingClientRect(),
              n = Math.max(0, e.width),
              a = Math.max(0, e.height);
            ((r.width = Math.max(1, Math.floor(n * i))),
              (r.height = Math.max(1, Math.floor(a * i))),
              (r.style.width = `${n}px`),
              (r.style.height = `${a}px`),
              s.setTransform(i, 0, 0, i, 0, 0),
              (_.current = {
                w: n,
                h: a,
                offsetX: e.left + window.scrollX,
                offsetY: e.top + window.scrollY,
              }),
              d(n, a));
          }
          function d(e, r) {
            let t = M.current,
              s = t.dotRadius + t.dotSpacing,
              n = Math.floor(e / s),
              i = Math.floor(r / s),
              a = (e % s) / 2,
              o = (r % s) / 2,
              l = Array(i * n),
              d = 0;
            for (let e = 0; e < i; e += 1)
              for (let r = 0; r < n; r += 1) {
                let t = a + r * s + s / 2,
                  n = o + e * s + s / 2;
                ((l[d] = { ax: t, ay: n, sx: t, sy: n, vx: 0, vy: 0, x: t, y: n }), (d += 1));
              }
            k.current = l;
          }
          function u(e) {
            let r = _.current;
            ((w.current.x = e.pageX - r.offsetX), (w.current.y = e.pageY - r.offsetY));
          }
          let c = setInterval(function () {
              let e = w.current,
                r = e.prevX - e.x,
                t = e.prevY - e.y,
                s = Math.sqrt(r * r + t * t);
              ((e.speed += (s - e.speed) * 0.5),
                e.speed < 0.001 && (e.speed = 0),
                (e.prevX = e.x),
                (e.prevY = e.y));
            }, 20),
            p = 0;
          return (
            o(),
            window.addEventListener("resize", a),
            window.addEventListener("mousemove", u, { passive: !0 }),
            (j.current = requestAnimationFrame(function e() {
              p += 1;
              let r = k.current,
                t = w.current,
                { w: i, h: a } = _.current,
                o = M.current,
                d = 0.02 * p,
                u = Math.min(t.speed / 5, 1);
              ((R.current += (u - R.current) * 0.06), R.current < 0.001 && (R.current = 0));
              let c = R.current;
              ((z.current += (c - z.current) * 0.08),
                n &&
                  (n.setAttribute("cx", String(t.x)),
                  n.setAttribute("cy", String(t.y)),
                  (n.style.opacity = String(z.current))),
                s.clearRect(0, 0, i, a));
              let h = s.createLinearGradient(0, 0, i, a);
              (h.addColorStop(0, o.gradientFrom),
                h.addColorStop(1, o.gradientTo),
                (s.fillStyle = h),
                s.beginPath());
              let g = o.cursorRadius * o.cursorRadius,
                v = o.dotRadius / 2;
              for (let e = 0; e < r.length; e += 1) {
                let n = r[e],
                  i = t.x - n.ax,
                  a = t.y - n.ay,
                  u = i * i + a * a;
                if (u < g && c > 0.01) {
                  let e = Math.sqrt(u);
                  if (o.bulgeOnly) {
                    let r = 1 - e / o.cursorRadius,
                      t = r * r * o.bulgeStrength * c,
                      s = Math.atan2(a, i);
                    ((n.sx += (n.ax - Math.cos(s) * t - n.sx) * 0.15),
                      (n.sy += (n.ay - Math.sin(s) * t - n.sy) * 0.15));
                  } else {
                    let r = Math.atan2(a, i),
                      s = (500 / Math.max(e, 1)) * (t.speed * o.cursorForce);
                    ((n.vx += -(Math.cos(r) * s)), (n.vy += -(Math.sin(r) * s)));
                  }
                } else
                  o.bulgeOnly && ((n.sx += (n.ax - n.sx) * 0.1), (n.sy += (n.ay - n.sy) * 0.1));
                o.bulgeOnly ||
                  ((n.vx *= 0.9),
                  (n.vy *= 0.9),
                  (n.x = n.ax + n.vx),
                  (n.y = n.ay + n.vy),
                  (n.sx += (n.x - n.sx) * 0.1),
                  (n.sy += (n.y - n.sy) * 0.1));
                let h = n.sx,
                  x = n.sy;
                o.waveAmplitude > 0 &&
                  ((x += Math.sin(0.03 * n.ax + d) * o.waveAmplitude),
                  (h += Math.cos(0.03 * n.ay + 0.7 * d) * o.waveAmplitude * 0.5));
                let f = o.sparkle && (((0x9e3779b1 * e) ^ (p >> 3)) >>> 0) % 100 < 3 ? 1.8 * v : v;
                (s.moveTo(h + f, x), s.arc(h, x, f, 0, l));
              }
              (s.fill(), (j.current = requestAnimationFrame(e)));
            })),
            (C.current = () => {
              let { w: e, h: r } = _.current;
              e > 0 && r > 0 && d(e, r);
            }),
            () => {
              (null !== j.current && cancelAnimationFrame(j.current),
                clearInterval(c),
                e && clearTimeout(e),
                window.removeEventListener("resize", a),
                window.removeEventListener("mousemove", u),
                (C.current = null));
            }
          );
        }, []),
        (0, o.useEffect)(() => {
          C.current?.();
        }, [r, t]),
        (0, s.jsxs)("div", {
          className: ["dot-field-container", e].filter(Boolean).join(" "),
          ...x,
          children: [
            (0, s.jsx)("canvas", {
              ref: y,
              style: {
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
              },
              "aria-hidden": "true",
            }),
            (0, s.jsxs)("svg", {
              style: {
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
              },
              "aria-hidden": "true",
              children: [
                (0, s.jsx)("defs", {
                  children: (0, s.jsxs)("radialGradient", {
                    id: m,
                    children: [
                      (0, s.jsx)("stop", { offset: "0%", stopColor: v }),
                      (0, s.jsx)("stop", { offset: "100%", stopColor: "transparent" }),
                    ],
                  }),
                }),
                (0, s.jsx)("circle", {
                  ref: b,
                  cx: "-9999",
                  cy: "-9999",
                  r: u,
                  fill: `url(#${m})`,
                  style: { opacity: 0, willChange: "opacity" },
                }),
              ],
            }),
          ],
        })
      );
    });
  const { WorkspaceChooser } = t('@huaban/workspace-chooser');
  function u(props) {
    return WorkspaceChooser(props, { h: o.createElement, Background: d, Button: a.$, Icon: i.n,
      icons: { folder: n.uGXJ, files: { '.md': n.JS86, '.png': n.ExNZ, '.mp4': n.AWL8 } } });
  }
  d.displayName = 'DotField';
  const c = t(73885);
  function p({ children: e }) {
    let r = (0, c.hA)();
    return "ready" === r.state.status
      ? e
      : (0, s.jsx)(u, {
          state: r.state,
          onChoose: () => void r.chooseFolder(),
          onReauthorize: () => void r.reauthorize(),
          onRetry: () => void r.retry(),
        });
  }
};
export default factory;
