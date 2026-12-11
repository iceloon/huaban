// Webpack 48077
const factory = (e, t, n) => {
  "use strict";
  function r(e) {
    if (e.shadowRoot) return e.shadowRoot.childNodes;
    if (
      (function (e) {
        var t;
        return (
          "getRootNode" in e &&
          (t = e.getRootNode()) instanceof l(t).ShadowRoot &&
          e instanceof l(e).HTMLSlotElement
        );
      })(e)
    ) {
      let t = e.assignedNodes();
      if (t?.length) return t;
    }
    return e.childNodes;
  }
  function* i(e) {
    for (let t of r(e)) d(t) && (yield t);
  }
  function o(e) {
    if (!e) return globalThis;
    let t = a(e) ? e : e.ownerDocument;
    return t?.defaultView ?? globalThis;
  }
  function s(e) {
    return e ? (a(e) ? e : (e.ownerDocument ?? globalThis.document)) : globalThis.document;
  }
  function a(e) {
    return e.nodeType === Node.DOCUMENT_NODE;
  }
  function l(e) {
    return e.ownerDocument?.defaultView ?? globalThis;
  }
  function d(e) {
    return e instanceof l(e).Element;
  }
  function c(e) {
    return e.style;
  }
  function u(e, t) {
    return l(e).getComputedStyle(e, t);
  }
  n.d(t, {
    $3: () => i,
    EV: () => c,
    L9: () => u,
    TW: () => s,
    XH: () => r,
    mD: () => o,
    vq: () => d,
  });
};
export default factory;
