// Webpack 54068
const factory = (e, t, n) => {
  n.d(t, { q: () => l });
  var r = n(12115),
    o = n(66652),
    u = n(82873);
  function l(e = {}) {
    let { guess: t, label: n, metadata: a, textRef: i, index: s } = e,
      { register: c, unregister: d, subscribeMapChange: f, nextIndexRef: p } = (0, u.M)(),
      g = r.useRef(-1),
      [v, m] = r.useState(
        null == s && t
          ? () => {
              if (-1 === g.current) {
                let e = p.current;
                ((p.current += 1), (g.current = e));
              }
              return g.current;
            }
          : -1,
      ),
      y = s ?? v,
      h = r.useRef(null),
      x = r.useCallback(
        (e) => {
          let t = h.current;
          (t && d(t),
            (h.current = e),
            e && c(e, { metadata: a ?? null, index: s ?? null, label: n, textRef: i }));
        },
        [s, c, d, a, n, i],
      );
    return (
      (0, o.g)(() => {
        if (null == s)
          return f((e) => {
            let t = h.current ? e.get(h.current)?.index : null;
            null != t && m(t);
          });
      }, [s, f]),
      { ref: x, index: y }
    );
  }
};
export default factory;
