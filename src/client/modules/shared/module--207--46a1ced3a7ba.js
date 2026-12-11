// Webpack 207
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { v: () => a });
  var s = r(15398),
    i = r(68246),
    n = r(20193),
    o = r(78278);
  function a(e, t) {
    let r = (0, s.wY)(),
      a = r.currentIndex++,
      l = r.cells[a],
      c =
        void 0 === l
          ? { type: "effect", cleanup: void 0, deps: null }
          : "effect" === l.type
            ? l
            : (0, n.Y)();
    if (
      (void 0 === l && (!r.isFirstRender && a >= r.cells.length && (0, n.Z)(), (r.cells[a] = c)),
      !(t && c.deps && (0, o.h)(c.deps, t)))
    ) {
      if (null !== c.deps && !!t != !!c.deps)
        throw Error("useEffect called with and without dependencies across re-renders");
      ((0, i.Ph)(r, 2, () => {
        try {
          c.cleanup?.();
        } finally {
          c.cleanup = void 0;
        }
      }),
        (0, i.Ph)(r, 3, () => {
          try {
            let t = e();
            if (void 0 !== t && "function" != typeof t)
              throw Error(
                `An effect function must either return a cleanup function or nothing. Received: ${typeof t}`,
              );
            c.cleanup = t;
          } finally {
            c.deps = t;
          }
        }));
    }
  }
};
export default factory;
