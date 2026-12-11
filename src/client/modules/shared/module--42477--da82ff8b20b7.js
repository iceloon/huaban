// Webpack 42477
const factory = (e, t, r) => {
  r.d(t, { G: () => w });
  var n = r(12115),
    o = r(66652),
    l = r(31814),
    i = r(87541),
    s = r(93093),
    a = r(26713);
  function u({ store: e, parentContext: t, isDrawer: r }) {
    let c = e.useState("open"),
      d = e.useState("disablePointerDismissal"),
      f = e.useState("modal"),
      p = e.useState("popupElement"),
      h = e.useState("floatingRootContext"),
      [g, v] = n.useState(0),
      [b, m] = n.useState(0),
      w = 0 === g,
      y = (0, i.s)(h, {
        outsidePressEvent: () =>
          e.context.internalBackdropRef.current || e.context.backdropRef.current
            ? "intentional"
            : { mouse: "trap-focus" === f ? "sloppy" : "intentional", touch: "sloppy" },
        outsidePress(t) {
          if (!e.context.outsidePressEnabledRef.current || ("button" in t && 0 !== t.button))
            return !1;
          if ("touches" in t) {
            if ("touchend" === t.type) {
              if (1 !== t.changedTouches.length || 0 !== t.touches.length) return !1;
            } else if (1 !== t.touches.length) return !1;
          }
          let r = (0, s.EW)(t);
          if (w && !d) {
            if (f) {
              let t = e.context.internalBackdropRef.current,
                n = e.context.backdropRef.current;
              return (
                (!t && !n) ||
                t === r ||
                n === r ||
                ((0, s.gR)(r, p) && !r?.hasAttribute("data-base-ui-portal"))
              );
            }
            return !0;
          }
          return !1;
        },
        escapeKey: w,
      });
    return (
      (0, l.K)(c && !0 === f, p),
      e.useContextCallback("onNestedDialogOpen", (e, t) => {
        (v(e), m(t));
      }),
      (0, o.g)(
        () => (
          t?.onNestedDialogOpen &&
            (c ? t.onNestedDialogOpen(g + 1, b + +!!r) : t.onNestedDialogOpen(0, 0)),
          () => {
            t?.onNestedDialogOpen && c && t.onNestedDialogOpen(0, 0);
          }
        ),
        [r, c, g, b, t],
      ),
      (0, a.i6)(e, {
        activeTriggerProps: y.reference,
        inactiveTriggerProps: y.trigger,
        popupProps: y.floating,
        nestedOpenDialogCount: g,
        nestedOpenDrawerCount: b,
      }),
      null
    );
  }
  var c = r(85516),
    d = r(65477),
    f = r(27050),
    p = r(52313);
  let h = {
    ...f.o,
    modal: (e) => e.modal,
    nested: (e) => e.nested,
    nestedOpenDialogCount: (e) => e.nestedOpenDialogCount,
    nestedOpenDrawerCount: (e) => e.nestedOpenDrawerCount,
    disablePointerDismissal: (e) => e.disablePointerDismissal,
    openMethod: (e) => e.openMethod,
    descriptionElementId: (e) => e.descriptionElementId,
    titleElementId: (e) => e.titleElementId,
    viewportElement: (e) => e.viewportElement,
    role: (e) => e.role,
  };
  class g extends d.H {
    constructor(e, t, r) {
      var o;
      let l = new p.Z();
      super(
        (function (e, t, r, n = !1) {
          return {
            ...(0, f.r)(t, r, n),
            modal: !0,
            disablePointerDismissal: !1,
            viewportElement: null,
            descriptionElementId: void 0,
            titleElementId: void 0,
            openMethod: null,
            nested: !1,
            nestedOpenDialogCount: 0,
            nestedOpenDrawerCount: 0,
            role: "dialog",
            ...e,
          };
        })(e, l, t, r),
        ((o = l),
        {
          popupRef: n.createRef(),
          backdropRef: n.createRef(),
          internalBackdropRef: n.createRef(),
          outsidePressEnabledRef: { current: !0 },
          triggerElements: o,
          onOpenChange: void 0,
          onOpenChangeComplete: void 0,
        }),
        h,
      );
    }
    setOpen = (e, t) => {
      ((t.preventUnmountOnClose = () => {
        this.set("preventUnmountingOnClose", !0);
      }),
        e ||
          null != t.trigger ||
          null == this.state.activeTriggerId ||
          (t.trigger = this.state.activeTriggerElement ?? void 0),
        this.context.onOpenChange?.(e, t),
        t.isCanceled ||
          (this.state.floatingRootContext.dispatchOpenChange(e, t),
          this.update((0, a.cQ)(this.state, e, t.trigger))));
    };
  }
  var v = r(7049),
    b = r(76175),
    m = r(95155);
  function w(e, t) {
    let {
        children: r,
        open: o,
        defaultOpen: l = !1,
        onOpenChange: i,
        onOpenChangeComplete: s,
        disablePointerDismissal: d = !1,
        modal: f = !0,
        actionsRef: p,
        handle: h,
        triggerId: w,
        defaultTriggerId: y = null,
      } = t,
      R = "alert-dialog" === e,
      k = (0, c.P)(!0),
      S = {
        modal: !!R || f,
        disablePointerDismissal: R || d,
        nested: null != k,
        role: R ? "alertdialog" : "dialog",
      },
      x = (0, a.xp)(
        (e, t) => new g({ open: l, openProp: o, activeTriggerId: y, triggerIdProp: w, ...S }, e, t),
        !0,
      );
    (x.useControlledProp("openProp", o),
      x.useControlledProp("triggerIdProp", w),
      x.useSyncedValues(S),
      x.useContextCallback("onOpenChange", i),
      x.useContextCallback("onOpenChangeComplete", s));
    let C = x.useState("open"),
      E = x.useState("mounted"),
      O = x.useState("payload");
    ((0, a.xs)(x, C), (0, a.tr)(x));
    let { forceUnmount: A } = (0, a.l$)(C, x);
    n.useImperativeHandle(p, () => ({ unmount: A, close: () => x.setOpen(!1, (0, v.d)(b.zJ)) }), [
      A,
      x,
    ]);
    let P = C || E;
    return (0, m.jsxs)(c.a.Provider, {
      value: x,
      children: [
        h && (0, m.jsx)(a.Ae, { handle: h, store: x }),
        P && (0, m.jsx)(u, { store: x, parentContext: k?.context, isDrawer: "drawer" === e }),
        "function" == typeof r ? r({ payload: O }) : r,
      ],
    });
  }
};
export default factory;
