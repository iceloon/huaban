// Webpack 99714
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { _: () => u });
  var r = n(24167),
    i = n(64411),
    o = n(38335),
    s = Object.defineProperty,
    a = Object.getOwnPropertyDescriptor,
    l = (e, t, n, r) => {
      for (var i, o = r > 1 ? void 0 : r ? a(t, n) : t, l = e.length - 1; l >= 0; l--)
        (i = e[l]) && (o = (r ? i(t, n, o) : i(o)) || o);
      return (r && o && s(t, n, o), o);
    };
  function d(e, t) {
    let n = Math.ceil(t * e.length) - 1;
    return e[Math.max(0, n)];
  }
  function c(e) {
    if (0 === e.length) return { avg: 0, median: 0, p95: 0, p99: 0, min: 0, max: 0 };
    let t = [...e].sort((e, t) => e - t);
    return {
      avg: t.reduce((e, t) => e + t, 0) / t.length,
      median: d(t, 0.5),
      p95: d(t, 0.95),
      p99: d(t, 0.99),
      min: t[0],
      max: t[t.length - 1],
    };
  }
  class u extends o.r {
    emitter = new i();
    activeInteraction = null;
    activeCamera = null;
    lazyCleanups = new Map();
    on(e, t) {
      return (
        this.emitter.on(e, t),
        this._maybeAttachLazyListeners(e),
        () => {
          (this.emitter.off(e, t), this._maybeDetachLazyListeners(e));
        }
      );
    }
    once(e, t) {
      let n = (...n) => {
        (t(...n), this._maybeDetachLazyListeners(e));
      };
      return (
        this.emitter.once(e, n),
        this._maybeAttachLazyListeners(e),
        () => {
          (this.emitter.off(e, n), this._maybeDetachLazyListeners(e));
        }
      );
    }
    dispose() {
      (this.activeCamera?.timeout && this.editor.timers.clearTimeout(this.activeCamera.timeout),
        (this.activeInteraction = null),
        (this.activeCamera = null),
        this.lazyCleanups.clear(),
        this.emitter.removeAllListeners(),
        super.dispose());
    }
    _notifyInteractionStart(e, t) {
      if (
        0 === this.emitter.listenerCount("interaction-start") &&
        0 === this.emitter.listenerCount("interaction-end")
      )
        return;
      this.activeInteraction &&
        console.warn(
          `[tldraw] New interaction '${e}' started while '${this.activeInteraction.name}' was still active`,
        );
      let n = {};
      for (let e of this.editor.getSelectedShapes()) n[e.type] = (n[e.type] || 0) + 1;
      this.activeInteraction = {
        name: e,
        path: t,
        startTime: performance.now(),
        frameTimes: [],
        selectedShapeTypes: n,
        loafEntries: [],
      };
      let r = { name: e, path: t, timestamp: performance.now() };
      this.emitter.emit("interaction-start", r);
    }
    _notifyInteractionEnd() {
      let e = this.activeInteraction;
      if (
        !e ||
        ((this.activeInteraction = null), 0 === this.emitter.listenerCount("interaction-end"))
      )
        return;
      let t = performance.now() - e.startTime,
        n = c(e.frameTimes),
        r = {
          name: e.name,
          path: e.path,
          duration: t,
          fps: e.frameTimes.length > 0 ? (e.frameTimes.length / t) * 1e3 : 0,
          frameCount: e.frameTimes.length,
          avgFrameTime: n.avg,
          medianFrameTime: n.median,
          p95FrameTime: n.p95,
          p99FrameTime: n.p99,
          minFrameTime: n.min,
          maxFrameTime: n.max,
          frameTimes: e.frameTimes,
          shapeCount: this.editor.getCurrentPageShapeIds().size,
          selectedShapeTypes: e.selectedShapeTypes,
          longAnimationFrames: e.loafEntries.length > 0 ? e.loafEntries : void 0,
          zoomLevel: this.editor.getCamera().z,
          timestamp: performance.now(),
        };
      this.emitter.emit("interaction-end", r);
    }
    _notifyCameraOperation(e) {
      (0 !== this.emitter.listenerCount("camera-start") ||
        0 !== this.emitter.listenerCount("camera-end")) &&
        (this.activeCamera
          ? (this.activeCamera.timeout &&
              this.editor.timers.clearTimeout(this.activeCamera.timeout),
            this.activeCamera.type !== e
              ? (this._endCameraSession(), this._startCameraSession(e))
              : (this.activeCamera.timeout = this.editor.timers.setTimeout(
                  () => this._endCameraSession(),
                  50,
                )))
          : this._startCameraSession(e));
    }
    _notifyUndoRedo(e, t, n) {
      0 === this.emitter.listenerCount(e) ||
        this.emitter.emit(e, { type: e, undoDepth: t, redoDepth: n });
    }
    _startCameraSession(e) {
      if (
        ((this.activeCamera = {
          type: e,
          startTime: performance.now(),
          frameTimes: [],
          timeout: this.editor.timers.setTimeout(() => this._endCameraSession(), 50),
          loafEntries: [],
        }),
        this.emitter.listenerCount("camera-start") > 0)
      ) {
        let t = { type: e, timestamp: performance.now() };
        this.emitter.emit("camera-start", t);
      }
    }
    _endCameraSession() {
      let e = this.activeCamera;
      if (
        !e ||
        ((this.activeCamera = null),
        e.timeout && this.editor.timers.clearTimeout(e.timeout),
        0 === this.emitter.listenerCount("camera-end"))
      )
        return;
      let t = performance.now() - e.startTime,
        n = c(e.frameTimes),
        r = this.editor.getViewportScreenBounds(),
        i = this.editor.getCurrentPageShapeIds().size,
        o = this.editor.getCulledShapes().size,
        s = {
          type: e.type,
          duration: t,
          fps: e.frameTimes.length > 0 ? (e.frameTimes.length / t) * 1e3 : 0,
          frameCount: e.frameTimes.length,
          avgFrameTime: n.avg,
          medianFrameTime: n.median,
          p95FrameTime: n.p95,
          p99FrameTime: n.p99,
          minFrameTime: n.min,
          maxFrameTime: n.max,
          frameTimes: e.frameTimes,
          shapeCount: i,
          viewportWidth: r.w,
          viewportHeight: r.h,
          longAnimationFrames: e.loafEntries.length > 0 ? e.loafEntries : void 0,
          visibleShapeCount: i - o,
          culledShapeCount: o,
          zoomLevel: this.editor.getCamera().z,
          timestamp: performance.now(),
        };
      this.emitter.emit("camera-end", s);
    }
    _onFrame(e) {
      if (
        (this.activeInteraction && this.activeInteraction.frameTimes.push(e),
        this.activeCamera && this.activeCamera.frameTimes.push(e),
        this.emitter.listenerCount("frame") > 0)
      ) {
        let t = this.editor.getCurrentPageShapeIds().size,
          n = this.editor.getCulledShapes().size;
        this.emitter.emit("frame", {
          elapsed: e,
          shapeCount: t,
          culledShapeCount: n,
          visibleShapeCount: t - n,
        });
      }
    }
    _onShapesCreated(e) {
      if (0 === this.emitter.listenerCount("shapes-created")) return;
      let t = {};
      for (let n of e) "shape" === n.typeName && (t[n.type] = (t[n.type] || 0) + 1);
      let n = Object.values(t).reduce((e, t) => e + t, 0);
      if (0 === n) return;
      let r = { operation: "create", count: n, shapeTypes: t, timestamp: performance.now() };
      this.emitter.emit("shapes-created", r);
    }
    _onShapesEdited(e) {
      if (0 === this.emitter.listenerCount("shapes-updated")) return;
      let t = {};
      for (let n of e) "shape" === n.typeName && (t[n.type] = (t[n.type] || 0) + 1);
      let n = Object.values(t).reduce((e, t) => e + t, 0);
      if (0 === n) return;
      let r = { operation: "update", count: n, shapeTypes: t, timestamp: performance.now() };
      this.emitter.emit("shapes-updated", r);
    }
    _onShapesDeleted(e) {
      if (0 === this.emitter.listenerCount("shapes-deleted")) return;
      let t = {};
      for (let n of e) {
        let e = this.editor.getShape(n);
        e && (t[e.type] = (t[e.type] || 0) + 1);
      }
      let n = { operation: "delete", count: e.length, shapeTypes: t, timestamp: performance.now() };
      this.emitter.emit("shapes-deleted", n);
    }
    _startLoafObserver() {
      if ("u" < typeof PerformanceObserver) return;
      try {
        let e = PerformanceObserver.supportedEntryTypes;
        if (!e?.includes("long-animation-frame")) return;
      } catch {
        return;
      }
      let e = new PerformanceObserver((e) => {
        let t = null !== this.activeInteraction,
          n = null !== this.activeCamera;
        if (t || n)
          for (let r of e.getEntries()) {
            let e =
              "number" != typeof r.duration
                ? null
                : {
                    startTime: r.startTime,
                    duration: r.duration,
                    blockingDuration: r.blockingDuration ?? 0,
                    scripts: (r.scripts ?? []).map((e) => ({
                      sourceURL: e.sourceURL ?? "",
                      invoker: e.invoker ?? "",
                      duration: e.duration ?? 0,
                    })),
                  };
            e &&
              (t && this.activeInteraction.loafEntries.push(e),
              n && this.activeCamera.loafEntries.push(e));
          }
      });
      (e.observe({ type: "long-animation-frame", buffered: !1 }),
        this.lazyCleanups.set(
          "loaf",
          this.register(() => e.disconnect()),
        ));
    }
    _needsFrameListener() {
      return (
        this.emitter.listenerCount("frame") > 0 ||
        this.emitter.listenerCount("interaction-start") > 0 ||
        this.emitter.listenerCount("interaction-end") > 0 ||
        this.emitter.listenerCount("camera-start") > 0 ||
        this.emitter.listenerCount("camera-end") > 0
      );
    }
    _needsLoafObserver() {
      return (
        this.emitter.listenerCount("interaction-end") > 0 ||
        this.emitter.listenerCount("camera-end") > 0
      );
    }
    _maybeAttachLazyListeners(e) {
      (!this.lazyCleanups.has("frame") &&
        ("frame" === e ||
          "interaction-start" === e ||
          "interaction-end" === e ||
          "camera-start" === e ||
          "camera-end" === e) &&
        this._needsFrameListener() &&
        this.lazyCleanups.set("frame", this.addEditorEvent("frame", this._onFrame)),
        !this.lazyCleanups.has("loaf") &&
          ("interaction-end" === e || "camera-end" === e) &&
          this._needsLoafObserver() &&
          this._startLoafObserver(),
        this.lazyCleanups.has("shapes-created") ||
          "shapes-created" !== e ||
          this.lazyCleanups.set(
            "shapes-created",
            this.addEditorEvent("created-shapes", this._onShapesCreated),
          ),
        this.lazyCleanups.has("shapes-updated") ||
          "shapes-updated" !== e ||
          this.lazyCleanups.set(
            "shapes-updated",
            this.addEditorEvent("edited-shapes", this._onShapesEdited),
          ),
        this.lazyCleanups.has("shapes-deleted") ||
          "shapes-deleted" !== e ||
          this.lazyCleanups.set(
            "shapes-deleted",
            this.addEditorEvent("deleted-shapes", this._onShapesDeleted),
          ));
    }
    _maybeDetachLazyListeners(e) {
      (("frame" !== e &&
        "interaction-start" !== e &&
        "interaction-end" !== e &&
        "camera-start" !== e &&
        "camera-end" !== e) ||
        this._needsFrameListener() ||
        this._detachLazy("frame"),
        ("interaction-end" !== e && "camera-end" !== e) ||
          this._needsLoafObserver() ||
          this._detachLazy("loaf"),
        "shapes-created" === e &&
          0 === this.emitter.listenerCount("shapes-created") &&
          this._detachLazy("shapes-created"),
        "shapes-updated" === e &&
          0 === this.emitter.listenerCount("shapes-updated") &&
          this._detachLazy("shapes-updated"),
        "shapes-deleted" === e &&
          0 === this.emitter.listenerCount("shapes-deleted") &&
          this._detachLazy("shapes-deleted"));
    }
    _detachLazy(e) {
      let t = this.lazyCleanups.get(e);
      t && (this.unregister(t), this.lazyCleanups.delete(e));
    }
  }
  (l([r.oI], u.prototype, "_onFrame", 1),
    l([r.oI], u.prototype, "_onShapesCreated", 1),
    l([r.oI], u.prototype, "_onShapesEdited", 1),
    l([r.oI], u.prototype, "_onShapesDeleted", 1));
};
export default factory;
