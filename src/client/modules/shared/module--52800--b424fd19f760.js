// Webpack 52800
const factory = (e, t, n) => {
  "use strict";
  function r(e) {
    let t = [],
      n = new Set();
    for (let r of e) {
      if (n.has(r.type)) throw Error(`Binding type "${r.type}" is defined more than once`);
      (t.push(r), n.add(r.type));
    }
    return t;
  }
  n.d(t, { t: () => r });
};
export default factory;
