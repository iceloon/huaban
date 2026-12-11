// Webpack 1272
const factory = (e, t, n) => {
  n.d(t, { I: () => l });
  var r = n(66652),
    o = n(14187),
    u = n(12991);
  function l(e, t, n, a, i = !0, s) {
    let { registerFieldControl: c } = (0, u.V$)(),
      d = (0, o.j)(() => Symbol());
    ((0, r.g)(() => {
      let r = d.current;
      i ? c(r, { controlRef: e, getValue: a, id: t, name: s, value: n }) : c(r, void 0);
    }, [e, i, a, t, s, c, d, n]),
      (0, r.g)(() => {
        let e = d.current;
        return () => {
          c(e, void 0);
        };
      }, [c, d]));
  }
};
export default factory;
