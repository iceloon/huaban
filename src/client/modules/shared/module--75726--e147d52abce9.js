// Webpack 75726
const factory = (e, t, r) => {
  "use strict";
  function n(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
      r = 10 ** t,
      n = Math.round(e * r) / r;
    return Object.is(n, -0) ? 0 : n;
  }
  function i(e) {
    for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), i = 1; i < t; i++)
      r[i - 1] = arguments[i];
    return e.reduce((e, t, i) => {
      var a = r[i - 1];
      return "string" == typeof a ? e + a + t : void 0 !== a ? e + n(a) + t : e + t;
    }, "");
  }
  r.d(t, { L: () => n, Y: () => i });
};
export default factory;
