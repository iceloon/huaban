// Webpack 30030
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { w: () => o });
  var r = n(12115),
    i = n(69938);
  let o = r.forwardRef(function (e, t) {
    let { className: n, render: r, orientation: o = "horizontal", style: s, ...a } = e;
    return (0, i.o)("div", e, {
      state: { orientation: o },
      ref: t,
      props: [{ role: "separator", "aria-orientation": o }, a],
    });
  });
};
export default factory;
