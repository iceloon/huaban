// Webpack 20754
const factory = (t, e, i) => {
  i.d(e, { E: () => a });
  var n = i(41720),
    s = i(69628),
    r = i(4756);
  let o = { decay: n.B, inertia: n.B, tween: s.i, keyframes: s.i, spring: r.o };
  function a(t) {
    "string" == typeof t.type && (t.type = o[t.type]);
  }
};
export default factory;
