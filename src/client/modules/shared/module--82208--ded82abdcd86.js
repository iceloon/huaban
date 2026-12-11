// Webpack 82208
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { y: () => w });
  var r = n(12115),
    i = n(27243),
    o = n(80120),
    s = n(87541),
    a = n(45594),
    l = n(47650),
    d = n(65477),
    c = n(64951),
    u = n(76175),
    h = n(27050),
    p = n(52313),
    f = n(26713),
    g = n(69679);
  let m = {
    ...h.o,
    disabled: (e) => e.disabled,
    instantType: (e) => e.instantType,
    openMethod: (e) => e.openMethod,
    openChangeReason: (e) => e.openChangeReason,
    modal: (e) => e.modal,
    focusManagerModal: (e) => e.focusManagerModal,
    stickIfOpen: (e) => e.stickIfOpen,
    titleElementId: (e) => e.titleElementId,
    descriptionElementId: (e) => e.descriptionElementId,
    openOnHover: (e) => e.openOnHover,
    closeDelay: (e) => e.closeDelay,
    adaptiveOrigin: (e) => e.adaptiveOrigin,
  };
  class y extends d.H {
    constructor(e, t, n) {
      var i;
      let o = new p.Z();
      (super(
        (function (e, t, n, r = !1) {
          let i = {
            ...(0, h.r)(t, n, r),
            disabled: !1,
            modal: !1,
            focusManagerModal: !1,
            instantType: void 0,
            openMethod: null,
            openChangeReason: null,
            titleElementId: void 0,
            descriptionElementId: void 0,
            stickIfOpen: !0,
            openOnHover: !1,
            closeDelay: 0,
            adaptiveOrigin: void 0,
            ...e,
          };
          return (i.open && e?.mounted === void 0 && (i.mounted = !0), i);
        })(e, o, t, n),
        ((i = o),
        {
          popupRef: r.createRef(),
          onOpenChange: void 0,
          onOpenChangeComplete: void 0,
          triggerFocusTargetRef: r.createRef(),
          beforeContentFocusGuardRef: r.createRef(),
          stickIfOpenTimeout: new c.E(),
          triggerElements: i,
        }),
        m,
      ),
        (this.setOpen = (e, t) => {
          let n,
            r = t.reason === u.N7,
            i = t.reason === u.Ui && 0 === t.event.detail,
            o = !e && (t.reason === u.jv || null == t.reason),
            s = (0, f.T1)(t),
            a = this.select("activeTriggerId");
          if (
            (e ||
              t.reason !== u.SR ||
              null != t.trigger ||
              null == a ||
              (t.trigger =
                this.context.triggerElements.getById(a) ??
                this.select("activeTriggerElement") ??
                void 0),
            this.context.onOpenChange?.(e, t),
            t.isCanceled)
          )
            return;
          this.state.floatingRootContext.dispatchOpenChange(e, t);
          let d = () => {
            let n = (0, f.cQ)(this.state, e, t.trigger, s());
            ((n.openChangeReason = t.reason), this.update(n));
          };
          (r
            ? (this.set("stickIfOpen", !0),
              this.context.stickIfOpenTimeout.start(g.X3, () => {
                this.set("stickIfOpen", !1);
              }),
              l.flushSync(d))
            : d(),
            i ? (n = "click") : o ? (n = "dismiss") : t.reason === u.Xn && (n = "focus"),
            this.set("instantType", n));
        }));
    }
  }
  var b = n(7049),
    x = n(95155);
  let v = (0, i.G1)(function ({ props: e }) {
    var t;
    let n,
      {
        children: i,
        open: o,
        defaultOpen: s = !1,
        onOpenChange: l,
        onOpenChangeComplete: d,
        modal: c = !1,
        handle: h,
        triggerId: p,
        defaultTriggerId: g = null,
      } = e,
      m =
        ((t = { modal: c, open: s, openProp: o, activeTriggerId: g, triggerIdProp: p }),
        (n = (0, f.xp)((e, n) => new y(t, e, n))),
        r.useEffect(() => n.context.stickIfOpenTimeout.disposeEffect(), [n]),
        n);
    (m.useControlledProp("openProp", o), m.useControlledProp("triggerIdProp", p));
    let v = m.useState("open"),
      w = m.useState("mounted"),
      k = m.useState("payload");
    (m.useContextCallback("onOpenChange", l),
      m.useContextCallback("onOpenChangeComplete", d),
      (0, f.xs)(m, v),
      (0, f.tr)(m));
    let { forceUnmount: C } = (0, f.l$)(v, m, () => {
      m.update({ stickIfOpen: !0, openChangeReason: null });
    });
    (m.useSyncedValues({ modal: c }),
      r.useEffect(() => {
        v || m.context.stickIfOpenTimeout.clear();
      }, [m, v]),
      r.useImperativeHandle(
        e.actionsRef,
        () => ({ unmount: C, close: () => m.setOpen(!1, (0, b.d)(u.zJ)) }),
        [C, m],
      ));
    let T = v || w;
    return (0, x.jsxs)(a.r.Provider, {
      value: m,
      children: [
        h && (0, x.jsx)(f.Ae, { handle: h, store: m }),
        T && (0, x.jsx)(S, { store: m, modal: c }),
        "function" == typeof i ? i({ payload: k }) : i,
      ],
    });
  });
  function w(e) {
    return (0, a.s)(!0)
      ? (0, x.jsx)(v, { props: e })
      : (0, x.jsx)(o.P6, { children: (0, x.jsx)(v, { props: e }) });
  }
  function S({ store: e, modal: t }) {
    let n = e.useState("floatingRootContext"),
      r = (0, s.s)(n, {
        outsidePressEvent: {
          mouse: "trap-focus" === t ? "sloppy" : "intentional",
          touch: "sloppy",
        },
      }),
      i = r.reference,
      o = r.floating;
    return ((0, f.i6)(e, { activeTriggerProps: i, inactiveTriggerProps: i, popupProps: o }), null);
  }
};
export default factory;
