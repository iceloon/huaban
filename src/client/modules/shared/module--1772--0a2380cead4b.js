// Webpack 1772
const factory = (e, t, r) => {
  "use strict";
  r.d(t, {
    q6: () => A,
    Yx: () => M,
    hb: () => w,
    NT: () => R,
    MN: () => C,
    vJ: () => x,
    Jt: () => E,
    Nf: () => I,
    Kr: () => S,
    WO: () => v,
    li: () => y,
    J0: () => _,
    rz: () => T,
  });
  var s = r(15398),
    i = r(46959),
    n = r(10702),
    o = r(22163),
    a = r(95720),
    l = r(63187),
    c = r(10957),
    u = r(207),
    d = r(90757),
    h = r(47226),
    p = r(69647),
    g = r(90990),
    m = r(12115);
  let f =
      m.useEffectEvent ??
      function (e) {
        let t = (0, m.useRef)(e);
        return (
          (0, m.useInsertionEffect)(() => {
            t.current = e;
          }),
          (0, m.useCallback)((...e) => t.current(...e), [])
        );
      },
    b = () => null !== (0, s.c5)(),
    _ = (e) => (b() ? (0, o.J)(e) : m.useState(e)),
    v = (e, t, r) => (b() ? (0, n.W)(e, t, r) : m.useReducer(e, t, r)),
    y = (e) => (b() ? (0, l.l)(e) : m.useRef(e)),
    S = (e, t) => (b() ? (0, a.K)(e, t) : m.useMemo(e, t)),
    w = (e, t) => (b() ? (0, c.h)(e, t) : m.useCallback(e, t)),
    x = (e, t) => (b() ? (0, u.v)(e, t) : m.useEffect(e, t)),
    I = (e, t) => (b() ? (0, u.v)(e, t) : m.useLayoutEffect(e, t)),
    E = (e) => (b() ? (0, d.J)(e) : f(e)),
    T = (e, t, r) => (b() ? (0, p.r)(e, t, r) : m.useSyncExternalStore(e, t, r)),
    C = (e, t) => (b() ? (0, g.M)(e, t) : m.useDebugValue(e, t)),
    A = (e) => {
      let t = m.createContext(e);
      return ((0, i.Sp)(t, e), t);
    },
    M = (e) => (b() && (0, i.PD)(e) ? (0, h.Y)(e) : m.use(e)),
    R = (e) => (b() && (0, i.PD)(e) ? (0, h.Y)(e) : m.useContext(e));
};
export default factory;
