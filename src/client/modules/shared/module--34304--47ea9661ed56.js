// Webpack 34304
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { W: () => S });
  var r = n(25803),
    i = n(12115),
    o = n(27243),
    s = n(45594),
    a = n(27091),
    l = n(84052),
    d = n(69938),
    c = n(69679),
    u = n(66610),
    h = n(7118),
    p = n(9569),
    f = n(62955),
    g = n(6522),
    m = n(76175),
    y = n(95327),
    b = n(26713),
    x = n(11974),
    v = n(22713),
    w = n(95155);
  let S = (0, o.nk)(function (e, t) {
    let {
        render: n,
        className: o,
        style: S,
        disabled: k = !1,
        nativeButton: C = !0,
        handle: T,
        payload: P,
        openOnHover: E = !1,
        delay: _ = 300,
        closeDelay: I = 0,
        id: M,
        ...A
      } = e,
      j = (0, s.s)(!0),
      O = (0, y.f)(T) ?? j;
    if (!O) throw Error((0, r.A)(74));
    let z = (0, f.e)(M),
      L = O.useState("isTriggerActive", z),
      D = O.useState("floatingRootContext"),
      $ = O.useState("isOpenedByTrigger", z),
      F = O.useState("triggerPopupId", z),
      R = i.useRef(null),
      { registerTrigger: N, isMountedByThisTrigger: B } = (0, b.L_)(z, R, O, {
        payload: P,
        disabled: k,
        openOnHover: E,
        closeDelay: I,
      }),
      H = O.useState("openChangeReason"),
      U = O.useState("stickIfOpen"),
      W = O.useState("openMethod"),
      Y = O.useState("focusManagerModal"),
      K = (0, u.j)(D, {
        enabled: !k && E && ("touch" !== W || H !== m.Ui),
        mouseOnly: !0,
        move: !1,
        handleClose: (0, h.i)(),
        restMs: _,
        delay: { close: I },
        triggerElementRef: R,
        isActiveTrigger: L,
        isClosing: () => "ending" === O.select("transitionStatus"),
      }),
      V = (0, p.k)(D, { stickIfOpen: U }),
      X = (0, v.L)(
        () => O.select("open"),
        (e) => {
          O.set("openMethod", e);
        },
      ),
      q = O.useState("triggerProps", B),
      { getButtonProps: G, buttonRef: J } = (0, a.s)({ disabled: k, native: C }),
      {
        preFocusGuardRef: Z,
        handlePreFocusGuardFocus: Q,
        handleFocusTargetFocus: ee,
      } = (0, x.a)(O, R),
      et = (0, d.o)("button", e, {
        state: { disabled: k, open: $ },
        ref: [J, t, N, R],
        props: [
          V.reference,
          K,
          q,
          X,
          { [c.Kd]: "", id: z, "aria-haspopup": "dialog", "aria-expanded": $, "aria-controls": F },
          A,
          G,
        ],
        stateAttributesMapping: { open: (e) => (e && H === m.Ui ? l.jL.open(e) : l.qV.open(e)) },
      }),
      en = (0, w.jsx)(i.Fragment, { children: et }, z);
    return B && !Y
      ? (0, w.jsxs)(i.Fragment, {
          children: [
            (0, w.jsx)(g.U, { ref: Z, onFocus: Q }),
            en,
            (0, w.jsx)(g.U, { ref: O.context.triggerFocusTargetRef, onFocus: ee }),
          ],
        })
      : en;
  });
};
export default factory;
