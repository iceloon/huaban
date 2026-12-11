// Webpack 61243
const factory = (e, t, n) => {
  n.d(t, { C: () => C });
  var r = n(12115),
    o = n(18813),
    u = n(66652),
    l = n(81456),
    a = n(23068),
    i = n(2474),
    s = n(15495),
    c = n(6791),
    d = n(7049),
    f = n(76175),
    p = n(80120),
    g = n(86058),
    v = n(3940),
    m = n(83323),
    y = n(93093),
    h = n(85489),
    x = n(17947);
  function R(e) {
    return s.Fp && 0 === e.movementX && 0 === e.movementY;
  }
  function b(e, t, n) {
    switch (e) {
      case "vertical":
        return t;
      case "horizontal":
        return n;
      default:
        return t || n;
    }
  }
  function E(e, t) {
    return b(t, e === v.il || e === v.Jd, e === v.eR || e === v.RJ);
  }
  function S(e, t, n) {
    return b(t, e === v.Jd, n ? e === v.eR : e === v.RJ) || "Enter" === e || " " === e || "" === e;
  }
  function C(e, t) {
    let {
        listRef: n,
        activeIndex: s,
        onNavigate: C = () => {},
        enabled: M = !0,
        selectedIndex: w = null,
        allowEscape: I = !1,
        loopFocus: T = !1,
        nested: k = !1,
        rtl: O = !1,
        virtual: P = !1,
        focusItemOnOpen: F = "auto",
        focusItemOnHover: D = !0,
        openOnArrowKeyDown: N = !0,
        disabledIndices: j,
        orientation: K = "vertical",
        parentOrientation: A,
        id: L,
        resetOnPointerLeave: U = !0,
        externalTree: B,
        grid: V,
      } = t,
      G = null != V,
      H = "rootStore" in e ? e.rootStore : e,
      Y = H.useState("open"),
      Z = H.useState("floatingElement"),
      q = H.useState("domReferenceElement"),
      J = H.context.dataRef,
      W = (0, m.nd)(Z),
      X = (0, m.WZ)(q),
      $ = (0, i.u)(W),
      z = (0, p.R1)(),
      _ = (0, p.cq)(B),
      Q = r.useRef(F),
      ee = r.useRef(w ?? -1),
      et = r.useRef(null),
      en = r.useRef(!0),
      er = (0, a.K)((e) => {
        C(-1 === ee.current ? null : ee.current, e);
      }),
      eo = r.useRef(!!Z),
      eu = r.useRef(Y),
      el = r.useRef(!1),
      ea = r.useRef(!1),
      ei = r.useRef(null),
      es = (0, i.u)(j),
      ec = (0, i.u)(Y),
      ed = (0, i.u)(w),
      ef = (0, i.u)(U),
      ep = (0, o.NR)(),
      eg = (0, o.NR)(),
      ev = (0, a.K)(() => {
        function e(e) {
          P
            ? _?.events.emit("virtualfocus", e)
            : (ei.current = (0, h.p)(e, { sync: el.current, preventScroll: !0 }));
        }
        let t = n.current[ee.current],
          r = ea.current;
        (t && e(t),
          (el.current ? (e) => e() : (e) => ep.request(e))(() => {
            let o = n.current[ee.current] || t;
            !o ||
              (t || e(o),
              eb &&
                (r || !en.current) &&
                o.scrollIntoView?.({ block: "nearest", inline: "nearest" }));
          }));
      });
    ((0, u.g)(() => {
      J.current.orientation = K;
    }, [J, K]),
      (0, u.g)(() => {
        M &&
          (Y && Z
            ? ((ee.current = w ?? -1), Q.current && null != w && ((ea.current = !0), er()))
            : eo.current && ((ee.current = -1), er()));
      }, [M, Y, Z, w, er]),
      (0, u.g)(() => {
        if (M) {
          if (!Y) {
            el.current = !1;
            return;
          }
          if (Z)
            if (null == s) {
              if (((el.current = !1), null != ed.current)) return;
              if (
                (eo.current && ((ee.current = -1), ev()),
                (!eu.current || !eo.current) &&
                  Q.current &&
                  (null != et.current || (!0 === Q.current && null == et.current)))
              ) {
                let e = 0,
                  t = () => {
                    null == n.current[0]
                      ? (e < 2 && (e ? (e) => eg.request(e) : queueMicrotask)(t), (e += 1))
                      : ((ee.current =
                          null == et.current || S(et.current, K, O) || k
                            ? (0, g.Zb)(n)
                            : (0, g.vB)(n)),
                        (et.current = null),
                        er());
                  };
                t();
              }
            } else (0, g.du)(n.current, s) || ((ee.current = s), ev(), (ea.current = !1));
        }
      }, [M, Y, Z, s, ed, k, n, K, O, er, ev, eg]),
      (0, u.g)(() => {
        if (!M || Z || !_ || P || !eo.current) return;
        let e = _.nodesRef.current,
          t = e.find((e) => e.id === z)?.context?.elements.floating,
          n = (0, y.RS)((0, l.R)(q ?? t ?? null)),
          r = e.some((e) => e.context && (0, y.gR)(e.context.elements.floating, n));
        t && !r && en.current && t.focus({ preventScroll: !0 });
      }, [M, Z, q, _, z, P]),
      (0, u.g)(() => {
        ((eu.current = Y), (eo.current = !!Z));
      }),
      (0, u.g)(() => {
        Y || ((et.current = null), (Q.current = F));
      }, [Y, F]));
    let em = null != s,
      ey = (0, a.K)((e) => {
        if (!ec.current) return;
        let t = n.current.indexOf(e.currentTarget);
        -1 !== t && (ee.current !== t || s !== t) && ((ee.current = t), er(e));
      }),
      eh = (0, a.K)(
        () =>
          A ?? _?.nodesRef.current.find((e) => e.id === z)?.context?.dataRef?.current.orientation,
      ),
      ex = (0, a.K)(() => (0, g.Zb)(n, es.current)),
      eR = (0, a.K)((e) => {
        var t;
        let r, o;
        if (
          ((en.current = !1),
          (el.current = !0),
          229 === e.which || (!ec.current && e.currentTarget === $.current))
        )
          return;
        if (
          k &&
          ((t = e.key),
          (r = O ? t === v.RJ : t === v.eR),
          (o = t === v.il),
          "both" === K || ("horizontal" === K && G) ? "Escape" === t : b(K, r, o))
        ) {
          (E(e.key, eh()) || (0, x.jo)(e),
            H.setOpen(!1, (0, d.d)(f.Dq, e.nativeEvent)),
            (0, c.sb)(q) && (P ? _?.events.emit("virtualfocus", q) : q.focus()));
          return;
        }
        let u = ee.current,
          l = (0, g.Zb)(n, j),
          a = (0, g.vB)(n, j);
        if (
          (X ||
            ("Home" === e.key && ((0, x.jo)(e), (ee.current = l), er(e)),
            "End" === e.key && ((0, x.jo)(e), (ee.current = a), er(e))),
          null != V)
        ) {
          let t = V(e, ee.current, n, K, T, O, j, l, a);
          if ((null != t && ((ee.current = t), er(e)), "both" === K)) return;
        }
        if (E(e.key, K)) {
          if (
            ((0, x.jo)(e), Y && !P && (0, y.RS)(e.currentTarget.ownerDocument) === e.currentTarget)
          ) {
            ((ee.current = S(e.key, K, O) ? l : a), er(e));
            return;
          }
          (S(e.key, K, O)
            ? T
              ? u >= a
                ? I && u !== n.current.length
                  ? (ee.current = -1)
                  : ((el.current = !1), (ee.current = l))
                : (ee.current = (0, g.BF)(n.current, { startingIndex: u, disabledIndices: j }))
              : (ee.current = Math.min(
                  a,
                  (0, g.BF)(n.current, { startingIndex: u, disabledIndices: j }),
                ))
            : T
              ? u <= l
                ? I && -1 !== u
                  ? (ee.current = n.current.length)
                  : ((el.current = !1), (ee.current = a))
                : (ee.current = (0, g.BF)(n.current, {
                    startingIndex: u,
                    decrement: !0,
                    disabledIndices: j,
                  }))
              : (ee.current = Math.max(
                  l,
                  (0, g.BF)(n.current, { startingIndex: u, decrement: !0, disabledIndices: j }),
                )),
            (0, g.du)(n.current, ee.current) && (ee.current = -1),
            er(e));
        }
      }),
      eb = r.useMemo(
        () => ({
          onFocus(e) {
            ((el.current = !0), ey(e));
          },
          onClick: ({ currentTarget: e }) => e.focus({ preventScroll: !0 }),
          onMouseMove(e) {
            !R(e) && ((el.current = !0), (ea.current = !1), D && ey(e));
          },
          onPointerLeave(e) {
            if (!ec.current || !en.current || "touch" === e.pointerType) return;
            el.current = !0;
            let t = e.relatedTarget;
            if (
              !(!D || n.current.includes(t)) &&
              ef.current &&
              (ei.current?.(), (ei.current = null), (ee.current = -1), er(e), !P)
            ) {
              let e = $.current,
                t = (0, y.RS)((0, l.R)(e));
              e && (0, y.gR)(e, t) && e.focus({ preventScroll: !0 });
            }
          },
        }),
        [ey, ec, $, D, n, er, ef, P],
      ),
      eE = r.useMemo(
        () => P && Y && em && { "aria-activedescendant": `${L}-${s}` },
        [P, Y, em, L, s],
      ),
      eS = r.useMemo(
        () => ({
          ...(!X ? eE : {}),
          onKeyDown(e) {
            if ("Tab" === e.key && e.shiftKey && Y && !P) {
              let t = (0, y.EW)(e.nativeEvent);
              if (t && !(0, y.gR)($.current, t)) return;
              ((0, x.jo)(e),
                H.setOpen(!1, (0, d.d)(f.Xn, e.nativeEvent)),
                (0, c.sb)(q) && q.focus());
              return;
            }
            eR(e);
          },
          onPointerMove(e) {
            R(e) || (en.current = !0);
          },
        }),
        [eE, eR, $, X, H, Y, P, q],
      ),
      eC = r.useMemo(() => {
        function e(e) {
          H.setOpen(!0, (0, d.d)(f.Dq, e.nativeEvent, e.currentTarget));
        }
        function t(e) {
          "auto" === F && (0, x.YF)(e.nativeEvent) && (Q.current = !P);
        }
        function n(e) {
          ((Q.current = F), "auto" === F && (0, x.Pg)(e.nativeEvent) && (Q.current = !0));
        }
        return {
          onKeyDown(t) {
            var n, r;
            let o = H.select("open");
            en.current = !1;
            let u = t.key.startsWith("Arrow"),
              l = ((n = t.key), (r = eh()), b(r, O ? n === v.eR : n === v.RJ, n === v.Jd)),
              a = E(t.key, K),
              i = (k ? l : a) || "Enter" === t.key || "" === t.key.trim();
            if (P && o) return eR(t);
            if (o || N || !u) {
              if (i) {
                let e = E(t.key, eh());
                et.current = k && e ? null : t.key;
              }
              if (k) {
                l && ((0, x.jo)(t), o ? ((ee.current = ex()), er(t)) : e(t));
                return;
              }
              a &&
                (null != ed.current && (ee.current = ed.current),
                (0, x.jo)(t),
                !o && N ? e(t) : eR(t),
                o && er(t));
            }
          },
          onFocus(e) {
            H.select("open") && !P && ((ee.current = -1), er(e));
          },
          onPointerDown: n,
          onPointerEnter: n,
          onMouseDown: t,
          onClick: t,
        };
      }, [eR, F, ex, k, er, H, N, K, eh, O, ed, P]),
      eM = r.useMemo(() => ({ ...eE, ...eC }), [eE, eC]);
    return r.useMemo(
      () => (M ? { reference: eM, floating: eS, item: eb, trigger: eC } : {}),
      [M, eM, eS, eC, eb],
    );
  }
};
export default factory;
