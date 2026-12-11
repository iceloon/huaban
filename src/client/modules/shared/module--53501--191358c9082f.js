// Webpack 53501
const factory = (e, t, r) => {
  "use strict";
  function n(e, t) {
    return e === t || (Number.isNaN(e) && Number.isNaN(t));
  }
  r.d(t, { eq: () => n });
};
export default factory;
