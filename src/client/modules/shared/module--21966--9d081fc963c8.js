// Webpack 21966
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { aS: () => f, y$: () => d });
  var n = r(24927),
    i = r(12115),
    a = r(58152),
    o = r(92191),
    l = (e) => ("string" == typeof e ? e : e ? e.displayName || e.name || "Component" : ""),
    u = null,
    c = null,
    s = (e) => {
      if (e === u && Array.isArray(c)) return c;
      var t = [];
      return (
        i.Children.forEach(e, (e) => {
          (0, o.uy)(e) || ((0, a.isFragment)(e) ? (t = t.concat(s(e.props.children))) : t.push(e));
        }),
        (c = t),
        (u = e),
        t
      );
    };
  function f(e, t) {
    var r = [],
      i = [];
    return (
      (i = Array.isArray(t) ? t.map((e) => l(e)) : [l(t)]),
      s(e).forEach((e) => {
        var t = (0, n.J)(e, "type.displayName") || (0, n.J)(e, "type.name");
        t && -1 !== i.indexOf(t) && r.push(e);
      }),
      r
    );
  }
  var d = (e) => !e || "object" != typeof e || !("clipDot" in e) || !!e.clipDot;
};
export default factory;
