// Webpack 27050
const factory = (e, t, n) => {
  n.d(t, { o: () => a, r: () => o });
  var r = n(8994),
    i = n(1149);
  function o(e, t, n = !1) {
    return {
      open: !1,
      openProp: void 0,
      mounted: !1,
      transitionStatus: void 0,
      floatingRootContext: new i.K({
        open: !1,
        transitionStatus: void 0,
        floatingElement: null,
        referenceElement: null,
        triggerElements: e,
        floatingId: t,
        syncOnly: !0,
        nested: n,
        onOpenChange: void 0,
      }),
      floatingId: t,
      triggerCount: 0,
      preventUnmountingOnClose: !1,
      payload: void 0,
      activeTriggerId: null,
      activeTriggerElement: null,
      triggerIdProp: void 0,
      popupElement: null,
      positionerElement: null,
      activeTriggerProps: r.t0,
      inactiveTriggerProps: r.t0,
      popupProps: r.t0,
    };
  }
  let l = (e) => e.triggerIdProp ?? e.activeTriggerId,
    u = (e) => e.openProp ?? e.open,
    s = (e) => (e.popupElement?.id ?? e.floatingId) || void 0;
  function c(e, t) {
    return void 0 !== t && u(e) && l(e) === t;
  }
  let a = {
    open: u,
    mounted: (e) => e.mounted,
    transitionStatus: (e) => e.transitionStatus,
    floatingRootContext: (e) => e.floatingRootContext,
    triggerCount: (e) => e.triggerCount,
    preventUnmountingOnClose: (e) => e.preventUnmountingOnClose,
    payload: (e) => e.payload,
    activeTriggerId: l,
    activeTriggerElement: (e) => (e.mounted ? e.activeTriggerElement : null),
    popupId: s,
    isTriggerActive: (e, t) => void 0 !== t && l(e) === t,
    isOpenedByTrigger: (e, t) => c(e, t),
    isMountedByTrigger: (e, t) => void 0 !== t && l(e) === t && e.mounted,
    triggerProps: (e, t) => (t ? e.activeTriggerProps : e.inactiveTriggerProps),
    triggerPopupId: (e, t) =>
      c(e, t) || (void 0 !== t && u(e) && null == l(e) && 1 === e.triggerCount) ? s(e) : void 0,
    popupProps: (e) => e.popupProps,
    popupElement: (e) => e.popupElement,
    positionerElement: (e) => e.positionerElement,
  };
};
export default factory;
