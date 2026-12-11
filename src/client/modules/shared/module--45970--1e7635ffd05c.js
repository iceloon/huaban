// Webpack 45970
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { A: () => l });
  var n = r(12115),
    i = r(64105),
    a = r(10365),
    o = r(51124);
  function l(e) {
    var t = e.legendPayload,
      r = (0, a.j)(),
      l = (0, i.r)(),
      u = (0, n.useRef)(null);
    return (
      (0, n.useLayoutEffect)(() => {
        l ||
          (null === u.current
            ? r((0, o.Lx)(t))
            : u.current !== t && r((0, o.c5)({ prev: u.current, next: t })),
          (u.current = t));
      }, [r, l, t]),
      (0, n.useLayoutEffect)(
        () => () => {
          u.current && (r((0, o.u3)(u.current)), (u.current = null));
        },
        [r],
      ),
      null
    );
  }
};
export default factory;
