// Webpack 59464
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { I: () => l, h: () => o });
  var n = r(23742),
    i = r(27467),
    a = r(51531),
    o = (0, n.Mz)(
      (e) => e.zIndex.zIndexMap,
      (e, t) => t,
      (e, t, r) => r,
      (e, t, r) => {
        if (null != t) {
          var n = e[t];
          if (null != n) return r ? n.panoramaElement : n.element;
        }
      },
    ),
    l = (0, n.Mz)(
      (e) => e.zIndex.zIndexMap,
      (e) =>
        Array.from(
          new Set(
            Object.keys(e)
              .map((e) => parseInt(e, 10))
              .concat(Object.values(a.I)),
          ),
        ).sort((e, t) => e - t),
      { memoizeOptions: { resultEqualityCheck: i.W } },
    );
};
export default factory;
