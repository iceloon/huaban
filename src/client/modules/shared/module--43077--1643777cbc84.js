// Webpack 43077
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { R: () => n });
  var n = function (e, t) {
    for (var r = arguments.length, n = Array(r > 2 ? r - 2 : 0), i = 2; i < r; i++)
      n[i - 2] = arguments[i];
    if (
      "u" > typeof console &&
      console.warn &&
      (void 0 === t && console.warn("LogUtils requires an error message argument"), !e)
    )
      if (void 0 === t)
        console.warn(
          "Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.",
        );
      else {
        var a = 0;
        console.warn(t.replace(/%s/g, () => n[a++]));
      }
  };
};
export default factory;
