// Webpack 83859
const factory = (e, t, r) => {
  "use strict";
  function n(e, t) {
    return (
      (e *= 1),
      (t *= 1),
      function (r) {
        return e * (1 - r) + t * r;
      }
    );
  }
  r.d(t, { A: () => n });
};
export default factory;
