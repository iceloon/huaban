// Webpack 69684
const factory = (e, t, n) => {
  "use strict";
  n.d(t, {
    A: () =>
      function e(t) {
        if ("string" == typeof t || "number" == typeof t) return "" + t;
        let n = "";
        if (Array.isArray(t))
          for (let r = 0, i; r < t.length; r++) "" !== (i = e(t[r])) && (n += (n && " ") + i);
        else for (let e in t) t[e] && (n += (n && " ") + e);
        return n;
      },
  });
};
export default factory;
