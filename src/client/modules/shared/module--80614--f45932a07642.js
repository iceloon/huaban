// Webpack 80614
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { H8: () => a, Hc: () => c, dS: () => d });
  var r = n(24167),
    i = n(12115);
  function o(e, t) {
    let n = (0, i.useRef)(e);
    return t(e, n.current) ? n.current : ((n.current = e), e);
  }
  let s = (e, t) => (e ??= null) === (t ??= null) || (!!e && !!t && (0, r.vq)(e, t));
  function a(e) {
    return o(e, s);
  }
  let l = (e, t) => (e ??= null) === (t ??= null) || (!!e && !!t && (0, r.zK)(e, t));
  function d(e) {
    return o(e, l);
  }
  function c(e) {
    return o(e, r.n4);
  }
};
export default factory;
