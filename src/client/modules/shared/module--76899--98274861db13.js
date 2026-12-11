// Webpack 76899
const factory = (e, t, r) => {
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "default", {
      enumerable: !0,
      get: function () {
        return l;
      },
    }));
  let n = r(12115),
    i = n.useLayoutEffect,
    o = n.useEffect;
  function l(e) {
    let { headManager: t, reduceComponentsToState: r } = e;
    function l() {
      if (t && t.mountedInstances) {
        let e = n.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));
        t.updateHead(r(e));
      }
    }
    return (
      i(
        () => (
          t?.mountedInstances?.add(e.children),
          () => {
            t?.mountedInstances?.delete(e.children);
          }
        ),
      ),
      i(
        () => (
          t && (t._pendingUpdate = l),
          () => {
            t && (t._pendingUpdate = l);
          }
        ),
      ),
      o(
        () => (
          t && t._pendingUpdate && (t._pendingUpdate(), (t._pendingUpdate = null)),
          () => {
            t && t._pendingUpdate && (t._pendingUpdate(), (t._pendingUpdate = null));
          }
        ),
      ),
      null
    );
  }
};
export default factory;
