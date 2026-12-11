// Webpack 70481
const factory = (e, t, r) => {
  r.d(t, { G: () => l });
  var n = r(25803),
    o = r(12115);
  let a = o.createContext(void 0);
  function l(e = !1) {
    let t = o.useContext(a);
    if (void 0 === t && !e) throw Error((0, n.A)(16));
    return t;
  }
};
export default factory;
