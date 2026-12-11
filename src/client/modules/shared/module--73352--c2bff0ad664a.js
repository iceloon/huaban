// Webpack 73352
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { JE: () => u, Ls: () => a, Xh: () => l, ni: () => d, oX: () => s });
  var r = n(95155),
    i = n(24167),
    o = n(12115);
  function s(e, t) {
    return d(`${e}_${t}`);
  }
  function a(e) {
    return d(`${(0, o.useId)()}${e ?? ""}`);
  }
  function l(e) {
    let t = (0, i.Z1)((0, o.useContext)(c));
    return d(`${t}_${e}`);
  }
  function d(e) {
    return e.replace(/:/g, "_");
  }
  let c = (0, o.createContext)(null);
  function u({ children: e }) {
    let t = a();
    return (0, r.jsx)(c.Provider, { value: t, children: e });
  }
};
export default factory;
