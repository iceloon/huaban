// Webpack 22564
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Nn: () => d, _4: () => u, xq: () => l });
  var s = r(34594),
    i = r(7016),
    n = r(1772),
    o = r(46959);
  let a = (0, n.q6)(null),
    l = (e, t) => (0, o.uv)(a, e, t),
    c = () => {
      let e = (0, n.Yx)(a);
      if (!e) throw Error("AssistantTapContext is not available");
      return e;
    },
    u = () => c().clientRef,
    d = () => {
      let e,
        t = (0, i.c)(3),
        { emit: r } = c(),
        o = (0, s.n7)();
      return (
        t[0] !== o || t[1] !== r
          ? ((e = (e, t) => {
              r(e, t, o);
            }),
            (t[0] = o),
            (t[1] = r),
            (t[2] = e))
          : (e = t[2]),
        (0, n.Jt)(e)
      );
    };
};
export default factory;
