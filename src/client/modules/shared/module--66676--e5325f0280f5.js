// Webpack 66676
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { q: () => l });
  var s = r(46959),
    i = r(11844),
    n = r(26591),
    o = r(6932),
    a = r(1772);
  function l(e) {
    let { version: t, createFiber: r } = (0, n.g)(),
      l = (0, a.Kr)(() => r(e.hook, e.key), [e.hook, e.key, r]),
      c = (0, o.G)(() => ({ value: (0, i.Z8)(l, e.args) }), [l, t, e.args], (0, s.MZ)(l));
    return (
      (0, a.vJ)(() => () => (0, i.bu)(l), [l]),
      (0, a.vJ)(() => {
        (0, i.IM)(l);
      }, [l, c]),
      c.value
    );
  }
};
export default factory;
