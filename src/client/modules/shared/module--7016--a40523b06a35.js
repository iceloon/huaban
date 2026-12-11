// Webpack 7016
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { c: () => l });
  var s = r(15398),
    i = r(46173),
    n = r(12115);
  let o = Symbol.for("react.memo_cache_sentinel"),
    a = (e) => Array(e).fill(o),
    l = (e) => {
      let t = (0, s.c5)();
      if (null === t)
        return (
          n.__COMPILER_RUNTIME?.c ??
          ((e) =>
            n.useMemo(() => {
              let t = a(e);
              return ((t[o] = !0), t);
            }, []))
        )(e);
      let r = t.memoCache,
        l = r.workInProgress;
      if (null === l) {
        let e = r.current;
        r.workInProgress = l = null === e ? [] : e.map((e) => e.slice());
      }
      let c = r.index++,
        u = l[c];
      return (
        void 0 === u
          ? ((u = a(e)), (l[c] = u))
          : i.y &&
            u.length !== e &&
            console.error(
              `Expected a constant size argument for each invocation of c(). The previous cache was allocated with size ${u.length} but size ${e} was requested.`,
            ),
        u
      );
    };
};
export default factory;
