// Webpack 48348
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { f: () => k });
  var r = n(25803),
    i = n(12115),
    o = n(8994),
    s = n(95161),
    a = n(23068),
    l = n(66652),
    d = n(66610),
    c = n(7118),
    u = n(9569),
    h = n(39048),
    p = n(62955),
    f = n(84052),
    g = n(54068),
    m = n(4258),
    y = n(69938),
    b = n(2728),
    x = n(26713),
    v = n(37677),
    w = n(76175);
  let S = { "aria-expanded": void 0 },
    k = i.forwardRef(function (e, t) {
      let {
          render: n,
          className: k,
          style: C,
          label: T,
          id: P,
          nativeButton: E = !1,
          openOnHover: _ = !0,
          delay: I = 100,
          closeDelay: M = 0,
          disabled: A = !1,
          ...j
        } = e,
        O = (0, v.B)();
      if (!O?.parentMenu) throw Error((0, r.A)(37));
      let z = (0, g.q)({ guess: !0, label: T }),
        L = (0, b.O)(),
        { store: D } = (0, h.Y)(),
        $ = (0, p.e)(P),
        F = D.useState("open"),
        R = D.useState("floatingRootContext"),
        N = D.useState("floatingTreeRoot"),
        B = D.useState("triggerPopupId", $),
        H = (0, x.VI)($, D),
        U = (0, a.K)((e) => {
          (H(e),
            null !== e &&
              D.select("open") &&
              null == D.select("activeTriggerId") &&
              D.update({ activeTriggerId: $ ?? null, activeTriggerElement: e, closeDelay: M }));
        }),
        W = i.useRef(null),
        Y = i.useCallback(
          (e) => {
            ((W.current = e), D.set("activeTriggerElement", e));
          },
          [D],
        );
      ((0, l.g)(() => (U(W.current), () => U(null)), [U, $, D]), D.useSyncedValue("closeDelay", M));
      let K = O.parentMenu,
        V = D.useState("disabled"),
        X = K.useState("disabled"),
        q = A || V || X,
        G = K.useState("itemProps"),
        J = K.useState("isActive", z.index),
        Z = i.useMemo(
          () => ({
            type: "submenu-trigger",
            setActive() {
              K.select("highlightItemOnHover") && K.set("activeIndex", z.index);
            },
          }),
          [K, z.index],
        ),
        { getItemProps: Q, itemRef: ee } = (0, m.O)({
          closeOnClick: !1,
          disabled: q,
          highlighted: J,
          id: $,
          store: D,
          typingRef: K.context.typingRef,
          nativeButton: E,
          itemMetadata: Z,
          nodeId: L?.context.nodeId,
        }),
        et = D.useState("hoverEnabled"),
        en = (0, d.j)(R, {
          enabled: et && _ && !q,
          handleClose: (0, c.i)({ blockPointerEvents: !0 }),
          mouseOnly: !0,
          move: !0,
          restMs: I,
          delay: { open: I, close: M },
          shouldOpen: I > 0 ? () => K.select("allowMouseEnter") : void 0,
          triggerElementRef: W,
          externalTree: N,
          isClosing: () => "ending" === D.select("transitionStatus"),
          guardStaleOpen: !0,
        }),
        er =
          (0, u.k)(R, {
            enabled: !q,
            event: "mousedown",
            toggle: !_,
            ignoreMouse: _,
            stickIfOpen: !1,
          }).reference ?? o.t0,
        ei = D.useState("triggerProps", !0);
      delete ei.id;
      let eo = D.useState("openMethod"),
        es = D.useState("lastOpenChangeReason") === w.Dq || "keyboard" === eo,
        ea = F && es && s.N;
      return (0, y.o)("div", e, {
        state: { disabled: q, highlighted: J, open: F },
        stateAttributesMapping: f.qV,
        props: [
          er,
          en,
          ei,
          G,
          ea ? S : void 0,
          {
            "aria-controls": B,
            tabIndex: F || J ? 0 : -1,
            onBlur() {
              J && K.set("activeIndex", null);
            },
          },
          j,
          Q,
        ],
        ref: [t, z.ref, ee, U, Y],
      });
    });
};
export default factory;
