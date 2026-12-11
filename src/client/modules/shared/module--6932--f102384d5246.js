// Webpack 6932
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { G: () => n });
  var s = r(78278),
    i = r(1772);
  let n = (e, t, r) => {
    let n = (0, i.li)(null),
      o = n.current ?? (n.current = { wipDeps: null, wip: null, currentDeps: null, current: null });
    return ((o.wipDeps = o.currentDeps),
    (o.wip = o.current),
    (0, i.vJ)(() => {
      ((o.currentDeps = o.wipDeps), (o.current = o.wip));
    }),
    !r && o.currentDeps && (0, s.h)(o.currentDeps, t))
      ? o.current
      : ((o.wipDeps = t), (o.wip = e()), o.wip);
  };
};
export default factory;
