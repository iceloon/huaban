// Webpack 6791
const factory = (e, t, n) => {
  let r;
  function i() {
    return "u" > typeof window;
  }
  function o(e) {
    return u(e) ? (e.nodeName || "").toLowerCase() : "#document";
  }
  function a(e) {
    var t;
    return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) || window;
  }
  function s(e) {
    var t;
    return null == (t = (u(e) ? e.ownerDocument : e.document) || window.document)
      ? void 0
      : t.documentElement;
  }
  function u(e) {
    return !!i() && (e instanceof Node || e instanceof a(e).Node);
  }
  function l(e) {
    return !!i() && (e instanceof Element || e instanceof a(e).Element);
  }
  function c(e) {
    return !!i() && (e instanceof HTMLElement || e instanceof a(e).HTMLElement);
  }
  function d(e) {
    return (
      !(!i() || "u" < typeof ShadowRoot) &&
      (e instanceof ShadowRoot || e instanceof a(e).ShadowRoot)
    );
  }
  function f(e) {
    let { overflow: t, overflowX: n, overflowY: r, display: i } = w(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && "inline" !== i && "contents" !== i;
  }
  function p(e) {
    return /^(table|td|th)$/.test(o(e));
  }
  function h(e) {
    try {
      if (e.matches(":popover-open")) return !0;
    } catch (e) {}
    try {
      return e.matches(":modal");
    } catch (e) {
      return !1;
    }
  }
  n.d(t, {
    $4: () => x,
    CP: () => k,
    L9: () => w,
    Ll: () => u,
    Lv: () => p,
    Ng: () => d,
    Tc: () => b,
    Tf: () => h,
    ZU: () => f,
    _m: () => $,
    ep: () => s,
    eu: () => z,
    gJ: () => _,
    mq: () => o,
    sQ: () => y,
    sb: () => c,
    v9: () =>
      function e(t, n, r) {
        var i;
        (void 0 === n && (n = []), void 0 === r && (r = !0));
        let o = (function e(t) {
            let n = x(t);
            return z(n) ? (t.ownerDocument || t).body : c(n) && f(n) ? n : e(n);
          })(t),
          s = o === (null == (i = t.ownerDocument) ? void 0 : i.body),
          u = a(o);
        if (!s) return n.concat(o, e(o, [], r));
        {
          let t = $(u);
          return n.concat(u, u.visualViewport || [], f(o) ? o : [], t && r ? e(t) : []);
        }
      },
    vq: () => l,
    zk: () => a,
  });
  let m = /transform|translate|scale|rotate|perspective|filter/,
    v = /paint|layout|strict|content/,
    g = (e) => !!e && "none" !== e;
  function y(e) {
    let t = l(e) ? w(e) : e;
    return (
      g(t.transform) ||
      g(t.translate) ||
      g(t.scale) ||
      g(t.rotate) ||
      g(t.perspective) ||
      (!b() && (g(t.backdropFilter) || g(t.filter))) ||
      m.test(t.willChange || "") ||
      v.test(t.contain || "")
    );
  }
  function _(e) {
    let t = x(e);
    for (; c(t) && !z(t); ) {
      if (y(t)) return t;
      if (h(t)) break;
      t = x(t);
    }
    return null;
  }
  function b() {
    return (
      null == r &&
        (r = "u" > typeof CSS && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")),
      r
    );
  }
  function z(e) {
    return /^(html|body|#document)$/.test(o(e));
  }
  function w(e) {
    return a(e).getComputedStyle(e);
  }
  function k(e) {
    return l(e)
      ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
      : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
  }
  function x(e) {
    if ("html" === o(e)) return e;
    let t = e.assignedSlot || e.parentNode || (d(e) && e.host) || s(e);
    return d(t) ? t.host : t;
  }
  function $(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
  }
};
export default factory;
