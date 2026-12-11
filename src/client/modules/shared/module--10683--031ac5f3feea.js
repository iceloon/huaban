// Webpack 10683
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { n: () => h });
  var s = r(12115);
  let i = (e) => {
      let t,
        r = new Set(),
        s = (e, s) => {
          let i = "function" == typeof e ? e(t) : e;
          if (!Object.is(i, t)) {
            let e = t;
            ((t = (null != s ? s : "object" != typeof i || null === i)
              ? i
              : Object.assign({}, t, i)),
              r.forEach((r) => r(t, e)));
          }
        },
        i = () => t,
        n = {
          setState: s,
          getState: i,
          getInitialState: () => o,
          subscribe: (e) => (r.add(e), () => r.delete(e)),
        },
        o = (t = e(s, i, n));
      return n;
    },
    n = (e) => {
      let t = e ? i(e) : i,
        r = (e) =>
          (function (e, t = (e) => e) {
            let r = s.useSyncExternalStore(
              e.subscribe,
              s.useCallback(() => t(e.getState()), [e, t]),
              s.useCallback(() => t(e.getInitialState()), [e, t]),
            );
            return (s.useDebugValue(r), r);
          })(t, e);
      return (Object.assign(r, t), r);
    },
    o = (e) => {
      let t = new Map(),
        r = () => {
          let r = 0;
          for (let e of t.values()) r += e;
          e(r);
        };
      return {
        register: () => {
          let e = Symbol();
          return (
            t.set(e, 0),
            {
              setHeight: (s) => {
                t.get(e) !== s && (t.set(e, s), r());
              },
              unregister: () => {
                (t.delete(e), r());
              },
            }
          );
        },
      };
    };
  var a = r(71523),
    l = r(63469),
    c = r(7016),
    u = r(1772),
    d = r(95155);
  let h = (e) => {
    let t,
      r,
      s,
      i = (0, c.c)(7),
      { children: h, options: p } = e;
    i[0] !== p ? ((t = void 0 === p ? {} : p), (i[0] = p), (i[1] = t)) : (t = i[1]);
    let g = ((e) => {
      let t,
        r,
        s,
        i,
        d,
        h,
        p = (0, c.c)(11);
      p[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { optional: !0 }), (p[0] = t))
        : (t = p[0]);
      let g = (0, a.D0)(t);
      p[1] !== e
        ? ((r = () =>
            ((e = {}) => {
              let t,
                r = new Set(),
                s = o((e) => {
                  l.setState({ height: { ...l.getState().height, viewport: e } });
                }),
                i = o((e) => {
                  l.setState({ height: { ...l.getState().height, inset: e } });
                }),
                a = (e, t) => (
                  l.setState({ element: { ...l.getState().element, [e]: t } }),
                  () => {
                    l.getState().element[e] === t &&
                      l.setState({ element: { ...l.getState().element, [e]: null } });
                  }
                ),
                l = (t = () => ({
                  isAtBottom: !0,
                  scrollToBottom: ({ behavior: e = "auto" } = {}) => {
                    for (let t of r) t({ behavior: e });
                  },
                  onScrollToBottom: (e) => (
                    r.add(e),
                    () => {
                      r.delete(e);
                    }
                  ),
                  turnAnchor: e.turnAnchor ?? "bottom",
                  topAnchorMessageClamp: {
                    tallerThan: e.topAnchorMessageClamp?.tallerThan ?? "10em",
                    visibleHeight: e.topAnchorMessageClamp?.visibleHeight ?? "6em",
                  },
                  height: { viewport: 0, inset: 0 },
                  element: { viewport: null, anchor: null, target: null },
                  targetConfig: null,
                  topAnchorTurn: null,
                  registerViewport: s.register,
                  registerContentInset: i.register,
                  registerViewportElement: (e) => a("viewport", e),
                  registerAnchorElement: (e) => a("anchor", e),
                  registerAnchorTargetElement: (e, t) => (
                    l.setState({
                      element: { ...l.getState().element, target: e },
                      targetConfig: e && t ? t : null,
                    }),
                    () => {
                      l.getState().element.target === e &&
                        l.setState({
                          element: { ...l.getState().element, target: null },
                          targetConfig: null,
                        });
                    }
                  ),
                  setTopAnchorTurn: (e) => {
                    l.setState({ topAnchorTurn: e });
                  },
                }))
                  ? n(t)
                  : n;
              return l;
            })(e)),
          (p[1] = e),
          (p[2] = r))
        : (r = p[2]);
      let [m] = (0, u.J0)(r);
      return (
        p[3] !== g || p[4] !== m
          ? ((s = () =>
              g?.getState().onScrollToBottom(() => {
                m.getState().scrollToBottom();
              })),
            (i = [g, m]),
            (p[3] = g),
            (p[4] = m),
            (p[5] = s),
            (p[6] = i))
          : ((s = p[5]), (i = p[6])),
        (0, u.vJ)(s, i),
        p[7] !== g || p[8] !== m
          ? ((d = () => {
              if (g)
                return m.subscribe((e) => {
                  g.getState().isAtBottom !== e.isAtBottom &&
                    (0, l.s)(g).setState({ isAtBottom: e.isAtBottom });
                });
            }),
            (h = [m, g]),
            (p[7] = g),
            (p[8] = m),
            (p[9] = d),
            (p[10] = h))
          : ((d = p[9]), (h = p[10])),
        (0, u.vJ)(d, h),
        m
      );
    })(t);
    i[2] !== g ? ((r = () => ({ useThreadViewport: g })), (i[2] = g), (i[3] = r)) : (r = i[3]);
    let [m] = (0, u.J0)(r);
    return (
      i[4] !== h || i[5] !== m
        ? ((s = (0, d.jsx)(a.Ek.Provider, { value: m, children: h })),
          (i[4] = h),
          (i[5] = m),
          (i[6] = s))
        : (s = i[6]),
      s
    );
  };
};
export default factory;
