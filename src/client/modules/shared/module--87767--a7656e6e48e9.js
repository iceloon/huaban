// Webpack 87767
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { NF: () => l, ts: () => a });
  var r = n(95155),
    i = n(24167),
    o = n(12115);
  let s = (0, o.createContext)(null);
  function a({ container: e, children: t }) {
    return (0, r.jsx)(s.Provider, { value: e, children: t });
  }
  function l() {
    return (0, i.Z1)((0, o.useContext)(s), "useContainer used outside of <Tldraw />");
  }
};
export default factory;
