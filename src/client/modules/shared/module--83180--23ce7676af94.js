// Webpack 83180
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    djb2Hash: function () {
      return a;
    },
    hexHash: function () {
      return u;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  function a(e) {
    let t = 5381;
    for (let r = 0; r < e.length; r++) t = ((t << 5) + t + e.charCodeAt(r)) | 0;
    return t >>> 0;
  }
  function u(e) {
    return a(e).toString(36).slice(0, 5);
  }
};
export default factory;
