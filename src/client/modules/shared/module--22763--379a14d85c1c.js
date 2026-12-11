// Webpack 22763
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { A: () => s });
  var r = n(83859),
    i = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
    o = RegExp(i.source, "g");
  function s(e, t) {
    var n,
      s,
      a,
      l,
      d,
      c = (i.lastIndex = o.lastIndex = 0),
      u = -1,
      h = [],
      p = [];
    for (e += "", t += ""; (a = i.exec(e)) && (l = o.exec(t)); )
      ((d = l.index) > c && ((d = t.slice(c, d)), h[u] ? (h[u] += d) : (h[++u] = d)),
        (a = a[0]) === (l = l[0])
          ? h[u]
            ? (h[u] += l)
            : (h[++u] = l)
          : ((h[++u] = null), p.push({ i: u, x: (0, r.A)(a, l) })),
        (c = o.lastIndex));
    return (
      c < t.length && ((d = t.slice(c)), h[u] ? (h[u] += d) : (h[++u] = d)),
      h.length < 2
        ? p[0]
          ? ((n = p[0].x),
            function (e) {
              return n(e) + "";
            })
          : ((s = t),
            function () {
              return s;
            })
        : ((t = p.length),
          function (e) {
            for (var n, r = 0; r < t; ++r) h[(n = p[r]).i] = n.x(e);
            return h.join("");
          })
    );
  }
};
export default factory;
