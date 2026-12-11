// Webpack 10483
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { g: () => s });
  var n = r(12115),
    i = r(47650),
    a = r(10365),
    o = r(59464),
    l = r(80997),
    u = r(65372),
    c = r(64105);
  function s(e) {
    var t = e.zIndex,
      r = e.children,
      s = (0, u.SG)() && void 0 !== t && 0 !== t,
      f = (0, c.r)(),
      d = (0, n.useRef)(void 0),
      h = (0, n.useRef)(new Set()),
      p = (0, a.j)(),
      v = (0, a.G)((e) => (0, o.h)(e, t, f));
    if (
      ((0, n.useLayoutEffect)(() => {
        if (!s) {
          var e = h.current;
          (e.forEach((e) => {
            p((0, l.ZV)({ zIndex: e }));
          }),
            e.clear(),
            (d.current = void 0));
          return;
        }
        if ((h.current.has(t) || (p((0, l.wR)({ zIndex: t })), h.current.add(t)), v)) {
          d.current = v;
          var r = h.current;
          r.forEach((e) => {
            e !== t && (p((0, l.ZV)({ zIndex: e })), r.delete(e));
          });
        }
      }, [p, t, s, v]),
      (0, n.useLayoutEffect)(() => {
        var e = h.current;
        return () => {
          (e.forEach((e) => {
            p((0, l.ZV)({ zIndex: e }));
          }),
            e.clear());
        };
      }, [p]),
      !s)
    )
      return r;
    var y = null != v ? v : d.current;
    return y ? (0, i.createPortal)(r, y) : null;
  }
};
export default factory;
