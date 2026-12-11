// Webpack 29940
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "addPathPrefix", {
      enumerable: !0,
      get: function () {
        return a;
      },
    }));
  let n = r(52697);
  function a(e, t) {
    if (!e.startsWith("/") || !t) return e;
    let { pathname: r, query: a, hash: u } = (0, n.parsePath)(e);
    return `${t}${r}${a}${u}`;
  }
};
export default factory;
