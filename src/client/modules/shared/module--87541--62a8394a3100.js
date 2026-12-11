// Webpack 87541
const factory = (e, t, n) => {
  n.d(t, { s: () => E });
  var r = n(12115),
    i = n(14718),
    o = n(12046),
    l = n(81456),
    u = n(23068),
    s = n(64951),
    c = n(6791),
    a = n(15495),
    f = n(80120),
    d = n(7049),
    p = n(76175),
    g = n(74831),
    h = n(83323),
    m = n(93093),
    v = n(17947),
    y = n(92044);
  function b() {
    return !1;
  }
  function E(e, t = {}) {
    let {
        enabled: n = !0,
        escapeKey: x = !0,
        outsidePress: w = !0,
        outsidePressEvent: R = "sloppy",
        referencePress: T = b,
        bubbles: S,
        externalTree: C,
      } = t,
      P = "rootStore" in e ? e.rootStore : e,
      O = P.useState("open"),
      k = P.useState("floatingElement"),
      { dataRef: I, events: q } = P.context,
      M = (0, f.cq)(C),
      A = (0, u.K)("function" == typeof w ? w : () => !1),
      L = "function" == typeof w ? A : w,
      D = !1 !== L,
      j = (0, u.K)(() => R),
      { escapeKey: V, outsidePress: B } = {
        escapeKey: "boolean" == typeof S ? S : (S?.escapeKey ?? !1),
        outsidePress: "boolean" == typeof S ? S : (S?.outsidePress ?? !0),
      },
      F = r.useRef(!1),
      K = r.useRef(!1),
      _ = r.useRef(!1),
      N = r.useRef(!1),
      H = r.useRef(!1),
      $ = r.useRef(""),
      W = r.useRef(null),
      z = (0, s.Z)(),
      U = (0, s.Z)(),
      J = (0, u.K)(() => {
        (U.clear(), (I.current.insideReactTree = !1));
      }),
      G = (0, u.K)((e) => {
        let t = I.current.floatingContext?.nodeId;
        return (M ? (0, y.CM)(M.nodesRef.current, t) : []).some(
          (t) => t.context?.open && !t.context.dataRef.current[e],
        );
      }),
      X = (0, u.K)(
        (e) =>
          (0, h.F2)(e, P.select("floatingElement")) ||
          (0, h.F2)(e, P.select("domReferenceElement")),
      ),
      Y = (0, u.K)((e) => {
        T() && P.setOpen(!1, (0, d.d)(p.Ui, e.nativeEvent));
      }),
      Z = (0, u.K)((e) => {
        if (!O || !n || !x || "Escape" !== e.key || H.current || (!V && G("__escapeKeyBubbles")))
          return;
        let t = (0, v.O_)(e) ? e.nativeEvent : e,
          r = (0, d.d)(p.jv, t);
        (P.setOpen(!1, r),
          r.isCanceled || e.preventDefault(),
          V || r.isPropagationAllowed || e.stopPropagation());
      }),
      Q = (0, u.K)(() => {
        ((I.current.insideReactTree = !0), U.start(0, J));
      }),
      ee = (0, u.K)((e) => {
        if (!O || !n || 0 !== e.button) return;
        let t = (0, m.EW)(e.nativeEvent);
        (0, m.gR)(P.select("floatingElement"), t) &&
          (F.current || ((F.current = !0), (K.current = !1)));
      }),
      et = (0, u.K)((e) => {
        !O ||
          !n ||
          ((e.defaultPrevented || e.nativeEvent.defaultPrevented) && F.current && (K.current = !0));
      });
    (r.useEffect(() => {
      function e(e) {
        e.open || (N.current = !1);
      }
      return (
        q.on("openchange", e),
        () => {
          q.off("openchange", e);
        }
      );
    }, [q]),
      r.useEffect(() => {
        if (!O || !n) return (O || (N.current = !1), J);
        ((I.current.__escapeKeyBubbles = V), (I.current.__outsidePressBubbles = B));
        let e = new s.E(),
          t = new s.E(),
          r = (0, l.R)(k);
        function u() {
          ((_.current = !0),
            t.start(0, () => {
              _.current = !1;
            }));
        }
        function f() {
          ((F.current = !1), (K.current = !1));
        }
        function b() {
          let e = $.current,
            t = j(),
            n = "function" == typeof t ? t() : t;
          return "string" == typeof n ? n : n["pen" !== e && e ? e : "mouse"];
        }
        function E(e) {
          let t = I.current.floatingContext?.nodeId,
            n =
              M &&
              (0, y.CM)(M.nodesRef.current, t).some((t) =>
                (0, h.F2)(e, t.context?.elements.floating),
              );
          return X(e) || n;
        }
        function w(e) {
          let n;
          if (
            ("intentional" === (n = b()) && "click" !== e.type) ||
            ("sloppy" === n && "click" === e.type)
          ) {
            ("click" === e.type || X(e) || (t.clear(), (_.current = !1)), J());
            return;
          }
          if (I.current.insideReactTree) return void J();
          let r = (0, m.EW)(e),
            i = `[${(0, g.F)("inert")}]`,
            o = (0, c.vq)(r) ? r.getRootNode() : null,
            u = Array.from(
              ((0, c.Ng)(o) ? o : (0, l.R)(P.select("floatingElement"))).querySelectorAll(i),
            ),
            s = P.context.triggerElements;
          if (r && (s.hasElement(r) || s.hasMatchingElement((e) => (0, m.gR)(e, r)))) return;
          let a = (0, c.vq)(r) ? r : null;
          for (; a && !(0, c.eu)(a); ) {
            let e = (0, c.$4)(a);
            if ((0, c.eu)(e) || !(0, c.vq)(e)) break;
            a = e;
          }
          if (
            !(
              u.length &&
              (0, c.vq)(r) &&
              !(0, h.tZ)(r) &&
              !(0, m.gR)(r, P.select("floatingElement")) &&
              u.every((e) => !(0, m.gR)(a, e))
            )
          ) {
            if ((0, c.sb)(r) && !("touches" in e)) {
              let t = (0, c.eu)(r),
                n = (0, c.L9)(r),
                i = /auto|scroll/,
                o = t || i.test(n.overflowX),
                l = t || i.test(n.overflowY),
                u = o && r.clientWidth > 0 && r.scrollWidth > r.clientWidth,
                s = l && r.clientHeight > 0 && r.scrollHeight > r.clientHeight,
                a = "rtl" === n.direction,
                f =
                  s && (a ? e.offsetX <= r.offsetWidth - r.clientWidth : e.offsetX > r.clientWidth),
                d = u && e.offsetY > r.clientHeight;
              if (f || d) return;
            }
            if (!E(e)) {
              if ("intentional" === b()) {
                if (0 !== e.detail && !(0, v.YF)(e) && !N.current) return;
                if (_.current) {
                  (t.clear(), (_.current = !1));
                  return;
                }
              }
              ("function" == typeof L && !L(e)) ||
                G("__outsidePressBubbles") ||
                (P.setOpen(!1, (0, d.d)(p.Np, e)), J());
            }
          }
        }
        function R(e) {
          if ("sloppy" !== b() || !P.select("open") || !n || X(e)) return;
          let t = e.touches[0];
          t &&
            ((W.current = {
              startTime: Date.now(),
              startX: t.clientX,
              startY: t.clientY,
              dismissOnTouchEnd: !1,
              dismissOnMouseDown: !0,
            }),
            z.start(1e3, () => {
              W.current &&
                ((W.current.dismissOnTouchEnd = !1), (W.current.dismissOnMouseDown = !1));
            }));
        }
        function T(e, t) {
          let n = (0, m.EW)(e);
          if (!n) return;
          let r = (0, i.q)(n, e.type, () => {
            (t(e), r());
          });
        }
        function S(e) {
          (z.clear(),
            "pointerdown" === e.type &&
              (0 === e.button && (N.current = !0), ($.current = e.pointerType)),
            ("mousedown" !== e.type || !W.current || W.current.dismissOnMouseDown) &&
              T(e, (e) => {
                if ("pointerdown" === e.type)
                  "sloppy" !== b() ||
                    "touch" === e.pointerType ||
                    !P.select("open") ||
                    !n ||
                    X(e) ||
                    w(e);
                else w(e);
              }));
        }
        function C(e) {
          if (("pointercancel" === e.type && (N.current = !1), !F.current)) return;
          let n = K.current;
          if ((f(), "intentional" === b())) {
            if ("pointercancel" === e.type) {
              n && u();
              return;
            }
            E(e) ||
              (n ? u() : ("function" != typeof L || L(e)) && (t.clear(), (_.current = !0), J()));
          }
        }
        function q(e) {
          if ("sloppy" !== b() || !W.current || X(e)) return;
          let t = e.touches[0];
          if (!t) return;
          let n = Math.abs(t.clientX - W.current.startX),
            r = Math.abs(t.clientY - W.current.startY),
            i = Math.sqrt(n * n + r * r);
          (i > 5 && (W.current.dismissOnTouchEnd = !0),
            i > 10 && (w(e), z.clear(), (W.current = null)));
        }
        function A(e) {
          "sloppy" !== b() ||
            !W.current ||
            X(e) ||
            (W.current.dismissOnTouchEnd && w(e), z.clear(), (W.current = null));
        }
        let U = (0, o.g)(
          x &&
            (0, o.g)(
              (0, i.q)(r, "keydown", Z),
              (0, i.q)(r, "compositionstart", function () {
                (e.clear(), (H.current = !0));
              }),
              (0, i.q)(r, "compositionend", function () {
                e.start(5 * !!a.Fp, () => {
                  H.current = !1;
                });
              }),
            ),
          D &&
            (0, o.g)(
              (0, i.q)(r, "click", S, !0),
              (0, i.q)(r, "pointerdown", S, !0),
              (0, i.q)(r, "pointerup", C, !0),
              (0, i.q)(r, "pointercancel", C, !0),
              (0, i.q)(r, "mousedown", S, !0),
              (0, i.q)(r, "mouseup", C, !0),
              (0, i.q)(
                r,
                "touchstart",
                function (e) {
                  (($.current = "touch"), T(e, R));
                },
                { capture: !0, passive: !0 },
              ),
              (0, i.q)(
                r,
                "touchmove",
                function (e) {
                  T(e, q);
                },
                { capture: !0, passive: !0 },
              ),
              (0, i.q)(
                r,
                "touchend",
                function (e) {
                  T(e, A);
                },
                { capture: !0, passive: !0 },
              ),
            ),
        );
        return () => {
          (U(), e.clear(), t.clear(), f(), (_.current = !1), J());
        };
      }, [I, k, x, D, L, O, n, V, B, Z, J, j, G, X, M, P, z]));
    let en = r.useMemo(() => ({ onKeyDown: Z, onPointerDown: Y, onClick: Y }), [Z, Y]),
      er = r.useMemo(
        () => ({
          onKeyDown: Z,
          onPointerDown: et,
          onMouseDown: et,
          onClickCapture: Q,
          onMouseDownCapture(e) {
            (Q(), ee(e));
          },
          onPointerDownCapture(e) {
            (Q(), ee(e));
          },
          onMouseUpCapture: Q,
          onTouchEndCapture: Q,
          onTouchMoveCapture: Q,
        }),
        [Z, Q, ee, et],
      );
    return r.useMemo(() => (n ? { reference: en, floating: er, trigger: en } : {}), [n, en, er]);
  }
};
export default factory;
