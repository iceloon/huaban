// Webpack 96561
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { r: () => l });
  var n = r(12115),
    i = r(10365),
    a = r(74624),
    o = r(64105);
  function l(e) {
    var t = e.tooltipEntrySettings,
      r = (0, i.j)(),
      l = (0, o.r)(),
      u = (0, n.useRef)(null);
    return (
      (0, n.useLayoutEffect)(() => {
        l ||
          (null === u.current
            ? r((0, a.Ix)(t))
            : u.current !== t && r((0, a.Zp)({ prev: u.current, next: t })),
          (u.current = t));
      }, [t, r, l]),
      (0, n.useLayoutEffect)(
        () => () => {
          u.current && (r((0, a.XB)(u.current)), (u.current = null));
        },
        [r],
      ),
      null
    );
  }
};
export default factory;
