// Webpack 90484
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    MetadataBoundary: function () {
      return o;
    },
    OutletBoundary: function () {
      return s;
    },
    RootLayoutBoundary: function () {
      return c;
    },
    ViewportBoundary: function () {
      return i;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(45653),
    l = {
      [u.METADATA_BOUNDARY_NAME]: function ({ children: e }) {
        return e;
      },
      [u.VIEWPORT_BOUNDARY_NAME]: function ({ children: e }) {
        return e;
      },
      [u.OUTLET_BOUNDARY_NAME]: function ({ children: e }) {
        return e;
      },
      [u.ROOT_LAYOUT_BOUNDARY_NAME]: function ({ children: e }) {
        return e;
      },
    },
    o = l[u.METADATA_BOUNDARY_NAME.slice(0)],
    i = l[u.VIEWPORT_BOUNDARY_NAME.slice(0)],
    s = l[u.OUTLET_BOUNDARY_NAME.slice(0)],
    c = l[u.ROOT_LAYOUT_BOUNDARY_NAME.slice(0)];
};
export default factory;
