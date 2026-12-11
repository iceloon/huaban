// Webpack 67863
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { fr: () => l, hG: () => a, zz: () => d });
  var r = n(95155),
    i = n(12115),
    o = n(73352);
  let s = (0, i.createContext)(null);
  function a() {
    let e = i.useContext(s);
    if (!e)
      throw Error("useEditor must be used inside of the <Tldraw /> or <TldrawEditor /> components");
    return e;
  }
  function l() {
    return i.useContext(s);
  }
  function d({ editor: e, children: t }) {
    return (0, r.jsx)(s.Provider, { value: e, children: (0, r.jsx)(o.JE, { children: t }) });
  }
};
export default factory;
