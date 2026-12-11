// Webpack 3017
const factory = (e, t, n) => {
  n.d(t, { l: () => c });
  var r = n(12115),
    o = n(66652),
    u = n(23068),
    l = n(14187),
    a = n(8994),
    i = n(62955),
    s = n(57960);
  function c(e = {}) {
    let { id: t, enabled: n = !0 } = e,
      { controlId: d, registerControlId: f, resetControlId: p } = (0, s.H)(),
      g = (0, i.e)(),
      v = (0, l.j)(() => Symbol()),
      m = r.useRef(!1),
      y = r.useRef(!1),
      h = (0, u.K)(() => {
        m.current && f !== a.tE && ((m.current = !1), f(v.current, void 0));
      });
    return (
      (0, o.g)(() => {
        let e;
        if (!n || f === a.tE) return void h();
        if (void 0 !== t) ((y.current = !0), (e = t));
        else {
          if (!y.current) return void p();
          e = g;
        }
        void 0 === e ? h() : ((m.current = !0), f(v.current, e));
      }, [t, n, f, p, g, v, h]),
      (0, o.g)(() => h, [h]),
      (n ? d : void 0) ?? t ?? g
    );
  }
};
export default factory;
