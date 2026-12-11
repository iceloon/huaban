// Webpack 57104
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { A: () => a });
  var n = r(62082),
    i = r(39168);
  function a(e, t, r) {
    var a = t.chartData,
      o = void 0 === a ? [] : a,
      l = r.allowDuplicatedCategory,
      u = r.dataKey,
      c = new Map();
    return (
      e.forEach((e) => {
        var t,
          r = null != (t = e.data) ? t : o;
        if (null != r && 0 !== r.length) {
          var a = (0, n.x)(e);
          r.forEach((t, r) => {
            var n,
              o = null == u || l ? r : String((0, i.kr)(t, u, null)),
              s = (0, i.kr)(t, e.dataKey, 0);
            (Object.assign((n = c.has(o) ? c.get(o) : {}), { [a]: s }), c.set(o, n));
          });
        }
      }),
      Array.from(c.values())
    );
  }
};
export default factory;
