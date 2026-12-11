// Webpack 11412
const factory = (e, t, n) => {
  n.d(t, { s: () => O });
  var r = n(12115),
    o = n(27243),
    u = n(8994),
    s = n(66652),
    l = n(4390),
    a = n(87541),
    i = n(14718),
    c = n(23068),
    d = n(6791),
    p = n(93093),
    f = n(17947);
  function g(e) {
    return null != e && null != e.clientX;
  }
  var v = n(7049),
    h = n(26713),
    x = n(40253),
    C = n(65477),
    S = n(76175),
    R = n(27050),
    y = n(52313);
  let P = {
    ...R.o,
    disabled: (e) => e.disabled,
    instantType: (e) => e.instantType,
    isInstantPhase: (e) => e.isInstantPhase,
    trackCursorAxis: (e) => e.trackCursorAxis,
    disableHoverablePopup: (e) => e.disableHoverablePopup,
    lastOpenChangeReason: (e) => e.openChangeReason,
    closeOnClick: (e) => e.closeOnClick,
    closeDelay: (e) => e.closeDelay,
    adaptiveOrigin: (e) => e.adaptiveOrigin,
  };
  class m extends C.H {
    constructor(e, t, n) {
      var o;
      let u = new y.Z();
      super(
        (function (e, t, n, r = !1) {
          return {
            ...(0, R.r)(t, n, r),
            disabled: !1,
            instantType: void 0,
            isInstantPhase: !1,
            trackCursorAxis: "none",
            disableHoverablePopup: !1,
            openChangeReason: null,
            closeOnClick: !0,
            closeDelay: 0,
            adaptiveOrigin: void 0,
            ...e,
          };
        })(e, u, t, n),
        ((o = u),
        {
          popupRef: r.createRef(),
          onOpenChange: void 0,
          onOpenChangeComplete: void 0,
          triggerElements: o,
        }),
        P,
      );
    }
    setOpen = (e, t) => {
      (0, h.DU)(this, e, t, { extraState: { openChangeReason: t.reason } });
    };
    cancelPendingOpen(e) {
      this.state.floatingRootContext.dispatchOpenChange(!1, (0, v.d)(S.Ui, e));
    }
  }
  var b = n(95155);
  let O = (0, o.G1)(function (e) {
    let {
        disabled: t = !1,
        defaultOpen: n = !1,
        open: o,
        disableHoverablePopup: u = !1,
        trackCursorAxis: a = "none",
        actionsRef: i,
        onOpenChange: c,
        onOpenChangeComplete: d,
        handle: p,
        triggerId: f,
        defaultTriggerId: g = null,
        children: x,
      } = e,
      C = (0, h.xp)(
        (e, t) => new m({ open: n, openProp: o, activeTriggerId: g, triggerIdProp: f }, e, t),
      );
    (C.useControlledProp("openProp", o),
      C.useControlledProp("triggerIdProp", f),
      C.useContextCallback("onOpenChange", c),
      C.useContextCallback("onOpenChangeComplete", d));
    let R = C.useState("open"),
      y = !t && R,
      P = C.useState("activeTriggerId"),
      O = C.useState("mounted"),
      T = C.useState("payload");
    (C.useSyncedValues({ trackCursorAxis: a, disableHoverablePopup: u, disabled: t }),
      (0, h.tr)(C, { closeOnActiveTriggerUnmount: !0 }));
    let { forceUnmount: k, transitionStatus: I } = (0, h.l$)(y, C),
      w = C.useState("isInstantPhase"),
      M = C.useState("instantType"),
      A = C.useState("lastOpenChangeReason"),
      j = r.useRef(null);
    ((0, s.g)(() => {
      R && t && C.setOpen(!1, (0, v.d)(S.r9));
    }, [R, t, C]),
      (0, s.g)(() => {
        ("ending" === I && A === S.dv) || ("ending" !== I && w)
          ? ("delay" !== M && (j.current = M), C.set("instantType", "delay"))
          : null !== j.current && (C.set("instantType", j.current), (j.current = null));
      }, [I, w, A, M, C]),
      (0, s.g)(() => {
        y && null == P && C.set("payload", void 0);
      }, [C, P, y]),
      r.useImperativeHandle(i, () => ({ unmount: k, close: () => C.setOpen(!1, (0, v.d)(S.zJ)) }), [
        k,
        C,
      ]));
    let H = y || O || (!t && "none" !== a);
    return (0, b.jsxs)(l.B.Provider, {
      value: C,
      children: [
        p && (0, b.jsx)(h.Ae, { handle: p, store: C }),
        H && (0, b.jsx)(E, { store: C, disabled: t, trackCursorAxis: a }),
        "function" == typeof x ? x({ payload: T }) : x,
      ],
    });
  });
  function E({ store: e, disabled: t, trackCursorAxis: n }) {
    let o = e.useState("floatingRootContext"),
      s = (0, a.s)(o, { enabled: !t, referencePress: () => e.select("closeOnClick") }),
      l = (function (e, t = {}) {
        let { enabled: n = !0, axis: o = "both" } = t,
          u = "rootStore" in e ? e.rootStore : e,
          s = u.useState("open"),
          l = u.useState("floatingElement"),
          a = u.useState("domReferenceElement"),
          v = u.context.dataRef,
          h = r.useRef(!1),
          x = r.useRef(null),
          [C, S] = r.useState(),
          [R, y] = r.useState([]),
          P = (0, c.K)((e) => {
            u.set("positionReference", e);
          }),
          m = (0, c.K)((e, t, n) => {
            if (!h.current && (!v.current.openEvent || g(v.current.openEvent))) {
              var r, s;
              let l, i, c;
              u.set(
                "positionReference",
                ((r = n ?? a),
                (s = { x: e, y: t, axis: o, dataRef: v, pointerType: C }),
                (l = null),
                (i = null),
                (c = !1),
                {
                  contextElement: r || void 0,
                  getBoundingClientRect() {
                    let e = r?.getBoundingClientRect() || { width: 0, height: 0, x: 0, y: 0 },
                      t = "x" === s.axis || "both" === s.axis,
                      n = "y" === s.axis || "both" === s.axis,
                      o =
                        ["mouseenter", "mousemove"].includes(
                          s.dataRef.current.openEvent?.type || "",
                        ) && "touch" !== s.pointerType,
                      u = e.width,
                      a = e.height,
                      d = e.x,
                      p = e.y;
                    return (
                      null == l && s.x && t && (l = e.x - s.x),
                      null == i && s.y && n && (i = e.y - s.y),
                      (d -= l || 0),
                      (p -= i || 0),
                      (u = 0),
                      (a = 0),
                      !c || o
                        ? ((u = "y" === s.axis ? e.width : 0),
                          (a = "x" === s.axis ? e.height : 0),
                          (d = t && null != s.x ? s.x : d),
                          (p = n && null != s.y ? s.y : p))
                        : c &&
                          !o &&
                          ((a = "x" === s.axis ? e.height : a), (u = "y" === s.axis ? e.width : u)),
                      (c = !0),
                      {
                        width: u,
                        height: a,
                        x: d,
                        y: p,
                        top: p,
                        right: d + u,
                        bottom: p + a,
                        left: d,
                      }
                    );
                  },
                }),
              );
            }
          }),
          b = (0, c.K)((e) => {
            s
              ? x.current || (m(e.clientX, e.clientY, e.currentTarget), y([]))
              : m(e.clientX, e.clientY, e.currentTarget);
          }),
          O = (0, f.Go)(C) ? l : s;
        (r.useEffect(() => {
          if (!n) return void P(a);
          if (!O) return;
          function e() {
            (x.current?.(), (x.current = null));
          }
          let t = (0, d.zk)(l);
          return (
            !v.current.openEvent || g(v.current.openEvent)
              ? (x.current = (0, i.q)(t, "mousemove", function (t) {
                  let n = (0, p.EW)(t);
                  (0, p.gR)(l, n) ? e() : m(t.clientX, t.clientY);
                }))
              : P(a),
            e
          );
        }, [O, n, l, v, a, u, m, P, R]),
          r.useEffect(
            () => () => {
              u.set("positionReference", null);
            },
            [u],
          ),
          r.useEffect(() => {
            n && !l && (h.current = !1);
          }, [n, l]),
          r.useEffect(() => {
            !n && s && (h.current = !0);
          }, [n, s]));
        let E = r.useMemo(() => {
          function e(e) {
            S(e.pointerType);
          }
          return { onPointerDown: e, onPointerEnter: e, onMouseMove: b, onMouseEnter: b };
        }, [b]);
        return r.useMemo(() => (n ? { reference: E, trigger: E } : {}), [n, E]);
      })(o, { enabled: !t && "none" !== n, axis: "none" === n ? void 0 : n }),
      v = r.useMemo(() => (0, x.v6)(l.reference, s.reference), [l.reference, s.reference]);
    return (
      (0, h.i6)(e, {
        activeTriggerProps: v,
        inactiveTriggerProps: v,
        popupProps: s.floating ?? u.t0,
      }),
      null
    );
  }
};
export default factory;
