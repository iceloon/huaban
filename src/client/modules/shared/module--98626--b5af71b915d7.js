// Webpack 98626
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { w: () => s });
  var r = n(15727),
    i = n(58347),
    o = n(46195);
  class s {
    constructor(e) {
      this.editor = e;
    }
    editor;
    _isEdgeScrolling = !1;
    _edgeScrollDuration = -1;
    getIsEdgeScrolling() {
      return this._isEdgeScrolling;
    }
    updateEdgeScrolling(e) {
      let { editor: t } = this;
      if (t.getCameraOptions().isLocked) return;
      let n = this.getEdgeScroll();
      if (0 === n.x && 0 === n.y)
        this._isEdgeScrolling && ((this._isEdgeScrolling = !1), (this._edgeScrollDuration = 0));
      else if (
        (this._isEdgeScrolling || ((this._isEdgeScrolling = !0), (this._edgeScrollDuration = 0)),
        (this._edgeScrollDuration += e),
        this._edgeScrollDuration > t.options.edgeScrollDelay)
      ) {
        let r =
          t.options.edgeScrollEaseDuration > 0
            ? i.Z.easeInCubic(
                Math.min(
                  1,
                  this._edgeScrollDuration /
                    (t.options.edgeScrollDelay + t.options.edgeScrollEaseDuration),
                ),
              )
            : 1;
        this.moveCameraWhenCloseToEdge({ x: n.x * r, y: n.y * r }, e);
      }
    }
    getEdgeProximityFactors(e, t, n, r, i) {
      let { editor: o } = this,
        s = o.options.edgeScrollDistance,
        a = n ? o.options.coarsePointerWidth : 0,
        l = e - a,
        d = e + a,
        c = r ? 0 : s,
        u = i ? t : t - s;
      return l < c ? Math.min(1, (c - l) / s) : d > u ? -Math.min(1, (d - u) / s) : 0;
    }
    getEdgeScroll() {
      let { editor: e } = this,
        { x: t, y: n } = e.inputs.getCurrentScreenPoint(),
        r = e.getViewportScreenBounds(),
        {
          isCoarsePointer: i,
          insets: [o, s, a, l],
        } = e.getInstanceState();
      return {
        x: this.getEdgeProximityFactors(t, r.w, i, l, s),
        y: this.getEdgeProximityFactors(n, r.h, i, o, a),
      };
    }
    moveCameraWhenCloseToEdge(e, t) {
      if (0 === e.x && 0 === e.y) return;
      let { editor: n } = this,
        i = n.getViewportScreenBounds(),
        s = i.w < 1e3 ? 0.612 : 1,
        a = i.h < 1e3 ? 0.612 : 1,
        l = n.getZoomLevel(),
        d = n.user.getEdgeScrollSpeed() * n.options.edgeScrollSpeed * (t / r.IR),
        c = (d * e.x * s) / l,
        u = (d * e.y * a) / l,
        { x: h, y: p, z: f } = n.getCamera();
      n.setCamera(new o.l(h + c, p + u, f));
    }
  }
};
export default factory;
