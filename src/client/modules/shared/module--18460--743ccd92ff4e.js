// Webpack 18460
const factory = (e, t, r) => {
  r.d(t, { F: () => l });
  var n = r(29722);
  let o = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e),
    a = n.$,
    l = (e, t) => (r) => {
      var n;
      if ((null == t ? void 0 : t.variants) == null)
        return a(e, null == r ? void 0 : r.class, null == r ? void 0 : r.className);
      let { variants: l, defaultVariants: u } = t,
        i = Object.keys(l).map((e) => {
          let t = null == r ? void 0 : r[e],
            n = null == u ? void 0 : u[e];
          if (null === t) return null;
          let a = o(t) || o(n);
          return l[e][a];
        }),
        s =
          r &&
          Object.entries(r).reduce((e, t) => {
            let [r, n] = t;
            return (void 0 === n || (e[r] = n), e);
          }, {});
      return a(
        e,
        i,
        null == t || null == (n = t.compoundVariants)
          ? void 0
          : n.reduce((e, t) => {
              let { class: r, className: n, ...o } = t;
              return Object.entries(o).every((e) => {
                let [t, r] = e;
                return Array.isArray(r) ? r.includes({ ...u, ...s }[t]) : { ...u, ...s }[t] === r;
              })
                ? [...e, r, n]
                : e;
            }, []),
        null == r ? void 0 : r.class,
        null == r ? void 0 : r.className,
      );
    };
};
export default factory;
