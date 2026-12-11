// Webpack 76286
const factory = (e, t, r) => {
  r.d(t, { M: () => a });
  var n = r(12115),
    l = r(66652),
    o = r(62955),
    i = r(66098),
    u = r(69938);
  let a = n.forwardRef(function (e, t) {
    let { render: r, className: n, style: a, id: s, ...c } = e,
      { setLabelId: d } = (0, i.M)(),
      f = (0, o.e)(s);
    return (
      (0, l.g)(
        () => (
          d(f),
          () => {
            d((e) => (e === f ? void 0 : e));
          }
        ),
        [f, d],
      ),
      (0, u.o)("div", e, { ref: t, props: [{ id: f, "aria-hidden": !0 }, c] })
    );
  });
};
export default factory;
