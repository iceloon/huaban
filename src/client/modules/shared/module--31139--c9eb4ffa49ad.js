// Webpack 31139
const factory = (e, t, n) => {
  n.d(t, { i: () => j });
  var r = n(12115),
    o = n(64951),
    u = n(23068),
    l = n(47247),
    a = n(66652),
    i = n(14187),
    s = n(8994),
    c = n(27243),
    d = n(80120),
    f = n(88648),
    p = n(87541),
    g = n(61243),
    v = n(73562),
    m = n(39048),
    y = n(58453),
    h = n(69679),
    x = n(30458),
    R = n(22713),
    b = n(7049),
    E = n(76175),
    S = n(98339),
    C = n(40253),
    M = n(73070),
    w = n(65477),
    I = n(54285),
    T = n(27050),
    k = n(52313);
  let O = {
    ...T.o,
    disabled: (e) => ("menubar" === e.parent.type && e.parent.context.disabled) || e.disabled,
    modal: (e) => (void 0 === e.parent.type || "context-menu" === e.parent.type) && (e.modal ?? !0),
    openMethod: (e) => e.openMethod,
    allowMouseEnter: (e) => e.allowMouseEnter,
    highlightItemOnHover: (e) => e.highlightItemOnHover,
    parent: (e) => e.parent,
    rootId: (e) =>
      "menu" === e.parent.type
        ? e.parent.store.select("rootId")
        : void 0 !== e.parent.type
          ? e.parent.context.rootId
          : e.rootId,
    activeIndex: (e) => e.activeIndex,
    isActive: (e, t) => e.activeIndex === t,
    hoverEnabled: (e) => e.hoverEnabled,
    instantType: (e) => e.instantType,
    lastOpenChangeReason: (e) => e.openChangeReason,
    floatingTreeRoot: (e) =>
      "menu" === e.parent.type ? e.parent.store.select("floatingTreeRoot") : e.floatingTreeRoot,
    floatingNodeId: (e) => e.floatingNodeId,
    floatingParentNodeId: (e) => e.floatingParentNodeId,
    itemProps: (e) => e.itemProps,
    closeDelay: (e) => e.closeDelay,
    adaptiveOrigin: (e) => e.adaptiveOrigin,
    keyboardEventRelay: (e) =>
      e.keyboardEventRelay
        ? e.keyboardEventRelay
        : "menu" === e.parent.type
          ? e.parent.store.select("keyboardEventRelay")
          : void 0,
  };
  class P extends w.H {
    constructor(e, t, n = !1) {
      var o;
      let u = new k.Z();
      (super(
        (function (e, t, n = !1, r) {
          return {
            ...(0, T.r)(e, t, n),
            disabled: !1,
            modal: !0,
            openMethod: null,
            allowMouseEnter: !1,
            highlightItemOnHover: !0,
            parent: { type: void 0 },
            rootId: void 0,
            activeIndex: null,
            hoverEnabled: !0,
            instantType: void 0,
            openChangeReason: null,
            floatingTreeRoot: new I.k(),
            floatingNodeId: void 0,
            floatingParentNodeId: null,
            itemProps: s.t0,
            keyboardEventRelay: void 0,
            closeDelay: 0,
            adaptiveOrigin: void 0,
            ...r,
          };
        })(u, t, n, e),
        ((o = u),
        {
          positionerRef: r.createRef(),
          popupRef: r.createRef(),
          typingRef: { current: !1 },
          itemDomElements: { current: [] },
          itemLabels: { current: [] },
          allowMouseUpTriggerRef: { current: !1 },
          triggerFocusTargetRef: r.createRef(),
          beforeContentFocusGuardRef: r.createRef(),
          onOpenChangeComplete: void 0,
          triggerElements: o,
        }),
        O,
      ),
        (this.unsubscribeParentListener = this.observe("parent", (e) => {
          if ((this.unsubscribeParentListener?.(), "menu" === e.type)) {
            let t = e.store.select("rootId"),
              n = e.store.select("floatingTreeRoot"),
              r = e.store.select("keyboardEventRelay");
            ((this.unsubscribeParentListener = e.store.subscribe(() => {
              let o = e.store.select("rootId"),
                u = e.store.select("floatingTreeRoot"),
                l = e.store.select("keyboardEventRelay");
              (t !== o || n !== u || r !== l) && ((t = o), (n = u), (r = l), this.notifyAll());
            })),
              (this.context.allowMouseUpTriggerRef = e.store.context.allowMouseUpTriggerRef));
            return;
          }
          (void 0 !== e.type &&
            (this.context.allowMouseUpTriggerRef = e.context.allowMouseUpTriggerRef),
            (this.unsubscribeParentListener = null));
        })));
    }
    setOpen(e, t) {
      this.state.floatingRootContext.context.events.emit("setOpen", { open: e, eventDetails: t });
    }
    unsubscribeParentListener = null;
  }
  var F = n(26713),
    D = n(37677),
    N = n(95155);
  let j = (0, c.G1)(function (e) {
    var t, n, c;
    let w,
      {
        children: I,
        open: T,
        onOpenChange: k,
        onOpenChangeComplete: O,
        defaultOpen: j = !1,
        disabled: K = !1,
        modal: A,
        loopFocus: L = !0,
        orientation: U = "vertical",
        actionsRef: B,
        closeParentOnEsc: V = !1,
        handle: G,
        triggerId: H,
        defaultTriggerId: Y = null,
        highlightItemOnHover: Z = !0,
      } = e,
      q = (0, S.v)(!0),
      J = (0, m.Y)(!0),
      W = (0, y.t)(!0),
      X = (0, D.B)(),
      $ = r.useMemo(
        () =>
          X && J
            ? { type: "menu", store: J.store }
            : W
              ? { type: "menubar", context: W }
              : q && !J
                ? { type: "context-menu", context: q }
                : { type: void 0 },
        [q, J, W, X],
      ),
      z = (0, l.B)(),
      _ = (0, l.B)(),
      Q = (0, d.R1)(),
      ee = "menu" === $.type ? $.store : void 0,
      et = (T ?? j) && ee?.state.transitionStatus === "starting",
      en = (0, i.j)(() => (et ? ee?.state.instantType : void 0)).current,
      er =
        ((t = {
          open: j,
          openProp: T,
          activeTriggerId: Y,
          triggerIdProp: H,
          parent: $,
          disabled: K,
          highlightItemOnHover: Z,
          modal: void 0 === $.type ? A : void 0,
          rootId: z,
          instantType: en,
        }),
        (n = _),
        (c = null != Q),
        (0, i.j)(() => new P(t, n, c)).current);
    (er.useControlledProp("openProp", T),
      er.useControlledProp("triggerIdProp", H),
      er.useContextCallback("onOpenChangeComplete", O));
    let eo = er.useState("floatingTreeRoot"),
      eu = (0, d.fI)(eo),
      el = er.useState("open"),
      ea = er.useState("activeTriggerElement"),
      ei = er.useState("positionerElement"),
      es = er.useState("hoverEnabled"),
      ec = er.useState("disabled"),
      ed = er.useState("lastOpenChangeReason"),
      ef = er.useState("parent"),
      ep = er.useState("activeIndex"),
      eg = er.useState("payload"),
      ev = er.useState("floatingParentNodeId"),
      em = r.useRef(null),
      ey = r.useRef("context-menu" !== ef.type),
      eh = (0, o.Z)(),
      ex = r.useRef(!0),
      eR = (0, o.Z)(),
      eb = null != ev,
      { openMethod: eE, triggerProps: eS } = (0, R.G)(el);
    (er.useSyncedValues({
      disabled: K,
      highlightItemOnHover: Z,
      modal: void 0 === ef.type ? A : void 0,
      openMethod: eE,
      rootId: z,
    }),
      (0, F.tr)(er));
    let { forceUnmount: eC, transitionStatus: eM } = (0, F.l$)(
        el,
        er,
        () => {
          er.set("allowMouseEnter", !1);
        },
        et,
      ),
      ew = (0, M.V)(er.context.popupRef);
    (r.useEffect(() => {
      if (void 0 === en) return;
      let e = () => {
        er.state.instantType === en && er.set("instantType", void 0);
      };
      if (!el) return void e();
      if (void 0 !== eM) return;
      if (null == er.context.popupRef.current) return void e();
      let t = new AbortController();
      return (
        ew(e, t.signal),
        () => {
          t.abort();
        }
      );
    }, [en, el, eM, ew, er]),
      (0, a.g)(() => {
        q && !J
          ? er.update({
              parent: { type: "context-menu", context: q },
              floatingNodeId: eu,
              floatingParentNodeId: Q,
            })
          : J && er.update({ floatingNodeId: eu, floatingParentNodeId: Q });
      }, [q, J, eu, Q, er]),
      r.useEffect(() => {
        if ((el || (em.current = null), "context-menu" === ef.type)) {
          if (!el) {
            (eh.clear(), (ey.current = !1));
            return;
          }
          eh.start(500, () => {
            ey.current = !0;
          });
        }
      }, [eh, el, ef.type]),
      (0, a.g)(() => {
        el || es || er.set("hoverEnabled", !0);
      }, [el, es, er]));
    let eI = (0, u.K)((e, t) => {
        let n = t.reason;
        if ((!e && !er.select("open")) || (el === e && t.trigger === ea && ed === n)) return;
        let r = (0, F.T1)(t);
        if ((e || null != t.trigger || (t.trigger = ea ?? void 0), k?.(e, t), t.isCanceled)) return;
        er.state.floatingRootContext.dispatchOpenChange(e, t);
        let o = t.event;
        if (!1 === e && o?.type === "click" && "touch" === o.pointerType && !ex.current) return;
        e && n === E.F4
          ? ((ex.current = !1),
            eR.start(300, () => {
              ex.current = !0;
            }))
          : ((ex.current = !0), eR.clear());
        let u = (n === E.Ui || n === E.Bo) && 0 === o.detail,
          l = !e && (n === E.jv || null == n);
        em.current = t.event;
        let a = (0, F.cQ)(er.state, e, t.trigger, r());
        ((a.openChangeReason = n),
          "menubar" === ef.type &&
          (n === E.F4 || n === E.Xn || n === E.N7 || n === E.Dq || n === E.p)
            ? (a.instantType = "group")
            : u || l
              ? (a.instantType = u ? "click" : "dismiss")
              : (a.instantType = void 0),
          er.update(a));
      }),
      eT = (0, f.D)({
        popupStore: er,
        floatingRootContext: er.state.floatingRootContext,
        floatingId: _,
        nested: null != Q,
        onOpenChange: eI,
      }),
      ek = eT.context.events;
    (0, a.g)(() => {
      let e = ({ open: e, eventDetails: t }) => eI(e, t);
      return (
        ek.on("setOpen", e),
        () => {
          ek?.off("setOpen", e);
        }
      );
    }, [ek, eI]);
    let eO = r.useCallback(() => {
      er.setOpen(!1, (0, b.d)(E.zJ));
    }, [er]);
    (r.useImperativeHandle(B, () => ({ unmount: eC, close: eO }), [eC, eO]),
      "context-menu" === ef.type && (w = ef.context),
      r.useImperativeHandle(w?.positionerRef, () => ei, [ei]),
      r.useImperativeHandle(w?.actionsRef, () => ({ setOpen: eI }), [eI]));
    let eP = (0, p.s)(eT, {
        enabled: !ec,
        bubbles: { escapeKey: V && "menu" === ef.type },
        outsidePress: () =>
          "context-menu" !== ef.type || em.current?.type === "contextmenu" || ey.current,
        externalTree: eb ? eo : void 0,
      }),
      eF = (0, x.j)(),
      eD = r.useCallback(
        (e) => {
          er.select("activeIndex") !== e && er.set("activeIndex", e);
        },
        [er],
      ),
      eN = (0, g.C)(eT, {
        enabled: !ec,
        listRef: er.context.itemDomElements,
        activeIndex: ep,
        nested: void 0 !== ef.type,
        loopFocus: L,
        orientation: U,
        parentOrientation: "menubar" === ef.type ? ef.context.orientation : void 0,
        rtl: "rtl" === eF,
        disabledIndices: s.Ml,
        onNavigate: eD,
        openOnArrowKeyDown: "context-menu" !== ef.type,
        externalTree: eb ? eo : void 0,
        focusItemOnHover: Z,
      }),
      ej = r.useCallback(
        (e) => {
          er.context.typingRef.current = e;
        },
        [er],
      ),
      eK = (0, v.l)(eT, {
        enabled: !ec,
        listRef: er.context.itemLabels,
        elementsRef: er.context.itemDomElements,
        activeIndex: ep,
        resetMs: h.HQ,
        onMatch: (e) => {
          el && e !== ep && er.set("activeIndex", e);
        },
        onTyping: ej,
      }),
      eA = r.useMemo(() => {
        let e = (0, C.v6)(
          eK.reference,
          eN.reference,
          eP.reference,
          {
            onMouseMove() {
              er.set("allowMouseEnter", !0);
            },
          },
          eS,
        );
        return ((e["aria-haspopup"] = "menu"), (e["aria-expanded"] = el), e);
      }, [er, eK.reference, eN.reference, eP.reference, eS, el]),
      eL = r.useMemo(() => {
        let e = (0, C.v6)(eN.trigger, eP.trigger, eS);
        return ((e["aria-haspopup"] = "menu"), (e["aria-expanded"] = !1), e);
      }, [eN.trigger, eP.trigger, eS]);
    (0, i.j)(() => (er.update({ inactiveTriggerProps: eL }), null));
    let eU = r.useMemo(
        () =>
          (0, C.v6)(
            F.Ls,
            {
              id: _,
              role: "menu",
              "aria-orientation": "horizontal" === U ? "horizontal" : void 0,
              "aria-labelledby": ea?.id,
              onMouseMove() {
                (er.set("allowMouseEnter", !0), "menu" === ef.type && er.set("hoverEnabled", !1));
              },
              onClick() {
                er.select("hoverEnabled") && er.set("hoverEnabled", !1);
              },
              onKeyDown(e) {
                let t = er.select("keyboardEventRelay");
                t && !e.isPropagationStopped() && t(e);
              },
            },
            eK.floating,
            eN.floating,
            eP.floating,
          ),
        [ea, _, U, ef.type, er, eK.floating, eN.floating, eP.floating],
      ),
      eB = eN.item ?? s.t0;
    (0, F.i6)(er, {
      floatingRootContext: eT,
      activeTriggerProps: eA,
      inactiveTriggerProps: eL,
      popupProps: eU,
      itemProps: eB,
    });
    let eV = r.useMemo(() => ({ store: er, parent: $ }), [er, $]),
      eG = (0, N.jsxs)(m.J.Provider, {
        value: eV,
        children: [
          G && (0, N.jsx)(F.Ae, { handle: G, store: er }),
          "function" == typeof I ? I({ payload: eg }) : I,
        ],
      });
    return void 0 === ef.type || "context-menu" === ef.type
      ? (0, N.jsx)(d.P6, { externalTree: eo, children: eG })
      : eG;
  });
};
export default factory;
