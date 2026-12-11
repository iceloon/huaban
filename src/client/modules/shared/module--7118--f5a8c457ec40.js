// Webpack 7118
const factory = (e, t, n) => {
  n.d(t, { i: () => f });
  var r = n(6791),
    i = n(64951),
    o = n(93093),
    l = n(92044);
  let u = 0.1 * 0.1;
  function s(e, t, n, r, i, o) {
    return r >= t != o >= t && e <= ((i - n) * (t - r)) / (o - r) + n;
  }
  function c(e, t, n, r, i, o, l, u, c, a) {
    let f = !1;
    return (
      s(e, t, n, r, i, o) && (f = !f),
      s(e, t, i, o, l, u) && (f = !f),
      s(e, t, l, u, c, a) && (f = !f),
      s(e, t, c, a, n, r) && (f = !f),
      f
    );
  }
  function a(e, t, n, r, i, o) {
    let l = Math.min(n, i),
      u = Math.max(n, i),
      s = Math.min(r, o),
      c = Math.max(r, o);
    return e >= l && e <= u && t >= s && t <= c;
  }
  function f(e = {}) {
    let { blockPointerEvents: t = !1 } = e,
      n = new i.E(),
      s = ({ x: e, y: t, placement: i, elements: s, onClose: f, nodeId: d, tree: p }) => {
        let g = i?.split("-")[0],
          h = !1,
          m = null,
          v = null,
          y = "u" > typeof performance ? performance.now() : 0;
        return function (i) {
          n.clear();
          let b = s.domReference,
            E = s.floating;
          if (!b || !E || null == g || null == e || null == t) return;
          let { clientX: x, clientY: w } = i,
            R = (0, o.EW)(i),
            T = "mouseleave" === i.type,
            S = (0, o.gR)(E, R),
            C = (0, o.gR)(b, R);
          if (S && ((h = !0), !T)) return;
          if (C && ((h = !1), !T)) {
            h = !0;
            return;
          }
          if (T && (0, r.vq)(i.relatedTarget) && (0, o.gR)(E, i.relatedTarget)) return;
          function P() {
            return !!(p && (0, l.CM)(p.nodesRef.current, d).length > 0);
          }
          function O() {
            P() || (n.clear(), f());
          }
          if (P()) return;
          let k = b.getBoundingClientRect(),
            I = E.getBoundingClientRect(),
            q = e > I.right - I.width / 2,
            M = t > I.bottom - I.height / 2,
            A = I.width > k.width,
            L = I.height > k.height,
            D = (A ? k : I).left,
            j = (A ? k : I).right,
            V = (L ? k : I).top,
            B = (L ? k : I).bottom;
          if (
            ("top" === g && t >= k.bottom - 1) ||
            ("bottom" === g && t <= k.top + 1) ||
            ("left" === g && e >= k.right - 1) ||
            ("right" === g && e <= k.left + 1)
          )
            return void O();
          let F = !1;
          switch (g) {
            case "top":
              F = a(x, w, D, k.top + 1, j, I.bottom - 1);
              break;
            case "bottom":
              F = a(x, w, D, I.top + 1, j, k.bottom - 1);
              break;
            case "left":
              F = a(x, w, I.right - 1, B, k.left + 1, V);
              break;
            case "right":
              F = a(x, w, k.right - 1, B, I.left + 1, V);
          }
          if (F) return;
          if (
            (h &&
              (!(x >= k.x) || !(x <= k.x + k.width) || !(w >= k.y) || !(w <= k.y + k.height))) ||
            (!T &&
              (function (e, t) {
                let n = performance.now(),
                  r = n - y;
                if (null === m || null === v || 0 === r) return ((m = e), (v = t), (y = n), !1);
                let i = e - m,
                  o = t - v;
                return ((m = e), (v = t), (y = n), i * i + o * o < r * r * u);
              })(x, w))
          )
            return void O();
          let K = !1;
          switch (g) {
            case "top": {
              let n = A ? 0.25 : 2,
                r = t + 0.5 + 1,
                i = q || A ? I.bottom - 0.5 : I.top,
                o = q ? (A ? I.bottom - 0.5 : I.top) : I.bottom - 0.5;
              K = c(
                x,
                w,
                A || q ? e + n : e - n,
                r,
                A ? e - n : q ? e + n : e - n,
                r,
                I.left,
                i,
                I.right,
                o,
              );
              break;
            }
            case "bottom": {
              let n = A ? 0.25 : 2,
                r = t - 0.5,
                i = q || A ? I.top + 0.5 : I.bottom,
                o = q ? (A ? I.top + 0.5 : I.bottom) : I.top + 0.5;
              K = c(
                x,
                w,
                A || q ? e + n : e - n,
                r,
                A ? e - n : q ? e + n : e - n,
                r,
                I.left,
                i,
                I.right,
                o,
              );
              break;
            }
            case "left": {
              let n = L ? 0.25 : 2,
                r = e + 0.5 + 1,
                i = M || L ? I.right - 0.5 : I.left,
                o = M ? (L ? I.right - 0.5 : I.left) : I.right - 0.5;
              K = c(
                x,
                w,
                i,
                I.top,
                o,
                I.bottom,
                r,
                L || M ? t + n : t - n,
                r,
                L ? t - n : M ? t + n : t - n,
              );
              break;
            }
            case "right": {
              let n = L ? 0.25 : 2,
                r = e - 0.5,
                i = M || L ? I.left + 0.5 : I.right,
                o = M ? (L ? I.left + 0.5 : I.right) : I.left + 0.5;
              K = c(
                x,
                w,
                r,
                L || M ? t + n : t - n,
                r,
                L ? t - n : M ? t + n : t - n,
                i,
                I.top,
                o,
                I.bottom,
              );
            }
          }
          K ? h || n.start(40, O) : O();
        };
      };
    return ((s.__options = { ...e, blockPointerEvents: t }), s);
  }
};
export default factory;
