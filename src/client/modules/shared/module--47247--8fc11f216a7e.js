// Webpack 47247
const factory = (e, t, n) => {
  n.d(t, { B: () => u });
  var r = n(12115),
    i = n(18153);
  let o = 0,
    l = i.X.useId;
  function u(e, t) {
    if (void 0 !== l) {
      let n = l();
      return e ?? (t ? `${t}-${n}` : n);
    }
    return (function (e, t = "mui") {
      let [n, i] = r.useState(e),
        l = e || n;
      return (
        r.useEffect(() => {
          null == n && ((o += 1), i(`${t}-${o}`));
        }, [n, t]),
        l
      );
    })(e, t);
  }
};
export default factory;
