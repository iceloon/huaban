// Webpack 69938
const factory = (e, t, n) => {
  n.d(t, { o: () => d });
  var r = n(25803),
    i = n(12115),
    o = n(55218),
    a = n(39034);
  function s(e) {
    if (!i.isValidElement(e)) return null;
    let t = e.props;
    return ((0, a._)(19) ? t?.ref : e.ref) ?? null;
  }
  var u = n(51909),
    l = n(8994),
    c = n(40253);
  function d(e, t, n = {}) {
    let a = t.render;
    !1 !== n.enabled &&
      (a = (function (e) {
        if (e?.$$typeof !== f) return e;
        let t = i.Children.toArray(e)[0];
        return i.isValidElement(t) ? t : e;
      })(a));
    let p = (function (e, t, n) {
      var r;
      let { className: i, style: a } = e,
        { state: d = l.t0, ref: f, props: p, stateAttributesMapping: h, enabled: m = !0 } = t,
        v = m ? ("function" == typeof i ? i(d) : i) : void 0,
        g = m ? ("function" == typeof a ? a(d) : a) : void 0,
        y = m
          ? (function (e, t) {
              let n = {};
              for (let r in e) {
                let i = e[r];
                if (t?.hasOwnProperty(r)) {
                  let e = t[r](i);
                  null != e && Object.assign(n, e);
                  continue;
                }
                !0 === i
                  ? (n[`data-${r.toLowerCase()}`] = "")
                  : i && (n[`data-${r.toLowerCase()}`] = i.toString());
              }
              return n;
            })(d, h)
          : l.t0,
        _ = m && p ? (Array.isArray((r = p)) ? (0, c.lZ)(r) : (0, c.v6)(void 0, r)) : void 0,
        b = m ? ((0, u.r)(y, _) ?? {}) : l.t0;
      return ("u" > typeof document &&
        (m
          ? Array.isArray(f)
            ? (b.ref = (0, o.U)([b.ref, s(n), ...f]))
            : (b.ref = (0, o.a)(b.ref, s(n), f))
          : (0, o.a)(null, null)),
      m)
        ? (void 0 !== v && (b.className = (0, c.VN)(b.className, v)),
          void 0 !== g && (b.style = (0, u.r)(b.style, g)),
          b)
        : l.t0;
    })(t, n, a);
    return !1 === n.enabled
      ? null
      : (function (e, t, n, o) {
          if (t) {
            if ("function" == typeof t) return t(n, o);
            let e = (0, c.v6)(n, t.props);
            return ((e.ref = n.ref), i.cloneElement(t, e));
          }
          if (e && "string" == typeof e) {
            var a, s;
            return (
              (a = e),
              (s = n),
              "button" === a
                ? (0, i.createElement)("button", { type: "button", ...s, key: s.key })
                : "img" === a
                  ? (0, i.createElement)("img", { alt: "", ...s, key: s.key })
                  : i.createElement(a, s)
            );
          }
          throw Error((0, r.A)(8));
        })(e, a, p, n.state ?? l.t0);
  }
  let f = Symbol.for("react.lazy");
};
export default factory;
