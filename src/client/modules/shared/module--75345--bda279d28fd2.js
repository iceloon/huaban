// Webpack 75345
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { x: () => o });
  var n = r(12115),
    i = r(76144),
    a = (0, n.createContext)(void 0),
    o = (e) => {
      var t,
        r,
        o = e.id,
        l = e.type,
        u = e.children,
        c =
          ((t = "recharts-".concat(l)),
          (r = (0, i.B)()),
          o || (t ? "".concat(t, "-").concat(r) : r));
      return n.createElement(a.Provider, { value: c }, u(c));
    };
};
export default factory;
