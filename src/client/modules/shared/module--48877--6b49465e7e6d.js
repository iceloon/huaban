// Webpack 48877
const factory = (e, t, n) => {
  "use strict";
  function r(e, t) {
    let n = e,
      r = new Set(t);
    for (; r.has(n); )
      n = /^.*(\d+)$/.exec(n)?.[1] ? n.replace(/(\d+)$/, (e) => (+e + 1).toString()) : `${n} 1`;
    return n;
  }
  n.d(t, { g: () => r });
};
export default factory;
