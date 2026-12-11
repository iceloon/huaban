// Webpack 41657
const factory = (e, t, n) => {
  n.d(t, { D8: () => c, GH: () => s, uu: () => a });
  var r = n(92592),
    i = n(14187),
    o = n(64951);
  class l {
    constructor() {
      ((this.dispose = () => {
        (this.openChangeTimeout.clear(), this.restTimeout.clear());
      }),
        (this.disposeEffect = () => this.dispose),
        (this.pointerType = void 0),
        (this.interactedInside = !1),
        (this.handler = void 0),
        (this.blockMouseMove = !0),
        (this.performedPointerEventsMutation = !1),
        (this.pointerEventsScopeElement = null),
        (this.pointerEventsReferenceElement = null),
        (this.pointerEventsFloatingElement = null),
        (this.restTimeoutPending = !1),
        (this.openChangeTimeout = new o.E()),
        (this.restTimeout = new o.E()),
        (this.handleCloseOptions = void 0));
    }
    static create() {
      return new l();
    }
  }
  let u = new WeakMap();
  function s(e) {
    if (!e.performedPointerEventsMutation) return;
    let t = e.pointerEventsScopeElement;
    (t &&
      u.get(t) === e &&
      (e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),
      e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),
      e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),
      u.delete(t)),
      (e.performedPointerEventsMutation = !1),
      (e.pointerEventsScopeElement = null),
      (e.pointerEventsReferenceElement = null),
      (e.pointerEventsFloatingElement = null));
  }
  function c(e, t) {
    let { scopeElement: n, referenceElement: r, floatingElement: i } = t,
      o = u.get(n);
    (o && o !== e && s(o),
      s(e),
      (e.performedPointerEventsMutation = !0),
      (e.pointerEventsScopeElement = n),
      (e.pointerEventsReferenceElement = r),
      (e.pointerEventsFloatingElement = i),
      u.set(n, e),
      (n.style.pointerEvents = "none"),
      (r.style.pointerEvents = "auto"),
      (i.style.pointerEvents = "auto"));
  }
  function a(e) {
    let t = e.context.dataRef.current,
      n = (0, i.j)(() => t.hoverInteractionState ?? l.create()).current;
    return (
      t.hoverInteractionState || (t.hoverInteractionState = n),
      (0, r.y)(t.hoverInteractionState.disposeEffect),
      t.hoverInteractionState
    );
  }
};
export default factory;
