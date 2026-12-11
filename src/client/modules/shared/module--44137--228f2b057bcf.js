// Webpack 44137
const factory = (e, t, r) => {
  r.d(t, { B: () => o });
  var n = r(6791);
  function o(e, t, { detail: r = 0 } = {}) {
    e.dispatchEvent(
      new ((0, n.zk)(e).PointerEvent)("click", {
        bubbles: !0,
        cancelable: !0,
        composed: !0,
        detail: r,
        shiftKey: t.shiftKey,
        ctrlKey: t.ctrlKey,
        altKey: t.altKey,
        metaKey: t.metaKey,
      }),
    );
  }
};
export default factory;
