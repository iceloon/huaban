// Webpack 41720
const factory = (t, e, i) => {
  i.d(e, { B: () => r });
  var n = i(4756),
    s = i(45343);
  function r({
    keyframes: t,
    velocity: e = 0,
    power: i = 0.8,
    timeConstant: o = 325,
    bounceDamping: a = 10,
    bounceStiffness: l = 500,
    modifyTarget: h,
    min: u,
    max: d,
    restDelta: c = 0.5,
    restSpeed: p,
  }) {
    let m,
      f,
      y = t[0],
      v = { done: !1, value: y },
      g = i * e,
      x = y + g,
      w = void 0 === h ? x : h(x);
    w !== x && (g = w - y);
    let T = (t) => -g * Math.exp(-t / o),
      S = (t) => w + T(t),
      b = (t) => {
        let e = T(t),
          i = S(t);
        ((v.done = Math.abs(e) <= c), (v.value = v.done ? w : i));
      },
      P = (t) => {
        let e;
        if (((e = v.value), (void 0 !== u && e < u) || (void 0 !== d && e > d))) {
          var i;
          ((m = t),
            (f = (0, n.o)({
              keyframes: [
                v.value,
                ((i = v.value),
                void 0 === u ? d : void 0 === d || Math.abs(u - i) < Math.abs(d - i) ? u : d),
              ],
              velocity: (0, s.z)(S, t, v.value),
              damping: a,
              stiffness: l,
              restDelta: c,
              restSpeed: p,
            })));
        }
      };
    return (
      P(0),
      {
        calculatedDuration: null,
        next: (t) => {
          let e = !1;
          return (f || void 0 !== m || ((e = !0), b(t), P(t)), void 0 !== m && t >= m)
            ? f.next(t - m)
            : (e || b(t), v);
        },
      }
    );
  }
};
export default factory;
