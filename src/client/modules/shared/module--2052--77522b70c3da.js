// Webpack 2052
const factory = (e, t, r) => {
  r.d(t, { s: () => X });
  var n = r(12115),
    o = r(6791),
    l = r(14718),
    i = r(12046),
    s = r(55218),
    a = r(2474),
    u = r(23068),
    c = r(66652),
    d = r(64951),
    f = r(15495),
    p = r(18813),
    h = r(81456),
    g = r(6522),
    v = r(93093),
    b = r(83323),
    m = r(17947),
    w = r(99226),
    y = r(92044),
    R = r(86058),
    k = r(7049),
    S = r(76175),
    x = r(74831),
    C = r(85489);
  let E = { inert: new WeakMap(), "aria-hidden": new WeakMap() },
    O = "data-base-ui-inert",
    A = { inert: new WeakSet(), "aria-hidden": new WeakSet() },
    P = new WeakMap(),
    W = 0,
    D = (e, t) =>
      t
        .map((t) => {
          if (e.contains(t)) return t;
          let r = (function e(t) {
            return t ? ((0, o.Ng)(t) ? t.host : e(t.parentNode)) : null;
          })(t);
          return e.contains(r) ? r : null;
        })
        .filter((e) => null != e),
    N = (e) => {
      let t = new Set();
      return (
        e.forEach((e) => {
          let r = e;
          for (; r && !t.has(r); ) (t.add(r), (r = r.parentNode));
        }),
        t
      );
    },
    q = (e, t, r) => {
      let n = [],
        l = (e) => {
          !e ||
            r.has(e) ||
            Array.from(e.children).forEach((e) => {
              "script" !== (0, o.mq)(e) && (t.has(e) ? l(e) : n.push(e));
            });
        };
      return (l(e), n);
    };
  function T(e, t = {}) {
    let { ariaHidden: r = !1, inert: n = !1, mark: o = !0 } = t,
      l = (0, h.R)(e[0]).body;
    return (function (e, t, r, n, { mark: o = !0 }) {
      let l = null;
      n ? (l = "inert") : r && (l = "aria-hidden");
      let i = null,
        s = null,
        a = D(t, e),
        u = o ? q(t, N(a), new Set(a)) : [],
        c = [],
        d = [];
      if (l) {
        let e = E[l],
          r = A[l];
        ((s = r), (i = e));
        let n = D(t, Array.from(t.querySelectorAll("[aria-live]"))),
          o = a.concat(n);
        q(t, N(o), new Set(o)).forEach((t) => {
          let n = t.getAttribute(l),
            o = null !== n && "false" !== n,
            i = (e.get(t) || 0) + 1;
          (e.set(t, i),
            c.push(t),
            1 === i && o && r.add(t),
            o || t.setAttribute(l, "inert" === l ? "" : "true"));
        });
      }
      return (
        o &&
          u.forEach((e) => {
            let t = (P.get(e) || 0) + 1;
            (P.set(e, t), d.push(e), 1 === t && e.setAttribute(O, ""));
          }),
        (W += 1),
        () => {
          (i &&
            c.forEach((e) => {
              let t = (i.get(e) || 0) - 1;
              (i.set(e, t), t || (!s?.has(e) && l && e.removeAttribute(l), s?.delete(e)));
            }),
            o &&
              d.forEach((e) => {
                let t = (P.get(e) || 0) - 1;
                (P.set(e, t), t || e.removeAttribute(O));
              }),
            (W -= 1) ||
              ((E.inert = new WeakMap()),
              (E["aria-hidden"] = new WeakMap()),
              (A.inert = new WeakSet()),
              (A["aria-hidden"] = new WeakSet()),
              (P = new WeakMap())));
        }
      );
    })(e, l, r, n, { mark: o });
  }
  var I = r(34934),
    M = r(80120),
    j = r(69679),
    F = r(33654),
    $ = r(95155);
  let K = [];
  function B() {
    K = K.filter((e) => e.deref()?.isConnected);
  }
  function z(e) {
    (B(),
      e &&
        "body" !== (0, o.mq)(e) &&
        (K.push(new WeakRef(e)), K.length > 20 && (K = K.slice(-20))));
  }
  function U() {
    return (B(), K[K.length - 1]?.deref());
  }
  function Y(e) {
    if (
      (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex")) ||
      !e.getAttribute("role")?.includes("dialog")
    )
      return;
    let t = (0, w.nq)(e).filter((e) => {
        let t = e.getAttribute("data-tabindex") || "";
        return (0, w.AO)(e) || (e.hasAttribute("data-tabindex") && !t.startsWith("-"));
      }),
      r = e.getAttribute("tabindex");
    0 === t.length
      ? "0" !== r && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0"))
      : ("-1" !== r ||
          (e.hasAttribute("data-tabindex") && "-1" !== e.getAttribute("data-tabindex"))) &&
        (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
  }
  function X(e) {
    let {
        context: t,
        children: r,
        disabled: E = !1,
        initialFocus: O = !0,
        returnFocus: A = !0,
        restoreFocus: P = !1,
        modal: W = !0,
        closeOnFocusOut: D = !0,
        openInteractionType: N = "",
        nextFocusableElement: q,
        previousFocusableElement: K,
        beforeContentFocusGuardRef: X,
        externalTree: G,
        getInsideElements: L,
      } = e,
      H = "rootStore" in t ? t.rootStore : t,
      Z = H.useState("open"),
      V = H.useState("domReferenceElement"),
      _ = H.useState("floatingElement"),
      { events: J, dataRef: Q } = H.context,
      ee = (0, u.K)(() => Q.current.floatingContext?.nodeId),
      et = (0, b.WZ)(V) && !1 === O,
      er = (0, a.u)(O),
      en = (0, a.u)(A),
      eo = (0, a.u)(N),
      el = (0, a.u)(Z),
      ei = (0, M.cq)(G),
      es = (0, I.vB)(),
      ea = n.useRef(!1),
      eu = n.useRef(!1),
      ec = n.useRef(!1),
      ed = n.useRef(null),
      ef = n.useRef(""),
      ep = n.useRef(""),
      eh = n.useRef(null),
      eg = n.useRef(null),
      ev = (0, s.a)(eh, X, es?.beforeInsideRef),
      eb = (0, s.a)(eg, es?.afterInsideRef),
      em = (0, d.Z)(),
      ew = (0, d.Z)(),
      ey = (0, p.NR)(),
      eR = null != es,
      ek = (0, b.nd)(_),
      eS = (0, u.K)((e = ek) => (e ? (0, w.Kr)(e) : [])),
      ex = (0, u.K)(() => L?.().filter((e) => null != e) ?? []);
    (n.useEffect(() => {
      if (E || !W) return;
      let e = (0, h.R)(ek);
      return (0, l.q)(e, "keydown", function (e) {
        "Tab" === e.key &&
          (0, v.gR)(ek, (0, v.RS)((0, h.R)(ek))) &&
          0 === eS().length &&
          !et &&
          (0, m.jo)(e);
      });
    }, [E, ek, W, et, eS]),
      n.useEffect(() => {
        if (E || !Z) return;
        let e = (0, h.R)(ek);
        function t() {
          ec.current = !1;
        }
        return (0, i.g)(
          (0, l.q)(
            e,
            "pointerdown",
            function (e) {
              let t = (0, v.EW)(e),
                r = ex();
              ((ec.current = !(
                (0, v.gR)(_, t) ||
                (0, v.gR)(V, t) ||
                (0, v.gR)(es?.portalNode, t) ||
                r.some((e) => e === t || (0, v.gR)(e, t))
              )),
                (ep.current = e.pointerType || "keyboard"),
                t?.closest(`[${j.Kd}]`) &&
                  ((eu.current = !0),
                  ew.start(0, () => {
                    eu.current = !1;
                  })));
            },
            !0,
          ),
          (0, l.q)(e, "pointerup", t, !0),
          (0, l.q)(e, "pointercancel", t, !0),
          (0, l.q)(
            e,
            "keydown",
            function () {
              ep.current = "keyboard";
            },
            !0,
          ),
          t,
        );
      }, [E, _, V, ek, Z, es, ew, ex]),
      n.useEffect(() => {
        if (E || !D) return;
        let e = (0, h.R)(ek);
        function t(t) {
          let r = t.relatedTarget,
            n = t.currentTarget,
            l = (0, v.EW)(t);
          (W && null == r && null != l && (0, v.gR)(_, l) && z(l),
            queueMicrotask(() => {
              let i = ee(),
                s = H.context.triggerElements,
                a = ex(),
                u =
                  r?.hasAttribute((0, x.F)("focus-guard")) &&
                  [
                    eh.current,
                    eg.current,
                    es?.beforeInsideRef.current,
                    es?.afterInsideRef.current,
                    es?.beforeOutsideRef.current,
                    es?.afterOutsideRef.current,
                    (0, F.q)(K),
                    (0, F.q)(q),
                  ].includes(r),
                c = !(
                  (0, v.gR)(V, r) ||
                  (0, v.gR)(_, r) ||
                  (0, v.gR)(r, _) ||
                  (0, v.gR)(es?.portalNode, r) ||
                  a.some((e) => e === r || (0, v.gR)(e, r)) ||
                  s.hasMatchingElement((e) => (0, v.gR)(e, r)) ||
                  u ||
                  (ei &&
                    ((0, y.CM)(ei.nodesRef.current, i).find(
                      (e) =>
                        (0, v.gR)(e.context?.elements.floating, r) ||
                        (0, v.gR)(e.context?.elements.domReference, r),
                    ) ||
                      (0, y.$4)(ei.nodesRef.current, i).find(
                        (e) =>
                          [
                            e.context?.elements.floating,
                            (0, b.nd)(e.context?.elements.floating),
                          ].includes(r) || e.context?.elements.domReference === r,
                      )))
                );
              if (
                (n === V && ek && Y(ek), P && n !== V && !(0, R.J9)(l) && (0, v.RS)(e) === e.body)
              ) {
                if ((0, o.sb)(ek) && (ek.focus(), "popup" === P))
                  return void ey.request(() => {
                    ek.focus();
                  });
                let e = eS(),
                  t = ed.current,
                  r = (t && e.includes(t) ? t : null) || e[e.length - 1] || ek;
                (0, o.sb)(r) && r.focus();
              }
              if (Q.current.insideReactTree) {
                Q.current.insideReactTree = !1;
                return;
              }
              (et || !W) &&
                r &&
                c &&
                !eu.current &&
                (et || r !== U()) &&
                ((ea.current = !0), H.setOpen(!1, (0, k.d)(S.Xn, t)));
            }));
        }
        let r = (0, o.sb)(V) ? V : null;
        if (_ || r)
          return (0, i.g)(
            r && (0, l.q)(r, "focusout", t),
            r &&
              (0, l.q)(r, "pointerdown", function () {
                ((eu.current = !0),
                  ew.start(0, () => {
                    eu.current = !1;
                  }));
              }),
            _ &&
              (0, l.q)(_, "focusin", function (e) {
                let t = (0, v.EW)(e);
                (0, w.AO)(t) && (ed.current = t);
              }),
            _ && (0, l.q)(_, "focusout", t),
            _ &&
              es &&
              (0, l.q)(
                _,
                "focusout",
                function () {
                  ec.current ||
                    ((Q.current.insideReactTree = !0),
                    em.start(0, () => {
                      Q.current.insideReactTree = !1;
                    }));
                },
                !0,
              ),
          );
      }, [E, V, _, ek, W, ei, es, H, D, P, eS, et, ee, Q, em, ew, ey, q, K, ex]),
      n.useEffect(() => {
        if (E || !_ || !Z) return;
        let e = Array.from(es?.portalNode?.querySelectorAll(`[${(0, x.F)("portal")}]`) || []),
          t = ei ? (0, y.$4)(ei.nodesRef.current, ee()) : [],
          r = t.find((e) => (0, b.WZ)(e.context?.elements.domReference || null))?.context?.elements
            .domReference,
          n = T(
            [
              _,
              ...e,
              eh.current,
              eg.current,
              es?.beforeOutsideRef.current,
              es?.afterOutsideRef.current,
              ...ex(),
              r,
              (0, F.q)(K),
              (0, F.q)(q),
              et ? V : null,
            ].filter((e) => null != e),
            { ariaHidden: W || et, mark: !1 },
          ),
          o = T([_, ...e].filter((e) => null != e));
        return () => {
          (o(), n());
        };
      }, [Z, E, V, _, W, es, et, ei, ee, q, K, ex]),
      (0, c.g)(() => {
        if (!Z || E || !(0, o.sb)(ek)) return;
        ((ef.current = ""), (ep.current = ""));
        let e = (0, h.R)(ek),
          t = (0, v.RS)(e);
        queueMicrotask(() => {
          let r,
            n = er.current,
            o = "function" == typeof n ? n(eo.current || "") : n;
          if (void 0 === o || !1 === o || (0, v.gR)(ek, t)) return;
          let l = null,
            i = () => (null == l && (l = eS(ek)), l[0] || ek);
          r = (r = !0 === o || null === o ? i() : (0, F.q)(o)) || i();
          let s = (0, v.gR)(ek, (0, v.RS)(e));
          (0, C.p)(r, {
            preventScroll: r === ek,
            shouldFocus() {
              if (!el.current) return !1;
              if (s) return !0;
              let t = (0, v.RS)(e);
              return !(t !== r && (0, v.gR)(ek, t));
            },
          });
        });
      }, [E, Z, ek, eS, er, eo, el]),
      (0, c.g)(() => {
        if (E || !ek) return;
        let e = (0, h.R)(ek),
          t = (0, v.RS)(e),
          r = null == eo.current;
        function n(e) {
          var t, r;
          let n;
          if (
            (e.open ||
              ((t = e.nativeEvent),
              (r = ep.current),
              (n = (0, o.zk)((0, v.EW)(t))),
              (ef.current =
                t instanceof n.KeyboardEvent
                  ? "keyboard"
                  : t instanceof n.FocusEvent
                    ? r || "keyboard"
                    : "pointerType" in t
                      ? t.pointerType || "keyboard"
                      : "touches" in t
                        ? "touch"
                        : t instanceof n.MouseEvent
                          ? r || (0 === t.detail ? "keyboard" : "mouse")
                          : "")),
            e.reason === S.N7 && "mouseleave" === e.nativeEvent.type && (ea.current = !0),
            e.reason === S.Np)
          )
            if (e.nested) ea.current = !1;
            else if ((0, m.YF)(e.nativeEvent) || (0, m.Pg)(e.nativeEvent)) ea.current = !1;
            else {
              let e = !1;
              ((0, h.R)(ek)
                .createElement("div")
                .focus({
                  get preventScroll() {
                    return ((e = !0), !1);
                  },
                }),
                e ? (ea.current = !1) : (ea.current = !0));
            }
        }
        return (
          z(t),
          J.on("openchange", n),
          () => {
            J.off("openchange", n);
            let l = (0, v.RS)(e),
              i = ex(),
              s =
                (0, v.gR)(_, l) ||
                i.some((e) => e === l || (0, v.gR)(e, l)) ||
                (ei &&
                  (0, y.CM)(ei.nodesRef.current, ee(), !1).some((e) =>
                    (0, v.gR)(e.context?.elements.floating, l),
                  )),
              a = en.current,
              u = ef.current,
              c = (function (e) {
                let n = en.current,
                  l = "function" == typeof n ? n(e) : n;
                if (void 0 === l || !1 === l) return null;
                null === l && (l = !0);
                let i = V?.isConnected ? V : null,
                  s = t?.isConnected && "body" !== (0, o.mq)(t) ? t : null,
                  a = r ? s || i : i || s;
                return (a || (a = U() || null), "boolean" == typeof l)
                  ? a
                  : (0, F.q)(l) || a || null;
              })(u);
            queueMicrotask(() => {
              let t = c ? ((0, w.AO)(c) ? c : (0, w.Kr)(c)[0] || c) : null;
              if (
                a &&
                !ea.current &&
                (0, o.sb)(t) &&
                ("boolean" != typeof a || t === l || l === e.body || s)
              ) {
                let e = { preventScroll: !0 };
                ("keyboard" === u && (e.focusVisible = !0), t.focus(e));
              }
              ea.current = !1;
            });
          }
        );
      }, [E, _, ek, en, eo, J, ei, V, ee, ex]),
      (0, c.g)(() => {
        if (!f.Fp || Z || !_) return;
        let e = (0, v.RS)((0, h.R)(_));
        (0, o.sb)(e) && (0, b.$u)(e) && (0, v.gR)(_, e) && e.blur();
      }, [Z, _]),
      (0, c.g)(() => {
        if (!E && es)
          return (
            es.setFocusManagerState({
              modal: W,
              closeOnFocusOut: D,
              open: Z,
              onOpenChange: H.setOpen,
              domReference: V,
            }),
            () => {
              es.setFocusManagerState(null);
            }
          );
      }, [E, es, W, Z, H, D, V]),
      (0, c.g)(() => {
        if (!E && ek)
          return (
            Y(ek),
            () => {
              queueMicrotask(B);
            }
          );
      }, [E, ek]));
    let eC = !E && (!W || !et) && (eR || W);
    return (0, $.jsxs)(n.Fragment, {
      children: [
        eC &&
          (0, $.jsx)(g.U, {
            "data-type": "inside",
            ref: ev,
            onFocus: (e) => {
              if (W) {
                let e = eS();
                (0, C.p)(e[e.length - 1]);
              } else if (es?.portalNode)
                if (((ea.current = !1), (0, w.Qp)(e, es.portalNode))) {
                  let e = (0, w.vF)(V);
                  e?.focus();
                } else (0, F.q)(K ?? es.beforeOutsideRef)?.focus();
            },
          }),
        r,
        eC &&
          (0, $.jsx)(g.U, {
            "data-type": "inside",
            ref: eb,
            onFocus: (e) => {
              if (W) (0, C.p)(eS()[0]);
              else if (es?.portalNode)
                if ((D && (ea.current = !0), (0, w.Qp)(e, es.portalNode))) {
                  let e = (0, w.XJ)(V);
                  e?.focus();
                } else (0, F.q)(q ?? es.afterOutsideRef)?.focus();
            },
          }),
      ],
    });
  }
};
export default factory;
