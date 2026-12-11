// Webpack 19211
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { z: () => f });
  var s = r(51469),
    i = r(14405),
    n = r(27933);
  function o(e) {
    return "number" == typeof e ? e : parseFloat(e);
  }
  var a = r(12115),
    l = r(24866),
    c = r(28245),
    u = r(21649),
    d = r(28819),
    h = r(65239);
  function p(e, t) {
    let r = (0, c.d)(t()),
      s = () => r.set(t());
    return (
      s(),
      (0, h.E)(() => {
        let t = () => n.Gt.preRender(s, !1, !0),
          r = e.map((e) => e.on("change", t));
        return () => {
          (r.forEach((e) => e()), (0, n.WG)(s));
        };
      }),
      r
    );
  }
  var g = r(6900);
  function m(e, t) {
    let r = (0, d.M)(() => []);
    return p(e, () => {
      r.length = 0;
      let s = e.length;
      for (let t = 0; t < s; t++) r[t] = e[t].get();
      return t(r);
    });
  }
  function f(e, t = {}) {
    return (function (e, t = {}) {
      let { isStatic: r } = (0, a.useContext)(l.Q),
        h = () => ((0, s.S)(e) ? e.get() : e);
      if (r)
        return (function e(t, r, s, i) {
          if ("function" == typeof t) {
            let e;
            return ((g.bt.current = []), t(), (e = p(g.bt.current, t)), (g.bt.current = void 0), e);
          }
          if (void 0 !== s && !Array.isArray(s) && "function" != typeof r) {
            var n = t,
              o = r,
              a = s,
              l = i;
            let c = (0, d.M)(() => Object.keys(a)),
              u = (0, d.M)(() => ({}));
            for (let t of c) u[t] = e(n, o, a[t], l);
            return u;
          }
          let c =
              "function" == typeof r
                ? r
                : (function (...e) {
                    let t = !Array.isArray(e[0]),
                      r = t ? 0 : -1,
                      s = e[0 + r],
                      i = e[1 + r],
                      n = e[2 + r],
                      o = e[3 + r],
                      a = (0, u.G)(i, n, o);
                    return t ? a(s) : a;
                  })(r, s, i),
            h = Array.isArray(t) ? m(t, c) : m([t], ([e]) => c(e)),
            f = Array.isArray(t) ? void 0 : t.accelerate;
          return (
            f &&
              !f.isTransformed &&
              "function" != typeof r &&
              Array.isArray(s) &&
              i?.clamp !== !1 &&
              (h.accelerate = {
                ...f,
                times: r,
                keyframes: s,
                isTransformed: !0,
                ...(i?.ease ? { ease: i.ease } : {}),
              }),
            h
          );
        })(h);
      let f = (0, c.d)(h());
      return (
        (0, a.useInsertionEffect)(
          () =>
            (function (e, t, r = {}) {
              let a,
                l = e.get(),
                c = null,
                u = l,
                d = "string" == typeof l ? l.replace(/[\d.-]/g, "") : void 0,
                h = () => {
                  (c && (c.stop(), (c = null)), (e.animation = void 0));
                },
                p = () => {
                  ((() => {
                    let t = o(e.get()),
                      s = o(u);
                    if (t === s) return h();
                    let n = c ? c.getGeneratorVelocity() : e.getVelocity();
                    (h(),
                      (c = new i.s({
                        keyframes: [t, s],
                        velocity: n,
                        type: "spring",
                        restDelta: 0.001,
                        restSpeed: 0.01,
                        ...r,
                        onUpdate: a,
                      })));
                  })(),
                    (e.animation = c ?? void 0),
                    e.events.animationStart?.notify(),
                    c?.then(() => {
                      ((e.animation = void 0), e.events.animationComplete?.notify());
                    }));
                };
              if (
                (e.attach((e, t) => {
                  ((u = e),
                    (a = (e) => {
                      var r, s;
                      return t(((r = e), (s = d) ? r + s : r));
                    }),
                    n.Gt.postRender(p));
                }, h),
                (0, s.S)(t))
              ) {
                let s = !0 === r.skipInitialAnimation,
                  i = t.on("change", (t) => {
                    var r, i, n, o;
                    s
                      ? ((s = !1), e.jump(((r = t), (i = d) ? r + i : r), !1))
                      : e.set(((n = t), (o = d) ? n + o : n));
                  }),
                  n = e.on("destroy", i);
                return () => {
                  (i(), n());
                };
              }
              return h;
            })(f, e, t),
          [f, JSON.stringify(t)],
        ),
        f
      );
    })(e, { type: "spring", ...t });
  }
};
export default factory;
