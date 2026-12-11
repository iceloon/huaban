// Webpack 26591
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { g: () => l });
  var s = r(15398),
    i = r(68246),
    n = r(11844),
    o = r(26299),
    a = r(1772);
  let l = () => {
    let e,
      t,
      r,
      l = (0, o.X)(),
      {
        root: c,
        version: u,
        markDirty: d,
      } = (0, s.c5)()
        ? ((t = (e = (0, a.li)(0)).current),
          (r = (0, s.wY)()),
          {
            version: t,
            markDirty: (0, a.Kr)(
              () => () => {
                (e.current++, r?.markDirty?.());
              },
              [r],
            ),
            root: r.root,
          })
        : (() => {
            let [e] = (0, a.J0)(() =>
                (0, i.jN)((e, t) => {
                  let i = !1;
                  (s((t) => ((i = !e()) ? t : t + 1)), i || r(t));
                }),
              ),
              [t, r] = (0, a.WO)((t, r) => ((0, i.jx)(e, t), t + +!!r()), 0),
              [, s] = (0, a.J0)(0);
            return ((0, i.jx)(e, t), { root: e, version: t, markDirty: void 0 });
          })();
    return {
      version: u,
      createFiber: (0, a.hb)(
        (e, t, r) =>
          (0, n.Fs)(
            e,
            c,
            r
              ? () => {
                  (r(), d?.());
                }
              : d,
            l(),
          ),
        [],
      ),
    };
  };
};
export default factory;
