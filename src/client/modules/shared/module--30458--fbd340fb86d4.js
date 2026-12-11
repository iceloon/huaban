// Webpack 30458
const factory = (e, t, n) => {
  n.d(t, { j: () => o });
  var r = n(12115);
  let i = r.createContext(void 0);
  function o() {
    let e = r.useContext(i);
    return e?.direction ?? "ltr";
  }
};
export default factory;
