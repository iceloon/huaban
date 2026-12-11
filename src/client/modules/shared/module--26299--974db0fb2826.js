// Webpack 26299
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { X: () => c });
  var s = r(15398),
    i = r(46173),
    n = r(1772);
  let o = () => {
      let e = (0, s.wY)();
      return e.devStrictMode ? (e.isFirstRender ? "child" : "root") : null;
    },
    a = () => "child",
    l = () => null,
    c = () =>
      (0, s.c5)()
        ? o
        : (() => {
            if (!i.y) return l;
            let e = (0, n.li)(0);
            return ((0, n.J0)(() => e.current++), 2 !== e.current) ? l : a;
          })();
};
export default factory;
