// Webpack 34934
const factory = (e, t, n) => {
  n.d(t, { CK: () => R, XF: () => T, vB: () => x });
  var r = n(12115),
    i = n(47650),
    o = n(6791),
    l = n(14718),
    u = n(12046),
    s = n(47247),
    c = n(66652),
    a = n(23068),
    f = n(8994),
    d = n(6522),
    p = n(99226),
    g = n(7049),
    h = n(76175),
    m = n(74831),
    v = n(69938),
    y = n(69679),
    b = n(95155);
  let E = r.createContext(null),
    x = () => r.useContext(E),
    w = (0, m.F)("portal");
  function R(e = {}) {
    let { ref: t, container: n, componentProps: l = f.t0, elementProps: u } = e,
      d = (0, s.B)(),
      p = x(),
      g = p?.portalNode,
      [h, m] = r.useState(null),
      [y, b] = r.useState(null),
      E = (0, a.K)((e) => {
        null !== e && b(e);
      }),
      T = r.useRef(null);
    (0, c.g)(() => {
      if (null === n) {
        T.current && ((T.current = null), b(null), m(null));
        return;
      }
      let e = (n && ((0, o.Ll)(n) ? n : n.current)) ?? g ?? document.body;
      if (null == e) {
        T.current && ((T.current = null), b(null), m(null));
        return;
      }
      T.current !== e && ((T.current = e), b(null), m(e));
    }, [n, g]);
    let S = (0, v.o)("div", l, { ref: [t, E], props: [{ id: d, [w]: "" }, u] }),
      C = h && S ? i.createPortal(S, h) : null;
    return { node: y, nodeId: r.isValidElement(S) ? S.props.id : void 0, subtree: C };
  }
  let T = r.forwardRef(function (e, t) {
    let {
        render: n,
        className: o,
        style: s,
        children: a,
        container: f,
        portalOwnerRole: m,
        ...v
      } = e,
      {
        node: x,
        nodeId: w,
        subtree: T,
      } = R({ container: f, ref: t, componentProps: e, elementProps: v }),
      S = r.useRef(null),
      C = r.useRef(null),
      P = r.useRef(null),
      O = r.useRef(null),
      [k, I] = r.useState(null),
      q = r.useRef(!1),
      M = k?.modal,
      A = k?.open,
      L = !!k && !k.modal && k.open && !!x;
    (r.useEffect(() => {
      if (x && !M) return (0, u.g)((0, l.q)(x, "focusin", e, !0), (0, l.q)(x, "focusout", e, !0));
      function e(e) {
        x &&
          e.relatedTarget &&
          (0, p.Qp)(e) &&
          ("focusin" === e.type
            ? q.current && ((0, p.yV)(x), (q.current = !1))
            : ((0, p.N)(x), (q.current = !0)));
      }
    }, [x, M]),
      (0, c.g)(() => {
        x && !0 === A && q.current && ((0, p.yV)(x), (q.current = !1));
      }, [A, x]));
    let D = r.useMemo(
      () => ({
        beforeOutsideRef: S,
        afterOutsideRef: C,
        beforeInsideRef: P,
        afterInsideRef: O,
        portalNode: x,
        setFocusManagerState: I,
      }),
      [x],
    );
    return (0, b.jsxs)(r.Fragment, {
      children: [
        T,
        (0, b.jsxs)(E.Provider, {
          value: D,
          children: [
            L &&
              x &&
              (0, b.jsx)(d.U, {
                "data-type": "outside",
                ref: S,
                onFocus: (e) => {
                  if ((0, p.Qp)(e, x)) P.current?.focus();
                  else {
                    let e = k ? k.domReference : null,
                      t = (0, p.XJ)(e);
                    t?.focus();
                  }
                },
              }),
            L && x && (0, b.jsx)("span", { role: m, "aria-owns": w, style: y.z_ }),
            x && i.createPortal(a, x),
            L &&
              x &&
              (0, b.jsx)(d.U, {
                "data-type": "outside",
                ref: C,
                onFocus: (e) => {
                  if ((0, p.Qp)(e, x)) O.current?.focus();
                  else {
                    let t = k ? k.domReference : null,
                      n = (0, p.vF)(t);
                    (n?.focus(),
                      k?.closeOnFocusOut && k?.onOpenChange(!1, (0, g.d)(h.Xn, e.nativeEvent)));
                  }
                },
              }),
          ],
        }),
      ],
    });
  });
};
export default factory;
