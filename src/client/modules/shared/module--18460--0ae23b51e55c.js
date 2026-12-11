// Webpack 18460
const factory = (e, t, r) => {
  r.d(t, { F: () => i });
  var n = r(29722);
  let o = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e),
    l = n.$,
    i = (e, t) => (r) => {
      var n;
      if ((null == t ? void 0 : t.variants) == null)
        return l(e, null == r ? void 0 : r.class, null == r ? void 0 : r.className);
      let { variants: i, defaultVariants: s } = t,
        a = Object.keys(i).map((e) => {
          let t = null == r ? void 0 : r[e],
            n = null == s ? void 0 : s[e];
          if (null === t) return null;
          let l = o(t) || o(n);
          return i[e][l];
        }),
        u =
          r &&
          Object.entries(r).reduce((e, t) => {
            let [r, n] = t;
            return (void 0 === n || (e[r] = n), e);
          }, {});
      return l(
        e,
        a,
        null == t || null == (n = t.compoundVariants)
          ? void 0
          : n.reduce((e, t) => {
              let { class: r, className: n, ...o } = t;
              return Object.entries(o).every((e) => {
                let [t, r] = e;
                return Array.isArray(r) ? r.includes({ ...s, ...u }[t]) : { ...s, ...u }[t] === r;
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
