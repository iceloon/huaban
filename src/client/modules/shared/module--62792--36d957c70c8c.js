// Webpack 62792
const factory = (e, t, a) => {
  a.d(t, { D5: () => s, PD: () => n, Si: () => r, U$: () => o, e5: () => i });
  let i = { left: 0, right: 0, top: 0, bottom: 0 };
  function n(e, t, a, i, n, r, s, o) {
    let l = { ...e },
      c = (t, a, i, n, r, s) => {
        let o = Math.max(0, 4096 - r - e[s]);
        l[t] = Math.min(o, Math.max(0, Math.round(e[t] + a * i * n)));
      };
    return (
      t.includes("left") && c("left", a, n, -1, s, "right"),
      t.includes("right") && c("right", a, n, 1, s, "left"),
      t.includes("top") && c("top", i, r, -1, o, "bottom"),
      t.includes("bottom") && c("bottom", i, r, 1, o, "top"),
      l
    );
  }
  function r(e, t, a) {
    return { width: e + a.left + a.right, height: t + a.top + a.bottom };
  }
  function s(e, t, a) {
    if (!Number.isFinite(a) || a <= 0) return i;
    let n = Math.max(e, Math.ceil(t * a)),
      r = Math.max(t, Math.ceil(e / a)),
      s = n - e,
      o = r - t;
    return {
      left: Math.floor(s / 2),
      right: Math.ceil(s / 2),
      top: Math.floor(o / 2),
      bottom: Math.ceil(o / 2),
    };
  }
  function o(e, t, a) {
    let i = Math.max(0, Math.round(e * a) - e),
      n = Math.max(0, Math.round(t * a) - t);
    return {
      left: Math.floor(i / 2),
      right: Math.ceil(i / 2),
      top: Math.floor(n / 2),
      bottom: Math.ceil(n / 2),
    };
  }
};
export default factory;
