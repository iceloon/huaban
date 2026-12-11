// Webpack 80120
const factory = (e, t, n) => {
  n.d(t, { $c: () => g, P6: () => h, R1: () => f, cq: () => d, fI: () => p });
  var r = n(12115),
    i = n(47247),
    o = n(66652),
    l = n(14187),
    u = n(54285),
    s = n(95155);
  let c = r.createContext(null),
    a = r.createContext(null),
    f = () => r.useContext(c)?.id || null,
    d = (e) => {
      let t = r.useContext(a);
      return e ?? t;
    };
  function p(e) {
    let t = (0, i.B)(),
      n = d(e),
      r = f();
    return (
      (0, o.g)(() => {
        if (!t) return;
        let e = { id: t, parentId: r };
        return (
          n?.addNode(e),
          () => {
            n?.removeNode(e);
          }
        );
      }, [n, t, r]),
      t
    );
  }
  function g(e) {
    let { children: t, id: n } = e,
      i = f();
    return (0, s.jsx)(c.Provider, {
      value: r.useMemo(() => ({ id: n, parentId: i }), [n, i]),
      children: t,
    });
  }
  function h(e) {
    let { children: t, externalTree: n } = e,
      r = (0, l.j)(() => n ?? new u.k()).current;
    return (0, s.jsx)(a.Provider, { value: r, children: t });
  }
};
export default factory;
