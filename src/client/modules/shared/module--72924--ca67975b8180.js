// Webpack 72924
const factory = (e, t, n) => {
  n.d(t, { v: () => l });
  var r = n(12115),
    i = n(23068),
    o = n(73070);
  function l(e) {
    let { enabled: t = !0, open: n, ref: l, batch: u = !1, onComplete: s } = e,
      c = (0, i.K)(s),
      a = (0, o.V)(l, n, u);
    r.useEffect(() => {
      if (!t) return;
      let e = new AbortController();
      return (
        a(c, e.signal),
        () => {
          e.abort();
        }
      );
    }, [t, n, c, a]);
  }
};
export default factory;
