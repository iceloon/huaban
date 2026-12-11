// Webpack 11975
const factory = (e, t, r) => {
  r.d(t, { L: () => s });
  var n = r(12115),
    o = r(85516),
    l = r(69938),
    i = r(62955);
  let s = n.forwardRef(function (e, t) {
    let { render: r, className: n, style: s, id: a, ...u } = e,
      c = (0, o.P)(),
      d = (0, i.e)(a);
    return (
      c.useSyncedValueWithCleanup("titleElementId", d),
      (0, l.o)("h2", e, { ref: t, props: [{ id: d }, u] })
    );
  });
};
export default factory;
