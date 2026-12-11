// Webpack 95720
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { K: () => c });
  var s = r(15398),
    i = r(46173),
    n = r(68246),
    o = r(20193),
    a = r(78278);
  let l = (e, t) => {
      (0, n.Ph)(e, 0, () => {
        ((t.current = t.wip), (t.currentDeps = t.wipDeps), (t.isDirty = !1));
      });
    },
    c = (e, t) => {
      let r = (0, s.wY)(),
        c = r.currentIndex++,
        u = r.cells[c];
      if (void 0 === u) {
        !r.isFirstRender && c >= r.cells.length && (0, o.Z)();
        let s = e();
        return (
          i.y && r.devStrictMode && e(),
          (u = { type: "memo", current: s, currentDeps: t, wip: s, wipDeps: t, isDirty: !1 }),
          (r.cells[c] = u),
          s
        );
      }
      "memo" !== u.type && (0, o.Y)();
      let d = u;
      if ((0, a.h)(d.wipDeps, t)) return (d.isDirty && l(r, d), d.wip);
      let h = e();
      return (
        i.y && r.devStrictMode && e(),
        (d.wip = h),
        (d.wipDeps = t),
        d.isDirty ||
          ((d.isDirty = !0),
          (0, n.M3)(r.root, () => {
            ((d.wip = d.current), (d.wipDeps = d.currentDeps), (d.isDirty = !1));
          })),
        l(r, d),
        h
      );
    };
};
export default factory;
