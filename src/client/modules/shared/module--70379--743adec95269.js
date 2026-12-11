// Webpack 70379
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { mK: () => s });
  var r = Object.defineProperty,
    i = (e, t) => r(e, "name", { value: t, configurable: !0 }),
    o = !!("u" > typeof window && window.document && window.document.createElement);
  function s(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
    return i(function (r) {
      if ((e?.(r), !1 === n || !r || !r.defaultPrevented)) return t?.(r);
    }, "handleEvent");
  }
  function a(e) {
    if (!o) throw Error("Cannot access document outside of the DOM");
    return e?.ownerDocument ?? document;
  }
  function l(e) {
    return "IFRAME" === e.tagName;
  }
  (i(s, "composeEventHandlers"),
    i(function (e) {
      if (!o) throw Error("Cannot access window outside of the DOM");
      return e?.ownerDocument?.defaultView ?? window;
    }, "getOwnerWindow"),
    i(a, "getOwnerDocument"),
    i(function e(t, n = !1) {
      let { activeElement: r } = a(t);
      if (!r?.nodeName) return null;
      if (l(r) && r.contentDocument) return e(r.contentDocument.body, n);
      if (n) {
        let e = r.getAttribute("aria-activedescendant");
        if (e) {
          let t = a(r).getElementById(e);
          if (t) return t;
        }
      }
      return r;
    }, "getActiveElement"),
    i(l, "isFrame"));
};
export default factory;
