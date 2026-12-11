// Webpack 56385
const factory = (e, t, n) => {
  n.d(t, { y: () => E });
  var r = n(12115),
    o = n(96354),
    u = n(66652),
    l = n(64951),
    a = n(80120),
    i = n(2728),
    s = n(39048),
    c = n(42258),
    d = n(67894),
    f = n(53976),
    p = n(41948),
    g = n(69679),
    v = n(98339),
    m = n(7049),
    y = n(76175),
    h = n(73070),
    x = n(62424),
    R = n(15702),
    b = n(95155);
  let E = r.forwardRef(function (e, t) {
    let {
        anchor: n,
        positionMethod: E = "absolute",
        className: S,
        render: C,
        side: M,
        align: w,
        sideOffset: I = 0,
        alignOffset: T = 0,
        collisionBoundary: k = "clipping-ancestors",
        collisionPadding: O = 5,
        arrowPadding: P = 5,
        sticky: F = !1,
        disableAnchorTracking: D = !1,
        collisionAvoidance: N = g.uD,
        style: j,
        ...K
      } = e,
      { store: A } = (0, s.Y)(),
      L = (0, p.y)(),
      U = (0, v.v)(!0),
      B = A.useState("parent"),
      V = A.useState("floatingRootContext"),
      G = A.useState("floatingTreeRoot"),
      H = A.useState("mounted"),
      Y = A.useState("open"),
      Z = A.useState("modal"),
      q = A.useState("openMethod"),
      J = A.useState("activeTriggerElement"),
      W = A.useState("transitionStatus"),
      X = A.useState("positionerElement"),
      $ = A.useState("instantType"),
      z = A.useState("adaptiveOrigin"),
      _ = A.useState("lastOpenChangeReason"),
      Q = A.useState("floatingNodeId"),
      ee = A.useState("floatingParentNodeId"),
      et = V.useState("domReferenceElement"),
      en = r.useRef(null),
      er = (0, h.V)(X),
      eo = n,
      eu = I,
      el = T,
      ea = w,
      ei = N;
    "context-menu" === B.type &&
      ((eo = n ?? B.context?.anchor),
      (ea = ea ?? "start"),
      M || "center" === ea || ((el = e.alignOffset ?? 2), (eu = e.sideOffset ?? -5)));
    let es = M,
      ec = ea;
    "menu" === B.type
      ? ((es = es ?? "inline-end"), (ec = ec ?? "start"), (ei = e.collisionAvoidance ?? g.Pe))
      : "menubar" === B.type &&
        ((es = es ?? ("vertical" === B.context.orientation ? "inline-end" : "bottom")),
        (ec = ec ?? "start"));
    let ed = "context-menu" === B.type,
      ef = (0, c.s)({
        anchor: eo,
        floatingRootContext: V,
        positionMethod: U ? "fixed" : E,
        mounted: H,
        side: es,
        sideOffset: eu,
        align: ec,
        alignOffset: el,
        arrowPadding: ed ? 0 : P,
        collisionBoundary: k,
        collisionPadding: O,
        sticky: F,
        nodeId: Q,
        keepMounted: L,
        disableAnchorTracking: D,
        collisionAvoidance: ei,
        shift: ed
          ? { crossAxis: !("side" in ei && "flip" === ei.side), rootBoundary: "layoutViewport" }
          : void 0,
        externalTree: G,
        adaptiveOrigin: z,
      });
    (r.useEffect(() => {
      function e(e) {
        e.open &&
          (e.parentNodeId === Q && A.set("hoverEnabled", !1),
          e.nodeId !== Q &&
            e.parentNodeId === A.select("floatingParentNodeId") &&
            A.setOpen(!1, (0, m.d)(y.p)));
      }
      return (
        G.events.on("menuopenchange", e),
        () => {
          G.events.off("menuopenchange", e);
        }
      );
    }, [A, G.events, Q]),
      r.useEffect(() => {
        if (null != A.select("floatingParentNodeId"))
          return (
            G.events.on("menuopenchange", e),
            () => {
              G.events.off("menuopenchange", e);
            }
          );
        function e(e) {
          if (e.open || e.nodeId !== A.select("floatingParentNodeId")) return;
          let t = e.reason ?? y.p;
          A.setOpen(!1, (0, m.d)(t));
        }
      }, [G.events, A]));
    let ep = (0, l.Z)();
    (r.useEffect(() => {
      Y || ep.clear();
    }, [Y, ep]),
      r.useEffect(() => {
        function e(e) {
          if (Y && e.nodeId === A.select("floatingParentNodeId"))
            if (e.target && J && J !== e.target) {
              let e = A.select("closeDelay");
              e > 0
                ? ep.isStarted() ||
                  ep.start(e, () => {
                    A.setOpen(!1, (0, m.d)(y.p));
                  })
                : A.setOpen(!1, (0, m.d)(y.p));
            } else ep.clear();
        }
        return (
          G.events.on("itemhover", e),
          () => {
            G.events.off("itemhover", e);
          }
        );
      }, [G.events, Y, J, A, ep]),
      r.useEffect(() => {
        let e = { open: Y, nodeId: Q, parentNodeId: ee, reason: A.select("lastOpenChangeReason") };
        G.events.emit("menuopenchange", e);
      }, [G.events, Y, A, Q, ee]),
      (0, u.g)(() => {
        let e = en.current;
        if ((et && (en.current = et), e && et && et !== e)) {
          A.set("instantType", void 0);
          let e = new AbortController();
          return (
            er(() => {
              A.set("instantType", "trigger-change");
            }, e.signal),
            () => {
              e.abort();
            }
          );
        }
      }, [et, er, A]));
    let eg = {
        open: Y,
        side: ef.side,
        align: ef.align,
        anchorHidden: ef.anchorHidden,
        nested: "menu" === B.type,
        instant: $,
      },
      ev = "menubar" === B.type && B.context.modal,
      em = Z && _ !== y.N7;
    (0, R.G)(Y && (ev || em), "touch" === q, X, J);
    let ey = (0, x.i)(e, eg, {
        styles: ef.positionerStyles,
        transitionStatus: W,
        props: K,
        refs: [t, A.useStateSetter("positionerElement")],
        hidden: !H,
        inert: !Y,
      }),
      eh =
        H &&
        "menu" !== B.type &&
        (("menubar" !== B.type && Z && _ !== y.N7) || ("menubar" === B.type && B.context.modal)),
      ex = null;
    return (
      "menubar" === B.type ? (ex = B.context.contentElement) : void 0 === B.type && (ex = J),
      (0, b.jsxs)(i.r.Provider, {
        value: ef,
        children: [
          eh &&
            (0, b.jsx)(f.W, {
              ref:
                "context-menu" === B.type || "nested-context-menu" === B.type
                  ? B.context.internalBackdropRef
                  : null,
              inert: (0, o.Y)(!Y),
              cutout: ex,
            }),
          (0, b.jsx)(a.$c, {
            id: Q,
            children: (0, b.jsx)(d.u, {
              elementsRef: A.context.itemDomElements,
              labelsRef: A.context.itemLabels,
              children: ey,
            }),
          }),
        ],
      })
    );
  });
};
export default factory;
