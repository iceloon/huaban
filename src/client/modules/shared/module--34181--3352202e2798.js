// Webpack 34181
const factory = (e, t, r) => {
  r.d(t, { l: () => S });
  var n = r(12115),
    l = r(96354),
    o = r(66652),
    i = r(23068),
    u = r(40716),
    a = r(67894),
    s = r(42258),
    c = r(76380),
    d = r(53976),
    f = r(69679),
    p = r(8202),
    m = r(7049),
    g = r(76175),
    v = r(49131),
    h = r(62424),
    x = r(15702),
    b = r(95155);
  let y = { position: "fixed" },
    S = n.forwardRef(function (e, t) {
      let {
          anchor: r,
          className: S,
          render: R,
          positionMethod: w,
          side: A,
          align: E,
          sideOffset: M,
          alignOffset: C,
          collisionBoundary: I = "clipping-ancestors",
          collisionPadding: T,
          arrowPadding: V,
          sticky: P,
          disableAnchorTracking: j,
          alignItemWithTrigger: H = !0,
          collisionAvoidance: F = f.uD,
          style: O,
          ...k
        } = e,
        q = (0, u.ll)(),
        B = (0, u.hG)(),
        U = q.useState("open"),
        $ = q.useState("mounted"),
        D = q.useState("modal"),
        G = q.useState("value"),
        N = q.useState("openMethod"),
        z = q.useState("positionerElement"),
        L = q.useState("triggerElement"),
        Y = q.useState("isItemEqualToValue"),
        K = q.useState("transitionStatus"),
        W = n.useRef(null),
        _ = n.useRef(null),
        [X, Q] = n.useState(H),
        Z = $ && X && "touch" !== N;
      ($ || X === H || Q(H),
        n.useImperativeHandle(q.context.alignItemWithTriggerActiveRef, () => Z),
        (0, x.G)((Z || D) && U, "touch" === N, z, L));
      let J = (0, s.s)({
          anchor: r,
          floatingRootContext: B,
          positionMethod: w,
          mounted: $,
          side: A,
          sideOffset: M,
          align: E,
          alignOffset: C,
          arrowPadding: V,
          collisionBoundary: I,
          collisionPadding: T,
          sticky: P,
          disableAnchorTracking: j ?? Z,
          collisionAvoidance: F,
          keepMounted: !0,
        }),
        ee = Z ? "none" : J.side,
        et = Z ? y : J.positionerStyles,
        er = { open: U, side: ee, align: J.align, anchorHidden: J.anchorHidden };
      (0, o.g)(() => {
        q.set("popupSide", J.side);
      }, [q, J.side]);
      let en = q.useStateSetter("positionerElement"),
        el = (0, h.i)(e, er, {
          styles: et,
          transitionStatus: K,
          props: k,
          refs: [t, en],
          hidden: !$,
          inert: !U,
        }),
        eo = n.useRef(0),
        ei = (0, i.K)((e) => {
          if (0 === q.context.valuesRef.current.length) return;
          let t = eo.current;
          eo.current = e.size;
          let r = (0, m.d)(g.dv);
          if (
            0 !== t &&
            !q.state.multiple &&
            null !== G &&
            -1 === (0, v.Vz)(q.context.valuesRef.current, G, Y)
          ) {
            let e = q.context.initialValueRef.current,
              t = null != e && -1 !== (0, v.Vz)(q.context.valuesRef.current, e, Y) ? e : null;
            (q.context.setValue(t, r),
              null === t &&
                (q.set("selectedIndex", null), (q.context.selectedItemTextRef.current = null)));
          }
          if (0 !== t && q.state.multiple && Array.isArray(G)) {
            let e = G.filter((e) => -1 !== (0, v.Vz)(q.context.valuesRef.current, e, Y));
            e.length !== G.length &&
              (q.context.setValue(e, r),
              0 === e.length &&
                (q.set("selectedIndex", null), (q.context.selectedItemTextRef.current = null)));
          }
          if (U && Z) {
            q.update({ scrollUpArrowVisible: !1, scrollDownArrowVisible: !1 });
            let e = { height: "" };
            ((0, p.Y)(z, e), (0, p.Y)(q.context.popupRef.current, e));
          }
        }),
        eu = n.useMemo(
          () => ({
            ...J,
            side: ee,
            alignItemWithTriggerActive: Z,
            setControlledAlignItemWithTrigger: Q,
            scrollUpArrowRef: W,
            scrollDownArrowRef: _,
          }),
          [J, ee, Z, Q],
        );
      return (0, b.jsx)(a.u, {
        elementsRef: q.context.listRef,
        labelsRef: q.context.labelsRef,
        onMapChange: ei,
        children: (0, b.jsxs)(c.i.Provider, {
          value: eu,
          children: [$ && D && (0, b.jsx)(d.W, { inert: (0, l.Y)(!U), cutout: L }), el],
        }),
      });
    });
};
export default factory;
