// Webpack 24927
const factory = (e, t, r) => {
  "use strict";
  function n(e) {
    return "__proto__" === e;
  }
  r.d(t, {
    J: () =>
      function e(t, r, l) {
        if (null == t) return l;
        switch (typeof r) {
          case "string": {
            if (n(r)) return l;
            let a = t[r];
            if (void 0 === a)
              if ((0, i.A)(r) && !Object.hasOwn(t, r)) return e(t, (0, o.b)(r), l);
              else return l;
            return a;
          }
          case "number":
          case "symbol": {
            "number" == typeof r && (r = (0, a.f)(r));
            let e = t[r];
            if (void 0 === e) return l;
            return e;
          }
          default: {
            if (Array.isArray(r)) {
              var u = t,
                c = r,
                s = l;
              if (0 === c.length) return s;
              let e = u;
              for (let t = 0; t < c.length; t++) {
                if (null == e || n(c[t])) return s;
                e = e[c[t]];
              }
              return void 0 === e ? s : e;
            }
            if (n((r = Object.is(r?.valueOf(), -0) ? "-0" : String(r)))) return l;
            let e = t[r];
            if (void 0 === e) return l;
            return e;
          }
        }
      },
  });
  var i = r(2734),
    a = r(62381),
    o = r(52227);
};
export default factory;
