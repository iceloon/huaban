// Webpack 27243
const factory = (e, t, n) => {
  let r;
  n.d(t, { G1: () => c, iE: () => u, kz: () => s, nk: () => a });
  var i = n(12115),
    o = n(14187);
  let l = [];
  function u() {
    return r;
  }
  function s(e) {
    l.push(e);
  }
  function c(e) {
    let t = (t, n) => {
      let i,
        u = (0, o.j)(f).current;
      try {
        for (let e of ((r = u), l)) e.before(u);
        for (let r of ((i = e(t, n)), l)) r.after(u);
        u.didInitialize = !0;
      } finally {
        r = void 0;
      }
      return i;
    };
    return ((t.displayName = e.displayName || e.name), t);
  }
  function a(e) {
    return i.forwardRef(c(e));
  }
  function f() {
    return { didInitialize: !1 };
  }
};
export default factory;
