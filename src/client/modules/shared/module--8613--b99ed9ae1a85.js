// Webpack 8613
const factory = (e, t, n) => {
  n.d(t, { _: () => y });
  var r = n(12115),
    o = n(62081),
    u = n(2052),
    l = n(39048),
    a = n(2728),
    i = n(69938),
    s = n(84052),
    c = n(72924),
    d = n(7049),
    f = n(76175),
    p = n(95846),
    g = n(5313),
    v = n(36050),
    m = n(95155);
  let y = r.forwardRef(function (e, t) {
    let { render: n, className: y, style: h, finalFocus: x, ...R } = e,
      { store: b } = (0, l.Y)(),
      { side: E, align: S } = (0, a.O)(),
      C = null != (0, p.S)(!0),
      M = b.useState("open"),
      w = b.useState("transitionStatus"),
      I = b.useState("popupProps"),
      T = b.useState("mounted"),
      k = b.useState("instantType"),
      O = b.useState("activeTriggerElement"),
      P = b.useState("parent"),
      F = b.useState("lastOpenChangeReason"),
      D = b.useState("rootId"),
      N = b.useState("floatingRootContext"),
      j = b.useState("floatingTreeRoot"),
      K = b.useState("closeDelay"),
      A = b.useState("hoverEnabled"),
      L = b.useState("disabled"),
      U = b.useState("openMethod"),
      B = "context-menu" === P.type;
    ((0, c.v)({
      open: M,
      ref: b.context.popupRef,
      onComplete() {
        M && b.context.onOpenChangeComplete?.(!0);
      },
    }),
      r.useEffect(() => {
        function e(e) {
          b.setOpen(!1, (0, d.d)(e.reason, e.domEvent));
        }
        return (
          j.events.on("close", e),
          () => {
            j.events.off("close", e);
          }
        );
      }, [j.events, b]),
      (0, o.a)(N, { enabled: A && !L && !B && "menubar" !== P.type, closeDelay: K }));
    let V = b.useStateSetter("popupElement"),
      G = {
        transitionStatus: w,
        side: E,
        align: S,
        open: M,
        nested: "menu" === P.type,
        instant: k,
      },
      H = (0, i.o)("div", e, {
        state: G,
        ref: [t, b.context.popupRef, V],
        stateAttributesMapping: s.LM,
        props: [
          I,
          {
            onKeyDown(e) {
              C && g.jF.has(e.key) && e.stopPropagation();
            },
          },
          (0, v.d)(w),
          R,
          { "data-rootownerid": D },
        ],
      }),
      Y = void 0 === P.type || B;
    return (
      (O || ("menubar" === P.type && F !== f.Np)) && (Y = !0),
      (0, m.jsx)(u.s, {
        context: N,
        openInteractionType: U,
        modal: B,
        disabled: !T,
        returnFocus: void 0 === x ? Y : x,
        initialFocus: "menu" !== P.type,
        restoreFocus: !0,
        externalTree: "menubar" !== P.type ? j : void 0,
        previousFocusableElement: O,
        nextFocusableElement: void 0 === P.type ? b.context.triggerFocusTargetRef : void 0,
        beforeContentFocusGuardRef:
          void 0 === P.type ? b.context.beforeContentFocusGuardRef : void 0,
        children: H,
      })
    );
  });
};
export default factory;
