// Webpack 90757
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { J: () => l });
  var s = r(15398),
    i = r(46173),
    n = r(68246),
    o = r(63187),
    a = r(10957);
  function l(e) {
    let t = (0, s.wY)(),
      r = (0, o.l)(e);
    return (
      r.current !== e &&
        (0, n.Ph)(t, 1, () => {
          r.current = e;
        }),
      (0, a.h)((...e) => {
        if (i.y && (0, s.c5)()) throw Error("useEffectEvent cannot be called during render");
        return r.current(...e);
      }, [])
    );
  }
};
export default factory;
