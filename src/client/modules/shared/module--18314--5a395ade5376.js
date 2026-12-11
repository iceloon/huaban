// Webpack 18314
const factory = (e, t, n) => {
  "use strict";
  (n.d(t, { _: () => o }), n(27394));
  var r = n(24167),
    i = n(12115);
  function o(e) {
    let t = (0, i.useRef)(void 0);
    return (
      (0, i.useLayoutEffect)(() => {
        t.current = e;
      }),
      (0, i.useDebugValue)(e),
      (0, i.useCallback)((...e) => {
        let n = t.current;
        return ((0, r.vA)(n, "fn does not exist"), n(...e));
      }, [])
    );
  }
};
export default factory;
