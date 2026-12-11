// Webpack 17947
const factory = (e, t, n) => {
  n.d(t, { Ev: () => a, Go: () => c, O_: () => l, Pg: () => s, YF: () => u, jo: () => o });
  var r = n(97827),
    i = n(48232);
  function o(e) {
    (e.preventDefault(), e.stopPropagation());
  }
  function l(e) {
    return "nativeEvent" in e;
  }
  function u(e) {
    return (
      ("" === e.pointerType && !!e.isTrusted) ||
      (r.yA && e.pointerType
        ? "click" === e.type && 1 === e.buttons
        : 0 === e.detail && !e.pointerType)
    );
  }
  function s(e) {
    return (
      !i.I &&
      ((!r.yA && 0 === e.width && 0 === e.height) ||
        (r.yA &&
          1 === e.width &&
          1 === e.height &&
          0 === e.pressure &&
          0 === e.detail &&
          "mouse" === e.pointerType) ||
        (e.width < 1 &&
          e.height < 1 &&
          0 === e.pressure &&
          0 === e.detail &&
          "touch" === e.pointerType))
    );
  }
  function c(e, t) {
    let n = ["mouse", "pen"];
    return (t || n.push("", void 0), n.includes(e));
  }
  function a(e) {
    let t = e.type;
    return "click" === t || "mousedown" === t || "keydown" === t || "keyup" === t;
  }
};
export default factory;
