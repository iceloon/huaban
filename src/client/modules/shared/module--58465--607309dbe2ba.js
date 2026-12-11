// Webpack 58465
const factory = (e, t) => {
  "use strict";
  function r(e, t = {}) {
    if (t.onlyHashChange) return void e();
    let n = document.documentElement;
    if ("smooth" !== n.dataset.scrollBehavior) return void e();
    let a = n.style.scrollBehavior;
    ((n.style.scrollBehavior = "auto"),
      t.dontForceLayout || n.getClientRects(),
      e(),
      (n.style.scrollBehavior = a));
  }
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "disableSmoothScrollDuringRouteTransition", {
      enumerable: !0,
      get: function () {
        return r;
      },
    }));
};
export default factory;
