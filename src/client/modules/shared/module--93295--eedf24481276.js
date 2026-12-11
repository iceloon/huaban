// Webpack 93295
const factory = (e, t, n) => {
  n.d(t, { o: () => d });
  var r = n(12115),
    o = n(4390),
    u = n(55270),
    s = n(42258),
    l = n(96206),
    a = n(69679),
    i = n(62424),
    c = n(95155);
  let d = r.forwardRef(function (e, t) {
    let {
        render: n,
        className: d,
        anchor: p,
        positionMethod: f = "absolute",
        side: g = "top",
        align: v = "center",
        sideOffset: h = 0,
        alignOffset: x = 0,
        collisionBoundary: C = "clipping-ancestors",
        collisionPadding: S = 5,
        arrowPadding: R = 5,
        sticky: y = !1,
        disableAnchorTracking: P = !1,
        collisionAvoidance: m = a.Pe,
        style: b,
        ...O
      } = e,
      E = (0, o.g)(),
      T = (0, l.a)(),
      k = E.useState("open"),
      I = E.useState("mounted"),
      w = E.useState("trackCursorAxis"),
      M = E.useState("disableHoverablePopup"),
      A = E.useState("floatingRootContext"),
      j = E.useState("instantType"),
      H = E.useState("transitionStatus"),
      D = E.useState("adaptiveOrigin"),
      B = (0, s.s)({
        anchor: p,
        positionMethod: f,
        floatingRootContext: A,
        mounted: I,
        side: g,
        sideOffset: h,
        align: v,
        alignOffset: x,
        collisionBoundary: C,
        collisionPadding: S,
        sticky: y,
        arrowPadding: R,
        disableAnchorTracking: P,
        keepMounted: T,
        collisionAvoidance: m,
        adaptiveOrigin: D,
      }),
      K = r.useMemo(
        () => ({
          open: k,
          side: B.side,
          align: B.align,
          anchorHidden: B.anchorHidden,
          instant: "none" !== w ? "tracking-cursor" : j,
        }),
        [k, B.side, B.align, B.anchorHidden, w, j],
      ),
      N = (0, i.i)(e, K, {
        styles: B.positionerStyles,
        transitionStatus: H,
        props: O,
        refs: [t, E.useStateSetter("positionerElement")],
        hidden: !I,
        inert: !k || "both" === w || M,
      });
    return (0, c.jsx)(u.v.Provider, { value: B, children: N });
  });
};
export default factory;
