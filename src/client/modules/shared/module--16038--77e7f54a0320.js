// Webpack 16038
const factory = (e, t, n) => {
  "use strict";
  n.d(t, {
    $h: () => a,
    CM: () => u,
    MM: () => l,
    YY: () => o,
    gh: () => h,
    hP: () => s,
    jL: () => c,
    oO: () => d,
    wo: () => i,
  });
  var r = n(11421);
  function i(e) {
    ("cancelable" in e && !e.cancelable) ||
      (e.preventDefault(),
      r.bG.logPreventDefaults.get() && console.warn("preventDefault called on event:", e));
  }
  function o(e, t) {
    if ((e.setPointerCapture(t.pointerId), r.bG.logPointerCaptures.get())) {
      let n = r.YO.get();
      (n.set(e, (n.get(e) ?? 0) + 1), console.warn("setPointerCapture called on element:", e, t));
    }
  }
  function s(e, t) {
    if (
      e.hasPointerCapture(t.pointerId) &&
      (e.releasePointerCapture(t.pointerId), r.bG.logPointerCaptures.get())
    ) {
      let n = r.YO.get();
      (1 === n.get(e)
        ? n.delete(e)
        : n.has(e)
          ? n.set(e, n.get(e) - 1)
          : console.warn("Release without capture"),
        console.warn("releasePointerCapture called on element:", e, t));
    }
  }
  function a(e, t, n) {
    e && e.style.setProperty(t, String(n));
  }
  function l(e, t) {
    if (
      t.isConnected &&
      e.isConnected &&
      "function" == typeof e.moveBefore &&
      t.ownerDocument === e.ownerDocument
    )
      try {
        e.moveBefore(t, null);
        return;
      } catch {}
    e.appendChild(t);
  }
  function d(e, t = !0) {
    if (!e) return !1;
    let n = e.tagName.toLowerCase();
    return (
      e.isContentEditable ||
      "input" === n ||
      "textarea" === n ||
      (t && "select" === n) ||
      (t && "button" === n) ||
      e.classList.contains("tlui-slider__thumb")
    );
  }
  function c() {
    return "u" > typeof document ? document : globalThis.document;
  }
  function u() {
    return "u" > typeof window ? window : globalThis;
  }
  function h(e = !0, t) {
    return d((t ?? c()).activeElement, e);
  }
};
export default factory;
