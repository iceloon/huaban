// Webpack 18440
const factory = (e, t, r) => {
  r.d(t, { t: () => O });
  var n = r(12115),
    l = r(92681),
    o = r(14718),
    i = r(15495),
    u = r(23068),
    a = r(81456),
    s = r(6791),
    c = r(66652),
    d = r(18813),
    f = r(44332),
    p = r(2052),
    m = r(79538),
    g = r(40716),
    v = r(84052),
    h = r(76380),
    x = r(28539),
    b = r(41900),
    y = r(72924),
    S = r(69938),
    R = r(8202),
    w = r(7049),
    A = r(76175),
    E = r(95846),
    M = r(5313),
    C = r(36050),
    I = r(2378);
  let T = n.createContext(void 0),
    V = { disableStyleElements: !1 };
  var P = r(30458);
  let j = "--transform-origin";
  var H = r(95155);
  let F = { ...v.GW, ...b.G },
    O = n.forwardRef(function (e, t) {
      let { render: r, className: l, style: m, finalFocus: v, ...b } = e,
        O = (0, g.ll)(),
        { multiple: D, readOnly: G, highlightItemOnHover: N } = (0, g.FC)(),
        z = (0, g.hG)(),
        {
          side: L,
          align: Y,
          alignItemWithTriggerActive: K,
          isPositioned: W,
          setControlledAlignItemWithTrigger: _,
        } = (0, h.H)(),
        X = null != (0, E.S)(!0),
        Q = (0, P.j)(),
        { nonce: Z, disableStyleElements: J } = n.useContext(T) ?? V,
        ee = O.useState("id"),
        et = O.useState("open"),
        er = O.useState("openMethod"),
        en = O.useState("mounted"),
        el = O.useState("popupProps"),
        eo = O.useState("transitionStatus"),
        ei = O.useState("triggerElement"),
        eu = O.useState("positionerElement"),
        ea = O.useState("listElement"),
        es = n.useRef(!1),
        ec = n.useRef(!1),
        ed = n.useRef({}),
        ef = (0, d.NR)(),
        ep = (0, u.K)((e) => {
          var t;
          if (!eu || !O.context.popupRef.current || !ec.current) return;
          let r = "0px" === eu.style.top,
            n = "0px" === eu.style.bottom;
          if (es.current || !K || (!r && !n)) return void O.context.handleScrollArrowVisibility(e);
          let l = B(eu),
            o = ((t = eu.getBoundingClientRect().height), t / l.y),
            i = (0, a.R)(eu),
            u = (0, s.zk)(eu),
            c = u.getComputedStyle(eu),
            d = parseFloat(c.marginTop),
            p = parseFloat(c.marginBottom),
            m = k(u.getComputedStyle(O.context.popupRef.current)),
            g = Math.min(i.documentElement.clientHeight - d - p, m),
            v = e.scrollTop,
            h = q(e),
            x = null,
            b = (e) => {
              eu.style.height = `${e}px`;
            },
            y = r ? h - v : v,
            S = Math.min(o + y, g);
          if (y <= I.Pv) {
            let t = (0, f.q)(y, 0, g - o);
            (t > 0 && b(o + t),
              (e.scrollTop = r ? h : 0),
              g - (o + t) <= I.Pv && (es.current = !0),
              O.context.handleScrollArrowVisibility(e));
            return;
          }
          if (g - S > I.Pv) x = r ? 1 / 0 : 0;
          else if (n && v < h) {
            let e = o + y - g;
            x = v - (y - e);
          }
          let R = Math.ceil(S);
          if ((0 !== R && b(R), null != x)) {
            let t = (0, f.q)(x, 0, q(e));
            Math.abs(e.scrollTop - t) > I.Pv && (e.scrollTop = t);
          }
          (R >= g - I.Pv && (es.current = !0), O.context.handleScrollArrowVisibility(e));
        });
      (n.useImperativeHandle(O.context.scrollHandlerRef, () => ep, [ep]),
        (0, y.v)({
          open: et,
          ref: O.context.popupRef,
          onComplete() {
            et && O.context.onOpenChangeComplete(!0);
          },
        }),
        (0, c.g)(() => {
          eu &&
            O.context.popupRef.current &&
            !Object.keys(ed.current).length &&
            (ed.current = {
              top: eu.style.top || "0",
              left: eu.style.left || "0",
              right: eu.style.right,
              height: eu.style.height,
              bottom: eu.style.bottom,
              minHeight: eu.style.minHeight,
              maxHeight: eu.style.maxHeight,
              marginTop: eu.style.marginTop,
              marginBottom: eu.style.marginBottom,
            });
        }, [O, eu]),
        (0, c.g)(() => {
          et || K || ((ec.current = !1), (es.current = !1), (0, R.Y)(eu, ed.current));
        }, [et, K, eu]),
        (0, c.g)(() => {
          let e = O.context.popupRef.current;
          if (!et || !ei || !eu || !e || (K && !W) || "ending" === O.state.transitionStatus) return;
          if (((ec.current = !0), e.style.removeProperty(j), !K))
            return void ef.request(() => O.context.handleScrollArrowVisibility(ea || e));
          let t = (function (e) {
            let { style: t } = e,
              r = {};
            for (let [e, n] of $)
              ((r[e] = t.getPropertyValue(e)), t.setProperty(e, n, "important"));
            return () => {
              for (let [e] of $) {
                let n = r[e];
                n ? t.setProperty(e, n) : t.removeProperty(e);
              }
            };
          })(e);
          try {
            let t,
              r = O.context.selectedItemTextRef.current;
            r?.isConnected ||
              (r =
                !O.select("hasSelectedValue") && O.context.firstItemTextRef.current?.isConnected
                  ? O.context.firstItemTextRef.current
                  : null);
            let n = O.context.valueRef.current,
              l = (0, s.zk)(eu),
              o = l.getComputedStyle(eu),
              u = l.getComputedStyle(e),
              c = (0, a.R)(ei),
              d = B(ei),
              p = U(ei.getBoundingClientRect(), d),
              m = U(eu.getBoundingClientRect(), d),
              g = p.height,
              v = ea || e,
              h = v.scrollHeight,
              x = parseFloat(u.borderBottomWidth),
              b = parseFloat(o.marginTop) || 10,
              y = parseFloat(o.marginBottom) || 10,
              S = parseFloat(o.minHeight) || 100,
              w = k(u),
              A = c.documentElement.clientHeight - b - y,
              E = c.documentElement.clientWidth,
              M = A - p.bottom + g,
              C = "rtl" === Q ? p.right - m.width : p.left,
              T = 0;
            if (r && n) {
              let e = U(n.getBoundingClientRect(), d);
              ((t = U(r.getBoundingClientRect(), d)),
                (C = m.left + ("rtl" === Q ? e.right - t.right : e.left - t.left)));
              let l = e.top - p.top + e.height / 2;
              T = t.top - m.top + t.height / 2 - l;
            }
            let V = M + T + y + x,
              P = Math.min(A, V),
              H = A - b - y,
              F = V - P;
            ((eu.style.left = `${(0, f.q)(C, 5, E - 5 - m.width)}px`),
              (eu.style.height = `${P}px`),
              (eu.style.maxHeight = "none"),
              (eu.style.marginTop = `${b}px`),
              (eu.style.marginBottom = `${y}px`),
              (e.style.height = "100%"));
            let $ = q(v),
              D = F >= $ - I.Pv;
            D && (P = Math.min(A, m.height) - (F - $));
            let G = p.top < 20 || p.bottom > A - 20 || Math.ceil(P) + I.Pv < Math.min(h, S),
              z = (l.visualViewport?.scale ?? 1) !== 1 && i.Fp;
            if (G || z) {
              ((0, R.Y)(eu, ed.current), _(!1));
              return;
            }
            let L = Math.max(S, P);
            if (D) {
              let e = Math.max(0, A - V);
              ((eu.style.top = m.height >= H ? "0" : `${e}px`),
                (eu.style.height = `${P}px`),
                (v.scrollTop = q(v)));
            } else ((eu.style.bottom = "0"), (v.scrollTop = F));
            if (t) {
              let r = m.top,
                n = m.height,
                l = t.top + t.height / 2,
                o = (0, f.q)(n > 0 ? ((l - r) / n) * 100 : 50, 0, 100);
              e.style.setProperty(j, `50% ${o}%`);
            }
            ((L === A || P >= w) && (es.current = !0),
              O.context.handleScrollArrowVisibility(v),
              N &&
                null === O.state.selectedIndex &&
                null === O.state.activeIndex &&
                null != O.context.listRef.current[0] &&
                O.set("activeIndex", 0));
          } finally {
            t();
          }
        }, [O, et, eu, ei, K, _, ef, ea, N, Q, W]),
        n.useEffect(() => {
          if (!K || !eu || !et) return;
          let e = (0, s.zk)(eu);
          return (0, o.q)(e, "resize", function (e) {
            O.context.setOpen(!1, (0, w.d)(A.L5, e));
          });
        }, [O, K, eu, et]));
      let em = {
          ...(ea
            ? { role: "presentation" }
            : {
                role: "listbox",
                "aria-multiselectable": D || void 0,
                "aria-readonly": G || void 0,
                id: `${ee}-list`,
              }),
          onKeyDown(e) {
            X && M.jF.has(e.key) && e.stopPropagation();
          },
          onScroll(e) {
            ea || ep(e.currentTarget);
          },
          ...(K && { style: ea ? { height: "100%" } : R.O }),
          className: !ea && K ? x.E.className : void 0,
        },
        eg = (0, S.o)("div", e, {
          ref: [t, O.context.popupRef],
          state: { open: et, transitionStatus: eo, side: L, align: Y },
          stateAttributesMapping: F,
          props: [el, em, (0, C.d)(eo), b],
        });
      return (0, H.jsxs)(n.Fragment, {
        children: [
          !J && x.E.getElement(Z),
          (0, H.jsx)(p.s, {
            context: z,
            modal: !1,
            disabled: !en,
            openInteractionType: er,
            returnFocus: v,
            restoreFocus: !0,
            children: eg,
          }),
        ],
      });
    });
  function k(e) {
    let t = e.maxHeight;
    return (t.endsWith("px") && parseFloat(t)) || 1 / 0;
  }
  function q(e) {
    return (0, I.XF)(e.scrollHeight, e.clientHeight);
  }
  function B(e) {
    return m.iD.getScale(e);
  }
  function U(e, t) {
    return (0, l.B1)({ x: e.x / t.x, y: e.y / t.y, width: e.width / t.x, height: e.height / t.y });
  }
  let $ = [
    ["transform", "none"],
    ["scale", "1"],
    ["translate", "0 0"],
  ];
};
export default factory;
