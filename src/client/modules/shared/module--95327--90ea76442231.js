// Webpack 95327
const factory = (e, t, n) => {
  n.d(t, { f: () => l });
  var r = n(12115),
    i = n(8039),
    o = n(8994);
  function l(e) {
    let t = r.useCallback((t) => (void 0 === e ? o.tE : e.subscribeStore(t)), [e]),
      n = r.useCallback(() => (void 0 === e ? void 0 : e.store), [e]);
    return (0, i.useSyncExternalStore)(t, n, () => e?.serverStore);
  }
};
export default factory;
