// Webpack 73562
const factory = (e, t, n) => {
  n.d(t, { l: () => d });
  var r = n(12115),
    o = n(66652),
    u = n(23068),
    l = n(64951),
    a = n(8994),
    i = n(86058),
    s = n(93093),
    c = n(17947);
  function d(e, t) {
    let {
        listRef: n,
        elementsRef: d,
        activeIndex: f,
        onMatch: p,
        disabledIndices: g,
        onTyping: v,
        enabled: m = !0,
        resetMs: y = 750,
        selectedIndex: h = null,
      } = t,
      x = "rootStore" in e ? e.rootStore : e,
      R = x.useState("open"),
      b = (0, l.Z)(),
      E = r.useRef(""),
      S = r.useRef(h ?? f ?? -1),
      C = r.useRef(null),
      M = (0, u.K)((e) => {
        function t(e) {
          let t = d?.current[e];
          return (
            !((t && !(0, i.J9)(t)) || t?.matches(":disabled")) &&
            (null == g || !(0, i.FP)(a.Ml, e, g))
          );
        }
        function r(e, n, o = 0) {
          if (0 === e.length) return -1;
          let u = ((o % e.length) + e.length) % e.length,
            l = n.toLowerCase();
          for (let n = 0; n < e.length; n += 1) {
            let r = (u + n) % e.length,
              o = e[r];
            if (o?.toLowerCase().startsWith(l) && t(r)) return r;
          }
          return -1;
        }
        let o = n.current;
        if (
          (E.current.length > 0 && " " === e.key && ((0, c.jo)(e), v?.(!0)),
          E.current.length > 0 &&
            " " !== E.current[0] &&
            -1 === r(o, E.current) &&
            " " !== e.key &&
            v?.(!1),
          null == o || 1 !== e.key.length || e.ctrlKey || e.metaKey || e.altKey)
        )
          return;
        R && " " !== e.key && ((0, c.jo)(e), v?.(!0));
        let u = "" === E.current;
        (u && (S.current = h ?? f ?? -1),
          o.every((e, n) => !(e && t(n)) || e[0]?.toLowerCase() !== e[1]?.toLowerCase()) &&
            E.current === e.key &&
            ((E.current = ""), (S.current = C.current)),
          (E.current += e.key),
          b.start(y, () => {
            ((E.current = ""), (S.current = C.current), v?.(!1));
          }));
        let l = u ? (h ?? f ?? -1) : S.current,
          s = r(o, E.current, (l ?? 0) + 1);
        -1 !== s ? (p?.(s), (C.current = s)) : " " !== e.key && ((E.current = ""), v?.(!1));
      }),
      w = (0, u.K)((e) => {
        let t = e.relatedTarget,
          n = x.select("domReferenceElement"),
          r = x.select("floatingElement");
        (0, s.gR)(n, t) ||
          (0, s.gR)(r, t) ||
          (b.clear(), (E.current = ""), (S.current = C.current), v?.(!1));
      });
    (0, o.g)(() => {
      (R || null === h) && (b.clear(), (C.current = null), "" !== E.current && (E.current = ""));
    }, [R, h, b]);
    let I = r.useMemo(() => ({ onKeyDown: M, onBlur: w }), [M, w]);
    return r.useMemo(() => (m ? { reference: I, floating: I } : {}), [m, I]);
  }
};
export default factory;
