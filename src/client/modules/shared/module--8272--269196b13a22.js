// Webpack 8272
const factory = (e, t, n) => {
  n.d(t, { U: () => u });
  var r = n(6791),
    o = n(48232);
  function u(e, t) {
    let n = (function (e) {
      let t = e.getBoundingClientRect(),
        n = (0, r.zk)(e);
      if (o.I) return t;
      let u = n.getComputedStyle(e, "::before"),
        l = n.getComputedStyle(e, "::after");
      if ("none" === u.content && "none" === l.content) return t;
      let a = parseFloat(u.width) || 0,
        i = parseFloat(u.height) || 0,
        s = parseFloat(l.width) || 0,
        c = parseFloat(l.height) || 0,
        d = Math.max(t.width, a, s),
        f = Math.max(t.height, i, c),
        p = d - t.width,
        g = f - t.height;
      return {
        left: t.left - p / 2,
        right: t.right + p / 2,
        top: t.top - g / 2,
        bottom: t.bottom + g / 2,
      };
    })(t);
    return (
      e.clientX >= n.left - 5 &&
      e.clientX <= n.right + 5 &&
      e.clientY >= n.top - 5 &&
      e.clientY <= n.bottom + 5
    );
  }
};
export default factory;
