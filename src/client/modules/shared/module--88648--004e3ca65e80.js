// Webpack 88648
const factory = (e, t, n) => {
  n.d(t, { D: () => u });
  var r = n(12115),
    i = n(66652),
    o = n(6791),
    l = n(1149);
  function u(e) {
    let {
        popupStore: t,
        treatPopupAsFloatingElement: n = !1,
        floatingRootContext: u,
        floatingId: s,
        nested: c,
        onOpenChange: a,
      } = e,
      f = t.useState("open"),
      d = t.useState("activeTriggerElement"),
      p = t.useState(n ? "popupElement" : "positionerElement"),
      g = t.context.triggerElements,
      h = r.useRef(null);
    void 0 === u &&
      null === h.current &&
      (h.current = new l.K({
        open: f,
        transitionStatus: void 0,
        referenceElement: d,
        floatingElement: p,
        triggerElements: g,
        onOpenChange: a,
        floatingId: s,
        syncOnly: !0,
        nested: c,
      }));
    let m = u ?? h.current;
    return (
      t.useSyncedValue("floatingId", s),
      (0, i.g)(() => {
        let e = { open: f, floatingId: s, referenceElement: d, floatingElement: p };
        ((0, o.vq)(d) && (e.domReferenceElement = d),
          m.state.positionReference === m.state.referenceElement && (e.positionReference = d),
          m.update(e));
      }, [f, s, d, p, m]),
      (m.context.onOpenChange = a),
      (m.context.nested = c),
      m
    );
  }
};
export default factory;
