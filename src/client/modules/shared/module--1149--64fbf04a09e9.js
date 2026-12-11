// Webpack 1149
const factory = (e, t, n) => {
  n.d(t, { K: () => u });
  var r = n(65477),
    i = n(20061),
    o = n(17947);
  let l = {
    open: (e) => e.open,
    transitionStatus: (e) => e.transitionStatus,
    domReferenceElement: (e) => e.domReferenceElement,
    referenceElement: (e) => e.positionReference ?? e.referenceElement,
    floatingElement: (e) => e.floatingElement,
    floatingId: (e) => e.floatingId,
  };
  class u extends r.H {
    constructor(e) {
      let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: o, ...u } = e;
      (super(
        { ...u, positionReference: u.referenceElement, domReferenceElement: u.referenceElement },
        {
          onOpenChange: r,
          dataRef: { current: {} },
          events: (0, i.d)(),
          nested: n,
          triggerElements: o,
        },
        l,
      ),
        (this.syncOnly = t));
    }
    syncOpenEvent = (e, t) => {
      (!e || !this.state.open || (null != t && (0, o.Ev)(t))) &&
        (this.context.dataRef.current.openEvent = e ? t : void 0);
    };
    dispatchOpenChange = (e, t) => {
      this.syncOpenEvent(e, t.event);
      let n = {
        open: e,
        reason: t.reason,
        nativeEvent: t.event,
        nested: this.context.nested,
        triggerElement: t.trigger,
      };
      this.context.events.emit("openchange", n);
    };
    setOpen = (e, t) => {
      (this.syncOnly || this.dispatchOpenChange(e, t), this.context.onOpenChange?.(e, t));
    };
  }
};
export default factory;
