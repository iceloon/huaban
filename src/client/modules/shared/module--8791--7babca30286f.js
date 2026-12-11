// Webpack 8791
const factory = (e, t, r) => {
  r.d(t, { u: () => o });
  var n = r(12115),
    i = r(45594),
    s = r(62955),
    a = r(69938);
  let o = n.forwardRef(function (e, t) {
    let { render: r, className: n, style: o, ...l } = e,
      c = (0, i.s)(),
      h = (0, s.e)(l.id);
    return (
      c.useSyncedValueWithCleanup("descriptionElementId", h),
      (0, a.o)("p", e, { ref: t, props: [{ id: h }, l] })
    );
  });
};
export default factory;
