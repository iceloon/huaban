// Webpack 45653
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    METADATA_BOUNDARY_NAME: function () {
      return a;
    },
    OUTLET_BOUNDARY_NAME: function () {
      return l;
    },
    ROOT_LAYOUT_BOUNDARY_NAME: function () {
      return o;
    },
    VIEWPORT_BOUNDARY_NAME: function () {
      return u;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let a = "__next_metadata_boundary__",
    u = "__next_viewport_boundary__",
    l = "__next_outlet_boundary__",
    o = "__next_root_layout_boundary__";
};
export default factory;
