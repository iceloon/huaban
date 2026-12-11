// Webpack 83323
const factory = (e, t, n) => {
  n.d(t, {
    $u: () => f,
    F2: () => c,
    H5: () => d,
    Hi: () => s,
    WZ: () => p,
    em: () => g,
    nd: () => h,
    tZ: () => a,
  });
  var r = n(6791),
    i = n(48232),
    o = n(93093),
    l = n(3940),
    u = n(39196);
  function s(e, t) {
    if (!(0, r.vq)(e)) return !1;
    if (t.hasElement(e)) return !e.hasAttribute(u.d);
    for (let [, n] of t.entries()) if ((0, o.gR)(n, e)) return !n.hasAttribute(u.d);
    return !1;
  }
  function c(e, t) {
    return (
      null != t &&
      ("composedPath" in e
        ? e.composedPath().includes(t)
        : null != e.target && t.contains(e.target))
    );
  }
  function a(e) {
    return e.matches("html,body");
  }
  function f(e) {
    return (0, r.sb)(e) && e.matches(l.BT);
  }
  function d(e) {
    return (
      e?.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${l.BT}`) !=
      null
    );
  }
  function p(e) {
    return !!e && "combobox" === e.getAttribute("role") && f(e);
  }
  function g(e) {
    if (!e || i.I) return !0;
    try {
      return e.matches(":focus-visible");
    } catch (e) {
      return !0;
    }
  }
  function h(e) {
    return e ? (e.hasAttribute(l.Ed) ? e : e.querySelector(`[${l.Ed}]`) || e) : null;
  }
};
export default factory;
