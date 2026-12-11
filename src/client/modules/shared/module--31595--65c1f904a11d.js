// Webpack 31595
const factory = (e, t, r) => {
  r.d(t, { H: () => $ });
  var n = r(12115),
    l = r(46468),
    o = r(55218),
    i = r(14187),
    u = r(50602),
    a = r(66652),
    s = r(23068),
    c = r(2474),
    d = r(65477),
    f = r(8994),
    p = r(6791),
    m = r(47247),
    g = r(52313),
    v = r(80120),
    h = r(1149),
    x = r(9569),
    b = r(87541),
    y = r(61243),
    S = r(73562),
    R = r(40716),
    w = r(12991),
    A = r(1272),
    E = r(3017),
    M = r(97378),
    C = r(49131),
    I = r(15483);
  let T = {
    id: (e) => e.id,
    labelId: (e) => e.labelId,
    modal: (e) => e.modal,
    items: (e) => e.items,
    itemToStringLabel: (e) => e.itemToStringLabel,
    isItemEqualToValue: (e) => e.isItemEqualToValue,
    value: (e) => e.value,
    hasSelectedValue: (e) => {
      let { value: t, multiple: r, itemToStringValue: n } = e;
      return null != t && (r && Array.isArray(t) ? t.length > 0 : "" !== (0, I.T)(t, n));
    },
    hasNullItemLabel: (e, t) => !!t && (0, I.Dp)(e.items),
    open: (e) => e.open,
    mounted: (e) => e.mounted,
    forceMount: (e) => e.forceMount,
    transitionStatus: (e) => e.transitionStatus,
    openMethod: (e) => e.openMethod,
    activeIndex: (e) => e.activeIndex,
    selectedIndex: (e) => e.selectedIndex,
    isActive: (e, t) => e.activeIndex === t,
    isSelected: (e, t) => {
      let r = e.isItemEqualToValue,
        n = e.value;
      return e.multiple
        ? Array.isArray(n) && n.some((e) => (0, C.tl)(t, e, r))
        : (0, C.tl)(t, n, r);
    },
    isSelectedByFocus: (e, t) => e.selectedIndex === t,
    popupProps: (e) => e.popupProps,
    triggerProps: (e) => e.triggerProps,
    triggerElement: (e) => e.triggerElement,
    positionerElement: (e) => e.positionerElement,
    listElement: (e) => e.listElement,
    popupSide: (e) => e.popupSide,
    scrollUpArrowVisible: (e) => e.scrollUpArrowVisible,
    scrollDownArrowVisible: (e) => e.scrollDownArrowVisible,
    hasScrollArrows: (e) => e.hasScrollArrows,
  };
  var V = r(7049),
    P = r(76175),
    j = r(72924),
    H = r(10232),
    F = r(42240),
    O = r(22713),
    k = r(2378),
    q = r(26713),
    B = r(40253),
    U = r(95155);
  function $(e) {
    let t,
      {
        id: r,
        value: $,
        defaultValue: D = null,
        onValueChange: G,
        open: N,
        defaultOpen: z = !1,
        onOpenChange: L,
        name: Y,
        form: K,
        autoComplete: W,
        disabled: _ = !1,
        readOnly: X = !1,
        required: Q = !1,
        modal: Z = !0,
        actionsRef: J,
        inputRef: ee,
        onOpenChangeComplete: et,
        items: er,
        multiple: en = !1,
        itemToStringLabel: el,
        itemToStringValue: eo,
        isItemEqualToValue: ei = C.jd,
        highlightItemOnHover: eu = !0,
        children: ea,
      } = e,
      { clearErrors: es } = (0, H.x)(),
      {
        setDirty: ec,
        setTouched: ed,
        setFocused: ef,
        validityData: ep,
        setFilled: em,
        name: eg,
        disabled: ev,
        validation: eh,
        validationMode: ex,
      } = (0, w.V$)(),
      eb = (0, E.l)({ id: r }),
      ey = ev || _,
      eS = eg ?? Y,
      [eR, ew] = (0, u.q)({
        controlled: $,
        default: en ? (D ?? f.Ml) : D,
        name: "Select",
        state: "value",
      }),
      [eA, eE] = (0, u.q)({ controlled: N, default: z, name: "Select", state: "open" }),
      eM = n.useRef([]),
      eC = n.useRef([]),
      eI = n.useRef(null),
      eT = n.useRef(null),
      eV = n.useRef(0),
      eP = n.useRef(null),
      ej = n.useRef([]),
      eH = n.useRef(!1),
      eF = n.useRef(null),
      eO = n.useRef(null),
      ek = n.useRef({ allowSelectedMouseUp: !1, allowUnselectedMouseUp: !1, dragY: 0 }),
      eq = n.useRef(!1),
      eB = n.useRef(eR),
      { mounted: eU, setMounted: e$, transitionStatus: eD } = (0, M.$)(eA),
      { openMethod: eG, triggerProps: eN } = (0, O.G)(eA),
      ez = (0, i.j)(
        () =>
          new d.H(
            {
              id: eb,
              labelId: void 0,
              modal: Z,
              multiple: en,
              itemToStringLabel: el,
              itemToStringValue: eo,
              isItemEqualToValue: ei,
              value: eR,
              open: eA,
              mounted: eU,
              transitionStatus: eD,
              items: er,
              forceMount: !1,
              openMethod: null,
              activeIndex: null,
              selectedIndex: null,
              popupProps: f.t0,
              triggerProps: f.t0,
              triggerElement: null,
              positionerElement: null,
              listElement: null,
              popupSide: null,
              scrollUpArrowVisible: !1,
              scrollDownArrowVisible: !1,
              hasScrollArrows: !1,
            },
            {
              setValue: f.tE,
              setOpen: f.tE,
              handleScrollArrowVisibility: f.tE,
              onOpenChangeComplete: f.tE,
              listRef: eM,
              popupRef: eI,
              scrollHandlerRef: eT,
              scrollArrowsMountedCountRef: eV,
              valueRef: eP,
              valuesRef: ej,
              labelsRef: eC,
              typingRef: eH,
              selectionRef: ek,
              firstItemTextRef: eF,
              selectedItemTextRef: eO,
              alignItemWithTriggerActiveRef: eq,
              initialValueRef: eB,
            },
            T,
          ),
      ).current,
      eL = ez.useState("activeIndex"),
      eY = ez.useState("selectedIndex"),
      eK = ez.useState("triggerElement"),
      eW = ez.useState("positionerElement"),
      e_ = (function (e) {
        let [t, r] = n.useState({ current: e, previous: null });
        return (Object.is(e, t.current) || r({ current: e, previous: t.current }), t.previous);
      })(eG),
      eX = eG ?? e_,
      eQ = n.useMemo(() => (en ? "" : (0, I.T)(eR, eo)), [en, eR, eo]),
      eZ = n.useMemo(
        () => (en && Array.isArray(eR) ? eR.map((e) => (0, I.T)(e, eo)) : (0, I.T)(eR, eo)),
        [en, eR, eo],
      ),
      eJ = (0, c.u)(eK),
      e0 = (0, s.K)(() => eZ);
    (0, A.I)(eJ, eb, eR, e0, !ey, Y);
    let e1 = en ? Array.isArray(eR) && eR.length > 0 : null != eR && "" !== eQ;
    ((0, a.g)(() => {
      em(e1);
    }, [e1, em]),
      (0, a.g)(
        function () {
          let e = (0, C.Gu)(ej.current, eR, ei, en);
          (null === e && (eO.current = null), eA || ez.set("selectedIndex", e));
        },
        [en, eA, eR, ei, ez],
      ),
      (0, F.x)(eR, () => {
        (es(eS), ec((0, C.DI)(eR, ep.initialValue, ei)), eh.change(eR));
      }));
    let e5 = (0, s.K)((e, t) => {
        (L?.(e, t),
          !t.isCanceled &&
            (eE(e),
            e ||
              (t.reason !== P.Xn && t.reason !== P.Np) ||
              (ed(!0), ef(!1), "onBlur" === ex && eh.commit(eR))));
      }),
      e2 = (0, s.K)(() => {
        (e$(!1),
          ez.update({
            activeIndex: null,
            openMethod: null,
            scrollUpArrowVisible: !1,
            scrollDownArrowVisible: !1,
          }),
          et?.(!1));
      });
    ((0, j.v)({
      enabled: !J,
      open: eA,
      ref: eI,
      onComplete() {
        eA || e2();
      },
    }),
      n.useImperativeHandle(J, () => ({ unmount: e2 }), [e2]));
    let e6 = (0, s.K)((e, t) => {
        (G?.(e, t), t.isCanceled || ew(e));
      }),
      e9 = (0, s.K)((e) => {
        let t = (0, k.XF)(e.scrollHeight, e.clientHeight),
          r = (0, k.Qw)(e.scrollTop, t);
        (ez.set("scrollUpArrowVisible", r > 0), ez.set("scrollDownArrowVisible", r < t));
      }),
      e3 = (function (e) {
        let { open: t = !1, onOpenChange: r, elements: n = {} } = e,
          l = (0, m.B)(),
          o = null != (0, v.R1)(),
          u = (0, i.j)(
            () =>
              new h.K({
                open: t,
                transitionStatus: void 0,
                onOpenChange: r,
                referenceElement: n.reference ?? null,
                floatingElement: n.floating ?? null,
                triggerElements: new g.Z(),
                floatingId: l,
                syncOnly: !1,
                nested: o,
              }),
          ).current;
        return (
          (0, a.g)(() => {
            let e = { open: t, floatingId: l };
            (void 0 !== n.reference &&
              ((e.referenceElement = n.reference),
              (e.domReferenceElement = (0, p.vq)(n.reference) ? n.reference : null)),
              void 0 !== n.floating && (e.floatingElement = n.floating),
              u.update(e));
          }, [t, l, n.reference, n.floating, u]),
          (u.context.onOpenChange = r),
          (u.context.nested = o),
          u
        );
      })({ open: eA, onOpenChange: e5, elements: { reference: eK, floating: eW } }),
      e4 = (0, x.k)(e3, { enabled: !ey, event: "mousedown" }),
      e7 = (0, b.s)(e3),
      e8 = (0, y.C)(e3, {
        enabled: !ey,
        listRef: eM,
        activeIndex: eL,
        selectedIndex: eY,
        disabledIndices: f.Ml,
        onNavigate(e) {
          (null !== e || eA) && ez.set("activeIndex", e);
        },
        focusItemOnHover: eu,
      }),
      te = (0, S.l)(e3, {
        enabled: !ey && (eA || (!X && !en)),
        listRef: eC,
        activeIndex: eL,
        selectedIndex: eY,
        disabledIndices: (e) => {
          var t;
          return (
            null == (t = eM.current[e]) ||
            t.hasAttribute("disabled") ||
            "true" === t.getAttribute("aria-disabled")
          );
        },
        onMatch(e) {
          eA ? ez.set("activeIndex", e) : e6(ej.current[e], (0, V.d)(P.dv));
        },
        onTyping(e) {
          eH.current = e;
        },
      }),
      tt = n.useMemo(
        () => (0, B.v6)(te.reference, e8.reference, e7.reference, e4.reference, eN),
        [e4.reference, te.reference, e8.reference, e7.reference, eN],
      ),
      tr = n.useMemo(
        () => (0, B.v6)(q.Ls, te.floating, e8.floating, e7.floating),
        [te.floating, e8.floating, e7.floating],
      ),
      tn = e8.item ?? f.t0;
    (ez.useContextCallback("setValue", e6),
      ez.useContextCallback("setOpen", e5),
      ez.useContextCallback("handleScrollArrowVisibility", e9),
      ez.useContextCallback("onOpenChangeComplete", et),
      (t = n.useRef(!0)).current &&
        ((t.current = !1),
        (() => {
          ez.update({ popupProps: tr, triggerProps: tt });
        })()),
      ez.useSyncedValues({
        id: eb,
        modal: Z,
        multiple: en,
        value: eR,
        open: eA,
        mounted: eU,
        transitionStatus: eD,
        popupProps: tr,
        triggerProps: tt,
        items: er,
        itemToStringLabel: el,
        itemToStringValue: eo,
        isItemEqualToValue: ei,
        openMethod: eX,
      }));
    let tl = n.useMemo(
        () => ({
          disabled: ey,
          readOnly: X,
          required: Q,
          multiple: en,
          highlightItemOnHover: eu,
          itemProps: tn,
        }),
        [ey, X, Q, en, eu, tn],
      ),
      to = (0, o.a)(ee, eh.inputRef),
      ti = en ? void 0 : eS,
      tu = n.useMemo(
        () =>
          en && Array.isArray(eR) && eS
            ? eR.map((e) => {
                let t = (0, I.T)(e, eo);
                return (0, U.jsx)(
                  "input",
                  { type: "hidden", form: K, name: eS, value: t, disabled: ey },
                  t,
                );
              })
            : null,
        [en, eR, K, eS, eo, ey],
      );
    return (0, U.jsxs)(R.CG.Provider, {
      value: ez,
      children: [
        (0, U.jsx)(R.g$.Provider, {
          value: tl,
          children: (0, U.jsx)(R.iP.Provider, { value: e3, children: ea }),
        }),
        (0, U.jsx)("input", {
          ...eh.getValidationProps(ey, {
            onFocus() {
              ez.state.triggerElement?.focus({ focusVisible: !0 });
            },
            onChange(e) {
              if (e.nativeEvent.defaultPrevented || ey || X) return;
              let t = e.currentTarget.value,
                r = (0, V.d)(P.dv, e.nativeEvent);
              (ez.set("forceMount", !0),
                queueMicrotask(function () {
                  if (en) return;
                  let e = t.toLowerCase(),
                    n = ej.current.findIndex(
                      (t) =>
                        (0, I.T)(t, eo).toLowerCase() === e || (0, I.yg)(t, el).toLowerCase() === e,
                    );
                  -1 === n &&
                    (n = ej.current.findIndex((t, r) => {
                      let n = eC.current[r];
                      return null != n && n.toLowerCase() === e;
                    }));
                  let l = ej.current[n];
                  null != l && e6(l, r);
                }));
            },
          }),
          id: eb && null == ti ? `${eb}-hidden-input` : void 0,
          form: K,
          name: ti,
          autoComplete: W,
          value: eQ,
          disabled: ey,
          required: Q && !(en && e1),
          readOnly: X,
          ref: to,
          style: eS ? l.a : l.Q,
          tabIndex: -1,
          "aria-hidden": !0,
          suppressHydrationWarning: !0,
        }),
        tu,
      ],
    });
  }
};
export default factory;
