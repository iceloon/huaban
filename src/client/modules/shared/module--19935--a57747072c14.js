// Webpack 19935
const factory = (e, t, r) => {
  r.d(t, { e: () => o });
  var n = r(12115),
    i = r(45594),
    s = r(69938),
    a = r(62955);
  let o = n.forwardRef(function (e, t) {
    let { render: r, className: n, style: o, ...l } = e,
      c = (0, i.s)(),
      h = (0, a.e)(l.id);
    return (
      c.useSyncedValueWithCleanup("titleElementId", h),
      (0, s.o)("h2", e, { ref: t, props: [{ id: h }, l] })
    );
  });
};
export default factory;
