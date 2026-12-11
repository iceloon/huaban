// Webpack 97113
const factory = (e, t, n) => {
  n.d(t, { k: () => I });
  var r = n(25803),
    o = n(12115),
    u = n(6791),
    s = n(27243),
    l = n(64951),
    a = n(2474),
    i = n(4390),
    c = n(84052),
    d = n(69938),
    p = n(95327),
    f = n(26713),
    g = n(62955),
    v = n(69690),
    h = n(61566),
    x = n(66610),
    C = n(7118),
    S = n(77805),
    R = n(93093),
    y = n(17947),
    P = n(7049),
    m = n(76175),
    b = n(41657),
    O = n(96836),
    E = n(39196);
  let T = "data-base-ui-tooltip-trigger";
  function k(e) {
    if ("composedPath" in e) {
      let t = e.composedPath();
      for (let e = 0; e < t.length; e += 1) {
        let n = t[e];
        if ((0, u.vq)(n)) return n;
      }
    }
    let t = e.target;
    return (0, u.vq)(t) ? t : null;
  }
  let I = (0, s.nk)(function (e, t) {
    let {
        render: n,
        className: s,
        style: I,
        handle: w,
        payload: M,
        disabled: A,
        delay: j,
        closeOnClick: H = !0,
        closeDelay: D,
        id: B,
        ...K
      } = e,
      N = (0, i.g)(!0),
      q = (0, p.f)(w) ?? N;
    if (!q) throw Error((0, r.A)(82));
    let _ = (0, g.e)(B),
      G = q.useState("isTriggerActive", _),
      L = q.useState("isOpenedByTrigger", _),
      U = q.useState("floatingRootContext"),
      X = o.useRef(null),
      $ = D ?? 0,
      { registerTrigger: V, isMountedByThisTrigger: Y } = (0, f.L_)(_, X, q, {
        payload: M,
        closeOnClick: H,
        closeDelay: $,
      }),
      Z = (0, v.n)(),
      { activeIdRef: z, delayRef: F, isInstantPhase: W, hasProvider: J } = (0, h.c)(U, { open: L }),
      Q = (0, b.uu)(U);
    q.useSyncedValue("isInstantPhase", W);
    let ee = q.useState("disabled"),
      et = A ?? ee,
      en = (0, a.u)(et),
      er = q.useState("trackCursorAxis"),
      eo = q.useState("disableHoverablePopup"),
      eu = o.useRef(!1),
      es = (0, l.Z)(),
      el = o.useRef(void 0);
    function ea() {
      return J && null != z.current ? 0 : (j ?? Z ?? 600);
    }
    function ei(e) {
      let t = X.current;
      if (!t || !e) return !1;
      let n = (function (e) {
        let t = e;
        for (; t; ) {
          let e = t.closest(`[${T}]`);
          if (e) return e;
          let n = t.getRootNode();
          t = "host" in n && (0, u.vq)(n.host) ? n.host : null;
        }
        return null;
      })(e);
      return null !== n && n !== t && (0, R.gR)(t, n);
    }
    let ec = (0, x.j)(U, {
        enabled: !et,
        mouseOnly: !0,
        move: !1,
        handleClose: eo || "both" === er ? null : (0, C.i)(),
        restMs: ea,
        delay: () => (null == D && J ? { close: (0, O.uf)(F.current, "close") } : { close: $ }),
        triggerElementRef: X,
        isActiveTrigger: G,
        isClosing: () => "ending" === q.select("transitionStatus"),
        shouldOpen: () => !eu.current,
      }),
      ed = (0, S.i)(U, { enabled: !et }).reference,
      ep = q.useState("triggerProps", Y),
      ef = Y || "none" !== er;
    return (0, d.o)("button", e, {
      state: { open: L },
      ref: [t, V, X],
      props: [
        ec,
        ed,
        ef ? ep : void 0,
        {
          onMouseOver(e) {
            ((e) => {
              let t,
                n = eu.current,
                r = k(e),
                o =
                  ((eu.current = t = ei(r)),
                  t &&
                    (Q.openChangeTimeout.clear(),
                    Q.restTimeout.clear(),
                    (Q.restTimeoutPending = !1),
                    es.clear()),
                  t),
                u = X.current,
                s = u && r && (0, R.gR)(u, r);
              if (o && q.select("open") && q.select("lastOpenChangeReason") === m.N7)
                return q.setOpen(!1, (0, P.d)(m.N7, e));
              if (n && !o && s && !en.current && !q.select("open") && u && (0, y.Go)(el.current)) {
                let t = () => {
                    eu.current ||
                      en.current ||
                      q.select("open") ||
                      q.setOpen(!0, (0, P.d)(m.N7, e, u));
                  },
                  n = ea();
                0 === n ? (es.clear(), t()) : es.start(n, t);
              }
            })(e.nativeEvent);
          },
          onFocus(e) {
            ei(k(e.nativeEvent)) && e.preventBaseUIHandler();
          },
          onMouseLeave() {
            ((eu.current = !1), es.clear(), (el.current = void 0));
          },
          onPointerEnter(e) {
            el.current = e.pointerType;
          },
          onPointerDown(e) {
            ((el.current = e.pointerType),
              q.set("closeOnClick", H),
              H && !q.select("open") && q.cancelPendingOpen(e.nativeEvent));
          },
          onClick(e) {
            H && !q.select("open") && q.cancelPendingOpen(e.nativeEvent);
          },
          id: _,
          [E.d]: et ? "" : void 0,
          [T]: et ? void 0 : "",
        },
        K,
      ],
      stateAttributesMapping: c.qV,
    });
  });
};
export default factory;
