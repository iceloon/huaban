// Webpack 43336
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { u: () => o });
  let r = [n(37920).L],
    i = new Set(r.map((e) => e.type));
  function o(e) {
    let t = [...r],
      n = new Set();
    for (let r of e) {
      if (i.has(r.type))
        throw Error(`Shape type "${r.type}" is a core shapes type and cannot be overridden`);
      if (n.has(r.type)) throw Error(`Shape type "${r.type}" is defined more than once`);
      (t.push(r), n.add(r.type));
    }
    return t;
  }
};
export default factory;
