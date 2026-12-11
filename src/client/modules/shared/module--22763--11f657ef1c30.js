// Webpack 22763
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { A: () => o });
  var n = r(83859),
    i = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
    a = RegExp(i.source, "g");
  function o(e, t) {
    var r,
      o,
      l,
      u,
      c,
      s = (i.lastIndex = a.lastIndex = 0),
      f = -1,
      d = [],
      h = [];
    for (e += "", t += ""; (l = i.exec(e)) && (u = a.exec(t)); )
      ((c = u.index) > s && ((c = t.slice(s, c)), d[f] ? (d[f] += c) : (d[++f] = c)),
        (l = l[0]) === (u = u[0])
          ? d[f]
            ? (d[f] += u)
            : (d[++f] = u)
          : ((d[++f] = null), h.push({ i: f, x: (0, n.A)(l, u) })),
        (s = a.lastIndex));
    return (
      s < t.length && ((c = t.slice(s)), d[f] ? (d[f] += c) : (d[++f] = c)),
      d.length < 2
        ? h[0]
          ? ((r = h[0].x),
            function (e) {
              return r(e) + "";
            })
          : ((o = t),
            function () {
              return o;
            })
        : ((t = h.length),
          function (e) {
            for (var r, n = 0; n < t; ++n) d[(r = h[n]).i] = r.x(e);
            return d.join("");
          })
    );
  }
};
export default factory;
