// Webpack 67877
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { $: () => i, B: () => o });
  var r = n(12115);
  let i = (0, r.createContext)(null);
  function o() {
    let e = (0, r.useContext)(i);
    if (!e) throw Error("useEditorComponents must be used inside of <EditorComponentsProvider />");
    return e;
  }
};
export default factory;
