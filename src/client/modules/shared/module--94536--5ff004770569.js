// Webpack 94536
const factory = (e, t, r) => {
  r.d(t, { b: () => w });
  var n = r(12115),
    l = r(81456),
    o = r(64951),
    i = r(2474),
    u = r(40716),
    a = r(12991),
    s = r(57960),
    c = r(84052),
    d = r(53166),
    f = r(69938),
    p = r(8272),
    m = r(83323),
    g = r(93093),
    v = r(40253),
    h = r(27091),
    x = r(7049),
    b = r(76175),
    y = r(3017),
    S = r(86211);
  (S.L, S.V);
  let R = {
      ...c.jL,
      ...d.dc,
      popupSide: (e) => (e ? { "data-popup-side": e } : null),
      value: () => null,
    },
    w = n.forwardRef(function (e, t) {
      let {
          render: r,
          className: c,
          id: d,
          disabled: S = !1,
          nativeButton: w = !0,
          style: A,
          ...E
        } = e,
        {
          setTouched: M,
          setFocused: C,
          validationMode: I,
          validation: T,
          state: V,
          disabled: P,
        } = (0, a.V$)(),
        { labelId: j } = (0, s.H)(),
        H = (0, u.ll)(),
        { readOnly: F, required: O, disabled: k } = (0, u.FC)(),
        q = P || k || S,
        B = H.useState("open"),
        U = H.useState("mounted"),
        $ = H.useState("value"),
        D = H.useState("triggerProps"),
        G = H.useState("positionerElement"),
        N = H.useState("listElement"),
        z = H.useState("popupSide"),
        L = H.useState("id"),
        Y = H.useState("labelId"),
        K = H.useState("hasSelectedValue"),
        W = U && G ? z : null;
      (0, y.l)({ id: d });
      let _ = (0, i.u)(G),
        X = n.useRef(null),
        { getButtonProps: Q, buttonRef: Z } = (0, h.s)({ disabled: q, native: w }),
        J = H.useStateSetter("triggerElement"),
        ee = (0, o.Z)(),
        et = (0, o.Z)(),
        er = (0, o.Z)();
      n.useEffect(() => {
        if (B)
          return (
            er.start(400, () => {
              ((H.context.selectionRef.current.allowUnselectedMouseUp = !0),
                (H.context.selectionRef.current.allowSelectedMouseUp = !0));
            }),
            () => {
              er.clear();
            }
          );
        ((H.context.selectionRef.current = {
          allowSelectedMouseUp: !1,
          allowUnselectedMouseUp: !1,
          dragY: 0,
        }),
          et.clear());
      }, [B, H, et, er]);
      let en = (0, v.v6)(
          D,
          {
            id: d ?? L,
            role: "combobox",
            "aria-expanded": B,
            "aria-haspopup": "listbox",
            "aria-controls": B ? (N?.id ?? (0, m.nd)(G)?.id) : void 0,
            "aria-labelledby": j ?? Y,
            "aria-readonly": F || void 0,
            "aria-required": O || void 0,
            tabIndex: q ? -1 : 0,
            onFocus(e) {
              (C(!0),
                B &&
                  H.context.alignItemWithTriggerActiveRef.current &&
                  H.context.setOpen(!1, (0, x.d)(b.dv, e.nativeEvent)),
                ee.start(0, () => {
                  H.set("forceMount", !0);
                }));
            },
            onBlur(e) {
              (0, g.gR)(G, e.relatedTarget) || (M(!0), C(!1), "onBlur" === I && T.commit($));
            },
            onMouseDown(e) {
              if (B) return;
              let t = (0, l.R)(e.currentTarget);
              function r(e) {
                if (!X.current) return;
                let t = e.target;
                (0, g.gR)(X.current, t) ||
                  (0, g.gR)(_.current, t) ||
                  (0, p.U)(e, X.current) ||
                  H.context.setOpen(!1, (0, x.d)(b.LO, e));
              }
              et.start(0, () => {
                t.addEventListener("mouseup", r, { once: !0 });
              });
            },
          },
          E,
          Q,
        ),
        el = T.getValidationProps(q, en);
      el.role = "combobox";
      let eo = { ...V, open: B, disabled: q, value: $, readOnly: F, popupSide: W, placeholder: !K };
      return (0, f.o)("button", e, {
        ref: [t, X, Z, J],
        state: eo,
        stateAttributesMapping: R,
        props: el,
      });
    });
};
export default factory;
