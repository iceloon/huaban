// Webpack 57991
const factory = (e, t, n) => {
  n.d(t, { o: () => p });
  var r = n(12115),
    o = n(4390),
    u = n(55270),
    s = n(84052),
    l = n(72924),
    a = n(69938),
    i = n(36050),
    c = n(62081),
    d = n(26713);
  let p = r.forwardRef(function (e, t) {
    let { render: n, className: r, style: p, ...f } = e,
      g = (0, o.g)(),
      { side: v, align: h } = (0, u.s)(),
      x = g.useState("open"),
      C = g.useState("instantType"),
      S = g.useState("transitionStatus"),
      R = g.useState("popupProps"),
      y = g.useState("floatingRootContext"),
      P = g.useState("disabled"),
      m = g.useState("closeDelay");
    ((0, l.v)({
      open: x,
      ref: g.context.popupRef,
      onComplete() {
        x && g.context.onOpenChangeComplete?.(!0);
      },
    }),
      (0, c.a)(y, { enabled: !P, closeDelay: m }));
    let b = g.useStateSetter("popupElement");
    return (0, a.o)("div", e, {
      state: { open: x, side: v, align: h, instant: C, transitionStatus: S },
      ref: [t, g.context.popupRef, b],
      props: [d.Ls, R, (0, i.d)(S), f],
      stateAttributesMapping: s.LM,
    });
  });
};
export default factory;
