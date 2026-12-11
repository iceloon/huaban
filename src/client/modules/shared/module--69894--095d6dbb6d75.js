// Webpack 69894
const factory = (e, t, n) => {
  n.d(t, { c: () => L });
  var r = n(25803),
    o = n(12115),
    u = n(64951),
    l = n(81456),
    a = n(27243),
    i = n(23068),
    s = n(66652),
    c = n(8994),
    d = n(80120),
    f = n(66610),
    p = n(7118),
    g = n(9569),
    v = n(77805),
    m = n(54285),
    y = n(93093),
    h = n(39048),
    x = n(84052),
    R = n(69938),
    b = n(27091),
    E = n(8272),
    S = n(55218),
    C = n(70481),
    M = n(54068);
  function w(e) {
    let {
        render: t,
        className: n,
        style: r,
        state: u = c.t0,
        props: l = c.Ml,
        refs: a = c.Ml,
        metadata: i,
        stateAttributesMapping: s,
        tag: d = "div",
        ...f
      } = e,
      { compositeProps: p, compositeRef: g } = (function (e = {}) {
        let {
            highlightItemOnHover: t,
            highlightedIndex: n,
            onHighlightedIndexChange: r,
          } = (0, C.G)(),
          { ref: u, index: l } = (0, M.q)(e),
          a = n === l,
          i = o.useRef(null),
          s = (0, S.a)(u, i);
        return {
          compositeProps: {
            tabIndex: a ? 0 : -1,
            onFocus() {
              r(l);
            },
            onMouseMove() {
              let e = i.current;
              if (!t || !e) return;
              let n = e.hasAttribute("disabled") || "true" === e.ariaDisabled;
              a || n || e.focus();
            },
          },
          compositeRef: s,
          index: l,
        };
      })({ metadata: i });
    return (0, R.o)(d, e, {
      state: u,
      ref: [g, ...a],
      props: [p, ...l, f],
      stateAttributesMapping: s,
    });
  }
  var I = n(6791),
    T = n(95327),
    k = n(26713),
    O = n(11974),
    P = n(62955),
    F = n(76175),
    D = n(58453),
    N = n(69679),
    j = n(6522),
    K = n(40253),
    A = n(95155);
  let L = (0, a.nk)(function (e, t) {
    let n,
      {
        render: a,
        className: S,
        style: M,
        disabled: L = !1,
        nativeButton: U = !0,
        id: B,
        openOnHover: V,
        delay: G = 100,
        closeDelay: H = 0,
        handle: Y,
        payload: Z,
        ...q
      } = e,
      J = (0, h.Y)(!0),
      W = (0, T.f)(Y) ?? J?.store;
    if (!W) throw Error((0, r.A)(85));
    let X = (0, P.e)(B),
      $ = W.useState("isTriggerActive", X),
      z = W.useState("floatingRootContext"),
      _ = W.useState("isOpenedByTrigger", X),
      Q = W.useState("triggerPopupId", X),
      ee = o.useRef(null),
      et =
        ((n = (0, D.t)(!0)),
        o.useMemo(() => (n ? { type: "menubar", context: n } : { type: void 0 }), [n])),
      en = (0, C.G)(!0),
      er = (0, d.cq)(),
      eo = o.useMemo(() => er ?? new m.k(), [er]),
      eu = (0, d.fI)(eo),
      el = (0, d.R1)(),
      { registerTrigger: ea, isMountedByThisTrigger: ei } = (0, k.L_)(X, ee, W, {
        payload: Z,
        closeDelay: H,
        parent: et,
        floatingTreeRoot: eo,
        floatingNodeId: eu,
        floatingParentNodeId: el,
        keyboardEventRelay: en?.relayKeyboardEvent,
      }),
      es = "menubar" === et.type,
      ec = W.useState("disabled"),
      ed = L || ec || (es && et.context.disabled),
      { getButtonProps: ef, buttonRef: ep } = (0, b.s)({ disabled: ed, native: U });
    o.useEffect(() => {
      _ || void 0 !== et.type || (W.context.allowMouseUpTriggerRef.current = !1);
    }, [W, _, et.type]);
    let eg = o.useRef(null),
      ev = (0, u.Z)(),
      em = (0, i.K)((e) => {
        if (!eg.current) return;
        (ev.clear(), (W.context.allowMouseUpTriggerRef.current = !1));
        let t = e.target;
        (0, y.gR)(eg.current, t) ||
          (0, y.gR)(W.select("positionerElement"), t) ||
          t === eg.current ||
          (null != t &&
            (function e(t) {
              return (0, I.sb)(t) && t.hasAttribute("data-rootownerid")
                ? t.getAttribute("data-rootownerid")
                : (0, I.eu)(t)
                  ? void 0
                  : e((0, I.$4)(t));
            })(t) === W.select("rootId")) ||
          (0, E.U)(e, eg.current) ||
          eo.events.emit("close", { domEvent: e, reason: F.LO });
      });
    o.useEffect(() => {
      _ &&
        W.select("lastOpenChangeReason") === F.N7 &&
        (0, l.R)(eg.current).addEventListener("mouseup", em, { once: !0 });
    }, [_, em, W]);
    let ey = es && et.context.hasSubmenuOpen,
      eh = V ?? ey,
      ex = (0, f.j)(z, {
        enabled: eh && !ed && (!es || (ey && !ei)),
        handleClose: (0, p.i)({ blockPointerEvents: !es }),
        mouseOnly: !0,
        move: !1,
        restMs: void 0 === et.type ? G : void 0,
        delay: { close: H },
        triggerElementRef: ee,
        externalTree: eo,
        isActiveTrigger: $,
        isClosing: () => "ending" === W.select("transitionStatus"),
      }),
      eR = (function (e, t) {
        let n = (0, u.Z)(),
          [r, l] = o.useState(!1);
        return (
          (0, s.g)(() => {
            e && t === F.N7
              ? (l(!0),
                n.start(N.X3, () => {
                  l(!1);
                }))
              : e || (n.clear(), l(!1));
          }, [e, t, n]),
          r
        );
      })(_, W.select("lastOpenChangeReason")),
      eb = (0, g.k)(z, {
        enabled: !ed,
        event: _ && es ? "click" : "mousedown",
        toggle: !0,
        ignoreMouse: !1,
        stickIfOpen: void 0 === et.type && eR,
      }),
      eE = (0, v.i)(z, { enabled: !ed && ey }),
      eS = (function (e) {
        let { enabled: t = !0, mouseDownAction: n, open: r } = e,
          u = o.useRef(!1);
        return o.useMemo(
          () =>
            t
              ? {
                  onMouseDown: (e) => {
                    (("open" === n && !r) || ("close" === n && r)) &&
                      ((u.current = !0),
                      (0, l.R)(e.currentTarget).addEventListener(
                        "click",
                        () => {
                          u.current = !1;
                        },
                        { once: !0 },
                      ));
                  },
                  onClick: (e) => {
                    u.current && ((u.current = !1), e.preventBaseUIHandler());
                  },
                }
              : c.t0,
          [t, n, r],
        );
      })({ open: _, enabled: es, mouseDownAction: "open" }),
      eC = o.useMemo(() => (0, K.v6)(eE.reference, eb.reference), [eE.reference, eb.reference]),
      eM = W.useState("triggerProps", ei),
      {
        preFocusGuardRef: ew,
        handlePreFocusGuardFocus: eI,
        handleFocusTargetFocus: eT,
      } = (0, O.a)(W, ee),
      ek = { disabled: ed, open: _ },
      eO = [eg, t, ep, ea, ee],
      eP = [
        eC,
        ex ?? c.t0,
        eM,
        {
          "aria-haspopup": "menu",
          "aria-controls": Q,
          id: X,
          onMouseDown: (e) => {
            W.select("open") ||
              (ev.start(200, () => {
                W.context.allowMouseUpTriggerRef.current = !0;
              }),
              (0, l.R)(e.currentTarget).addEventListener("mouseup", em, { once: !0 }));
          },
        },
        es ? { role: "menuitem" } : {},
        eS,
        q,
        ef,
      ],
      eF = (0, R.o)("button", e, {
        enabled: !es,
        stateAttributesMapping: x.jL,
        state: ek,
        ref: eO,
        props: eP,
      });
    return es
      ? (0, A.jsx)(w, {
          tag: "button",
          render: a,
          className: S,
          style: M,
          state: ek,
          refs: eO,
          props: eP,
          stateAttributesMapping: x.jL,
        })
      : _
        ? (0, A.jsxs)(o.Fragment, {
            children: [
              (0, A.jsx)(j.U, { ref: ew, onFocus: eI }, `${X}-pre-focus-guard`),
              (0, A.jsx)(o.Fragment, { children: eF }, X),
              (0, A.jsx)(
                j.U,
                { ref: W.context.triggerFocusTargetRef, onFocus: eT },
                `${X}-post-focus-guard`,
              ),
            ],
          })
        : (0, A.jsx)(o.Fragment, { children: eF }, X);
  });
};
export default factory;
