// Webpack 79069
const factory = (e, t, r) => {
  "use strict";
  function n(e) {
    if (e)
      return {
        x: e.x,
        y: e.y,
        upperWidth: "upperWidth" in e ? e.upperWidth : e.width,
        lowerWidth: "lowerWidth" in e ? e.lowerWidth : e.width,
        width: e.width,
        height: e.height,
      };
  }
  r.d(t, { q: () => n });
};
export default factory;
