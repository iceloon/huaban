// Webpack 69670
const factory = (e, t, r) => {
  r.d(t, { ZU: () => d });
  var n = r(97650);
  let i = new n.tBo(),
    s = new n.Pq0(),
    a = new n.Pq0(),
    o = new n.PTz(),
    l = { X: new n.Pq0(1, 0, 0), Y: new n.Pq0(0, 1, 0), Z: new n.Pq0(0, 0, 1) },
    c = { type: "change" },
    h = { type: "mouseDown", mode: null },
    u = { type: "mouseUp", mode: null },
    p = { type: "objectChange" };
  class d extends n.H2z {
    constructor(e, t = null) {
      super(void 0, t);
      let r = new O(this);
      this._root = r;
      let i = new F();
      ((this._gizmo = i), r.add(i));
      let s = new C();
      ((this._plane = s), r.add(s));
      let a = this;
      function o(e, t) {
        let r = t;
        (Object.defineProperty(a, e, {
          get: function () {
            return void 0 !== r ? r : t;
          },
          set: function (t) {
            r !== t &&
              ((r = t),
              (s[e] = t),
              (i[e] = t),
              a.dispatchEvent({ type: e + "-changed", value: t }),
              a.dispatchEvent(c));
          },
        }),
          (a[e] = t),
          (s[e] = t),
          (i[e] = t));
      }
      (o("camera", e),
        o("object", void 0),
        o("enabled", !0),
        o("axis", null),
        o("mode", "translate"),
        o("translationSnap", null),
        o("rotationSnap", null),
        o("scaleSnap", null),
        o("space", "world"),
        o("size", 1),
        (this.viewport = null),
        o("dragging", !1),
        o("showX", !0),
        o("showY", !0),
        o("showZ", !0),
        o("showXY", !0),
        o("showYZ", !0),
        o("showXZ", !0),
        o("showXYZE", !0),
        o("showE", !0),
        o("minX", -1 / 0),
        o("maxX", 1 / 0),
        o("minY", -1 / 0),
        o("maxY", 1 / 0),
        o("minZ", -1 / 0),
        o("maxZ", 1 / 0));
      let l = new n.Pq0(),
        h = new n.Pq0(),
        u = new n.PTz(),
        p = new n.PTz(),
        d = new n.Pq0(),
        w = new n.PTz(),
        x = new n.Pq0(),
        T = new n.Pq0(),
        b = new n.Pq0(),
        A = new n.Pq0();
      (o("worldPosition", l),
        o("worldPositionStart", h),
        o("worldQuaternion", u),
        o("worldQuaternionStart", p),
        o("cameraPosition", d),
        o("cameraQuaternion", w),
        o("pointStart", x),
        o("pointEnd", T),
        o("rotationAxis", b),
        o("rotationAngle", 0),
        o("eye", A),
        (this._offset = new n.Pq0()),
        (this._startNorm = new n.Pq0()),
        (this._endNorm = new n.Pq0()),
        (this._cameraScale = new n.Pq0()),
        (this._parentPosition = new n.Pq0()),
        (this._parentQuaternion = new n.PTz()),
        (this._parentQuaternionInv = new n.PTz()),
        (this._parentScale = new n.Pq0()),
        (this._worldScaleStart = new n.Pq0()),
        (this._worldQuaternionInv = new n.PTz()),
        (this._worldScale = new n.Pq0()),
        (this._positionStart = new n.Pq0()),
        (this._quaternionStart = new n.PTz()),
        (this._scaleStart = new n.Pq0()),
        (this._getPointer = m.bind(this)),
        (this._onPointerDown = g.bind(this)),
        (this._onPointerHover = f.bind(this)),
        (this._onPointerMove = y.bind(this)),
        (this._onPointerUp = v.bind(this)),
        null !== t && this.connect(t));
    }
    connect(e) {
      (super.connect(e),
        this.domElement.addEventListener("pointerdown", this._onPointerDown),
        this.domElement.addEventListener("pointermove", this._onPointerHover),
        this.domElement.addEventListener("pointerup", this._onPointerUp),
        (this.domElement.style.touchAction = "none"));
    }
    disconnect() {
      (this.domElement.removeEventListener("pointerdown", this._onPointerDown),
        this.domElement.removeEventListener("pointermove", this._onPointerHover),
        this.domElement.removeEventListener("pointermove", this._onPointerMove),
        this.domElement.removeEventListener("pointerup", this._onPointerUp),
        (this.domElement.style.touchAction = ""));
    }
    getHelper() {
      return this._root;
    }
    pointerHover(e) {
      if (void 0 === this.object || !0 === this.dragging) return;
      null !== e && i.setFromCamera(e, this.camera);
      let t = w(this._gizmo.picker[this.mode], i);
      t ? (this.axis = t.object.name) : (this.axis = null);
    }
    pointerDown(e) {
      if (
        void 0 !== this.object &&
        !0 !== this.dragging &&
        (null == e || 0 === e.button) &&
        null !== this.axis
      ) {
        null !== e && i.setFromCamera(e, this.camera);
        let t = w(this._plane, i, !0);
        (t &&
          (this.object.updateMatrixWorld(),
          this.object.parent.updateMatrixWorld(),
          this._positionStart.copy(this.object.position),
          this._quaternionStart.copy(this.object.quaternion),
          this._scaleStart.copy(this.object.scale),
          this.object.matrixWorld.decompose(
            this.worldPositionStart,
            this.worldQuaternionStart,
            this._worldScaleStart,
          ),
          this.pointStart.copy(t.point).sub(this.worldPositionStart)),
          (this.dragging = !0),
          (h.mode = this.mode),
          this.dispatchEvent(h));
      }
    }
    pointerMove(e) {
      let t = this.axis,
        r = this.mode,
        n = this.object,
        h = this.space;
      if (
        ("scale" === r
          ? (h = "local")
          : ("E" === t || "XYZE" === t || "XYZ" === t) && (h = "world"),
        void 0 === n || null === t || !1 === this.dragging || (null !== e && -1 !== e.button))
      )
        return;
      null !== e && i.setFromCamera(e, this.camera);
      let u = w(this._plane, i, !0);
      if (u) {
        if ((this.pointEnd.copy(u.point).sub(this.worldPositionStart), "translate" === r))
          (this._offset.copy(this.pointEnd).sub(this.pointStart),
            "local" === h && "XYZ" !== t && this._offset.applyQuaternion(this._worldQuaternionInv),
            -1 === t.indexOf("X") && (this._offset.x = 0),
            -1 === t.indexOf("Y") && (this._offset.y = 0),
            -1 === t.indexOf("Z") && (this._offset.z = 0),
            "local" === h && "XYZ" !== t
              ? this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale)
              : this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),
            n.position.copy(this._offset).add(this._positionStart),
            this.translationSnap &&
              ("local" === h &&
                (n.position.applyQuaternion(o.copy(this._quaternionStart).invert()),
                -1 !== t.search("X") &&
                  (n.position.x =
                    Math.round(n.position.x / this.translationSnap) * this.translationSnap),
                -1 !== t.search("Y") &&
                  (n.position.y =
                    Math.round(n.position.y / this.translationSnap) * this.translationSnap),
                -1 !== t.search("Z") &&
                  (n.position.z =
                    Math.round(n.position.z / this.translationSnap) * this.translationSnap),
                n.position.applyQuaternion(this._quaternionStart)),
              "world" === h &&
                (n.getWorldPosition(s),
                -1 !== t.search("X") &&
                  (s.x = Math.round(s.x / this.translationSnap) * this.translationSnap),
                -1 !== t.search("Y") &&
                  (s.y = Math.round(s.y / this.translationSnap) * this.translationSnap),
                -1 !== t.search("Z") &&
                  (s.z = Math.round(s.z / this.translationSnap) * this.translationSnap),
                n.position.copy(n.parent.worldToLocal(s)))),
            (n.position.x = Math.max(this.minX, Math.min(this.maxX, n.position.x))),
            (n.position.y = Math.max(this.minY, Math.min(this.maxY, n.position.y))),
            (n.position.z = Math.max(this.minZ, Math.min(this.maxZ, n.position.z))));
        else if ("scale" === r) {
          if (-1 !== t.search("XYZ")) {
            let e = this.pointEnd.length() / this.pointStart.length();
            (0 > this.pointEnd.dot(this.pointStart) && (e *= -1), a.set(e, e, e));
          } else
            (s.copy(this.pointStart),
              a.copy(this.pointEnd),
              s.applyQuaternion(this._worldQuaternionInv),
              a.applyQuaternion(this._worldQuaternionInv),
              a.divide(s),
              -1 === t.search("X") && (a.x = 1),
              -1 === t.search("Y") && (a.y = 1),
              -1 === t.search("Z") && (a.z = 1));
          (n.scale.copy(this._scaleStart).multiply(a),
            this.scaleSnap &&
              (-1 !== t.search("X") &&
                (n.scale.x =
                  Math.round(n.scale.x / this.scaleSnap) * this.scaleSnap || this.scaleSnap),
              -1 !== t.search("Y") &&
                (n.scale.y =
                  Math.round(n.scale.y / this.scaleSnap) * this.scaleSnap || this.scaleSnap),
              -1 !== t.search("Z") &&
                (n.scale.z =
                  Math.round(n.scale.z / this.scaleSnap) * this.scaleSnap || this.scaleSnap)));
        } else if ("rotate" === r) {
          this._offset.copy(this.pointEnd).sub(this.pointStart);
          let e =
              20 / this.worldPosition.distanceTo(s.setFromMatrixPosition(this.camera.matrixWorld)),
            r = !1;
          ("XYZE" === t
            ? (this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),
              (this.rotationAngle =
                this._offset.dot(s.copy(this.rotationAxis).cross(this.eye)) * e))
            : ("X" === t || "Y" === t || "Z" === t) &&
              (this.rotationAxis.copy(l[t]),
              s.copy(l[t]),
              "local" === h && s.applyQuaternion(this.worldQuaternion),
              s.cross(this.eye),
              0 === s.length()
                ? (r = !0)
                : (this.rotationAngle = this._offset.dot(s.normalize()) * e)),
            ("E" === t || r) &&
              (this.rotationAxis.copy(this.eye),
              (this.rotationAngle = this.pointEnd.angleTo(this.pointStart)),
              this._startNorm.copy(this.pointStart).normalize(),
              this._endNorm.copy(this.pointEnd).normalize(),
              (this.rotationAngle *=
                0 > this._endNorm.cross(this._startNorm).dot(this.eye) ? 1 : -1)),
            this.rotationSnap &&
              (this.rotationAngle =
                Math.round(this.rotationAngle / this.rotationSnap) * this.rotationSnap),
            "local" === h && "E" !== t && "XYZE" !== t
              ? (n.quaternion.copy(this._quaternionStart),
                n.quaternion
                  .multiply(o.setFromAxisAngle(this.rotationAxis, this.rotationAngle))
                  .normalize())
              : (this.rotationAxis.applyQuaternion(this._parentQuaternionInv),
                n.quaternion.copy(o.setFromAxisAngle(this.rotationAxis, this.rotationAngle)),
                n.quaternion.multiply(this._quaternionStart).normalize()));
        }
        (this.dispatchEvent(c), this.dispatchEvent(p));
      }
    }
    pointerUp(e) {
      (null === e || 0 === e.button) &&
        (this.dragging && null !== this.axis && ((u.mode = this.mode), this.dispatchEvent(u)),
        (this.dragging = !1),
        (this.axis = null));
    }
    dispose() {
      (this.disconnect(), this._root.dispose());
    }
    attach(e) {
      return ((this.object = e), (this._root.visible = !0), this);
    }
    detach() {
      return ((this.object = void 0), (this.axis = null), (this._root.visible = !1), this);
    }
    reset() {
      this.enabled &&
        this.dragging &&
        (this.object.position.copy(this._positionStart),
        this.object.quaternion.copy(this._quaternionStart),
        this.object.scale.copy(this._scaleStart),
        this.dispatchEvent(c),
        this.dispatchEvent(p),
        this.pointStart.copy(this.pointEnd));
    }
    getRaycaster() {
      return i;
    }
    getMode() {
      return this.mode;
    }
    setMode(e) {
      this.mode = e;
    }
    setTranslationSnap(e) {
      this.translationSnap = e;
    }
    setRotationSnap(e) {
      this.rotationSnap = e;
    }
    setScaleSnap(e) {
      this.scaleSnap = e;
    }
    setSize(e) {
      this.size = e;
    }
    setSpace(e) {
      this.space = e;
    }
    setColors(e, t, r, n) {
      let i = this._gizmo.materialLib;
      (i.xAxis.color.set(e),
        i.yAxis.color.set(t),
        i.zAxis.color.set(r),
        i.active.color.set(n),
        i.xAxisTransparent.color.set(e),
        i.yAxisTransparent.color.set(t),
        i.zAxisTransparent.color.set(r),
        i.activeTransparent.color.set(n),
        i.xAxis._color && i.xAxis._color.set(e),
        i.yAxis._color && i.yAxis._color.set(t),
        i.zAxis._color && i.zAxis._color.set(r),
        i.active._color && i.active._color.set(n),
        i.xAxisTransparent._color && i.xAxisTransparent._color.set(e),
        i.yAxisTransparent._color && i.yAxisTransparent._color.set(t),
        i.zAxisTransparent._color && i.zAxisTransparent._color.set(r),
        i.activeTransparent._color && i.activeTransparent._color.set(n));
    }
  }
  function m(e) {
    if (this.domElement.ownerDocument.pointerLockElement) return { x: 0, y: 0, button: e.button };
    {
      let t,
        r,
        n,
        i,
        s = this.domElement.getBoundingClientRect(),
        a = this.viewport;
      return (
        null !== a
          ? ((t = a.x), (r = s.height - a.y - a.w), (n = a.z), (i = a.w))
          : ((t = 0), (r = 0), (n = s.width), (i = s.height)),
        {
          x: ((e.clientX - s.left - t) / n) * 2 - 1,
          y: (-(e.clientY - s.top - r) / i) * 2 + 1,
          button: e.button,
        }
      );
    }
  }
  function f(e) {
    if (this.enabled)
      switch (e.pointerType) {
        case "mouse":
        case "pen":
          this.pointerHover(this._getPointer(e));
      }
  }
  function g(e) {
    this.enabled &&
      (document.pointerLockElement || this.domElement.setPointerCapture(e.pointerId),
      this.domElement.addEventListener("pointermove", this._onPointerMove),
      this.pointerHover(this._getPointer(e)),
      this.pointerDown(this._getPointer(e)));
  }
  function y(e) {
    this.enabled && this.pointerMove(this._getPointer(e));
  }
  function v(e) {
    this.enabled &&
      (this.domElement.releasePointerCapture(e.pointerId),
      this.domElement.removeEventListener("pointermove", this._onPointerMove),
      this.pointerUp(this._getPointer(e)));
  }
  function w(e, t, r) {
    let n = t.intersectObject(e, !0);
    for (let e = 0; e < n.length; e++) if (n[e].object.visible || r) return n[e];
    return !1;
  }
  let x = new n.O9p(),
    T = new n.Pq0(0, 1, 0),
    b = new n.Pq0(0, 0, 0),
    A = new n.kn4(),
    I = new n.PTz(),
    P = new n.PTz(),
    E = new n.Pq0(),
    M = new n.kn4(),
    S = new n.Pq0(1, 0, 0),
    _ = new n.Pq0(0, 1, 0),
    R = new n.Pq0(0, 0, 1),
    k = new n.Pq0(),
    N = new n.Pq0(),
    L = new n.Pq0();
  class O extends n.B69 {
    constructor(e) {
      (super(), (this.isTransformControlsRoot = !0), (this.controls = e), (this.visible = !1));
    }
    updateMatrixWorld(e) {
      let t = this.controls;
      (void 0 !== t.object &&
        (t.object.updateMatrixWorld(),
        null === t.object.parent
          ? console.error(
              "TransformControls: The attached 3D object must be a part of the scene graph.",
            )
          : t.object.parent.matrixWorld.decompose(
              t._parentPosition,
              t._parentQuaternion,
              t._parentScale,
            ),
        t.object.matrixWorld.decompose(t.worldPosition, t.worldQuaternion, t._worldScale),
        t._parentQuaternionInv.copy(t._parentQuaternion).invert(),
        t._worldQuaternionInv.copy(t.worldQuaternion).invert()),
        t.camera.updateMatrixWorld(),
        t.camera.matrixWorld.decompose(t.cameraPosition, t.cameraQuaternion, t._cameraScale),
        t.camera.isOrthographicCamera
          ? t.camera.getWorldDirection(t.eye).negate()
          : t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),
        this.parent &&
          (M.copy(this.parent.matrixWorld).invert(),
          M.decompose(this.position, this.quaternion, this.scale)),
        super.updateMatrixWorld(e));
    }
    dispose() {
      this.traverse(function (e) {
        (e.geometry && e.geometry.dispose(), e.material && e.material.dispose());
      });
    }
  }
  class F extends n.B69 {
    constructor() {
      let e;
      (super(), (this.isTransformControlsGizmo = !0), (this.type = "TransformControlsGizmo"));
      let t = new n.V9B({
          depthTest: !1,
          depthWrite: !1,
          fog: !1,
          toneMapped: !1,
          transparent: !0,
        }),
        r = new n.mrM({ depthTest: !1, depthWrite: !1, fog: !1, toneMapped: !1, transparent: !0 }),
        i = t.clone();
      i.opacity = 0.15;
      let s = r.clone();
      s.opacity = 0.5;
      let a = t.clone();
      a.color.setHex(0xff0000);
      let o = t.clone();
      o.color.setHex(65280);
      let l = t.clone();
      l.color.setHex(255);
      let c = t.clone();
      (c.color.setHex(0xff0000), (c.opacity = 0.5));
      let h = t.clone();
      (h.color.setHex(65280), (h.opacity = 0.5));
      let u = t.clone();
      (u.color.setHex(255), (u.opacity = 0.5));
      let p = t.clone();
      p.opacity = 0.25;
      let d = t.clone();
      (d.color.setHex(0xffff00), (d.opacity = 0.25));
      let m = t.clone();
      m.color.setHex(0xffff00);
      let f = t.clone();
      (f.color.setHex(7895160),
        (this.materialLib = {
          xAxis: a,
          yAxis: o,
          zAxis: l,
          active: m,
          xAxisTransparent: c,
          yAxisTransparent: h,
          zAxisTransparent: u,
          activeTransparent: d,
        }));
      let g = new n.Ho_(0, 0.04, 0.1, 12);
      g.translate(0, 0.05, 0);
      let y = new n.iNn(0.08, 0.08, 0.08);
      y.translate(0, 0.04, 0);
      let v = new n.LoY();
      v.setAttribute("position", new n.qtW([0, 0, 0, 1, 0, 0], 3));
      let w = new n.Ho_(0.0075, 0.0075, 0.5, 3);
      function x(e, t) {
        let r = new n.O3Y(e, 0.0075, 3, 64, t * Math.PI * 2);
        return (r.rotateY(Math.PI / 2), r.rotateX(Math.PI / 2), r);
      }
      w.translate(0, 0.25, 0);
      let T = {
          X: [
            [new n.eaF(g, a), [0.5, 0, 0], [0, 0, -Math.PI / 2]],
            [new n.eaF(g, a), [-0.5, 0, 0], [0, 0, Math.PI / 2]],
            [new n.eaF(w, a), [0, 0, 0], [0, 0, -Math.PI / 2]],
          ],
          Y: [
            [new n.eaF(g, o), [0, 0.5, 0]],
            [new n.eaF(g, o), [0, -0.5, 0], [Math.PI, 0, 0]],
            [new n.eaF(w, o)],
          ],
          Z: [
            [new n.eaF(g, l), [0, 0, 0.5], [Math.PI / 2, 0, 0]],
            [new n.eaF(g, l), [0, 0, -0.5], [-Math.PI / 2, 0, 0]],
            [new n.eaF(w, l), null, [Math.PI / 2, 0, 0]],
          ],
          XYZ: [[new n.eaF(new n.Ufg(0.1, 0), p), [0, 0, 0]]],
          XY: [[new n.eaF(new n.iNn(0.15, 0.15, 0.01), u), [0.15, 0.15, 0]]],
          YZ: [[new n.eaF(new n.iNn(0.15, 0.15, 0.01), c), [0, 0.15, 0.15], [0, Math.PI / 2, 0]]],
          XZ: [[new n.eaF(new n.iNn(0.15, 0.15, 0.01), h), [0.15, 0, 0.15], [-Math.PI / 2, 0, 0]]],
        },
        b = {
          X: [
            [new n.eaF(new n.Ho_(0.2, 0, 0.6, 4), i), [0.3, 0, 0], [0, 0, -Math.PI / 2]],
            [new n.eaF(new n.Ho_(0.2, 0, 0.6, 4), i), [-0.3, 0, 0], [0, 0, Math.PI / 2]],
          ],
          Y: [
            [new n.eaF(new n.Ho_(0.2, 0, 0.6, 4), i), [0, 0.3, 0]],
            [new n.eaF(new n.Ho_(0.2, 0, 0.6, 4), i), [0, -0.3, 0], [0, 0, Math.PI]],
          ],
          Z: [
            [new n.eaF(new n.Ho_(0.2, 0, 0.6, 4), i), [0, 0, 0.3], [Math.PI / 2, 0, 0]],
            [new n.eaF(new n.Ho_(0.2, 0, 0.6, 4), i), [0, 0, -0.3], [-Math.PI / 2, 0, 0]],
          ],
          XYZ: [[new n.eaF(new n.Ufg(0.2, 0), i)]],
          XY: [[new n.eaF(new n.iNn(0.2, 0.2, 0.01), i), [0.15, 0.15, 0]]],
          YZ: [[new n.eaF(new n.iNn(0.2, 0.2, 0.01), i), [0, 0.15, 0.15], [0, Math.PI / 2, 0]]],
          XZ: [[new n.eaF(new n.iNn(0.2, 0.2, 0.01), i), [0.15, 0, 0.15], [-Math.PI / 2, 0, 0]]],
        },
        A = {
          START: [[new n.eaF(new n.Ufg(0.01, 2), s), null, null, null, "helper"]],
          END: [[new n.eaF(new n.Ufg(0.01, 2), s), null, null, null, "helper"]],
          DELTA: [
            [
              new n.N1A(
                ((e = new n.LoY()).setAttribute("position", new n.qtW([0, 0, 0, 1, 1, 1], 3)), e),
                s,
              ),
              null,
              null,
              null,
              "helper",
            ],
          ],
          X: [[new n.N1A(v, s), [-1e3, 0, 0], null, [1e6, 1, 1], "helper"]],
          Y: [[new n.N1A(v, s), [0, -1e3, 0], [0, 0, Math.PI / 2], [1e6, 1, 1], "helper"]],
          Z: [[new n.N1A(v, s), [0, 0, -1e3], [0, -Math.PI / 2, 0], [1e6, 1, 1], "helper"]],
        },
        I = {
          XYZE: [[new n.eaF(x(0.5, 1), f), null, [0, Math.PI / 2, 0]]],
          X: [[new n.eaF(x(0.5, 0.5), a)]],
          Y: [[new n.eaF(x(0.5, 0.5), o), null, [0, 0, -Math.PI / 2]]],
          Z: [[new n.eaF(x(0.5, 0.5), l), null, [0, Math.PI / 2, 0]]],
          E: [[new n.eaF(x(0.75, 1), d), null, [0, Math.PI / 2, 0]]],
        },
        P = { AXIS: [[new n.N1A(v, s), [-1e3, 0, 0], null, [1e6, 1, 1], "helper"]] },
        E = {
          XYZE: [[new n.eaF(new n.Gu$(0.25, 10, 8), i)]],
          X: [
            [new n.eaF(new n.O3Y(0.5, 0.1, 4, 24), i), [0, 0, 0], [0, -Math.PI / 2, -Math.PI / 2]],
          ],
          Y: [[new n.eaF(new n.O3Y(0.5, 0.1, 4, 24), i), [0, 0, 0], [Math.PI / 2, 0, 0]]],
          Z: [[new n.eaF(new n.O3Y(0.5, 0.1, 4, 24), i), [0, 0, 0], [0, 0, -Math.PI / 2]]],
          E: [[new n.eaF(new n.O3Y(0.75, 0.1, 2, 24), i)]],
        },
        M = {
          X: [
            [new n.eaF(y, a), [0.5, 0, 0], [0, 0, -Math.PI / 2]],
            [new n.eaF(w, a), [0, 0, 0], [0, 0, -Math.PI / 2]],
            [new n.eaF(y, a), [-0.5, 0, 0], [0, 0, Math.PI / 2]],
          ],
          Y: [
            [new n.eaF(y, o), [0, 0.5, 0]],
            [new n.eaF(w, o)],
            [new n.eaF(y, o), [0, -0.5, 0], [0, 0, Math.PI]],
          ],
          Z: [
            [new n.eaF(y, l), [0, 0, 0.5], [Math.PI / 2, 0, 0]],
            [new n.eaF(w, l), [0, 0, 0], [Math.PI / 2, 0, 0]],
            [new n.eaF(y, l), [0, 0, -0.5], [-Math.PI / 2, 0, 0]],
          ],
          XY: [[new n.eaF(new n.iNn(0.15, 0.15, 0.01), u), [0.15, 0.15, 0]]],
          YZ: [[new n.eaF(new n.iNn(0.15, 0.15, 0.01), c), [0, 0.15, 0.15], [0, Math.PI / 2, 0]]],
          XZ: [[new n.eaF(new n.iNn(0.15, 0.15, 0.01), h), [0.15, 0, 0.15], [-Math.PI / 2, 0, 0]]],
          XYZ: [[new n.eaF(new n.iNn(0.1, 0.1, 0.1), p)]],
        },
        S = {
          X: [
            [new n.eaF(new n.Ho_(0.2, 0, 0.6, 4), i), [0.3, 0, 0], [0, 0, -Math.PI / 2]],
            [new n.eaF(new n.Ho_(0.2, 0, 0.6, 4), i), [-0.3, 0, 0], [0, 0, Math.PI / 2]],
          ],
          Y: [
            [new n.eaF(new n.Ho_(0.2, 0, 0.6, 4), i), [0, 0.3, 0]],
            [new n.eaF(new n.Ho_(0.2, 0, 0.6, 4), i), [0, -0.3, 0], [0, 0, Math.PI]],
          ],
          Z: [
            [new n.eaF(new n.Ho_(0.2, 0, 0.6, 4), i), [0, 0, 0.3], [Math.PI / 2, 0, 0]],
            [new n.eaF(new n.Ho_(0.2, 0, 0.6, 4), i), [0, 0, -0.3], [-Math.PI / 2, 0, 0]],
          ],
          XY: [[new n.eaF(new n.iNn(0.2, 0.2, 0.01), i), [0.15, 0.15, 0]]],
          YZ: [[new n.eaF(new n.iNn(0.2, 0.2, 0.01), i), [0, 0.15, 0.15], [0, Math.PI / 2, 0]]],
          XZ: [[new n.eaF(new n.iNn(0.2, 0.2, 0.01), i), [0.15, 0, 0.15], [-Math.PI / 2, 0, 0]]],
          XYZ: [[new n.eaF(new n.iNn(0.2, 0.2, 0.2), i), [0, 0, 0]]],
        },
        _ = {
          X: [[new n.N1A(v, s), [-1e3, 0, 0], null, [1e6, 1, 1], "helper"]],
          Y: [[new n.N1A(v, s), [0, -1e3, 0], [0, 0, Math.PI / 2], [1e6, 1, 1], "helper"]],
          Z: [[new n.N1A(v, s), [0, 0, -1e3], [0, -Math.PI / 2, 0], [1e6, 1, 1], "helper"]],
        };
      function R(e) {
        let t = new n.B69();
        for (let r in e)
          for (let n = e[r].length; n--; ) {
            let i = e[r][n][0].clone(),
              s = e[r][n][1],
              a = e[r][n][2],
              o = e[r][n][3],
              l = e[r][n][4];
            ((i.name = r),
              (i.tag = l),
              s && i.position.set(s[0], s[1], s[2]),
              a && i.rotation.set(a[0], a[1], a[2]),
              o && i.scale.set(o[0], o[1], o[2]),
              i.updateMatrix());
            let c = i.geometry.clone();
            (c.applyMatrix4(i.matrix),
              (i.geometry = c),
              (i.renderOrder = 1 / 0),
              i.position.set(0, 0, 0),
              i.rotation.set(0, 0, 0),
              i.scale.set(1, 1, 1),
              t.add(i));
          }
        return t;
      }
      ((this.gizmo = {}),
        (this.picker = {}),
        (this.helper = {}),
        this.add((this.gizmo.translate = R(T))),
        this.add((this.gizmo.rotate = R(I))),
        this.add((this.gizmo.scale = R(M))),
        this.add((this.picker.translate = R(b))),
        this.add((this.picker.rotate = R(E))),
        this.add((this.picker.scale = R(S))),
        this.add((this.helper.translate = R(A))),
        this.add((this.helper.rotate = R(P))),
        this.add((this.helper.scale = R(_))),
        (this.picker.translate.visible = !1),
        (this.picker.rotate.visible = !1),
        (this.picker.scale.visible = !1));
    }
    updateMatrixWorld(e) {
      let t = "local" === ("scale" === this.mode ? "local" : this.space) ? this.worldQuaternion : P;
      ((this.gizmo.translate.visible = "translate" === this.mode),
        (this.gizmo.rotate.visible = "rotate" === this.mode),
        (this.gizmo.scale.visible = "scale" === this.mode),
        (this.helper.translate.visible = "translate" === this.mode),
        (this.helper.rotate.visible = "rotate" === this.mode),
        (this.helper.scale.visible = "scale" === this.mode));
      let r = [];
      r = (r = (r = r.concat(this.picker[this.mode].children)).concat(
        this.gizmo[this.mode].children,
      )).concat(this.helper[this.mode].children);
      for (let e = 0; e < r.length; e++) {
        let n,
          i = r[e];
        if (
          ((i.visible = !0),
          i.rotation.set(0, 0, 0),
          i.position.copy(this.worldPosition),
          (n = this.camera.isOrthographicCamera
            ? (this.camera.top - this.camera.bottom) / this.camera.zoom
            : this.worldPosition.distanceTo(this.cameraPosition) *
              Math.min((1.9 * Math.tan((Math.PI * this.camera.fov) / 360)) / this.camera.zoom, 7)),
          i.scale.set(1, 1, 1).multiplyScalar((n * this.size) / 4),
          "helper" === i.tag)
        ) {
          ((i.visible = !1),
            "AXIS" === i.name
              ? ((i.visible = !!this.axis),
                "X" === this.axis &&
                  (o.setFromEuler(x.set(0, 0, 0)),
                  i.quaternion.copy(t).multiply(o),
                  Math.abs(T.copy(S).applyQuaternion(t).dot(this.eye)) > 0.9 && (i.visible = !1)),
                "Y" === this.axis &&
                  (o.setFromEuler(x.set(0, 0, Math.PI / 2)),
                  i.quaternion.copy(t).multiply(o),
                  Math.abs(T.copy(_).applyQuaternion(t).dot(this.eye)) > 0.9 && (i.visible = !1)),
                "Z" === this.axis &&
                  (o.setFromEuler(x.set(0, Math.PI / 2, 0)),
                  i.quaternion.copy(t).multiply(o),
                  Math.abs(T.copy(R).applyQuaternion(t).dot(this.eye)) > 0.9 && (i.visible = !1)),
                "XYZE" === this.axis &&
                  (o.setFromEuler(x.set(0, Math.PI / 2, 0)),
                  T.copy(this.rotationAxis),
                  i.quaternion.setFromRotationMatrix(A.lookAt(b, T, _)),
                  i.quaternion.multiply(o),
                  (i.visible = this.dragging)),
                "E" === this.axis && (i.visible = !1))
              : "START" === i.name
                ? (i.position.copy(this.worldPositionStart), (i.visible = this.dragging))
                : "END" === i.name
                  ? (i.position.copy(this.worldPosition), (i.visible = this.dragging))
                  : "DELTA" === i.name
                    ? (i.position.copy(this.worldPositionStart),
                      i.quaternion.copy(this.worldQuaternionStart),
                      s
                        .set(1e-10, 1e-10, 1e-10)
                        .add(this.worldPositionStart)
                        .sub(this.worldPosition)
                        .multiplyScalar(-1),
                      s.applyQuaternion(this.worldQuaternionStart.clone().invert()),
                      i.scale.copy(s),
                      (i.visible = this.dragging))
                    : (i.quaternion.copy(t),
                      this.dragging
                        ? i.position.copy(this.worldPositionStart)
                        : i.position.copy(this.worldPosition),
                      this.axis && (i.visible = -1 !== this.axis.search(i.name))));
          continue;
        }
        (i.quaternion.copy(t),
          "translate" === this.mode || "scale" === this.mode
            ? ("X" === i.name &&
                Math.abs(T.copy(S).applyQuaternion(t).dot(this.eye)) > 0.99 &&
                (i.scale.set(1e-10, 1e-10, 1e-10), (i.visible = !1)),
              "Y" === i.name &&
                Math.abs(T.copy(_).applyQuaternion(t).dot(this.eye)) > 0.99 &&
                (i.scale.set(1e-10, 1e-10, 1e-10), (i.visible = !1)),
              "Z" === i.name &&
                Math.abs(T.copy(R).applyQuaternion(t).dot(this.eye)) > 0.99 &&
                (i.scale.set(1e-10, 1e-10, 1e-10), (i.visible = !1)),
              "XY" === i.name &&
                0.2 > Math.abs(T.copy(R).applyQuaternion(t).dot(this.eye)) &&
                (i.scale.set(1e-10, 1e-10, 1e-10), (i.visible = !1)),
              "YZ" === i.name &&
                0.2 > Math.abs(T.copy(S).applyQuaternion(t).dot(this.eye)) &&
                (i.scale.set(1e-10, 1e-10, 1e-10), (i.visible = !1)),
              "XZ" === i.name &&
                0.2 > Math.abs(T.copy(_).applyQuaternion(t).dot(this.eye)) &&
                (i.scale.set(1e-10, 1e-10, 1e-10), (i.visible = !1)))
            : "rotate" === this.mode &&
              (I.copy(t),
              T.copy(this.eye).applyQuaternion(o.copy(t).invert()),
              -1 !== i.name.search("E") &&
                i.quaternion.setFromRotationMatrix(A.lookAt(this.eye, b, _)),
              "X" === i.name &&
                (o.setFromAxisAngle(S, Math.atan2(-T.y, T.z)),
                o.multiplyQuaternions(I, o),
                i.quaternion.copy(o)),
              "Y" === i.name &&
                (o.setFromAxisAngle(_, Math.atan2(T.x, T.z)),
                o.multiplyQuaternions(I, o),
                i.quaternion.copy(o)),
              "Z" === i.name &&
                (o.setFromAxisAngle(R, Math.atan2(T.y, T.x)),
                o.multiplyQuaternions(I, o),
                i.quaternion.copy(o))),
          (i.visible = i.visible && (-1 === i.name.indexOf("X") || this.showX)),
          (i.visible = i.visible && (-1 === i.name.indexOf("Y") || this.showY)),
          (i.visible = i.visible && (-1 === i.name.indexOf("Z") || this.showZ)),
          (i.visible =
            i.visible && (-1 === i.name.indexOf("E") || (this.showX && this.showY && this.showZ))),
          (i.visible = i.visible && (-1 === i.name.indexOf("XY") || this.showXY)),
          (i.visible = i.visible && (-1 === i.name.indexOf("YZ") || this.showYZ)),
          (i.visible = i.visible && (-1 === i.name.indexOf("XZ") || this.showXZ)),
          (i.visible = i.visible && ("E" !== i.name || this.showE)),
          (i.visible = i.visible && ("XYZE" !== i.name || this.showXYZE)),
          (i.material._color = i.material._color || i.material.color.clone()),
          (i.material._opacity = i.material._opacity || i.material.opacity),
          i.material.color.copy(i.material._color),
          (i.material.opacity = i.material._opacity),
          this.enabled &&
            this.axis &&
            (i.name === this.axis
              ? (i.material.color.copy(this.materialLib.active.color), (i.material.opacity = 1))
              : this.axis.split("").some(function (e) {
                  return i.name === e;
                }) &&
                (i.material.color.copy(this.materialLib.active.color), (i.material.opacity = 1))));
      }
      super.updateMatrixWorld(e);
    }
  }
  class C extends n.eaF {
    constructor() {
      (super(
        new n.bdM(1e5, 1e5, 2, 2),
        new n.V9B({
          visible: !1,
          wireframe: !0,
          side: n.$EB,
          transparent: !0,
          opacity: 0.1,
          toneMapped: !1,
        }),
      ),
        (this.isTransformControlsPlane = !0),
        (this.type = "TransformControlsPlane"));
    }
    updateMatrixWorld(e) {
      let t = this.space;
      switch (
        (this.position.copy(this.worldPosition),
        "scale" === this.mode && (t = "local"),
        k.copy(S).applyQuaternion("local" === t ? this.worldQuaternion : P),
        N.copy(_).applyQuaternion("local" === t ? this.worldQuaternion : P),
        L.copy(R).applyQuaternion("local" === t ? this.worldQuaternion : P),
        T.copy(N),
        this.mode)
      ) {
        case "translate":
        case "scale":
          switch (this.axis) {
            case "X":
              (T.copy(this.eye).cross(k), E.copy(k).cross(T));
              break;
            case "Y":
              (T.copy(this.eye).cross(N), E.copy(N).cross(T));
              break;
            case "Z":
              (T.copy(this.eye).cross(L), E.copy(L).cross(T));
              break;
            case "XY":
              E.copy(L);
              break;
            case "YZ":
              E.copy(k);
              break;
            case "XZ":
              (T.copy(L), E.copy(N));
              break;
            case "XYZ":
            case "E":
              E.set(0, 0, 0);
          }
          break;
        default:
          E.set(0, 0, 0);
      }
      (0 === E.length()
        ? this.quaternion.copy(this.cameraQuaternion)
        : (M.lookAt(s.set(0, 0, 0), E, T), this.quaternion.setFromRotationMatrix(M)),
        super.updateMatrixWorld(e));
    }
  }
};
export default factory;
