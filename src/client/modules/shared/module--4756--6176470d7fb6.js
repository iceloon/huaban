// Webpack 4756
const factory = (t, e, i) => {
  i.d(e, { o: () => y });
  var n = i(5556),
    s = i(38621),
    r = i(94712),
    o = i(78987),
    a = i(17964);
  let l = 0.01,
    h = 2,
    u = 0.005,
    d = 0.5;
  function c(t, e) {
    return t * Math.sqrt(1 - e * e);
  }
  let p = ["duration", "bounce"],
    m = ["stiffness", "damping", "mass"];
  function f(t, e) {
    return e.some((e) => void 0 !== t[e]);
  }
  function y(t = 0.3, e = 0.3) {
    let i,
      v,
      g,
      x,
      w,
      T,
      S = "object" != typeof t ? { visualDuration: t, keyframes: [0, 1], bounce: e } : t,
      { restSpeed: b, restDelta: P } = S,
      A = S.keyframes[0],
      E = S.keyframes[S.keyframes.length - 1],
      V = { done: !1, value: A },
      {
        stiffness: k,
        damping: M,
        mass: C,
        duration: D,
        velocity: R,
        isResolvedFromDuration: L,
      } = (function (t) {
        let e = {
          velocity: 0,
          stiffness: 100,
          damping: 10,
          mass: 1,
          isResolvedFromDuration: !1,
          ...t,
        };
        if (!f(t, m) && f(t, p))
          if (((e.velocity = 0), t.visualDuration)) {
            let i = (2 * Math.PI) / (1.2 * t.visualDuration),
              n = i * i,
              s = 2 * (0, r.q)(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(n);
            e = { ...e, mass: 1, stiffness: n, damping: s };
          } else {
            let i = (function ({
              duration: t = 800,
              bounce: e = 0.3,
              velocity: i = 0,
              mass: o = 1,
            }) {
              let a, l;
              (0, n.$)(
                t <= (0, s.f)(10),
                "Spring duration must be 10 seconds or less",
                "spring-duration-limit",
              );
              let h = 1 - e;
              ((h = (0, r.q)(0.05, 1, h)),
                (t = (0, r.q)(0.01, 10, (0, s.X)(t))),
                h < 1
                  ? ((a = (e) => {
                      let n = e * h,
                        s = n * t;
                      return 0.001 - ((n - i) / c(e, h)) * Math.exp(-s);
                    }),
                    (l = (e) => {
                      let n = e * h * t,
                        s = Math.pow(h, 2) * Math.pow(e, 2) * t,
                        r = Math.exp(-n),
                        o = c(Math.pow(e, 2), h);
                      return ((n * i + i - s) * r * (-a(e) + 0.001 > 0 ? -1 : 1)) / o;
                    }))
                  : ((a = (e) => -0.001 + Math.exp(-e * t) * ((e - i) * t + 1)),
                    (l = (e) => t * t * (i - e) * Math.exp(-e * t))));
              let u = (function (t, e, i) {
                let n = i;
                for (let i = 1; i < 12; i++) n -= t(n) / e(n);
                return n;
              })(a, l, 5 / t);
              if (((t = (0, s.f)(t)), isNaN(u)))
                return { stiffness: 100, damping: 10, duration: t };
              {
                let e = Math.pow(u, 2) * o;
                return { stiffness: e, damping: 2 * h * Math.sqrt(o * e), duration: t };
              }
            })({ ...t, velocity: 0 });
            (e = { ...e, ...i, mass: 1 }).isResolvedFromDuration = !0;
          }
        return e;
      })({ ...S, velocity: -(0, s.X)(S.velocity || 0) }),
      j = R || 0,
      B = M / (2 * Math.sqrt(k * C)),
      F = E - A,
      O = (0, s.X)(Math.sqrt(k / C)),
      I = 5 > Math.abs(F);
    if ((b || (b = I ? l : h), P || (P = I ? u : d), B < 1))
      ((g = c(O, B)),
        (x = (j + B * O * F) / g),
        (i = (t) => E - Math.exp(-B * O * t) * (x * Math.sin(g * t) + F * Math.cos(g * t))),
        (w = B * O * x + F * g),
        (T = B * O * F - x * g),
        (v = (t) => Math.exp(-B * O * t) * (w * Math.sin(g * t) + T * Math.cos(g * t))));
    else if (1 === B) {
      i = (t) => E - Math.exp(-O * t) * (F + (j + O * F) * t);
      let t = j + O * F;
      v = (e) => Math.exp(-O * e) * (O * t * e - j);
    } else {
      let t = O * Math.sqrt(B * B - 1);
      i = (e) => {
        let i = Math.exp(-B * O * e),
          n = Math.min(t * e, 300);
        return E - (i * ((j + B * O * F) * Math.sinh(n) + t * F * Math.cosh(n))) / t;
      };
      let e = (j + B * O * F) / t,
        n = B * O * e - F * t,
        s = B * O * F - e * t;
      v = (e) => {
        let i = Math.exp(-B * O * e),
          r = Math.min(t * e, 300);
        return i * (n * Math.sinh(r) + s * Math.cosh(r));
      };
    }
    let W = {
      calculatedDuration: (L && D) || null,
      velocity: (t) => (0, s.f)(v(t)),
      next: (t) => {
        if (!L && B < 1) {
          let e = Math.exp(-B * O * t),
            i = Math.sin(g * t),
            n = Math.cos(g * t),
            r = E - e * (x * i + F * n);
          return (
            (V.done = Math.abs((0, s.f)(e * (w * i + T * n))) <= b && Math.abs(E - r) <= P),
            (V.value = V.done ? E : r),
            V
          );
        }
        let e = i(t);
        return (
          L ? (V.done = t >= D) : (V.done = Math.abs((0, s.f)(v(t))) <= b && Math.abs(E - e) <= P),
          (V.value = V.done ? E : e),
          V
        );
      },
      toString: () => {
        let t = Math.min((0, a.t)(W), a.Y),
          e = (0, o.K)((e) => W.next(t * e).value, t, 30);
        return t + "ms " + e;
      },
      toTransition: () => {},
    };
    return W;
  }
  y.applyToOptions = (t) => {
    let e = (function (t, e = 100, i) {
      let n = i({ ...t, keyframes: [0, e] }),
        r = Math.min((0, a.t)(n), a.Y);
      return { type: "keyframes", ease: (t) => n.next(r * t).value / e, duration: (0, s.X)(r) };
    })(t, 100, y);
    return ((t.ease = e.ease), (t.duration = (0, s.f)(e.duration)), (t.type = "keyframes"), t);
  };
};
export default factory;
