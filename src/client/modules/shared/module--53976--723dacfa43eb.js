// Webpack 53976
const factory = (e, t, r) => {
  r.d(t, { W: () => l });
  var n = r(12115),
    o = r(95155);
  let l = n.forwardRef(function (e, t) {
    let r,
      { cutout: n, ...l } = e;
    if (n) {
      let e = n.getBoundingClientRect();
      r = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
    }
    return (0, o.jsx)("div", {
      ref: t,
      role: "presentation",
      "data-base-ui-inert": "",
      ...l,
      style: {
        position: "fixed",
        inset: 0,
        userSelect: "none",
        WebkitUserSelect: "none",
        clipPath: r,
      },
    });
  });
};
export default factory;
