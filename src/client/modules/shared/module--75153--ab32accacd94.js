// Webpack 75153
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    InstantValidationBoundaryContext: function () {
      return a;
    },
    PlaceValidationBoundaryBelowThisLevel: function () {
      return u;
    },
    RenderValidationBoundaryAtThisLevel: function () {
      return l;
    },
    SlotMarker: function () {
      return o;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  let a = null,
    u = null,
    l = null,
    o = null;
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
