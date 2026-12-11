// Webpack 23068
const factory = (e, t, n) => {
  n.d(t, { K: () => s });
  var r = n(18153),
    i = n(14187);
  let o = r.X.useInsertionEffect,
    a = o && o !== r.X.useLayoutEffect ? o : (e) => e();
  function s(e) {
    let t = (0, i.j)(u).current;
    return ((t.next = e), a(t.effect), t.trampoline);
  }
  function u() {
    let e = {
      next: void 0,
      callback: l,
      trampoline: (...t) => e.callback?.(...t),
      effect: () => {
        e.callback = e.next;
      },
    };
    return e;
  }
  function l() {}
};
export default factory;
