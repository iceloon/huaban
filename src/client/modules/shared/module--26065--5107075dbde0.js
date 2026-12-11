// Webpack 26065
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { R: () => l, n: () => a });
  var r = n(95155),
    i = n(12115),
    o = n(16038);
  let s = (0, i.createContext)(null);
  function a({ children: e }) {
    let t = (0, i.useRef)(new Map()),
      n = (0, i.useCallback)((e, n, r, i) => {
        let s = i ? "none" : "block";
        ((0, o.$h)(n, "display", s),
          (0, o.$h)(r, "display", s),
          t.current.set(e, { container: n, bgContainer: r, isCulled: i }));
      }, []),
      l = (0, i.useCallback)((e) => {
        t.current.delete(e);
      }, []),
      d = (0, i.useCallback)((e) => {
        let n;
        for (let [r, i] of t.current)
          if ((n = e.has(r)) !== i.isCulled) {
            let e = n ? "none" : "block";
            ((0, o.$h)(i.container, "display", e),
              (0, o.$h)(i.bgContainer, "display", e),
              (i.isCulled = n));
          }
      }, []),
      c = (0, i.useMemo)(() => ({ register: n, unregister: l, updateCulling: d }), [n, l, d]);
    return (0, r.jsx)(s.Provider, { value: c, children: e });
  }
  function l() {
    let e = (0, i.useContext)(s);
    if (!e) throw Error("useShapeCulling must be used within ShapeCullingProvider");
    return e;
  }
};
export default factory;
