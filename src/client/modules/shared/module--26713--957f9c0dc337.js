// Webpack 26713
const factory = (e, t, n) => {
  n.d(t, {
    Ae: () => E,
    DU: () => S,
    L_: () => C,
    Ls: () => v,
    T1: () => T,
    UM: () => y,
    VI: () => w,
    cQ: () => R,
    i6: () => k,
    l$: () => O,
    tr: () => P,
    xp: () => b,
    xs: () => I,
  });
  var r = n(12115),
    i = n(47650),
    o = n(8994),
    l = n(47247),
    u = n(23068),
    s = n(66652),
    c = n(14187),
    a = n(3940),
    f = n(80120),
    d = n(88648),
    p = n(97378),
    g = n(72924),
    h = n(7049),
    m = n(76175);
  let v = { tabIndex: -1, [a.Ed]: "" };
  function y(e) {
    return (t) => "touch" !== t || e.current;
  }
  function b(e, t = !1) {
    let n = (0, l.B)(),
      r = null != (0, f.R1)(),
      i = (0, c.j)(() => e(n, r)).current;
    return (
      (0, d.D)({
        popupStore: i,
        treatPopupAsFloatingElement: t,
        floatingRootContext: i.state.floatingRootContext,
        floatingId: n,
        nested: r,
        onOpenChange: i.setOpen,
      }),
      i
    );
  }
  function E({ handle: e, store: t }) {
    return ((0, s.g)(() => e.attachStore(t), [e, t]), null);
  }
  function x(e) {
    let t = e.context.triggerElements.size;
    e.select("open") && e.state.triggerCount !== t && e.set("triggerCount", t);
  }
  function w(e, t) {
    let n = r.useRef(null);
    return (0, u.K)((r) => {
      let i = n.current;
      if (null !== i) {
        if (i.element === r && i.store === t && i.id === e) return;
        n.current = null;
        let o = i.store;
        o.context.triggerElements.getById(i.id) === i.element &&
          (o.context.triggerElements.delete(i.id), x(o));
      }
      null !== r &&
        void 0 !== e &&
        ((n.current = { store: t, id: e, element: r }), t.context.triggerElements.add(e, r), x(t));
    });
  }
  function R(e, t, n, r = !1) {
    let i = e.preventUnmountingOnClose;
    t ? (i = !1) : r && (i = !0);
    let o = n?.id ?? null,
      l = e.activeTriggerId,
      u = e.activeTriggerElement;
    return (
      (o || t) && ((l = o), (u = n ?? null)),
      { open: t, preventUnmountingOnClose: i, activeTriggerId: l, activeTriggerElement: u }
    );
  }
  function T(e) {
    let t = !1;
    return (
      (e.preventUnmountOnClose = () => {
        t = !0;
      }),
      () => t
    );
  }
  function S(e, t, n, r = {}) {
    let o = n.reason,
      l = o === m.N7,
      u = t && o === m.F4,
      s = !t && (o === m.Ui || o === m.jv),
      c = T(n);
    if ((e.context.onOpenChange?.(t, n), n.isCanceled)) return;
    (r.onBeforeDispatch?.(), e.state.floatingRootContext.dispatchOpenChange(t, n));
    let a = () => {
      let i = R(e.state, t, n.trigger, c()),
        o = { ...r.extraState, ...i };
      (u
        ? (o.instantType = "focus")
        : s
          ? (o.instantType = "dismiss")
          : l && (o.instantType = void 0),
        e.update(o));
    };
    l ? i.flushSync(a) : a();
  }
  function C(e, t, n, r) {
    let i = n.useState("isMountedByTrigger", e),
      o = w(e, n),
      l = (0, u.K)((t) => {
        let i = n.select("open"),
          o = n.select("activeTriggerId");
        if (o === e) {
          let e = { activeTriggerElement: t, ...(i ? r : null) };
          n.update(e);
          return;
        }
        if (null == o && i) {
          let i = { activeTriggerId: e ?? null, activeTriggerElement: t, ...r };
          n.update(i);
        }
      }),
      c = (0, u.K)((e) => {
        (o(e), e && l(e));
      });
    return (
      (0, s.g)(() => (c(t.current), () => c(null)), [c, t, n, e]),
      (0, s.g)(() => {
        if (i) {
          let e = { activeTriggerElement: t.current, ...r };
          n.update(e);
        }
      }, [i, n, t, ...Object.values(r)]),
      { registerTrigger: c, isMountedByThisTrigger: i }
    );
  }
  function P(e, t = {}) {
    let { closeOnActiveTriggerUnmount: n = !1 } = t,
      i = r.useRef(null),
      o = e.useState("open"),
      l = e.useState("triggerCount"),
      u = e.useState("activeTriggerId"),
      c = e.useState("activeTriggerElement");
    (0, s.g)(() => {
      if (!o) {
        ((i.current = null), 0 !== e.state.triggerCount && e.set("triggerCount", 0));
        return;
      }
      let t = e.context.triggerElements.size,
        r = {};
      e.state.triggerCount !== t && (r.triggerCount = t);
      let l = e.select("activeTriggerId"),
        u = null;
      if (l) {
        let t = e.context.triggerElements.getById(l);
        if (t)
          ((i.current = l), t !== e.state.activeTriggerElement && (r.activeTriggerElement = t));
        else {
          for (let [t, n] of e.context.triggerElements.entries())
            if (n === e.state.activeTriggerElement) {
              ((r.activeTriggerId = t), (r.activeTriggerElement = n), (i.current = t));
              break;
            }
          void 0 === r.activeTriggerId && (i.current === l ? (u = l) : (i.current = null));
        }
      } else i.current = null;
      if (!u && !l && 1 === t) {
        let t = e.context.triggerElements.entries().next();
        if (!t.done) {
          let [e, n] = t.value;
          ((r.activeTriggerId = e), (r.activeTriggerElement = n), (i.current = e));
        }
      }
      ((void 0 !== r.triggerCount ||
        void 0 !== r.activeTriggerId ||
        void 0 !== r.activeTriggerElement) &&
        e.update(r),
        u &&
          n &&
          queueMicrotask(() => {
            if (
              e.select("open") &&
              e.select("activeTriggerId") === u &&
              !e.context.triggerElements.getById(u)
            ) {
              let t = (0, h.d)(m.dv);
              (e.setOpen(!1, t),
                t.isCanceled || e.update({ activeTriggerId: null, activeTriggerElement: null }));
            }
          }));
    }, [o, e, l, u, c, n]);
  }
  function O(e, t, n, r) {
    let { mounted: i, setMounted: o, transitionStatus: l } = (0, p.$)(e, !1, !1, r),
      s = t.useState("preventUnmountingOnClose"),
      c = !e && s;
    t.useSyncedValues({ mounted: i, transitionStatus: l, preventUnmountingOnClose: c });
    let a = (0, u.K)(() => {
      (o(!1),
        t.update({
          activeTriggerId: null,
          activeTriggerElement: null,
          mounted: !1,
          preventUnmountingOnClose: !1,
        }),
        n?.(),
        t.context.onOpenChangeComplete?.(!1));
    });
    return (
      (0, g.v)({
        enabled: i && !e && !c,
        open: e,
        ref: t.context.popupRef,
        onComplete() {
          e || a();
        },
      }),
      { forceUnmount: a, transitionStatus: l }
    );
  }
  function k(e, t) {
    (e.useSyncedValues(t),
      (0, s.g)(
        () => () => {
          e.update({ activeTriggerProps: o.t0, inactiveTriggerProps: o.t0, popupProps: o.t0 });
        },
        [e],
      ));
  }
  function I(e, t) {
    ((0, s.g)(() => {
      t || null === e.state.openMethod || e.set("openMethod", null);
    }, [t, e]),
      (0, s.g)(
        () => () => {
          null !== e.state.openMethod && e.set("openMethod", null);
        },
        [e],
      ));
  }
};
export default factory;
