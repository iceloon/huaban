// Webpack 53887
const factory = (e, t) => {
  "use strict";
  let r;
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    getAssetToken: function () {
      return o;
    },
    getAssetTokenQuery: function () {
      return i;
    },
    getDeploymentId: function () {
      return u;
    },
    getDeploymentIdQuery: function () {
      return l;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  function u() {
    return r;
  }
  function l(e = !1) {
    return r ? `${e ? "&" : "?"}dpl=${r}` : "";
  }
  function o() {
    return "2726adcadcf626a1246af2339a6b5352a130162c";
  }
  function i(e = !1) {
    let t = o();
    return t ? `${e ? "&" : "?"}dpl=${t}` : "";
  }
  ((r = document.documentElement.dataset.dplId),
    document.documentElement.removeAttribute("data-dpl-id"));
};
export default factory;
