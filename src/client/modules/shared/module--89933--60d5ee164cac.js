// Webpack 89933
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { m: () => n });
  var n = {
    devToolsEnabled: !0,
    isSsr: !(
      "u" > typeof window &&
      window.document &&
      window.document.createElement &&
      window.setTimeout
    ),
  };
};
export default factory;
