// Webpack 40716
const factory = (e, t, r) => {
  r.d(t, { CG: () => o, FC: () => s, g$: () => i, hG: () => c, iP: () => u, ll: () => a });
  var n = r(25803),
    l = r(12115);
  let o = l.createContext(void 0),
    i = l.createContext(void 0),
    u = l.createContext(void 0);
  function a() {
    let e = l.useContext(o);
    if (void 0 === e) throw Error((0, n.A)(60));
    return e;
  }
  function s() {
    let e = l.useContext(i);
    if (void 0 === e) throw Error((0, n.A)(101));
    return e;
  }
  function c() {
    let e = l.useContext(u);
    if (void 0 === e) throw Error((0, n.A)(61));
    return e;
  }
};
export default factory;
