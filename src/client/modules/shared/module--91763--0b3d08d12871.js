// Webpack 91763
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { U: () => b });
  var r = n(12115),
    i = n(96354),
    o = n(66652),
    s = n(80120),
    a = n(45594),
    l = n(65610),
    d = n(42258),
    c = n(34574),
    u = n(53976),
    h = n(76175),
    p = n(69679),
    f = n(73070),
    g = n(62424),
    m = n(15702),
    y = n(95155);
  let b = r.forwardRef(function (e, t) {
    let {
        render: n,
        className: b,
        style: x,
        anchor: v,
        positionMethod: w,
        side: S,
        align: k,
        sideOffset: C,
        alignOffset: T,
        collisionBoundary: P = "clipping-ancestors",
        collisionPadding: E,
        arrowPadding: _,
        sticky: I,
        disableAnchorTracking: M = !1,
        collisionAvoidance: A = p.Pe,
        ...j
      } = e,
      O = (0, a.s)(),
      z = (0, c.A)(),
      L = (0, s.fI)(),
      D = O.useState("floatingRootContext"),
      $ = O.useState("mounted"),
      F = O.useState("open"),
      R = O.useState("openChangeReason"),
      N = O.useState("activeTriggerElement"),
      B = O.useState("modal"),
      H = O.useState("openMethod"),
      U = O.useState("positionerElement"),
      W = O.useState("instantType"),
      Y = O.useState("transitionStatus"),
      K = O.useState("adaptiveOrigin"),
      V = r.useRef(null),
      X = (0, f.V)(U),
      q = (0, d.s)({
        anchor: v,
        floatingRootContext: D,
        positionMethod: w,
        mounted: $,
        side: S,
        sideOffset: C,
        align: k,
        alignOffset: T,
        arrowPadding: _,
        collisionBoundary: P,
        collisionPadding: E,
        sticky: I,
        disableAnchorTracking: M,
        keepMounted: z,
        nodeId: L,
        collisionAvoidance: A,
        adaptiveOrigin: K,
      }),
      G = D.useState("domReferenceElement");
    (0, o.g)(() => {
      let e = V.current;
      if ((G && (V.current = G), e && G && G !== e)) {
        O.set("instantType", void 0);
        let e = new AbortController();
        return (
          X(() => {
            O.set("instantType", "trigger-change");
          }, e.signal),
          () => {
            e.abort();
          }
        );
      }
    }, [G, X, O]);
    let J = !0 === B && R !== h.N7;
    (0, m.G)(F && J, "touch" === H, U, N);
    let Z = O.useStateSetter("positionerElement"),
      Q = { open: F, side: q.side, align: q.align, anchorHidden: q.anchorHidden, instant: W },
      ee = (0, g.i)(e, Q, {
        styles: q.positionerStyles,
        transitionStatus: Y,
        props: j,
        refs: [t, Z],
        hidden: !$,
        inert: !F,
      });
    return (0, y.jsxs)(l.f.Provider, {
      value: q,
      children: [
        $ && J && (0, y.jsx)(u.W, { inert: (0, i.Y)(!F), cutout: N }),
        (0, y.jsx)(s.$c, { id: L, children: ee }),
      ],
    });
  });
};
export default factory;
