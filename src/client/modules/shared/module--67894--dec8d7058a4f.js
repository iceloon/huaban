// Webpack 67894
const factory = (e, t, n) => {
  n.d(t, { u: () => s });
  var r = n(12115),
    o = n(14187),
    u = n(23068),
    l = n(66652),
    a = n(82873),
    i = n(95155);
  function s(e) {
    let { children: t, elementsRef: n, labelsRef: s, onMapChange: p } = e,
      g = (0, u.K)(p),
      [, v] = r.useState(!1),
      m = (0, o.j)(d).current,
      y = (0, o.j)(c).current,
      h = r.useRef(0),
      x = r.useRef(!0),
      R = r.useRef(null),
      b = r.useRef(null),
      E = (0, u.K)(() => {
        x.current || ((x.current = !0), v((e) => !e));
      }),
      S = (0, u.K)((e, t) => {
        (y.set(e, t), E());
      }),
      C = (0, u.K)((e) => {
        (y.delete(e), E());
      }),
      M = (0, u.K)((e) => {
        let t = new Map();
        return (
          (n.current.length = 0),
          s && (s.current.length = 0),
          e.forEach((e) => {
            (t.set(e.element, { ...(e.registration.metadata ?? {}), index: e.index }),
              (n.current[e.index] = e.element),
              s &&
                (s.current[e.index] =
                  void 0 !== e.registration.label
                    ? e.registration.label
                    : (e.registration.textRef?.current?.textContent ?? e.element.textContent)));
          }),
          (h.current = n.current.length),
          t
        );
      }),
      w = (0, u.K)(() => {
        var e;
        let t,
          n,
          r,
          o,
          [u, l] =
            ((e = y),
            (t = new Set()),
            (n = []),
            (r = []),
            e.forEach((e, o) => {
              if (!o.isConnected) return;
              let u = e.index,
                l = { index: u ?? -1, element: o, registration: e };
              null === u ? r.push(l) : u >= 0 && (t.add(u), n.push(l));
            }),
            (o = 0),
            r.sort((e, t) => f(e.element, t.element)),
            r.forEach((e) => {
              for (; t.has(o); ) o += 1;
              ((e.index = o), n.push(e), (o += 1));
            }),
            t.size > 0 && n.sort((e, t) => e.index - t.index),
            [n, r.map((e) => e.element)]),
          a = M(u),
          i = R.current,
          s =
            !i ||
            i.length !== u.length ||
            u.some((e, t) => {
              let n = i[t];
              return (
                e.index !== n.index ||
                e.element !== n.element ||
                e.registration.index !== n.registration.index ||
                e.registration.metadata !== n.registration.metadata
              );
            });
        (!(function (e) {
          if (
            (b.current?.disconnect(),
            (b.current = null),
            "function" != typeof MutationObserver || e.length < 2)
          )
            return;
          let t = new MutationObserver((n) => {
            if (
              !(function (e) {
                for (let t of e)
                  for (let e = 0; e < t.removedNodes.length; e += 1)
                    if (t.removedNodes[e].isConnected) return !0;
                return !1;
              })(n)
            )
              return;
            let r = null;
            for (let n of e)
              if (n.isConnected) {
                if (r && f(r, n) > 0) {
                  (t.disconnect(), E());
                  return;
                }
                r = n;
              }
          });
          b.current = t;
          let n = new Set();
          for (let t = 1; t < e.length; t += 1) {
            let r = (function (e, t) {
              let n = e.parentElement;
              for (; n && !n.contains(t); ) n = n.parentElement;
              return n;
            })(e[t - 1], e[t]);
            r && n.add(r);
          }
          n.forEach((e) => t.observe(e, { childList: !0 }));
        })(l),
          (R.current = u),
          (x.current = !1),
          s && (m.forEach((e) => e(a)), g(a)));
      });
    ((0, l.g)(
      () => (
        !x.current && R.current && M(R.current),
        () => {
          ((n.current = []), s && (s.current = []));
        }
      ),
      [n, s, M],
    ),
      (0, l.g)(() => {
        x.current && w();
      }),
      (0, l.g)(
        () => () => {
          (b.current?.disconnect(), (x.current = !0));
        },
        [],
      ));
    let I = (0, u.K)(
        (e) => (
          m.add(e),
          () => {
            m.delete(e);
          }
        ),
      ),
      T = r.useMemo(
        () => ({ register: S, unregister: C, subscribeMapChange: I, nextIndexRef: h }),
        [S, C, I, h],
      );
    return (0, i.jsx)(a.D.Provider, { value: T, children: t });
  }
  function c() {
    return new Map();
  }
  function d() {
    return new Set();
  }
  function f(e, t) {
    return e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  }
};
export default factory;
