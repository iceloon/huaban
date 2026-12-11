// Webpack 62081
const factory = (e, t, n) => {
  n.d(t, { a: () => b });
  var r = n(12115),
    i = n(14718),
    o = n(12046),
    l = n(66652),
    u = n(81456),
    s = n(23068),
    c = n(64951),
    a = n(6791),
    f = n(7049),
    d = n(76175),
    p = n(80120),
    g = n(93093),
    h = n(92044),
    m = n(41657),
    v = n(83323),
    y = n(96836);
  function b(e, t = {}) {
    let { enabled: n = !0, closeDelay: E = 0, nodeId: x } = t,
      w = "rootStore" in e ? e.rootStore : e,
      R = w.useState("open"),
      T = w.useState("floatingElement"),
      S = w.useState("domReferenceElement"),
      { dataRef: C } = w.context,
      P = (0, p.cq)(),
      O = (0, p.R1)(),
      k = (0, m.uu)(w),
      I = (0, c.Z)(),
      q = (0, s.K)(() => (0, y.GI)(C.current.openEvent?.type, k.interactedInside)),
      M = (0, s.K)(() => (0, y.h$)(C.current.openEvent?.type)),
      A = (0, s.K)(() => {
        (0, m.GH)(k);
      });
    ((0, l.g)(() => {
      R || ((k.pointerType = void 0), (k.restTimeoutPending = !1), (k.interactedInside = !1), A());
    }, [R, k, A]),
      r.useEffect(() => A, [A]),
      (0, l.g)(() => {
        if (n && R && k.handleCloseOptions?.blockPointerEvents && M() && (0, a.vq)(S) && T) {
          let e = (0, u.R)(T),
            t = P?.nodesRef.current.find((e) => e.id === O)?.context?.elements.floating;
          t && (t.style.pointerEvents = "");
          let n = k.pointerEventsScopeElement !== T ? k.pointerEventsScopeElement : null,
            r = t !== T ? t : null,
            i =
              k.handleCloseOptions?.getScope?.() ??
              n ??
              r ??
              S.closest("[data-rootownerid]") ??
              e.body;
          return (
            (0, m.D8)(k, { scopeElement: i, referenceElement: S, floatingElement: T }),
            () => {
              A();
            }
          );
        }
      }, [n, R, S, T, k, M, P, O, A]),
      r.useEffect(() => {
        if (n)
          return (0, o.g)(
            T &&
              (0, i.q)(T, "mouseenter", function () {
                (k.openChangeTimeout.clear(), I.clear(), P?.events.off("floating.closed", t), A());
              }),
            T &&
              (0, i.q)(T, "mouseleave", function (n) {
                if (e() && P) return void P.events.on("floating.closed", t);
                if ((0, v.Hi)(n.relatedTarget, w.context.triggerElements)) return;
                let r = C.current.floatingContext?.nodeId ?? x,
                  i = n.relatedTarget;
                if (
                  !(
                    P &&
                    r &&
                    (0, a.vq)(i) &&
                    (0, h.CM)(P.nodesRef.current, r, !1).some((e) =>
                      (0, g.gR)(e.context?.elements.floating, i),
                    )
                  )
                ) {
                  let e, t;
                  if (k.handler) return void k.handler(n);
                  (A(),
                    M() &&
                      !q() &&
                      ((e = (0, y.uf)(E, "close", k.pointerType)),
                      (t = () => {
                        (w.setOpen(!1, (0, f.d)(d.N7, n)), P?.events.emit("floating.closed", n));
                      }),
                      e ? k.openChangeTimeout.start(e, t) : (k.openChangeTimeout.clear(), t())));
                }
              }),
            T &&
              (0, i.q)(
                T,
                "pointerdown",
                function (e) {
                  let t = (0, g.EW)(e);
                  if (!(0, v.H5)(t)) {
                    k.interactedInside = !1;
                    return;
                  }
                  k.interactedInside = t?.closest("[aria-haspopup]") != null;
                },
                !0,
              ),
            () => {
              P?.events.off("floating.closed", t);
            },
          );
        function e() {
          return !!(P && O && (0, h.CM)(P.nodesRef.current, O).length > 0);
        }
        function t(n) {
          !P ||
            !O ||
            e() ||
            I.start(0, () => {
              (P.events.off("floating.closed", t),
                w.setOpen(!1, (0, f.d)(d.N7, n)),
                P.events.emit("floating.closed", n));
            });
        }
      }, [n, T, w, C, E, x, M, q, A, k, P, O, I]));
  }
};
export default factory;
