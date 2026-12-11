// Webpack 22784
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { L: () => l });
  var s = r(67886),
    i = r(97405),
    n = r(7016),
    o = r(1772);
  let a = Object.freeze({});
  function l(e) {
    let t,
      r,
      a,
      l,
      u = (0, n.c)(3),
      { getItemState: d, children: h } = e,
      p =
        ((r = (0, s.v)()),
        (l = (a = (0, o.li)(!1)).current ? null : d(r)),
        (0, i.k)(() => (a.current ? d(r) : l)),
        () => ((a.current = !0), d(r)));
    return (
      u[0] !== h || u[1] !== p ? ((t = h(p)), (u[0] = h), (u[1] = p), (u[2] = t)) : (t = u[2]),
      c(t)
    );
  }
  let c = (e) => {
    let t = "object" == typeof e && null != e && "type" in e ? e : null,
      r = t?.type,
      s = t?.key;
    return (
      (0, o.Kr)(
        () => t,
        [
          r,
          s,
          "object" == typeof t?.props && null != t.props && 0 === Object.entries(t.props).length
            ? a
            : t?.props,
        ],
      ) ?? e
    );
  };
};
export default factory;
