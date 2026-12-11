// Webpack 49402
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { c: () => l });
  var r = n(24167),
    i = n(38335),
    o = Object.defineProperty,
    s = Object.getOwnPropertyDescriptor,
    a = (e, t, n, r) => {
      for (var i, a = r > 1 ? void 0 : r ? s(t, n) : t, l = e.length - 1; l >= 0; l--)
        (i = e[l]) && (a = (r ? i(t, n, a) : i(a)) || a);
      return (r && a && o(t, n, a), a);
    };
  class l extends i.r {
    constructor(e, t) {
      super(e);
      let n = e.sideEffects.registerAfterChangeHandler("instance", (e, t) => {
        e.isFocused !== t.isFocused && this.updateContainerClass();
      });
      (this.register(() => n?.()),
        t !== e.getInstanceState().isFocused && e.updateInstanceState({ isFocused: !!t }),
        this.updateContainerClass());
      let r = e.getContainerDocument().body;
      (r.addEventListener("keydown", this.handleKeyDown),
        r.addEventListener("mousedown", this.handleMouseDown),
        this.register(() => {
          (r.removeEventListener("keydown", this.handleKeyDown),
            r.removeEventListener("mousedown", this.handleMouseDown));
        }));
    }
    updateContainerClass() {
      let e = this.editor.getContainer();
      (this.editor.getInstanceState().isFocused
        ? e.classList.add("tl-container__focused")
        : e.classList.remove("tl-container__focused"),
        e.classList.add("tl-container__no-focus-ring"));
    }
    handleKeyDown(e) {
      let t = this.editor.getContainer(),
        n = t.ownerDocument.activeElement;
      (this.editor.getEditingShapeId() && !n?.closest(".tlui-contextual-toolbar")) ||
        ((n !== t || !(this.editor.getSelectedShapeIds().length > 0)) &&
          ["Tab", "ArrowUp", "ArrowDown"].includes(e.key) &&
          t.classList.remove("tl-container__no-focus-ring"));
    }
    handleMouseDown() {
      this.editor.getContainer().classList.add("tl-container__no-focus-ring");
    }
    focus() {
      this.editor.getContainer().focus();
    }
    blur({ blurContainer: e = !0 } = {}) {
      (this.editor.complete(), e && this.editor.getContainer().blur());
    }
  }
  (a([r.oI], l.prototype, "handleKeyDown", 1), a([r.oI], l.prototype, "handleMouseDown", 1));
};
export default factory;
