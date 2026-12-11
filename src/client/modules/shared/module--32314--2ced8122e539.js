// Webpack 32314
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { s: () => l });
  var r = n(24167),
    i = n(46195),
    o = Object.defineProperty,
    s = Object.getOwnPropertyDescriptor,
    a = (e, t, n, r) => {
      for (var i, a = r > 1 ? void 0 : r ? s(t, n) : t, l = e.length - 1; l >= 0; l--)
        (i = e[l]) && (a = (r ? i(t, n, a) : i(a)) || a);
      return (r && a && o(t, n, a), a);
    };
  class l {
    constructor(e) {
      this.editor = e;
    }
    editor;
    _clickId = "";
    _clickTimeout;
    _clickScreenPoint;
    _previousScreenPoint;
    _isPressingWhilePending = !1;
    _getClickTimeout(e, t = (0, r.NF)()) {
      ((this._clickId = t),
        this.editor.timers.clearTimeout(this._clickTimeout),
        (this._clickTimeout = this.editor.timers.setTimeout(
          () => {
            this._clickState === e &&
              this._clickId === t &&
              ("pendingOverflow" === this._clickState &&
                this.editor.dispatch({
                  ...this.lastPointerInfo,
                  type: "click",
                  name: "double_click",
                  phase: this._isPressingWhilePending ? "settle-down" : "settle-up",
                }),
              (this._clickState = "idle"));
          },
          "idle" === e || "pendingDouble" === e
            ? this.editor.options.doubleClickDurationMs
            : this.editor.options.multiClickDurationMs,
        )));
    }
    _clickState = "idle";
    get clickState() {
      return this._clickState;
    }
    lastPointerInfo = {};
    handlePointerEvent(e) {
      switch (e.name) {
        case "pointer_down":
          if (!this._clickState) break;
          switch (
            ((this._clickScreenPoint = i.l.From(e.point)),
            (this._isPressingWhilePending = !0),
            this._previousScreenPoint &&
              i.l.Dist2(this._previousScreenPoint, this._clickScreenPoint) > 1600 &&
              (this._clickState = "idle"),
            (this._previousScreenPoint = this._clickScreenPoint),
            (this.lastPointerInfo = e),
            this._clickState)
          ) {
            case "pendingDouble":
              return (
                (this._clickState = "pendingOverflow"),
                this._getClickTimeout(this._clickState),
                { ...e, type: "click", name: "double_click", phase: "down" }
              );
            case "idle":
              this._clickState = "pendingDouble";
              break;
            case "pendingOverflow":
              this._clickState = "overflow";
          }
          this._getClickTimeout(this._clickState);
          break;
        case "pointer_up":
          if (!this._clickState) break;
          if (
            ((this._clickScreenPoint = i.l.From(e.point)),
            (this._isPressingWhilePending = !1),
            "pendingOverflow" === this._clickState)
          )
            return { ...this.lastPointerInfo, type: "click", name: "double_click", phase: "up" };
          break;
        case "pointer_move":
          "idle" !== this._clickState &&
            this._clickScreenPoint &&
            i.l.Dist2(this._clickScreenPoint, e.point) >
              (this.editor.getInstanceState().isCoarsePointer
                ? this.editor.options.coarseDragDistanceSquared
                : this.editor.options.dragDistanceSquared) &&
            this.cancelDoubleClickTimeout();
      }
      return e;
    }
    cancelDoubleClickTimeout() {
      (this.editor.timers.clearTimeout(this._clickTimeout),
        (this._clickTimeout = void 0),
        (this._clickState = "idle"),
        (this._isPressingWhilePending = !1));
    }
  }
  (a([r.oI], l.prototype, "_getClickTimeout", 1),
    a([r.oI], l.prototype, "cancelDoubleClickTimeout", 1));
};
export default factory;
