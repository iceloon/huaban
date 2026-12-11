// Webpack 58453
const factory = (e, t, n) => {
  n.d(t, { t: () => l });
  var r = n(25803),
    o = n(12115);
  let u = o.createContext(null);
  function l(e) {
    let t = o.useContext(u);
    if (null === t && !e) throw Error((0, r.A)(5));
    return t;
  }
};
export default factory;
