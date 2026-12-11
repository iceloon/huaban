// Webpack 42258
const factory = (e, t, n) => {
  n.d(t, { s: () => x });
  var r = n(12115),
    i = n(92681),
    o = n(6791),
    l = n(81456),
    u = n(66652),
    s = n(2474),
    c = n(23068),
    a = n(9683),
    f = n(79538),
    d = n(80120);
  function p(e) {
    return (function (e, t) {
      let { nodeId: n, externalTree: i } = e,
        l = t.useState("referenceElement"),
        s = t.useState("floatingElement"),
        c = t.useState("domReferenceElement"),
        f = t.useState("open"),
        p = t.useState("floatingId"),
        [g, h] = r.useState(null),
        [m, v] = r.useState(void 0),
        [y, b] = r.useState(void 0),
        E = r.useRef(null),
        x = (0, d.cq)(i),
        w = r.useMemo(() => ({ reference: l, floating: s, domReference: c }), [l, s, c]),
        R = (0, a.we)({ ...e, elements: { ...w, ...(g && { reference: g }) } }),
        T = (0, o.vq)(m) ? m : null,
        S = void 0 === y ? t.state.floatingElement : y;
      (t.useSyncedValue("referenceElement", m ?? null),
        t.useSyncedValue("domReferenceElement", void 0 === m ? c : T),
        t.useSyncedValue("floatingElement", S));
      let C = r.useCallback(
          (e) => {
            let t = (0, o.vq)(e)
              ? {
                  getBoundingClientRect: () => e.getBoundingClientRect(),
                  getClientRects: () => e.getClientRects(),
                  contextElement: e,
                }
              : e;
            (h(t), R.refs.setReference(t));
          },
          [R.refs],
        ),
        P = r.useCallback(
          (e) => {
            (((0, o.vq)(e) || null === e) && ((E.current = e), v(e)),
              ((0, o.vq)(R.refs.reference.current) ||
                null === R.refs.reference.current ||
                (null !== e && !(0, o.vq)(e))) &&
                R.refs.setReference(e));
          },
          [R.refs, v],
        ),
        O = r.useCallback(
          (e) => {
            (b(e), R.refs.setFloating(e));
          },
          [R.refs],
        ),
        k = r.useMemo(
          () => ({
            ...R.refs,
            setReference: P,
            setFloating: O,
            setPositionReference: C,
            domReference: E,
          }),
          [R.refs, P, O, C],
        ),
        I = r.useMemo(() => ({ ...R.elements, domReference: c }), [R.elements, c]),
        q = r.useMemo(
          () => ({
            ...R,
            dataRef: t.context.dataRef,
            open: f,
            onOpenChange: t.setOpen,
            events: t.context.events,
            floatingId: p,
            refs: k,
            elements: I,
            nodeId: n,
            rootStore: t,
          }),
          [R, k, I, n, t, f, p],
        );
      return (
        (0, u.g)(() => {
          c && (E.current = c);
        }, [c]),
        (0, u.g)(() => {
          t.context.dataRef.current.floatingContext = q;
          let e = x?.nodesRef.current.find((e) => e.id === n);
          e && (e.context = q);
        }),
        r.useMemo(() => ({ ...R, context: q, refs: k, elements: I, rootStore: t }), [R, k, I, q, t])
      );
    })(e, e.rootContext);
  }
  var g = n(30458);
  let h = {
      name: "hide",
      async fn(e) {
        let { width: t, height: n, x: r, y: i } = e.rects.reference,
          o = await e.platform.detectOverflow(e, { elementContext: "reference" });
        return {
          data: {
            referenceHidden:
              o.top - n >= 0 ||
              o.right - t >= 0 ||
              o.bottom - n >= 0 ||
              o.left - t >= 0 ||
              (0 === t && 0 === n && 0 === r && 0 === i),
          },
        };
      },
    },
    m = { sideX: "left", sideY: "top" },
    v = "--available-width",
    y = "--available-height";
  function b(e, t, n) {
    let r = "inline-start" === e || "inline-end" === e;
    return {
      top: "top",
      right: r ? (n ? "inline-start" : "inline-end") : "right",
      bottom: "bottom",
      left: r ? (n ? "inline-end" : "inline-start") : "left",
    }[t];
  }
  function E(e, t, n) {
    let { rects: r, placement: o } = e;
    return {
      side: b(t, (0, i.C0)(o), n),
      align: (0, i.Sg)(o) || "center",
      anchor: { width: r.reference.width, height: r.reference.height },
      positioner: { width: r.floating.width, height: r.floating.height },
    };
  }
  function x(e) {
    return (function (e, t) {
      let {
          anchor: n,
          positionMethod: d = "absolute",
          side: p = "bottom",
          sideOffset: x = 0,
          align: R = "center",
          alignOffset: T = 0,
          collisionBoundary: S,
          collisionPadding: C = 5,
          sticky: P = !1,
          arrowPadding: O = 5,
          disableAnchorTracking: k = !1,
          inline: I,
          keepMounted: q = !1,
          floatingRootContext: M,
          mounted: A,
          collisionAvoidance: L,
          shift: D,
          nodeId: j,
          adaptiveOrigin: V,
          lazyFlip: B = !1,
          externalTree: F,
        } = e,
        [K, _] = r.useState(null);
      A || null === K || _(null);
      let N = L.side || "flip",
        H = L.align || "flip",
        $ = L.fallbackAxisSide || "end",
        W = D?.crossAxis ?? !1,
        z = D?.rootBoundary,
        U = "function" == typeof n ? n : void 0,
        J = (0, c.K)(U),
        G = U ? J : n,
        X = (0, s.u)(n),
        Y = (0, s.u)(A),
        Z = "rtl" === (0, g.j)(),
        Q =
          K ||
          {
            top: "top",
            right: "right",
            bottom: "bottom",
            left: "left",
            "inline-end": Z ? "left" : "right",
            "inline-start": Z ? "right" : "left",
          }[p],
        ee = "center" === R ? Q : `${Q}-${R}`,
        et = C;
      "number" == typeof et
        ? (et = { top: et, right: et, bottom: et, left: et })
        : et &&
          (et = {
            top: et.top || 0,
            right: et.right || 0,
            bottom: et.bottom || 0,
            left: et.left || 0,
          });
      let en = +("bottom" === p),
        er = +("top" === p),
        ei = +("right" === p),
        eo = +("left" === p),
        el = { boundary: "clipping-ancestors" === S ? "clippingAncestors" : S, padding: et },
        eu = r.useRef(null),
        es = (0, s.u)(x),
        ec = (0, s.u)(T),
        ea = "function" != typeof x ? x : 0,
        ef = "function" != typeof T ? T : 0,
        ed = [];
      (I && ed.push(I),
        ed.push(
          (0, a.cY)(
            (e) => {
              let t = E(e, p, Z),
                n = "function" == typeof es.current ? es.current(t) : es.current,
                r = "function" == typeof ec.current ? ec.current(t) : ec.current;
              return { mainAxis: n, crossAxis: r, alignmentAxis: r };
            },
            [ea, ef, Z, p],
          ),
        ));
      let ep = "none" === H && "shift" !== N,
        eg = !ep && (P || W || "shift" === N),
        eh =
          "none" === N
            ? null
            : (0, a.UU)({
                ...el,
                padding: {
                  top: et.top + 1 + en,
                  right: et.right + 1 + eo,
                  bottom: et.bottom + 1 + er,
                  left: et.left + 1 + ei,
                },
                mainAxis: !W && "flip" === N,
                crossAxis: "flip" === H && "alignment",
                fallbackAxisSideDirection: $,
              }),
        em = ep
          ? null
          : (0, a.BN)(
              {
                ...el,
                rootBoundary: z,
                mainAxis: "none" !== H,
                crossAxis: eg,
                limiter:
                  P || W
                    ? void 0
                    : (0, a.ER)((e) => {
                        if (!eu.current) return {};
                        let { width: t, height: n } = eu.current.getBoundingClientRect(),
                          r = (0, i.TV)((0, i.C0)(e.placement)),
                          o = "y" === r ? et.left + et.right : et.top + et.bottom;
                        return { offset: ("y" === r ? t : n) / 2 + o / 2 };
                      }),
              },
              [el, P, W, z, et, H],
            );
      ("shift" === N || "shift" === H || "center" === R ? ed.push(em, eh) : ed.push(eh, em),
        ed.push(
          (0, a.Ej)({
            ...el,
            apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
              if (!Y.current) return;
              let i = e.style;
              (i.setProperty(v, `${t}px`), i.setProperty(y, `${n}px`));
              let l = (0, o.zk)(e).devicePixelRatio || 1,
                { x: u, y: s, width: c, height: a } = r.reference,
                f = (Math.round((u + c) * l) - Math.round(u * l)) / l,
                d = (Math.round((s + a) * l) - Math.round(s * l)) / l;
              (i.setProperty("--anchor-width", `${f}px`),
                i.setProperty("--anchor-height", `${d}px`));
            },
          }),
          ((e, t) => {
            let { name: n, fn: r } = {
              name: "arrow",
              options: e,
              async fn(t) {
                let {
                    x: n,
                    y: r,
                    placement: o,
                    rects: l,
                    platform: u,
                    elements: s,
                    middlewareData: c,
                  } = t,
                  { element: a, padding: f = 0, offsetParent: d = "real" } = (0, i._3)(e, t) || {};
                if (null == a) return {};
                let p = (0, i.nI)(f),
                  g = { x: n, y: r },
                  h = (0, i.Dz)(o),
                  m = (0, i.sq)(h),
                  v = await u.getDimensions(a),
                  y = "y" === h,
                  b = y ? "clientHeight" : "clientWidth",
                  E = l.reference[m] + l.reference[h] - g[h] - l.floating[m],
                  x = g[h] - l.reference[h],
                  w = "real" === d ? await u.getOffsetParent?.(a) : s.floating,
                  R = s.floating[b] || l.floating[m];
                (R && (await u.isElement?.(w))) || (R = s.floating[b] || l.floating[m]);
                let T = R / 2 - v[m] / 2 - 1,
                  S = Math.min(p[y ? "top" : "left"], T),
                  C = Math.min(p[y ? "bottom" : "right"], T),
                  P = R - v[m] - C,
                  O = R / 2 - v[m] / 2 + (E / 2 - x / 2),
                  k = (0, i.qE)(S, O, P),
                  I =
                    !c.arrow &&
                    null != (0, i.Sg)(o) &&
                    O !== k &&
                    l.reference[m] / 2 - (O < S ? S : C) - v[m] / 2 < 0,
                  q = I ? (O < S ? O - S : O - P) : 0;
                return {
                  [h]: g[h] + q,
                  data: { [h]: k, centerOffset: O - k - q, ...(I && { alignmentOffset: q }) },
                  reset: I,
                };
              },
            };
            return { name: n, fn: r, options: [e, t] };
          })(
            (e) => ({
              element: eu.current || (0, l.R)(e.elements.floating).createElement("div"),
              padding: eu.current ? O : 0,
              offsetParent: "floating",
            }),
            [O],
          ),
          {
            name: "transformOrigin",
            fn(e) {
              let t,
                {
                  elements: { floating: n },
                  middlewareData: r,
                  placement: o,
                  platform: l,
                  rects: u,
                  y: s,
                } = e,
                c = (0, i.C0)(o),
                a = (0, i.Sg)(o),
                f = "y" === (0, i.TV)(c),
                d = eu.current,
                g = "function" == typeof x ? x(E(e, p, Z)) : x;
              if (!d && a && 1 >= Math.abs(f ? r.shift?.x || 0 : r.shift?.y || 0))
                t = ("start" === a) === (f && l.isRTL?.(n) === !0) ? "100%" : "0%";
              else {
                let e = f ? r.arrow?.x || 0 : r.arrow?.y || 0,
                  n = f ? d?.clientWidth || 0 : d?.clientHeight || 0;
                t = `${e + n / 2}px`;
              }
              let h = "top" === c || "left" === c ? `calc(100% + ${g}px)` : `${-g}px`;
              return (
                eg &&
                  f &&
                  Math.abs(r.shift?.y || 0) > g &&
                  (h = `${u.reference.y + u.reference.height / 2 - s}px`),
                n.style.setProperty("--transform-origin", f ? `${t} ${h}` : `${h} ${t}`),
                {}
              );
            },
          },
          h,
          V,
        ),
        (0, u.g)(() => {
          !A &&
            M &&
            M.update({
              referenceElement: null,
              floatingElement: null,
              domReferenceElement: null,
              positionReference: null,
            });
        }, [A, M]));
      let ev = r.useMemo(
          () => ({
            ancestorScroll: !k,
            elementResize: !k && "u" > typeof ResizeObserver,
            layoutShift: !k && "u" > typeof IntersectionObserver,
          }),
          [k],
        ),
        {
          refs: ey,
          elements: eb,
          x: eE,
          y: ex,
          middlewareData: ew,
          update: eR,
          placement: eT,
          context: eS,
          isPositioned: eC,
          floatingStyles: eP,
        } = t({
          rootContext: M,
          open: q ? A : void 0,
          placement: ee,
          middleware: ed,
          strategy: d,
          whileElementsMounted: q ? void 0 : (...e) => (0, f.ll)(...e, ev),
          nodeId: j,
          externalTree: F,
        }),
        { sideX: eO, sideY: ek } = ew.adaptiveOrigin || m,
        eI = eC ? d : "fixed",
        eq = r.useMemo(() => {
          let e;
          return (
            ((e = eC
              ? V
                ? { position: eI, [eO]: eE, [ek]: ex }
                : { ...eP, position: eI }
              : { position: eI, top: 0, left: 0 })[v] = "100vw"),
            (e[y] = "100vh"),
            eC || (e.opacity = 0),
            e
          );
        }, [V, eI, eO, eE, ek, ex, eP, eC]),
        eM = r.useRef(null);
      ((0, u.g)(() => {
        if (!A) return;
        let e = X.current,
          t = "function" == typeof e ? e() : e,
          n = (w(t) ? t.current : t) || null;
        n !== eM.current && (ey.setPositionReference(n), (eM.current = n));
      }, [A, ey, G, X]),
        r.useEffect(() => {
          if (!A) return;
          let e = X.current;
          "function" != typeof e &&
            w(e) &&
            e.current !== eM.current &&
            (ey.setPositionReference(e.current), (eM.current = e.current));
        }, [A, ey, G, X]),
        r.useEffect(() => {
          if (q && A && eb.reference && eb.floating)
            return (0, f.ll)(eb.reference, eb.floating, eR, ev);
        }, [q, A, eb, eR, ev]));
      let eA = (0, i.C0)(eT),
        eL = b(p, eA, Z),
        eD = (0, i.Sg)(eT) || "center",
        ej = !!ew.hide?.referenceHidden;
      (0, u.g)(() => {
        B && A && eC && eA !== Q && _(eA);
      }, [B, A, eC, eA, Q]);
      let eV = r.useMemo(
          () => ({ position: "absolute", top: ew.arrow?.y, left: ew.arrow?.x }),
          [ew.arrow],
        ),
        eB = ew.arrow?.centerOffset !== 0;
      return r.useMemo(
        () => ({
          positionerStyles: eq,
          arrowStyles: eV,
          arrowRef: eu,
          arrowUncentered: eB,
          side: eL,
          align: eD,
          physicalSide: eA,
          anchorHidden: ej,
          refs: ey,
          context: eS,
          isPositioned: eC,
          update: eR,
        }),
        [eq, eV, eu, eB, eL, eD, eA, ej, ey, eS, eC, eR],
      );
    })(e, p);
  }
  function w(e) {
    return null != e && "current" in e;
  }
};
export default factory;
