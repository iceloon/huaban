// Webpack 40002
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { D: () => l });
  var r = n(24167),
    i = n(38335);
  n(41463);
  var o = Object.defineProperty,
    s = Object.getOwnPropertyDescriptor;
  let a = r.Uo;
  class l extends i.r {
    constructor(e) {
      (super(e), this.start());
    }
    cancelRaf;
    isPaused = !0;
    now = 0;
    start() {
      ((this.isPaused = !1),
        this.cancelRaf?.(),
        (this.cancelRaf = a(this.tick)),
        (this.now = Date.now()));
    }
    tick() {
      if (this.isPaused) return;
      let e = Date.now(),
        t = e - this.now;
      this.now = e;
      try {
        (this.editor.emit("frame", t), this.editor.emit("tick", t));
      } finally {
        this.cancelRaf = a(this.tick);
      }
    }
    dispose() {
      ((this.isPaused = !0), this.cancelRaf?.(), super.dispose());
    }
  }
  ((e, t, n) => {
    for (var r, i = s(t, n), a = e.length - 1; a >= 0; a--) (r = e[a]) && (i = r(t, n, i) || i);
    return i && o(t, n, i);
  })([r.oI], l.prototype, "tick");
};
export default factory;
