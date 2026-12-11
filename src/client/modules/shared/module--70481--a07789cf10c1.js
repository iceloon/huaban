// Webpack 70481
const factory = (e, t, r) => {
  r.d(t, { G: () => i });
  var n = r(25803),
    o = r(12115);
  let l = o.createContext(void 0);
  function i(e = !1) {
    let t = o.useContext(l);
    if (void 0 === t && !e) throw Error((0, n.A)(16));
    return t;
  }
};
export default factory;
