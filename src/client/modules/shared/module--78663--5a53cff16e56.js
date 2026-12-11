// Webpack 78663
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { Y: () => a });
  var r = n(83102),
    i = n(24167),
    o = n(11421),
    s = n(16398);
  class a {
    constructor(e, t) {
      this.editor = e;
      let {
        id: n,
        children: o,
        initial: s,
        isLockable: a,
        useCoalescedEvents: l,
      } = this.constructor;
      ((this.id = n),
        (this._isActive = (0, r.eU)("toolIsActive" + this.id, !1)),
        (this._current = (0, r.eU)("toolState" + this.id, void 0)),
        (this._path = (0, r.EW)("toolPath" + this.id, () => {
          let e = this.getCurrent();
          return this.id + (e ? `.${e.getPath()}` : "");
        })),
        (this.parent = t ?? {}),
        t
          ? o && s
            ? ((this.type = "branch"),
              (this.initial = s),
              (this.children = Object.fromEntries(
                o().map((e) => [e.id, new e(this.editor, this)]),
              )),
              this._current.set(this.children[this.initial]))
            : (this.type = "leaf")
          : ((this.type = "root"),
            o &&
              s &&
              ((this.initial = s),
              (this.children = Object.fromEntries(
                o().map((e) => [e.id, new e(this.editor, this)]),
              )),
              this._current.set(this.children[this.initial]))),
        (this.isLockable = a),
        (this.useCoalescedEvents = l),
        (this.performanceTracker = new i.f6()));
    }
    editor;
    performanceTracker;
    static id;
    static initial;
    static children;
    static isLockable = !0;
    static useCoalescedEvents = !1;
    static trackPerformance = !1;
    id;
    type;
    shapeType;
    initial;
    children;
    isLockable;
    useCoalescedEvents;
    parent;
    getPath() {
      return this._path.get();
    }
    _path;
    getCurrent() {
      return this._current.get();
    }
    _current;
    getIsActive() {
      return this._isActive.get();
    }
    _isActive;
    transition(e, t = {}) {
      let n = e.split("."),
        r = this;
      for (let e = 0; e < n.length; e++) {
        let i = n[e],
          o = r.getCurrent(),
          s = r.children?.[i];
        if (!s) throw Error(`${r.id} - no child state exists with the id ${i}.`);
        if (
          o?.id !== s.id &&
          (o?.getIsActive() && o.exit(t, i),
          r._current.set(s),
          s.enter(t, o?.id || "initial"),
          !s.getIsActive())
        )
          break;
        r = s;
      }
      return this;
    }
    handleEvent(e) {
      let t = s.O[e.name],
        n = this._current.__unsafe__getWithoutCapture();
      (this[t]?.(e),
        this._isActive.__unsafe__getWithoutCapture() &&
          n &&
          n === this._current.__unsafe__getWithoutCapture() &&
          n.handleEvent(e));
    }
    enter(e, t) {
      this.constructor.trackPerformance &&
        (o.bG.measurePerformance.get() && this.performanceTracker.start(this.id),
        this.editor.performance._notifyInteractionStart(this.id, this.getPath()));
      let n = this.getCurrent();
      if (
        (this._isActive.set(!0),
        this.onEnter?.(e, t),
        this.children && this.initial && this.getIsActive() && this.getCurrent() === n)
      ) {
        let n = this.children[this.initial];
        (this._current.set(n), n.enter(e, t));
      }
    }
    exit(e, t) {
      (this.constructor.trackPerformance &&
        (o.bG.measurePerformance.get() &&
          this.performanceTracker.isStarted() &&
          this.performanceTracker.stop(),
        this.editor.performance._notifyInteractionEnd()),
        this._isActive.set(!1),
        this.onExit?.(e, t),
        this.getIsActive() || this.getCurrent()?.exit(e, t));
    }
    _currentToolIdMask = (0, r.eU)("curent tool id mask", void 0);
    getCurrentToolIdMask() {
      return this._currentToolIdMask.get();
    }
    setCurrentToolIdMask(e) {
      this._currentToolIdMask.set(e);
    }
    addChild(e) {
      if ("leaf" === this.type) throw Error("StateNode.addChild: cannot add child to a leaf node");
      this.children || (this.children = {});
      let t = new e(this.editor, this);
      if (this.children[t.id])
        throw Error(`StateNode.addChild: a child with id '${t.id}' already exists`);
      return ((this.children[t.id] = t), this);
    }
  }
};
export default factory;
