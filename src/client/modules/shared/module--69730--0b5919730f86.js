// Webpack 69730
const factory = (e, t) => {
  var n;
  !(function () {
    "use strict";
    var r = {}.hasOwnProperty;
    function i() {
      for (var e = "", t = 0; t < arguments.length; t++) {
        var n = arguments[t];
        n &&
          (e = o(
            e,
            (function (e) {
              if ("string" == typeof e || "number" == typeof e) return e;
              if ("object" != typeof e) return "";
              if (Array.isArray(e)) return i.apply(null, e);
              if (
                e.toString !== Object.prototype.toString &&
                !e.toString.toString().includes("[native code]")
              )
                return e.toString();
              var t = "";
              for (var n in e) r.call(e, n) && e[n] && (t = o(t, n));
              return t;
            })(n),
          ));
      }
      return e;
    }
    function o(e, t) {
      return t ? (e ? e + " " + t : e + t) : e;
    }
    e.exports
      ? ((i.default = i), (e.exports = i))
      : void 0 ===
          (n = function () {
            return i;
          }.apply(t, [])) || (e.exports = n);
  })();
};
export default factory;
