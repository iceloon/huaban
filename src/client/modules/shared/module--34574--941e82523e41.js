// Webpack 34574
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { A: () => s, n: () => o });
  var r = n(25803),
    i = n(12115);
  let o = i.createContext(void 0);
  function s() {
    let e = i.useContext(o);
    if (void 0 === e) throw Error((0, r.A)(45));
    return e;
  }
};
export default factory;
