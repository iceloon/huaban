// Webpack 6522
const factory = (e, t, n) => {
  n.d(t, { U: () => c });
  var r = n(12115),
    i = n(66652),
    o = n(95161),
    l = n(15495),
    u = n(46468),
    s = n(95155);
  let c = r.forwardRef(function (e, t) {
    let [n, c] = r.useState();
    return (
      (0, i.g)(() => {
        o.N && l.Fp && c("button");
      }, []),
      (0, s.jsx)("span", {
        ...e,
        ref: t,
        style: u.Q,
        "aria-hidden": !n || void 0,
        ...{ tabIndex: 0, role: n },
        "data-base-ui-focus-guard": "",
      })
    );
  });
};
export default factory;
