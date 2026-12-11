// Webpack 10365
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { G: () => f, j: () => l });
  var n = r(94577),
    i = r(12115),
    a = r(95334),
    o = (e) => e,
    l = () => {
      var e = (0, i.useContext)(a.E);
      return e ? e.store.dispatch : o;
    },
    u = () => {},
    c = () => u,
    s = (e, t) => e === t;
  function f(e) {
    var t = (0, i.useContext)(a.E),
      r = (0, i.useMemo)(
        () =>
          t
            ? (t) => {
                if (null != t) return e(t);
              }
            : u,
        [t, e],
      );
    return (0, n.useSyncExternalStoreWithSelector)(
      t ? t.subscription.addNestedSub : c,
      t ? t.store.getState : u,
      t ? t.store.getState : u,
      r,
      s,
    );
  }
};
export default factory;
