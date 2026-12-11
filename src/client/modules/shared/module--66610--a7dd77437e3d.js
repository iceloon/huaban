// Webpack 66610
const factory = (e, t, n) => {
  n.d(t, { j: () => E });
  var r = n(12115),
    i = n(47650),
    o = n(14718),
    l = n(12046),
    u = n(81456),
    s = n(23068),
    c = n(2474),
    a = n(6791),
    f = n(7049),
    d = n(76175),
    p = n(80120),
    g = n(93093),
    h = n(17947),
    m = n(41657),
    v = n(96836),
    y = n(83323);
  let b = { current: null };
  function E(e, t = {}) {
    let {
        enabled: n = !0,
        delay: x = 0,
        handleClose: w = null,
        mouseOnly: R = !1,
        restMs: T = 0,
        move: S = !0,
        triggerElementRef: C = b,
        externalTree: P,
        isActiveTrigger: O = !0,
        getHandleCloseContext: k,
        isClosing: I,
        shouldOpen: q,
        guardStaleOpen: M = !1,
      } = t,
      A = "rootStore" in e ? e.rootStore : e,
      { dataRef: L, events: D } = A.context,
      j = (0, p.cq)(P),
      V = (0, m.uu)(A),
      B = r.useRef(!1),
      F = (0, c.u)(w),
      K = (0, c.u)(x),
      _ = (0, c.u)(T),
      N = (0, c.u)(n),
      H = (0, c.u)(q),
      $ = (0, c.u)(I),
      W = (0, s.K)(() => (0, v.GI)(L.current.openEvent?.type, V.interactedInside)),
      z = (0, s.K)(() => H.current?.() !== !1),
      U = (0, s.K)((e, t, n) => {
        let r = A.context.triggerElements;
        return r.hasElement(t)
          ? !e || !(0, g.gR)(e, t)
          : !!(0, a.vq)(n) &&
              r.hasMatchingElement((e) => (0, g.gR)(e, n)) &&
              (!e || !(0, g.gR)(e, n));
      }),
      J = (0, s.K)(() => {
        V.handler &&
          ((0, u.R)(A.select("domReferenceElement")).removeEventListener("mousemove", V.handler),
          (V.handler = void 0));
      }),
      G = (0, s.K)(() => {
        (0, m.GH)(V);
      });
    return (
      O && (V.handleCloseOptions = w?.__options),
      r.useEffect(() => J, [J]),
      r.useEffect(() => {
        if (n)
          return (
            D.on("openchange", e),
            () => {
              D.off("openchange", e);
            }
          );
        function e(e) {
          e.open
            ? (B.current = !1)
            : ((B.current = e.reason === d.N7),
              J(),
              V.openChangeTimeout.clear(),
              V.restTimeout.clear(),
              (V.blockMouseMove = !0),
              (V.restTimeoutPending = !1));
        }
      }, [n, D, V, J]),
      r.useEffect(() => {
        if (!n) return;
        function e(t, n = !0) {
          let r = (0, v.uf)(K.current, "close", V.pointerType);
          r
            ? V.openChangeTimeout.start(r, () => {
                (A.setOpen(!1, (0, f.d)(d.N7, t)), j?.events.emit("floating.closed", t));
              })
            : n &&
              (V.openChangeTimeout.clear(),
              A.setOpen(!1, (0, f.d)(d.N7, t)),
              j?.events.emit("floating.closed", t));
        }
        let t = C.current ?? (O ? A.select("domReferenceElement") : null);
        if (!(0, a.vq)(t)) return;
        function r(e) {
          if (
            (V.openChangeTimeout.clear(), (V.blockMouseMove = !1), R && !(0, h.Go)(V.pointerType))
          )
            return;
          let t = (0, v.hq)(_.current),
            n = (0, v.uf)(K.current, "open", V.pointerType),
            r = (0, g.EW)(e),
            i = e.currentTarget ?? null,
            o = A.select("domReferenceElement"),
            l = i;
          if ((0, a.vq)(r) && !A.context.triggerElements.hasElement(r)) {
            for (let e of A.context.triggerElements.elements())
              if ((0, g.gR)(e, r)) {
                l = e;
                break;
              }
          }
          (0, a.vq)(i) &&
            (0, a.vq)(o) &&
            !A.context.triggerElements.hasElement(i) &&
            (0, g.gR)(i, o) &&
            (l = o);
          let u = null != l && U(o, l, r),
            s = A.select("open"),
            c = $.current?.() ?? "ending" === A.select("transitionStatus"),
            p = !s && c && B.current,
            m = !u && (0, a.vq)(l) && (0, a.vq)(o) && (0, g.gR)(o, l) && p,
            y = t > 0 && !n,
            b = !s || u;
          if ((u && (s || p)) || m) {
            z() && A.setOpen(!0, (0, f.d)(d.N7, e, l));
            return;
          }
          !y &&
            (n
              ? V.openChangeTimeout.start(n, () => {
                  b && z() && A.setOpen(!0, (0, f.d)(d.N7, e, l));
                })
              : b && z() && A.setOpen(!0, (0, f.d)(d.N7, e, l)));
        }
        function i(t) {
          if (W()) return void G();
          J();
          let n = A.select("domReferenceElement"),
            r = (0, u.R)(n);
          (V.restTimeout.clear(), (V.restTimeoutPending = !1));
          let i = L.current.floatingContext ?? k?.();
          if (!(0, y.Hi)(t.relatedTarget, A.context.triggerElements)) {
            if (F.current && i) {
              A.select("open") || V.openChangeTimeout.clear();
              let n = C.current;
              ((V.handler = F.current({
                ...i,
                tree: j,
                x: t.clientX,
                y: t.clientY,
                onClose() {
                  (G(),
                    J(),
                    N.current && !W() && n === A.select("domReferenceElement") && e(t, !0));
                },
              })),
                r.addEventListener("mousemove", V.handler),
                V.handler(t));
              return;
            }
            ("touch" === V.pointerType &&
              (0, g.gR)(A.select("floatingElement"), t.relatedTarget)) ||
              e(t);
          }
        }
        let s = M
          ? (0, o.q)(t, "mouseout", function (e) {
              (0, g.gR)(t, e.relatedTarget) ||
                (V.openChangeTimeout.clear(), V.restTimeout.clear(), (V.restTimeoutPending = !1));
            })
          : void 0;
        return S
          ? (0, l.g)(
              (0, o.q)(t, "mousemove", r, { once: !0 }),
              (0, o.q)(t, "mouseenter", r),
              (0, o.q)(t, "mouseleave", i),
              s,
            )
          : (0, l.g)((0, o.q)(t, "mouseenter", r), (0, o.q)(t, "mouseleave", i), s);
      }, [J, G, L, K, A, n, F, V, O, U, W, R, S, _, C, j, N, k, $, z, M]),
      r.useMemo(() => {
        if (n)
          return {
            onPointerDown: e,
            onPointerEnter: e,
            onMouseMove(e) {
              let { nativeEvent: t } = e,
                n = e.currentTarget,
                r = A.select("domReferenceElement"),
                o = A.select("open"),
                l = U(r, n, e.target);
              if (R && !(0, h.Go)(V.pointerType)) return;
              if (o && l && V.handleCloseOptions?.blockPointerEvents) {
                let e = A.select("floatingElement");
                if (e) {
                  let t = V.handleCloseOptions?.getScope?.() ?? n.ownerDocument.body;
                  (0, m.D8)(V, { scopeElement: t, referenceElement: n, floatingElement: e });
                }
              }
              let u = (0, v.hq)(_.current);
              function s() {
                if (((V.restTimeoutPending = !1), W())) return;
                let e = A.select("open");
                !V.blockMouseMove && (!e || l) && z() && A.setOpen(!0, (0, f.d)(d.N7, t, n));
              }
              (!o || l) &&
                0 !== u &&
                ((!l && V.restTimeoutPending && e.movementX ** 2 + e.movementY ** 2 < 2) ||
                  (V.restTimeout.clear(),
                  "touch" === V.pointerType
                    ? i.flushSync(() => {
                        s();
                      })
                    : l && o
                      ? s()
                      : ((V.restTimeoutPending = !0), V.restTimeout.start(u, s))));
            },
          };
        function e(e) {
          V.pointerType = e.pointerType;
        }
      }, [n, V, W, U, R, A, _, z])
    );
  }
};
export default factory;
