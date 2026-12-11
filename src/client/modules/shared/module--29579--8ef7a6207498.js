// Webpack 29579
const factory = (e, t, r) => {
  r.d(t, { h: () => p });
  var n = r(12115),
    o = r(2052),
    l = r(85516),
    i = r(69938),
    s = r(38220),
    a = r(72924),
    u = r(5313),
    c = r(26713),
    d = r(15475),
    f = r(95155);
  let p = n.forwardRef(function (e, t) {
    let { render: r, className: n, style: p, finalFocus: h, initialFocus: g, ...v } = e,
      b = (0, l.P)(),
      m = b.useState("descriptionElementId"),
      w = b.useState("disablePointerDismissal"),
      y = b.useState("floatingRootContext"),
      R = b.useState("popupProps"),
      k = b.useState("modal"),
      S = b.useState("mounted"),
      x = b.useState("nested"),
      C = b.useState("nestedOpenDialogCount"),
      E = b.useState("open"),
      O = b.useState("openMethod"),
      A = b.useState("titleElementId"),
      P = b.useState("transitionStatus"),
      W = b.useState("role"),
      D = y.useState("floatingId");
    ((0, s.p)(),
      (0, a.v)({
        open: E,
        ref: b.context.popupRef,
        onComplete() {
          E && b.context.onOpenChangeComplete?.(!0);
        },
      }));
    let N = void 0 === g ? (0, c.UM)(b.context.popupRef) : g,
      q = b.useStateSetter("popupElement"),
      T = (0, i.o)("div", e, {
        state: { open: E, nested: x, transitionStatus: P, nestedDialogOpen: C > 0 },
        props: [
          R,
          {
            id: D,
            "aria-labelledby": A,
            "aria-describedby": m,
            role: W,
            ...c.Ls,
            hidden: !S,
            onKeyDown(e) {
              u.jF.has(e.key) && e.stopPropagation();
            },
            style: { "--nested-dialogs": C },
          },
          v,
        ],
        ref: [t, b.context.popupRef, q],
        stateAttributesMapping: d.v,
      });
    return (0, f.jsx)(o.s, {
      context: y,
      openInteractionType: O,
      disabled: !S,
      closeOnFocusOut: !w,
      initialFocus: N,
      returnFocus: h,
      modal: !1 !== k,
      restoreFocus: "popup",
      children: T,
    });
  });
};
export default factory;
