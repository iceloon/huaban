// Webpack 44118
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { i: () => v });
  var r = n(12115),
    i = n(6791),
    o = n(62081),
    s = n(2052),
    a = n(45594),
    l = n(65610),
    d = n(84052),
    c = n(72924),
    u = n(69938),
    h = n(76175),
    p = n(5313),
    f = n(95846),
    g = n(36050),
    m = n(23068);
  let y = r.createContext(void 0);
  var b = n(26713),
    x = n(95155);
  let v = r.forwardRef(function (e, t) {
    let { render: n, className: v, style: w, initialFocus: S, finalFocus: k, ...C } = e,
      T = (0, a.s)(),
      P = (0, l.k)(),
      E = null != (0, f.S)(!0),
      { context: _, hasClosePart: I } = (function () {
        let [e, t] = r.useState(0),
          n = (0, m.K)(
            () => (
              t((e) => e + 1),
              () => {
                t((e) => Math.max(0, e - 1));
              }
            ),
          );
        return { context: r.useMemo(() => ({ register: n }), [n]), hasClosePart: e > 0 };
      })(),
      M = T.useState("open"),
      A = T.useState("openMethod"),
      j = T.useState("instantType"),
      O = T.useState("transitionStatus"),
      z = T.useState("popupProps"),
      L = T.useState("titleElementId"),
      D = T.useState("descriptionElementId"),
      $ = T.useState("modal"),
      F = T.useState("mounted"),
      R = T.useState("openChangeReason"),
      N = T.useState("activeTriggerElement"),
      B = T.useState("floatingRootContext"),
      H = B.useState("floatingId"),
      U = T.useState("disabled"),
      W = T.useState("openOnHover"),
      Y = T.useState("closeDelay");
    ((0, c.v)({
      open: M,
      ref: T.context.popupRef,
      onComplete() {
        M && T.context.onOpenChangeComplete?.(!0);
      },
    }),
      (0, o.a)(B, { enabled: W && !U, closeDelay: Y }));
    let K = void 0 === S ? (0, b.UM)(T.context.popupRef) : S,
      V = !1 !== $ && I;
    T.useSyncedValue("focusManagerModal", V);
    let X = T.useStateSetter("popupElement"),
      q = { open: M, side: P.side, align: P.align, instant: j, transitionStatus: O },
      G = (0, u.o)("div", e, {
        state: q,
        ref: [t, T.context.popupRef, X],
        props: [
          z,
          {
            id: H,
            role: "dialog",
            ...b.Ls,
            "aria-labelledby": L,
            "aria-describedby": D,
            onKeyDown(e) {
              E && p.jF.has(e.key) && e.stopPropagation();
            },
          },
          (0, g.d)(O),
          C,
        ],
        stateAttributesMapping: d.LM,
      });
    return (0, x.jsx)(s.s, {
      context: B,
      openInteractionType: A,
      modal: V,
      disabled: !F || R === h.N7,
      initialFocus: K,
      returnFocus: k,
      restoreFocus: "popup",
      previousFocusableElement: (0, i.sb)(N) ? N : void 0,
      nextFocusableElement: T.context.triggerFocusTargetRef,
      beforeContentFocusGuardRef: T.context.beforeContentFocusGuardRef,
      children: (0, x.jsx)(y.Provider, { value: _, children: G }),
    });
  });
};
export default factory;
