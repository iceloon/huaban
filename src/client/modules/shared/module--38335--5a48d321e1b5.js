// Webpack 38335
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { r: () => r });
  class r {
    constructor(e) {
      this.editor = e;
    }
    editor;
    disposables = new Set();
    register(e) {
      return (this.disposables.add(e), e);
    }
    unregister(e) {
      this.disposables.delete(e) && e();
    }
    addEditorEvent(e, t) {
      return (this.editor.on(e, t), this.register(() => this.editor.off(e, t)));
    }
    dispose() {
      (this.disposables.forEach((e) => e()), this.disposables.clear());
    }
  }
};
export default factory;
