// Webpack 31428
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { d: () => i });
  var r = n(31796);
  class i extends r.H {
    constructor(e) {
      if ((super({ ...e }), (this.isClosed = !0), e.points.length < 3))
        throw Error("Polygon2d: points must be an array of at least 3 points");
    }
  }
};
export default factory;
