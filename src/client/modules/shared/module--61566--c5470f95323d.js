// Webpack 61566
const factory = (e, t, n) => {
  n.d(t, { T: () => d, c: () => p });
  var r = n(12115),
    o = n(64951),
    u = n(66652),
    s = n(96836),
    l = n(7049),
    a = n(76175),
    i = n(95155);
  let c = r.createContext({
    hasProvider: !1,
    timeoutMs: 0,
    delayRef: { current: 0 },
    initialDelayRef: { current: 0 },
    timeout: new o.E(),
    currentIdRef: { current: null },
    currentContextRef: { current: null },
  });
  function d(e) {
    let { children: t, delay: n, timeoutMs: l = 0 } = e,
      a = r.useRef(n),
      d = r.useRef(n),
      p = r.useRef(null),
      f = r.useRef(null),
      g = (0, o.Z)();
    return (
      (0, u.g)(() => {
        if (((d.current = n), !p.current)) {
          a.current = n;
          return;
        }
        a.current = { open: (0, s.uf)(a.current, "open"), close: (0, s.uf)(n, "close") };
      }, [n, p, a, d]),
      (0, i.jsx)(c.Provider, {
        value: r.useMemo(
          () => ({
            hasProvider: !0,
            delayRef: a,
            initialDelayRef: d,
            currentIdRef: p,
            timeoutMs: l,
            currentContextRef: f,
            timeout: g,
          }),
          [l, g],
        ),
        children: t,
      })
    );
  }
  function p(e, t = { open: !1 }) {
    let { open: n } = t,
      o = "rootStore" in e ? e.rootStore : e,
      i = o.useState("floatingId"),
      {
        currentIdRef: d,
        delayRef: f,
        timeoutMs: g,
        initialDelayRef: v,
        currentContextRef: h,
        hasProvider: x,
        timeout: C,
      } = r.useContext(c),
      [S, R] = r.useState(!1),
      y = r.useRef(n);
    return (
      (0, u.g)(() => {
        y.current = n;
      }, [n]),
      (0, u.g)(() => {
        function e() {
          (h.current?.setIsInstantPhase(!1),
            (d.current = null),
            (h.current = null),
            (f.current = v.current),
            C.clear());
        }
        if (d.current && !n && d.current === i) {
          if ((R(!1), g))
            return (
              C.start(g, () => {
                o.select("open") || (d.current && d.current !== i) || e();
              }),
              () => {
                (y.current || d.current !== i) && C.clear();
              }
            );
          e();
        }
      }, [n, i, d, f, g, v, h, C, o]),
      (0, u.g)(() => {
        if (!n) return;
        let e = h.current,
          t = d.current;
        (C.clear(),
          (h.current = { onOpenChange: o.setOpen, setIsInstantPhase: R }),
          (d.current = i),
          (f.current = { open: 0, close: (0, s.uf)(v.current, "close") }),
          null !== t && t !== i
            ? (R(!0), e?.setIsInstantPhase(!0), e?.onOpenChange(!1, (0, l.d)(a.dv)))
            : (R(!1), e?.setIsInstantPhase(!1)));
      }, [n, i, o, d, f, v, h, C]),
      (0, u.g)(
        () => () => {
          d.current === i &&
            ((h.current = null), y.current) &&
            ((d.current = null), (f.current = v.current), C.clear());
        },
        [h, d, f, i, v, C],
      ),
      r.useMemo(
        () => ({ activeIdRef: d, hasProvider: x, delayRef: f, isInstantPhase: S }),
        [d, x, f, S],
      )
    );
  }
};
export default factory;
