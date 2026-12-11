// Webpack 9629
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { p: () => o });
  var n = r(12115),
    i = r(10365),
    a = r(54490),
    o = (0, n.memo)((e) => {
      var t = (0, i.j)(),
        r = (0, n.useRef)(null);
      return (
        (0, n.useLayoutEffect)(() => {
          (null === r.current
            ? t((0, a.g5)(e))
            : r.current !== e && t((0, a.ZF)({ prev: r.current, next: e })),
            (r.current = e));
        }, [t, e]),
        (0, n.useLayoutEffect)(
          () => () => {
            r.current && (t((0, a.Vi)(r.current)), (r.current = null));
          },
          [t],
        ),
        null
      );
    });
};
export default factory;
