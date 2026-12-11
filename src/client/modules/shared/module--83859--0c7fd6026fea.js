// Webpack 83859
const factory = (e, t, n) => {
  "use strict";
  function r(e, t) {
    return (
      (e *= 1),
      (t *= 1),
      function (n) {
        return e * (1 - n) + t * n;
      }
    );
  }
  n.d(t, { A: () => r });
};
export default factory;
