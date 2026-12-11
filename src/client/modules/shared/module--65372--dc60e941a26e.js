// Webpack 65372
const factory = (e, t, r) => {
  "use strict";
  r.d(t, {
    A3: () => O,
    RT: () => x,
    SG: () => w,
    W7: () => p,
    WX: () => m,
    fz: () => g,
    kz: () => b,
    rY: () => y,
    sk: () => d,
    yi: () => v,
  });
  var n = r(12115),
    i = r(10365),
    a = r(22377),
    o = r(21877),
    l = r(30451),
    u = r(64105),
    c = r(41106),
    s = r(21742),
    f = r(99498),
    d = () => {
      var e,
        t = (0, u.r)(),
        r = (0, i.G)(o.Ds),
        n = (0, i.G)(c.U),
        a = null == (e = (0, i.G)(c.C)) ? void 0 : e.padding;
      return t && n && a
        ? {
            width: n.width - a.left - a.right,
            height: n.height - a.top - a.bottom,
            x: a.left,
            y: a.top,
          }
        : r;
    },
    h = { top: 0, bottom: 0, left: 0, right: 0, width: 0, height: 0, brushBottom: 0 },
    p = () => {
      var e;
      return null != (e = (0, i.G)(o.HZ)) ? e : h;
    },
    v = () => (0, i.G)(l.Lp),
    y = () => (0, i.G)(l.A$),
    g = (e) => e.layout.layoutType,
    m = () => (0, i.G)(g),
    b = () => {
      var e = m();
      if ("horizontal" === e || "vertical" === e) return e;
    },
    x = (e) => {
      var t = e.layout.layoutType;
      if ("centric" === t || "radial" === t) return t;
    },
    w = () => void 0 !== m(),
    O = (e) => {
      var t = (0, i.j)(),
        r = (0, u.r)(),
        o = e.width,
        l = e.height,
        c = (0, s.w)(),
        d = o,
        h = l;
      return (
        c && ((d = c.width > 0 ? c.width : o), (h = c.height > 0 ? c.height : l)),
        (0, n.useEffect)(() => {
          !r && (0, f.F)(d) && (0, f.F)(h) && t((0, a.gX)({ width: d, height: h }));
        }, [t, r, d, h]),
        null
      );
    };
};
export default factory;
