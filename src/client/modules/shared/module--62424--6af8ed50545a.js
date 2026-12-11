// Webpack 62424
const factory = (e, t, n) => {
  n.d(t, { i: () => l });
  var r = n(84052),
    i = n(69938),
    o = n(36050);
  function l(
    e,
    t,
    { styles: n, transitionStatus: u, props: s, refs: c, hidden: a, inert: f = !1 },
  ) {
    let d = { ...n };
    return (
      f && (d.pointerEvents = "none"),
      (0, i.o)("div", e, {
        state: t,
        ref: c,
        props: [{ role: "presentation", hidden: a, style: d }, (0, o.d)(u), s],
        stateAttributesMapping: r.GW,
      })
    );
  }
};
export default factory;
