// Webpack 45992
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { n: () => a });
  var n = r(12115),
    i = r(92191);
  function a(e) {
    var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "animation-",
      r = (0, n.useRef)((0, i.NF)(t)),
      a = (0, n.useRef)(e);
    return (a.current !== e && ((r.current = (0, i.NF)(t)), (a.current = e)), r.current);
  }
};
export default factory;
