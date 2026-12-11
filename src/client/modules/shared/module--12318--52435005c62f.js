// Webpack 12318
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { v: () => f });
  var r = n(83102),
    i = n(54530),
    o = n(81467),
    s = n(24167),
    a = n(46195),
    l = n(50139),
    d = n(38335),
    c = Object.defineProperty,
    u = Object.getOwnPropertyDescriptor,
    h = (e, t, n, r) => {
      for (var i, o = r > 1 ? void 0 : r ? u(t, n) : t, s = e.length - 1; s >= 0; s--)
        (i = e[s]) && (o = (r ? i(t, n, o) : i(o)) || o);
      return (r && o && c(t, n, o), o);
    };
  let p = [
    "pointerdown",
    "pointermove",
    "pointerup",
    "keydown",
    "beforeinput",
    "wheel",
    "gesturestart",
    "gesturechange",
  ];
  class f extends d.r {
    constructor(e) {
      (super(e),
        this.addEditorEvent("frame", this._onFrame),
        this.register(
          (0, r.wv)("presence activity listeners", () => {
            this.editor.getIsMounted() && this._getHasCollaborators()
              ? this._attachActivityListeners()
              : this._detachActivityListeners();
          }),
        ),
        this.register(() => {
          (this._detachActivityListeners(), this._throttledActivityStamp.cancel());
        }));
    }
    _detachActivityListenersFn = null;
    _attachActivityListeners() {
      if (this._detachActivityListenersFn) return;
      let e = this.editor.getContainerWindow();
      for (let t of p) e.addEventListener(t, this.markActivity, { capture: !0 });
      this._detachActivityListenersFn = () => {
        for (let t of p) e.removeEventListener(t, this.markActivity, { capture: !0 });
      };
    }
    _detachActivityListeners() {
      (this._detachActivityListenersFn?.(), (this._detachActivityListenersFn = null));
    }
    _onFrame(e) {
      this.updatePointerVelocity(e);
    }
    _originPagePoint = (0, r.eU)("originPagePoint", new a.l());
    getOriginPagePoint() {
      return this._originPagePoint.get();
    }
    get originPagePoint() {
      return this.getOriginPagePoint();
    }
    _originScreenPoint = (0, r.eU)("originScreenPoint", new a.l());
    getOriginScreenPoint() {
      return this._originScreenPoint.get();
    }
    get originScreenPoint() {
      return this.getOriginScreenPoint();
    }
    _previousPagePoint = (0, r.eU)("previousPagePoint", new a.l());
    getPreviousPagePoint() {
      return this._previousPagePoint.get();
    }
    get previousPagePoint() {
      return this.getPreviousPagePoint();
    }
    _previousScreenPoint = (0, r.eU)("previousScreenPoint", new a.l());
    getPreviousScreenPoint() {
      return this._previousScreenPoint.get();
    }
    get previousScreenPoint() {
      return this.getPreviousScreenPoint();
    }
    _currentPagePoint = (0, r.eU)("currentPagePoint", new a.l());
    getCurrentPagePoint() {
      return this._currentPagePoint.get();
    }
    get currentPagePoint() {
      return this.getCurrentPagePoint();
    }
    _currentScreenPoint = (0, r.eU)("currentScreenPoint", new a.l());
    getCurrentScreenPoint() {
      return this._currentScreenPoint.get();
    }
    get currentScreenPoint() {
      return this.getCurrentScreenPoint();
    }
    _pointerVelocity = (0, r.eU)("pointerVelocity", new a.l());
    getPointerVelocity() {
      return this._pointerVelocity.get();
    }
    get pointerVelocity() {
      return this.getPointerVelocity();
    }
    setPointerVelocity(e) {
      this._pointerVelocity.set(e);
    }
    keys = new i.uw("keys");
    buttons = new i.uw("buttons");
    _isPen = (0, r.eU)("isPen", !1);
    getIsPen() {
      return this._isPen.get();
    }
    get isPen() {
      return this.getIsPen();
    }
    set isPen(e) {
      this.setIsPen(e);
    }
    setIsPen(e) {
      this._isPen.set(e);
    }
    _shiftKey = (0, r.eU)("shiftKey", !1);
    getShiftKey() {
      return this._shiftKey.get();
    }
    get shiftKey() {
      return this.getShiftKey();
    }
    set shiftKey(e) {
      this.setShiftKey(e);
    }
    setShiftKey(e) {
      this._shiftKey.set(e);
    }
    _metaKey = (0, r.eU)("metaKey", !1);
    getMetaKey() {
      return this._metaKey.get();
    }
    get metaKey() {
      return this.getMetaKey();
    }
    set metaKey(e) {
      this.setMetaKey(e);
    }
    setMetaKey(e) {
      this._metaKey.set(e);
    }
    _ctrlKey = (0, r.eU)("ctrlKey", !1);
    getCtrlKey() {
      return this._ctrlKey.get();
    }
    get ctrlKey() {
      return this.getCtrlKey();
    }
    set ctrlKey(e) {
      this.setCtrlKey(e);
    }
    setCtrlKey(e) {
      this._ctrlKey.set(e);
    }
    _altKey = (0, r.eU)("altKey", !1);
    getAltKey() {
      return this._altKey.get();
    }
    get altKey() {
      return this.getAltKey();
    }
    set altKey(e) {
      this.setAltKey(e);
    }
    setAltKey(e) {
      this._altKey.set(e);
    }
    getAccelKey() {
      return (0, l.g)({ metaKey: this.getMetaKey(), ctrlKey: this.getCtrlKey() });
    }
    get accelKey() {
      return this.getAccelKey();
    }
    _isDragging = (0, r.eU)("isDragging", !1);
    getIsDragging() {
      return this._isDragging.get();
    }
    get isDragging() {
      return this.getIsDragging();
    }
    set isDragging(e) {
      this.setIsDragging(e);
    }
    setIsDragging(e) {
      this._isDragging.set(e);
    }
    _isPointing = (0, r.eU)("isPointing", !1);
    getIsPointing() {
      return this._isPointing.get();
    }
    get isPointing() {
      return this.getIsPointing();
    }
    set isPointing(e) {
      this.setIsPointing(e);
    }
    setIsPointing(e) {
      this._isPointing.set(e);
    }
    _isRightPointing = (0, r.eU)("isRightPointing", !1);
    getIsRightPointing() {
      return this._isRightPointing.get();
    }
    setIsRightPointing(e) {
      this._isRightPointing.set(e);
    }
    _isPinching = (0, r.eU)("isPinching", !1);
    getIsPinching() {
      return this._isPinching.get();
    }
    get isPinching() {
      return this.getIsPinching();
    }
    set isPinching(e) {
      this.setIsPinching(e);
    }
    setIsPinching(e) {
      this._isPinching.set(e);
    }
    _isEditing = (0, r.eU)("isEditing", !1);
    getIsEditing() {
      return this._isEditing.get();
    }
    get isEditing() {
      return this.getIsEditing();
    }
    set isEditing(e) {
      this.setIsEditing(e);
    }
    setIsEditing(e) {
      this._isEditing.set(e);
    }
    _isPanning = (0, r.eU)("isPanning", !1);
    getIsPanning() {
      return this._isPanning.get();
    }
    get isPanning() {
      return this.getIsPanning();
    }
    set isPanning(e) {
      this.setIsPanning(e);
    }
    setIsPanning(e) {
      this._isPanning.set(e);
    }
    _isSpacebarPanning = (0, r.eU)("isSpacebarPanning", !1);
    getIsSpacebarPanning() {
      return this._isSpacebarPanning.get();
    }
    get isSpacebarPanning() {
      return this.getIsSpacebarPanning();
    }
    set isSpacebarPanning(e) {
      this.setIsSpacebarPanning(e);
    }
    setIsSpacebarPanning(e) {
      this._isSpacebarPanning.set(e);
    }
    _getHasCollaborators() {
      return this.editor.getCollaborators().length > 0;
    }
    _throttledActivityStamp = (0, s.nF)(
      () => {
        let e = this.editor.store.unsafeGetWithoutCapture(o.G1);
        e &&
          this.editor.run(
            () => {
              this.editor.store.put([{ ...e, lastActivityTimestamp: Date.now() }]);
            },
            { history: "ignore" },
          );
      },
      Math.max(100, Math.min(1e3, this.editor.options.collaboratorIdleTimeoutMs / 3)),
      { trailing: !1 },
    );
    markActivity() {
      this._getHasCollaborators() && this._throttledActivityStamp();
    }
    _velocityPrevPoint = new a.l();
    updatePointerVelocity(e) {
      let t = this.getCurrentScreenPoint(),
        n = this.getPointerVelocity();
      if (0 === e) return;
      let r = a.l.Sub(t, this._velocityPrevPoint);
      this._velocityPrevPoint = t.clone();
      let i = r.len(),
        o = i ? r.div(i) : new a.l(0, 0),
        s = 1 - Math.pow(0.5, e / 16),
        l = n.clone().lrp(o.mul(i / e), s);
      (0.01 > Math.abs(l.x) && (l.x = 0),
        0.01 > Math.abs(l.y) && (l.y = 0),
        n.equals(l) || this._pointerVelocity.set(l));
    }
    updateFromEvent(e) {
      let t = this._currentScreenPoint.__unsafe__getWithoutCapture(),
        n = this._currentPagePoint.__unsafe__getWithoutCapture(),
        i = this._isPinching.__unsafe__getWithoutCapture(),
        { screenBounds: s } = this.editor.store.unsafeGetWithoutCapture(o.O9),
        { x: l, y: d, z: c } = (0, r.Pm)(() => this.editor.getCamera()),
        u = e.point.x - s.x,
        h = e.point.y - s.y,
        p = e.point.z ?? 0.5;
      (this._previousScreenPoint.set(t),
        this._previousPagePoint.set(n),
        this._currentScreenPoint.set(new a.l(u, h)));
      let f = u / c - l,
        g = h / c - d;
      (isFinite(f) && isFinite(g) && this._currentPagePoint.set(new a.l(f, g, p)),
        this._isPen.set("pointer" === e.type && e.isPen),
        ("pointer_down" === e.name || i) &&
          (this._pointerVelocity.set(new a.l()),
          this._originScreenPoint.set(this._currentScreenPoint.__unsafe__getWithoutCapture()),
          this._originPagePoint.set(this._currentPagePoint.__unsafe__getWithoutCapture())),
        this._getHasCollaborators() &&
          this.editor.run(
            () => {
              let e = this._currentPagePoint.__unsafe__getWithoutCapture();
              this.editor.store.put([
                {
                  id: o.G1,
                  typeName: "pointer",
                  x: e.x,
                  y: e.y,
                  lastActivityTimestamp:
                    this.editor.store.unsafeGetWithoutCapture(o.G1)?.lastActivityTimestamp ?? 0,
                  meta: {},
                },
              ]);
            },
            { history: "ignore" },
          ));
    }
    toJson() {
      return {
        originPagePoint: this._originPagePoint.get().toJson(),
        originScreenPoint: this._originScreenPoint.get().toJson(),
        previousPagePoint: this._previousPagePoint.get().toJson(),
        previousScreenPoint: this._previousScreenPoint.get().toJson(),
        currentPagePoint: this._currentPagePoint.get().toJson(),
        currentScreenPoint: this._currentScreenPoint.get().toJson(),
        pointerVelocity: this._pointerVelocity.get().toJson(),
        shiftKey: this._shiftKey.get(),
        metaKey: this._metaKey.get(),
        ctrlKey: this._ctrlKey.get(),
        altKey: this._altKey.get(),
        isPen: this._isPen.get(),
        isDragging: this._isDragging.get(),
        isPointing: this._isPointing.get(),
        isPinching: this._isPinching.get(),
        isEditing: this._isEditing.get(),
        isPanning: this._isPanning.get(),
        isSpacebarPanning: this._isSpacebarPanning.get(),
        keys: Array.from(this.keys.keys()),
        buttons: Array.from(this.buttons.keys()),
      };
    }
  }
  (h([s.oI], f.prototype, "_onFrame", 1),
    h([r.EW], f.prototype, "_getHasCollaborators", 1),
    h([s.oI], f.prototype, "markActivity", 1));
};
export default factory;
