// Webpack 94833
const factory = (e, t, i) => {
  i.d(t, { K: () => eo });
  var s = i(83102),
    r = i(54530),
    n = i(81467),
    a = i(24167),
    h = i(64411),
    o = i(43631),
    l = i(36649),
    p = i(52800),
    d = i(43336),
    g = i(97986),
    u = i(15727),
    c = i(48077),
    S = i(2311),
    f = i(19065),
    m = i(62227),
    y = i(84469),
    I = i(89658),
    C = i(65390),
    P = i(59830),
    w = i(58347),
    _ = i(75567),
    x = i(81962),
    T = i(54939),
    b = i(93286),
    v = i(46195),
    E = i(28879),
    k = i(23919),
    A = i(11421),
    B = i(4343),
    M = i(48877),
    F = i(69409),
    U = i(4599),
    R = i(20026),
    O = i(92599),
    z = i(1793),
    K = i(98466),
    L = i(49450),
    D = i(68935),
    V = i(32314),
    W = i(79224),
    H = i(98626),
    N = i(49402),
    Z = i(51286),
    G = i(8810),
    q = i(12318),
    X = i(99714),
    Y = i(73578),
    j = i(17858),
    Q = i(2642),
    $ = i(43502),
    J = i(31832),
    ee = i(40002),
    et = i(13004),
    ei = i(61307),
    es = i(78943),
    er = Object.defineProperty,
    en = Object.getOwnPropertyDescriptor,
    ea = (e, t, i, s) => {
      for (var r, n = s > 1 ? void 0 : s ? en(t, i) : t, a = e.length - 1; a >= 0; a--)
        (r = e[a]) && (n = (s ? r(t, i, n) : r(n)) || n);
      return (s && n && er(t, i, n), n);
    };
  let eh = {
    horizontal: { val: "x", min: "minX", max: "maxX", dim: "width" },
    vertical: { val: "y", min: "minY", max: "maxY", dim: "height" },
  };
  class eo extends h {
    id = (0, a.NF)();
    constructor({
      store: e,
      user: t,
      shapeUtils: i,
      bindingUtils: r,
      assetUtils: h,
      overlayUtils: g,
      tools: c,
      getContainer: S,
      cameraOptions: f,
      initialState: y,
      autoFocus: I,
      options: P,
      textOptions: w,
      getShapeVisibility: _,
      colorScheme: x,
      fontAssetUrls: T,
      themes: b,
      initialTheme: v,
    }) {
      (super(), (this._getShapeVisibility = _));
      let E = w ? { ...P, text: P?.text ?? w } : P;
      ((this.options = { ...C._, ...E }),
        (this.store = e),
        (this.history = new G.c({
          store: e,
          annotateError: (e) => {
            (this.annotateError(e, { origin: "history.batch", willCrashApp: !0 }), this.crash(e));
          },
        })),
        (this.snaps = new j.m(this)),
        (this._spatialIndex = new Q.i(this)),
        this.disposables.add(() => this._spatialIndex.dispose()),
        this.disposables.add(this.timers.dispose),
        this._cameraOptions.set({ ...u.zd, ...f, ...E?.camera }),
        (this.getContainer = S),
        (this._textOptions = (0, s.eU)("text options", E?.text ?? null)),
        (this.user = new et.f(t ?? (0, o.b)(), x ?? "light")),
        this.disposables.add(() => this.user.dispose()),
        (this.textMeasure = new $.T(this)),
        this.disposables.add(() => this.textMeasure.dispose()),
        (this._themeManager = new J.N(this, { themes: (0, J.P)(b), initial: v ?? "default" })),
        this.disposables.add(() => this._themeManager.dispose()),
        (this._tickManager = new ee.D(this)),
        this.disposables.add(() => this._tickManager.dispose()),
        this.disposables.add(() => {
          this._setCameraState("idle");
        }),
        (this.fonts = new Z.L(this, T)),
        this.disposables.add(() => this.fonts.dispose()),
        (this.inputs = new q.v(this)),
        this.disposables.add(() => this.inputs.dispose()),
        (this.performance = new X._(this)),
        this.disposables.add(() => this.performance.dispose()),
        (this.collaborators = new W.f(this)));
      class k extends es.y {
        static initial = y ?? "";
      }
      ((this.root = new k(this)),
        (this.root.children = {}),
        (this.markEventAsHandled = this.markEventAsHandled.bind(this)));
      let A = (0, d.u)(i),
        B = {},
        M = {},
        F = new Map();
      for (let e of A) {
        let t = new e(this);
        B[e.type] = t;
        let i = (0, n.lg)(e.props ?? {});
        for (let t of ((M[e.type] = i), i.keys()))
          if (F.has(t.id)) {
            if (F.get(t.id) !== t)
              throw Error(
                `Multiple style props with id "${t.id}" in use. Style prop IDs must be unique.`,
              );
          } else F.set(t.id, t);
      }
      ((this.shapeUtils = B), (this.styleProps = M));
      let U = {};
      for (let e of A) {
        let t = e.handledAssetTypes;
        if (t) for (let i of t) U[i] = B[e.type];
      }
      this._shapeUtilsByAssetType = U;
      let R = (0, p.t)(r),
        O = {};
      for (let e of R) {
        let t = new e(this);
        O[e.type] = t;
      }
      if (((this.bindingUtils = O), h)) {
        let e = (0, l.U)(h),
          t = {};
        for (let i of e) {
          let e = new i(this);
          t[i.type] = e;
        }
        this.assetUtils = t;
      }
      for (let e of [...c]) {
        if ((0, a.mQ)(this.root.children, e.id))
          throw Error(`Can't override tool with id "${e.id}"`);
        this.root.children[e.id] = new e(this, this.root);
      }
      if (
        ((this.scribbles = new Y.y(this)),
        (this.overlays = new ei.Q(this)),
        this.disposables.add(() => this.overlays.dispose()),
        g)
      )
        for (let e of g) {
          let t = new e(this);
          this.overlays.registerUtil(t);
        }
      let z = (e, t) => {
        let i = null,
          s = e.selectedShapeIds.filter((e) => !t.has(e));
        s.length !== e.selectedShapeIds.length && (i || (i = { ...e }), (i.selectedShapeIds = s));
        let r = e.erasingShapeIds.filter((e) => !t.has(e));
        (r.length !== e.erasingShapeIds.length && (i || (i = { ...e }), (i.erasingShapeIds = r)),
          e.hoveredShapeId &&
            t.has(e.hoveredShapeId) &&
            (i || (i = { ...e }), (i.hoveredShapeId = null)),
          e.editingShapeId &&
            t.has(e.editingShapeId) &&
            (i || (i = { ...e }), (i.editingShapeId = null)),
          e.croppingShapeId &&
            t.has(e.croppingShapeId) &&
            (i || (i = { ...e }), (i.croppingShapeId = null)));
        let n = e.hintingShapeIds.filter((e) => !t.has(e));
        return (
          n.length !== e.hintingShapeIds.length && (i || (i = { ...e }), (i.hintingShapeIds = n)),
          e.focusedGroupId &&
            t.has(e.focusedGroupId) &&
            (i || (i = { ...e }), (i.focusedGroupId = null)),
          i
        );
      };
      this.sideEffects = this.store.sideEffects;
      let K = new Map(),
        V = new Set(),
        er = new Set(),
        en = new Set(),
        ea = new Set();
      if (
        (this.disposables.add(
          this.sideEffects.registerOperationCompleteHandler(() => {
            let e = V.size ? new Set(V) : null;
            if ((V.clear(), e)) {
              let t = (0, a.oE)(this.getPageStates().map((t) => z(t, e)));
              t.length && this.store.put(t);
            }
            let t = new Set(en);
            for (let e of (en.clear(), er)) {
              if ((er.delete(e), t.has(e))) continue;
              let i = this.getShape(e);
              if (!i) continue;
              let s = this.getShapeUtil(i),
                r = s.onChildrenChange?.(i);
              r?.length && this.updateShapes(r);
            }
            if (ea.size) {
              let e = ea;
              for (let t of ((ea = new Set()), e)) {
                let e = this.getBindingUtil(t);
                e.onOperationComplete?.();
              }
            }
            if (K.size) {
              let e = K;
              for (let t of ((K = new Map()), e.values()))
                this.getBindingUtil(t.binding).onAfterDelete?.(t);
            }
            this.emit("update");
          }),
        ),
        this.disposables.add(
          this.sideEffects.register({
            shape: {
              afterCreate: (e) => {
                (en.add(e.id), e.parentId && (0, n.vc)(e.parentId) && er.add(e.parentId));
              },
              afterChange: (e, t) => {
                for (let i of this.getBindingsInvolvingShape(t))
                  (ea.add(i.type),
                    i.fromId === t.id &&
                      this.getBindingUtil(i).onAfterChangeFromShape?.({
                        binding: i,
                        shapeBefore: e,
                        shapeAfter: t,
                        reason: "self",
                      }),
                    i.toId === t.id &&
                      this.getBindingUtil(i).onAfterChangeToShape?.({
                        binding: i,
                        shapeBefore: e,
                        shapeAfter: t,
                        reason: "self",
                      }));
                if (e.parentId !== t.parentId) {
                  let e = (e) => {
                    let t = this.getShape(e);
                    if (t)
                      for (let e of this.getBindingsInvolvingShape(t))
                        (ea.add(e.type),
                          e.fromId === t.id &&
                            this.getBindingUtil(e).onAfterChangeFromShape?.({
                              binding: e,
                              shapeBefore: t,
                              shapeAfter: t,
                              reason: "ancestry",
                            }),
                          e.toId === t.id &&
                            this.getBindingUtil(e).onAfterChangeToShape?.({
                              binding: e,
                              shapeBefore: t,
                              shapeAfter: t,
                              reason: "ancestry",
                            }));
                  };
                  (e(t.id), this.visitDescendants(t.id, e));
                }
                if (e.parentId !== t.parentId && (0, n.xh)(t.parentId)) {
                  let i = new Set([e.id]);
                  for (let s of (this.visitDescendants(e.id, (e) => {
                    i.add(e);
                  }),
                  this.getPageStates())) {
                    if (s.pageId === t.parentId) continue;
                    let e = z(s, i);
                    e && this.store.put([e]);
                  }
                }
                (e.parentId && (0, n.vc)(e.parentId) && er.add(e.parentId),
                  t.parentId !== e.parentId && (0, n.vc)(t.parentId) && er.add(t.parentId));
              },
              beforeDelete: (e) => {
                if (V.has(e.id)) return;
                (e.parentId && (0, n.vc)(e.parentId) && er.add(e.parentId), V.add(e.id));
                let t = [];
                for (let i of this.getBindingsInvolvingShape(e)) {
                  (ea.add(i.type), t.push(i.id));
                  let s = this.getBindingUtil(i);
                  i.fromId === e.id
                    ? (s.onBeforeIsolateToShape?.({ binding: i, removedShape: e }),
                      s.onBeforeDeleteFromShape?.({ binding: i, shape: e }))
                    : (s.onBeforeIsolateFromShape?.({ binding: i, removedShape: e }),
                      s.onBeforeDeleteToShape?.({ binding: i, shape: e }));
                }
                t.length && this.store.remove(t);
              },
            },
            binding: {
              beforeCreate: (e) => {
                let t = this.getBindingUtil(e).onBeforeCreate?.({ binding: e });
                return t || e;
              },
              afterCreate: (e) => {
                (ea.add(e.type), this.getBindingUtil(e).onAfterCreate?.({ binding: e }));
              },
              beforeChange: (e, t) => {
                let i = this.getBindingUtil(t).onBeforeChange?.({
                  bindingBefore: e,
                  bindingAfter: t,
                });
                return i || t;
              },
              afterChange: (e, t) => {
                (ea.add(t.type),
                  this.getBindingUtil(t).onAfterChange?.({ bindingBefore: e, bindingAfter: t }));
              },
              beforeDelete: (e) => {
                this.getBindingUtil(e).onBeforeDelete?.({ binding: e });
              },
              afterDelete: (e) => {
                (this.getBindingUtil(e).onAfterDelete?.({ binding: e }), ea.add(e.type));
              },
            },
            page: {
              afterCreate: (e) => {
                let t = n.Xu.createId(e.id),
                  i = n.jA.createId(e.id);
                (this.store.has(t) || this.store.put([n.Xu.create({ id: t })]),
                  this.store.has(i) || this.store.put([n.jA.create({ id: i, pageId: e.id })]));
              },
              afterDelete: (e, t) => {
                if (this.getInstanceState()?.currentPageId === e.id) {
                  let i = this.getPages().find((t) => t.id !== e.id)?.id;
                  i
                    ? this.store.put([{ ...this.getInstanceState(), currentPageId: i }])
                    : "user" === t && this.store.ensureStoreIsUsable();
                }
                let i = n.Xu.createId(e.id),
                  s = n.jA.createId(e.id);
                this.store.remove([i, s]);
              },
            },
            instance: {
              afterChange: (e, t, i) => {
                if (!this.store.has(t.currentPageId)) {
                  let s = this.store.has(e.currentPageId)
                    ? e.currentPageId
                    : this.getPages()[0]?.id;
                  s
                    ? this.store.update(t.id, (e) => ({ ...e, currentPageId: s }))
                    : "user" === i && this.store.ensureStoreIsUsable();
                }
              },
            },
            instance_page_state: {
              afterChange: (e, t) => {
                if (
                  (e?.focusedGroupId !== t?.focusedGroupId && this.cancelDoubleClick(),
                  e?.selectedShapeIds !== t?.selectedShapeIds)
                ) {
                  let e = new Set(t.selectedShapeIds),
                    i = t.selectedShapeIds.filter((t) => {
                      let i = this.getShape(t)?.parentId;
                      for (; (0, n.vc)(i); ) {
                        if (e.has(i)) return !1;
                        i = this.getShape(i)?.parentId;
                      }
                      return !0;
                    }),
                    s = null;
                  if (i.length > 0) {
                    let e = this.findCommonAncestor(
                      (0, a.oE)(i.map((e) => this.getShape(e))),
                      (e) => this.isShapeOfType(e, "group"),
                    );
                    e && (s = e);
                  } else t?.focusedGroupId && (s = t.focusedGroupId);
                  (i.length !== t.selectedShapeIds.length || s !== t.focusedGroupId) &&
                    this.store.put([{ ...t, selectedShapeIds: i, focusedGroupId: s ?? null }]);
                }
              },
            },
          }),
        ),
        (this._currentPageShapeIds = (0, D.A)(this.store, () => this.getCurrentPageId())),
        (this._parentIdsToChildIds = (0, L.i)(this.store)),
        this.disposables.add(
          this.store.listen((e) => {
            this.emit("change", e);
          }),
        ),
        this.disposables.add(this.history.dispose),
        this.run(
          () => {
            (this.store.ensureStoreIsUsable(),
              this._updateCurrentPageState({
                editingShapeId: null,
                hoveredShapeId: null,
                erasingShapeIds: [],
              }));
          },
          { history: "ignore" },
        ),
        y && void 0 === this.root.children[y])
      )
        throw Error(`No state found for initialState "${y}".`);
      if (
        (this.root.enter(void 0, "initial"),
        (this.edgeScrollManager = new H.w(this)),
        (this.focusManager = new N.c(this, I)),
        this.disposables.add(() => this.focusManager.dispose()),
        this.getInstanceState().followingUserId && this.stopFollowingUser(),
        this.on("tick", this._flushEventsForTick),
        this.on("mount", () => {
          (this._isMounted.set(!0), (0, m.VK)(this));
        }),
        this.on("unmount", () => {
          (this._isMounted.set(!1), (0, m.KQ)(this));
        }),
        this.timers.requestAnimationFrame(() => {
          this._tickManager.start();
        }),
        (this.performanceTracker = new a.f6()),
        this.store.props.collaboration?.mode)
      ) {
        let e = this.store.props.collaboration.mode;
        this.disposables.add(
          (0, s.wv)("update collaboration mode", () => {
            let t = "readonly" === e.get();
            (0, s.Pm)(() => this._updateInstanceState({ isReadonly: t }, { history: "ignore" }));
          }),
        );
      }
      this.disposables.add(
        (0, s.wv)("sync current user record", () => {
          let e = this.store.props.users.currentUser.get();
          e && this._ensureUserRecord(e);
        }),
      );
    }
    _getShapeVisibility;
    getIsShapeHiddenCache() {
      return this._getShapeVisibility
        ? this.store.createComputedCache("isShapeHidden", (e) => {
            let t = this._getShapeVisibility(e, this);
            return !n.tv.isId(e.parentId) && this.isShapeHidden(e.parentId)
              ? "visible" !== t
              : "hidden" === t;
          })
        : null;
    }
    isShapeHidden(e) {
      return (
        !!this._getShapeVisibility &&
        !!this.getIsShapeHiddenCache().get("string" == typeof e ? e : e.id)
      );
    }
    options;
    licenseManager;
    contextId = (0, a.NF)();
    store;
    root;
    setTool(e, t) {
      if (((t ??= this.root), (0, a.mQ)(t.children, e.id)))
        throw Error(`Can't override tool with id "${e.id}"`);
      t.children[e.id] = new e(this, t);
    }
    removeTool(e, t) {
      ((t ??= this.root), (0, a.mQ)(t.children, e.id) && delete t.children[e.id]);
    }
    disposables = new Set();
    isDisposed = !1;
    _isMounted = (0, s.eU)("isMounted", !1);
    getIsMounted() {
      return this._isMounted.get();
    }
    _tickManager;
    inputs;
    snaps;
    performance;
    _spatialIndex;
    timers = I.s.forContext(this.contextId);
    collaborators;
    user;
    _themeManager;
    textMeasure;
    fonts;
    scribbles;
    overlays;
    sideEffects;
    edgeScrollManager;
    focusManager;
    getContainer;
    getContainerDocument() {
      return this.getContainer().ownerDocument;
    }
    getContainerWindow() {
      return (0, c.mD)(this.getContainer());
    }
    dispose() {
      (this._isMounted.get() && this.emit("unmount"),
        (0, m.KQ)(this),
        this.stopCameraAnimation(),
        this.getInstanceState().followingUserId && this.stopFollowingUser(),
        this.disposables.forEach((e) => e()),
        this.disposables.clear(),
        this.menus.clearOpenMenus(),
        this.store.dispose(),
        (this.isDisposed = !0),
        this.emit("dispose"),
        this.removeAllListeners());
    }
    getColorMode() {
      return this._themeManager.getColorMode();
    }
    setColorMode(e) {
      return (this.user.updateUserPreferences({ colorScheme: e }), this);
    }
    getCurrentThemeId() {
      return this._themeManager.getCurrentThemeId();
    }
    getCurrentTheme() {
      return this._themeManager.getCurrentTheme();
    }
    setCurrentTheme(e) {
      return (this._themeManager.setCurrentTheme(e), this);
    }
    getThemes() {
      return this._themeManager.getThemes();
    }
    getTheme(e) {
      return this._themeManager.getTheme(e);
    }
    updateThemes(e) {
      return (this._themeManager.updateThemes(e), this);
    }
    updateTheme(e) {
      return (this._themeManager.updateTheme(e), this);
    }
    shapeUtils;
    _shapeUtilsByAssetType = {};
    styleProps;
    getShapeUtil(e) {
      let t = "string" == typeof e ? e : e.type,
        i = (0, a.g5)(this.shapeUtils, t);
      if (!i) throw Error(`No shape util found for type "${t}"`);
      return i;
    }
    hasShapeUtil(e) {
      let t = "string" == typeof e ? e : e.type;
      return (0, a.mQ)(this.shapeUtils, t);
    }
    getShapeUtilForAssetType(e) {
      return (0, a.g5)(this._shapeUtilsByAssetType, e);
    }
    bindingUtils;
    getBindingUtil(e) {
      let t = "string" == typeof e ? e : e.type,
        i = (0, a.g5)(this.bindingUtils, t);
      return ((0, a.vA)(i, `No binding util found for type "${t}"`), i);
    }
    assetUtils = {};
    getAssetUtil(e) {
      let t = "string" == typeof e ? e : e.type,
        i = (0, a.g5)(this.assetUtils, t);
      return ((0, a.vA)(i, `No asset util found for type "${t}"`), i);
    }
    hasAssetUtil(e) {
      let t = "string" == typeof e ? e : e.type;
      return (0, a.mQ)(this.assetUtils, t);
    }
    getAssetUtilForMimeType(e) {
      for (let t of Object.values(this.assetUtils)) if (t && t.acceptsMimeType(e)) return t;
      return null;
    }
    history;
    undo() {
      return (
        this._flushEventsForTick(0),
        this.complete(),
        this.history.undo(),
        this.performance._notifyUndoRedo(
          "undo",
          this.history.getNumUndos(),
          this.history.getNumRedos(),
        ),
        this
      );
    }
    canUndo() {
      return this.history.getNumUndos() > 0;
    }
    getCanUndo() {
      return this.canUndo();
    }
    redo() {
      return (
        this._flushEventsForTick(0),
        this.complete(),
        this.history.redo(),
        this.performance._notifyUndoRedo(
          "redo",
          this.history.getNumUndos(),
          this.history.getNumRedos(),
        ),
        this
      );
    }
    canRedo() {
      return this.history.getNumRedos() > 0;
    }
    getCanRedo() {
      return this.canRedo();
    }
    clearHistory() {
      return (this.history.clear(), this);
    }
    markHistoryStoppingPoint(e) {
      let t = `[${e ?? "stop"}]_${(0, a.NF)()}`;
      return (this.history._mark(t), t);
    }
    getMarkIdMatching(e) {
      return this.history.getMarkIdMatching(e);
    }
    isReplayingHistory() {
      return this.history.isReplaying();
    }
    squashToMark(e) {
      return (this.history.squashToMark(e), this);
    }
    bail() {
      return (this.history.bail(), this);
    }
    bailToMark(e) {
      return (this.history.bailToMark(e), this);
    }
    _shouldIgnoreShapeLock = !1;
    run(e, t) {
      let i = this._shouldIgnoreShapeLock;
      this._shouldIgnoreShapeLock = t?.ignoreShapeLock ?? i;
      try {
        this.history.batch(e, t);
      } finally {
        this._shouldIgnoreShapeLock = i;
      }
      return this;
    }
    annotateError(e, { origin: t, willCrashApp: i, tags: s, extras: r }) {
      let n = this.createErrorAnnotations(t, i);
      return (
        (0, a.TF)(e, { tags: { ...n.tags, ...s }, extras: { ...n.extras, ...r } }),
        i && this.store.markAsPossiblyCorrupted(),
        this
      );
    }
    createErrorAnnotations(e, t) {
      try {
        let i = this.getEditingShapeId();
        return {
          tags: { origin: e, willCrashApp: t },
          extras: {
            activeStateNode: this.root.getPath(),
            selectedShapes: this.getSelectedShapes().map((e) => {
              let { props: t, ...i } = e,
                { text: s, richText: r, ...n } = t;
              return { ...i, props: n };
            }),
            selectionCount: this.getSelectedShapes().length,
            editingShape: i ? this.getShape(i) : void 0,
            inputs: this.inputs.toJson(),
            pageState: this.getCurrentPageState(),
            instanceState: this.getInstanceState(),
            collaboratorCount: this.getCollaboratorsOnCurrentPage().length,
          },
        };
      } catch {
        return { tags: { origin: e, willCrashApp: t }, extras: {} };
      }
    }
    _crashingError = null;
    getCrashingError() {
      return this._crashingError;
    }
    crash(e) {
      return (
        (this._crashingError = e),
        this.store.markAsPossiblyCorrupted(),
        this.emit("crash", { error: e }),
        this
      );
    }
    getPath() {
      return this.root.getPath().split("root.")[1];
    }
    isIn(e) {
      let t = e.split(".").reverse(),
        i = this.root;
      for (; t.length > 0; ) {
        let e = t.pop();
        if (!e) return !0;
        let s = i.getCurrent();
        if (s?.id === e) {
          if (0 === t.length) return !0;
          i = s;
          continue;
        }
        break;
      }
      return !1;
    }
    isInAny(...e) {
      return e.some((e) => this.isIn(e));
    }
    setCurrentTool(e, t = {}) {
      return (this.root.transition(e, t), this);
    }
    getCurrentTool() {
      return this.root.getCurrent();
    }
    getCurrentToolId() {
      let e = this.getCurrentTool();
      return e ? (e.getCurrentToolIdMask() ?? e.id) : "";
    }
    getStateDescendant(e) {
      let t = e.split(".").reverse(),
        i = this.root;
      for (; t.length > 0; ) {
        let e = t.pop();
        if (!e) break;
        let s = i.children?.[e];
        if (!s) return;
        i = s;
      }
      return i;
    }
    getDocumentSettings() {
      return this.store.get(n.yI);
    }
    updateDocumentSettings(e) {
      return (
        this.getIsReadonly() ||
          this.run(
            () => {
              this.store.put([{ ...this.getDocumentSettings(), ...e }]);
            },
            { history: "ignore" },
          ),
        this
      );
    }
    getInstanceState() {
      return this.store.get(n.O9);
    }
    updateInstanceState(e, t) {
      return (
        this._updateInstanceState(e, { history: "ignore", ...t }),
        void 0 !== e.isChangingStyle &&
          (this.timers.clearTimeout(this._isChangingStyleTimeout),
          !0 === e.isChangingStyle &&
            (this._isChangingStyleTimeout = this.timers.setTimeout(() => {
              this._updateInstanceState({ isChangingStyle: !1 }, { history: "ignore" });
            }, 1e3))),
        this
      );
    }
    _updateInstanceState(e, t) {
      this.run(() => {
        this.store.put([{ ...this.getInstanceState(), ...e }]);
      }, t);
    }
    _isChangingStyleTimeout = -1;
    menus = y.N.forContext(this.contextId);
    setCursor(e) {
      let t = this.getInstanceState().cursor;
      return (
        ((void 0 === e.type || e.type === t.type) &&
          (void 0 === e.rotation || e.rotation === t.rotation)) ||
          this.updateInstanceState({ cursor: { ...t, ...e } }),
        this
      );
    }
    getPageStates() {
      return this._getPageStatesQuery().get();
    }
    _getPageStatesQuery() {
      return this.store.query.records("instance_page_state");
    }
    getCurrentPageState() {
      return this.store.get(this._getCurrentPageStateId());
    }
    _getCurrentPageStateId() {
      return n.jA.createId(this.getCurrentPageId());
    }
    updateCurrentPageState(e) {
      return (this._updateCurrentPageState(e), this);
    }
    _updateCurrentPageState(e) {
      this.store.update(e.id ?? this.getCurrentPageState().id, (t) => ({ ...t, ...e }));
    }
    getSelectedShapeIds() {
      return this.getCurrentPageState().selectedShapeIds;
    }
    getSelectedShapes() {
      return (0, a.oE)(this.getSelectedShapeIds().map((e) => this.store.get(e)));
    }
    setSelectedShapes(e) {
      return this.run(
        () => {
          let t = e.map((e) => ("string" == typeof e ? e : e.id)),
            { selectedShapeIds: i } = this.getCurrentPageState(),
            s = new Set(i);
          if (t.length === s.size && t.every((e) => s.has(e))) return null;
          this.store.put([{ ...this.getCurrentPageState(), selectedShapeIds: t }]);
        },
        { history: "record-preserveRedoStack" },
      );
    }
    isAncestorSelected(e) {
      let t = "string" == typeof e ? e : (e?.id ?? null),
        i = this.getShape(t);
      if (!i) return !1;
      let s = this.getSelectedShapeIds();
      return !!this.findShapeAncestor(i, (e) => s.includes(e.id));
    }
    select(...e) {
      let t = ed(e);
      return (this.setSelectedShapes(t), this);
    }
    deselect(...e) {
      let t = ed(e),
        i = this.getSelectedShapeIds();
      return (
        i.length > 0 && t.length > 0 && this.setSelectedShapes(i.filter((e) => !t.includes(e))),
        this
      );
    }
    selectAll() {
      let e = null,
        t = this.getSelectedShapeIds();
      if (t.length > 0)
        for (let i of t) {
          let t = this.getShape(i);
          if (t) {
            if (null === e) e = t.parentId;
            else if (e !== t.parentId) return this;
          }
        }
      e || (e = this.getCurrentPageId());
      let i = this.getSortedChildIdsForParent(e);
      return (
        i.length <= 0 || this.setSelectedShapes(i.filter((e) => !this.getShape(e)?.isLocked)),
        this
      );
    }
    selectAdjacentShape(e) {
      let t,
        i = this.getSelectedShapeIds(),
        s = i[0] ? this.getShape(i[0])?.parentId : null,
        r = s && i.every((e) => this.getShape(e)?.parentId === s) && !(0, n.xh)(s),
        a = this.getCurrentPageShapes().filter(
          (e) => !this.isShapeOrAncestorLocked(e) && (r ? e.parentId === s : (0, n.xh)(e.parentId)),
        ),
        h = this._getShapesInReadingOrder(a),
        o = 1 === i.length ? i[0] : h.find((e) => i.includes(e.id))?.id;
      if ("next" === e || "prev" === e) {
        let i = h.map((e) => e.id);
        if (0 === i.length) return;
        let s = o ? i.indexOf(o) : -1,
          r = ((-1 === s && "prev" === e ? 0 : s) + ("next" === e ? 1 : -1) + i.length) % i.length;
        t = i[r];
      } else {
        if (!o) return;
        t = this.getNearestAdjacentShape(a, o, e);
      }
      let l = this.getShape(t);
      l && this._selectShapesAndZoom([l.id]);
    }
    getCurrentPageShapesInReadingOrder() {
      let e = this.getCurrentPageShapes().filter((e) => (0, n.xh)(e.parentId));
      return this._getShapesInReadingOrder(e);
    }
    _getShapesInReadingOrder(e) {
      let t = e.filter((e) => this.getShapeUtil(e).canTabTo(e));
      if (t.length <= 1) return t;
      let i = t.map((e) => ({ shape: e, center: this.getShapePageBounds(e).center }));
      i.sort((e, t) => e.center.y - t.center.y);
      let s = [];
      for (let e of i) {
        let t = -1;
        for (let i = s.length - 1; i >= 0; i--) {
          let r = s[i],
            n = r[r.length - 1];
          if (100 > Math.abs(e.center.y - n.center.y)) {
            t = i;
            break;
          }
        }
        -1 === t ? s.push([e]) : s[t].push(e);
      }
      for (let e of s) e.sort((e, t) => e.center.x - t.center.x);
      for (let e of s)
        if (!(e.length <= 2))
          for (let t = 0; t < e.length - 2; t++) {
            let i = e[t],
              s = e[t + 1],
              r = e[t + 2],
              n = v.l.Dist2(i.center, s.center);
            v.l.Dist2(i.center, r.center) < 0.9 * n &&
              20 >= Math.abs(v.l.Angle(i.center, r.center) * (180 / Math.PI)) &&
              ([e[t + 1], e[t + 2]] = [e[t + 2], e[t + 1]]);
          }
      return s.flat().map((e) => e.shape);
    }
    getNearestAdjacentShape(e, t, i) {
      let s = { right: 0, left: 180, down: 90, up: 270 },
        r = this.getShape(t);
      if (!r) return t;
      let n = e.filter((e) => this.getShapeUtil(e).canTabTo(e) && e.id !== t);
      if (!n.length) return t;
      let h = this.getShapePageBounds(r).center,
        o = n
          .map((e) => ({ shape: e, center: this.getShapePageBounds(e).center }))
          .filter(({ center: e }) => {
            let t = e.x > h.x,
              s = e.y > h.y,
              r = e.x - h.x,
              n = e.y - h.y,
              a = Math.abs(n) < 2 * Math.abs(r),
              o = Math.abs(r) < 2 * Math.abs(n);
            return "left" === i || "right" === i
              ? a && ("right" === i ? t : !t)
              : "up" === i || "down" === i
                ? o && ("down" === i ? s : !s)
                : void 0;
          });
      return 0 === o.length
        ? t
        : (0, a.wq)(o, ({ center: e }) => {
            let t = v.l.Dist(h, e),
              r = ["left", "right"].includes(i) ? "x" : "y",
              n = Math.abs(e[r] - h[r]),
              a = ["left", "right"].includes(i) ? "y" : "x",
              o = Math.abs(e[a] - h[a]),
              l = Math.abs(((v.l.Angle(h, e) * (180 / Math.PI) + 360) % 360) - s[i]);
            return +t + 2 * o + (t - n) * 1.5 + 0.5 * Math.min(l, 360 - l);
          }).shape.id;
    }
    selectParentShape() {
      let e = this.getOnlySelectedShape();
      if (!e) return;
      let t = this.getShape(e.parentId);
      t && this._selectShapesAndZoom([t.id]);
    }
    selectFirstChildShape() {
      let e = this.getSelectedShapes();
      if (!e.length) return;
      let t = e[0],
        i = (0, a.oE)(this.getSortedChildIdsForParent(t.id).map((e) => this.getShape(e))),
        s = this._getShapesInReadingOrder(i);
      0 !== s.length && this._selectShapesAndZoom([s[0].id]);
    }
    _selectShapesAndZoom(e) {
      (this.setSelectedShapes(e),
        this.zoomToSelectionIfOffscreen(256, {
          animation: { duration: this.options.animationMediumMs },
          inset: 0,
        }));
    }
    selectNone() {
      return (this.getSelectedShapeIds().length > 0 && this.setSelectedShapes([]), this);
    }
    getOnlySelectedShapeId() {
      return this.getOnlySelectedShape()?.id ?? null;
    }
    getOnlySelectedShape() {
      let e = this.getSelectedShapes();
      return 1 === e.length ? e[0] : null;
    }
    getShapesPageBounds(e) {
      let t = (0, a.oE)(e.map((e) => this.getShapePageBounds(e)));
      return 0 === t.length ? null : P.az.Common(t);
    }
    getSelectionPageBounds() {
      return this.getShapesPageBounds(this.getSelectedShapeIds());
    }
    getSelectionScreenBounds() {
      let e = this.getSelectionPageBounds();
      if (!e) return;
      let { x: t, y: i } = this.pageToScreen(e.point),
        s = this.getZoomLevel();
      return new P.az(t, i, e.width * s, e.height * s);
    }
    getShapesSharedRotation(e) {
      let t = 0;
      for (let i = 0, s = e.length; i < s; i++) {
        let s = this.getShapePageTransform(e[i]).rotation();
        if (0 === i) t = s;
        else if (s !== t) return 0;
      }
      return t;
    }
    getSelectionRotation() {
      return this.getShapesSharedRotation(this.getSelectedShapeIds());
    }
    getShapesRotatedPageBounds(e) {
      if (0 === e.length) return;
      let t = this.getShapesSharedRotation(e);
      if (0 === t) return this.getShapesPageBounds(e) ?? void 0;
      if (1 === e.length) {
        let t = this.getShapeGeometry(e[0]).bounds.clone();
        return ((t.point = this.getShapePageTransform(e[0]).applyToPoint(t.point)), t);
      }
      let i = P.az.FromPoints(
        e
          .flatMap((e) =>
            this.getShapePageTransform(e).applyToPoints(this.getShapeGeometry(e).bounds.corners),
          )
          .map((e) => e.rot(-t)),
      );
      return ((i.point = i.point.rot(t)), i);
    }
    getSelectionRotatedPageBounds() {
      return this.getShapesRotatedPageBounds(this.getSelectedShapeIds());
    }
    getSelectionRotatedScreenBounds() {
      let e = this.getSelectionRotatedPageBounds();
      if (!e) return;
      let t = this.getViewportScreenBounds(),
        { x: i, y: s, z: r } = this.getCamera();
      return new P.az((e.x + i) * r + t.x, (e.y + s) * r + t.y, e.width * r, e.height * r);
    }
    getFocusedGroupId() {
      return this.getCurrentPageState().focusedGroupId ?? this.getCurrentPageId();
    }
    getFocusedGroup() {
      let e = this.getFocusedGroupId();
      return e ? this.getShape(e) : void 0;
    }
    setFocusedGroup(e) {
      let t = "string" == typeof e ? e : (e?.id ?? null);
      if (null !== t) {
        let e = this.getShape(t);
        if (!e) throw Error(`Editor.setFocusedGroup: Shape with id ${t} does not exist`);
        if (!this.isShapeOfType(e, "group"))
          throw Error(
            `Editor.setFocusedGroup: Cannot set focused group to shape of type ${e.type}`,
          );
      }
      return t === this.getFocusedGroupId()
        ? this
        : this.run(
            () => {
              this.store.update(this.getCurrentPageState().id, (e) => ({
                ...e,
                focusedGroupId: t,
              }));
            },
            { history: "record-preserveRedoStack" },
          );
    }
    popFocusedGroupId() {
      let e = this.getFocusedGroup();
      if (e) {
        let t = this.findShapeAncestor(e, (e) => this.isShapeOfType(e, "group"));
        (this.setFocusedGroup(t?.id ?? null), this.select(e.id));
      } else (this.setFocusedGroup(null), this.selectNone());
      return this;
    }
    getEditingShapeId() {
      return this.getCurrentPageState().editingShapeId;
    }
    getEditingShape() {
      let e = this.getEditingShapeId();
      return e ? this.getShape(e) : void 0;
    }
    canEditShape(e, t) {
      let i = "string" == typeof e ? e : (e?.id ?? null);
      if (!i || i === this.getEditingShapeId()) return !1;
      let s = this.getShape(i);
      if (!s) return !1;
      let r = this.getShapeUtil(s);
      return !(
        !r.canEdit(s, t ?? { type: "unknown" }) ||
        (this.getIsReadonly() && !r.canEditInReadonly(s)) ||
        (this.isShapeOrAncestorLocked(s) && !r.canEditWhileLocked(s))
      );
    }
    setEditingShape(e) {
      let t = "string" == typeof e ? e : (e?.id ?? null);
      return (
        (t && !this.canEditShape(t)) ||
          this.run(() => {
            let e = this.getEditingShapeId();
            if (e) {
              let t = this.getShape(e);
              t && this.getShapeUtil(t).onEditEnd?.(t);
            }
            this.run(
              () => {
                if (
                  (this._updateCurrentPageState({ editingShapeId: null }),
                  this._currentRichTextEditor.set(null),
                  !t)
                )
                  return;
                (this.select(t), this._updateCurrentPageState({ editingShapeId: t }));
                let e = this.getShape(t);
                this.getShapeUtil(e).onEditStart?.(e);
              },
              { history: "ignore" },
            );
          }),
        this
      );
    }
    _currentRichTextEditor = (0, s.eU)("rich text editor", null);
    getRichTextEditor() {
      return this._currentRichTextEditor.get();
    }
    setRichTextEditor(e) {
      return (this._currentRichTextEditor.set(e), this);
    }
    getHoveredShapeId() {
      return this.getCurrentPageState().hoveredShapeId;
    }
    getHoveredShape() {
      let e = this.getHoveredShapeId();
      return e ? this.getShape(e) : void 0;
    }
    setHoveredShape(e) {
      let t = "string" == typeof e ? e : (e?.id ?? null);
      return (
        t === this.getHoveredShapeId() ||
          this.run(
            () => {
              this.updateCurrentPageState({ hoveredShapeId: t });
            },
            { history: "ignore" },
          ),
        this
      );
    }
    getHintingShapeIds() {
      return this.getCurrentPageState().hintingShapeIds;
    }
    getHintingShape() {
      let e = this.getHintingShapeIds();
      return (0, a.oE)(e.map((e) => this.getShape(e)));
    }
    setHintingShapes(e) {
      let t = ed(e);
      return (
        this.run(
          () => {
            this._updateCurrentPageState({ hintingShapeIds: (0, a.Qq)(t) });
          },
          { history: "ignore" },
        ),
        this
      );
    }
    getErasingShapeIds() {
      return this.getCurrentPageState().erasingShapeIds;
    }
    getErasingShapes() {
      let e = this.getErasingShapeIds();
      return (0, a.oE)(e.map((e) => this.getShape(e)));
    }
    setErasingShapes(e) {
      let t = ed(e).slice();
      t.sort();
      let i = this.getErasingShapeIds();
      return (
        this.run(
          () => {
            (0, a.vq)(t, i) || this._updateCurrentPageState({ erasingShapeIds: t });
          },
          { history: "ignore" },
        ),
        this
      );
    }
    getCroppingShapeId() {
      return this.getCurrentPageState().croppingShapeId;
    }
    canCropShape(e) {
      if (!e) return !1;
      let t = "string" == typeof e ? e : (e?.id ?? null);
      if (!t) return !1;
      let i = this.getShape(t);
      return !(
        !i ||
        !this.getShapeUtil(i).canCrop(i) ||
        this.getIsReadonly() ||
        this.isShapeOrAncestorLocked(i)
      );
    }
    setCroppingShape(e) {
      let t = "string" == typeof e ? e : (e?.id ?? null);
      return (
        t !== this.getCroppingShapeId() &&
          this.run(
            () => {
              t
                ? this.canCropShape(t) && this.updateCurrentPageState({ croppingShapeId: t })
                : this.updateCurrentPageState({ croppingShapeId: null });
            },
            { history: "ignore" },
          ),
        this
      );
    }
    _textOptions;
    getTextOptions() {
      return (0, a.Z1)(this._textOptions.get(), "Cannot use text without setting textOptions");
    }
    _unsafe_getCameraId() {
      return n.Xu.createId(this.getCurrentPageId());
    }
    getCamera() {
      let e = this.store.get(this._unsafe_getCameraId());
      if (this._isLockedOnFollowingUser.get()) {
        let t = this.getCameraForFollowing();
        if (t) return { ...e, ...t };
      }
      return e;
    }
    _getFollowingPresence(e) {
      let t = [this.user.getRecordId()],
        i = this.getCollaborators(),
        s = null;
      for (; e && !t.includes(e); ) {
        let r = i.find((t) => t.userId === e);
        if (!r) break;
        ((s = r), (e = r.followingUserId ?? null), t.push(r.userId));
      }
      return s;
    }
    getViewportPageBoundsForFollowing() {
      let e = this._getFollowingPresence(this.getInstanceState().followingUserId);
      if (!e?.camera || !e?.screenBounds) return null;
      let { w: t, h: i } = e.screenBounds,
        { x: s, y: r, z: n } = e.camera,
        a = new P.az(-s, -r, t / n, i / n),
        h = this.getViewportScreenBounds().clone(),
        o = h.width / h.height;
      return (
        (h.width = a.width),
        (h.height = h.width / o),
        h.height < a.height && ((h.height = a.height), (h.width = h.height * o)),
        (h.center = a.center),
        h
      );
    }
    getCameraForFollowing() {
      let e = this.getViewportPageBoundsForFollowing();
      return e ? { x: -e.x, y: -e.y, z: this.getViewportScreenBounds().w / e.width } : null;
    }
    getZoomLevel() {
      return this.getCamera().z;
    }
    getResizeScaleFactor() {
      return this.user.getIsDynamicResizeMode() ? 1 / this.getZoomLevel() : 1;
    }
    _debouncedZoomLevel = (0, s.eU)("debounced zoom level", 1);
    getDebouncedZoomLevel() {
      if (this.options.debouncedZoom && "idle" !== this.getCameraState())
        return this._debouncedZoomLevel.get();
      return this.getZoomLevel();
    }
    _getAboveDebouncedZoomThreshold() {
      return this.getCurrentPageShapeIds().size > this.options.debouncedZoomThreshold;
    }
    getEfficientZoomLevel() {
      return this._getAboveDebouncedZoomThreshold()
        ? this.getDebouncedZoomLevel()
        : this.getZoomLevel();
    }
    getInitialZoom() {
      return this._getFitZoom(this.getCameraOptions().constraints?.initialZoom ?? "default");
    }
    getBaseZoom() {
      return this._getFitZoom(this.getCameraOptions().constraints?.baseZoom ?? "default");
    }
    _getFitZoom(e) {
      let t = this.getCameraOptions();
      if (!t.constraints || "default" === e) return 1;
      let { zx: i, zy: s } = (function (e, t) {
        if (!t.constraints) throw Error("Should have constraints here");
        let i = e.getViewportScreenBounds(),
          s = Math.min(t.constraints.padding.x, i.w / 2),
          r = Math.min(t.constraints.padding.y, i.h / 2),
          n = P.az.From(t.constraints.bounds);
        return { zx: (i.w - 2 * s) / n.w, zy: (i.h - 2 * r) / n.h };
      })(this, t);
      switch (e) {
        case "fit-min":
          return Math.max(i, s);
        case "fit-max":
          return Math.min(i, s);
        case "fit-x":
          return i;
        case "fit-y":
          return s;
        case "fit-min-100":
          return Math.min(1, Math.max(i, s));
        case "fit-max-100":
          return Math.min(1, Math.min(i, s));
        case "fit-x-100":
          return Math.min(1, i);
        case "fit-y-100":
          return Math.min(1, s);
        default:
          throw (0, a.h6)(e);
      }
    }
    _cameraOptions = (0, s.eU)("camera options", u.zd);
    getCameraOptions() {
      return this._cameraOptions.get();
    }
    setCameraOptions(e) {
      let t = (0, a.pN)({ ...this._cameraOptions.__unsafe__getWithoutCapture(), ...e });
      return (
        (!t.zoomSteps || t.zoomSteps.length < 1) && (t.zoomSteps = [1]),
        this._cameraOptions.set(t),
        this.setCamera(this.getCamera()),
        this
      );
    }
    getConstrainedCamera(e, t) {
      let i = this.getCamera(),
        { x: s, y: r, z: n = i.z } = e,
        h = (e, t, s, r) => {
          let n = i.z;
          return s === n ? e : e + ((t - e) * (1 / r - 1 / n)) / (1 / s - 1 / n);
        };
      if (!t?.force) {
        let e = this.getCameraOptions(),
          o = e.zoomSteps[0],
          l = (0, a.HV)(e.zoomSteps),
          p = this.getViewportScreenBounds();
        if (e.constraints) {
          let { constraints: d } = e,
            g = Math.min(d.padding.x, p.w / 2),
            u = Math.min(d.padding.y, p.h / 2),
            c = P.az.From(e.constraints.bounds),
            S = (p.w - 2 * g) / c.w,
            f = (p.h - 2 * u) / c.h,
            m = this.getBaseZoom(),
            y = l * m,
            I = o * m;
          if ((t?.reset && (n = this.getInitialZoom()), n < I || n > y)) {
            let e = n;
            ((n = (0, b.qE)(n, I, y)), (s = h(i.x, s, e, n)), (r = h(i.y, r, e, n)));
          }
          let C = g / n - c.x,
            w = u / n - c.y,
            _ = (p.w - 2 * g) / n - c.w,
            x = (p.h - 2 * u) / n - c.h,
            T = C + _ * d.origin.x,
            v = w + x * d.origin.y,
            E = "string" == typeof d.behavior ? d.behavior : d.behavior.x,
            k = "string" == typeof d.behavior ? d.behavior : d.behavior.y;
          if (t?.reset) ((s = T), (r = v));
          else {
            switch (E) {
              case "fixed":
                s = T;
                break;
              case "contain":
                s = n < S ? T : (0, b.qE)(s, C + _, C);
                break;
              case "inside":
                s = n < S ? (0, b.qE)(s, C, (p.w - g) / n - c.w - c.x) : (0, b.qE)(s, C + _, C);
                break;
              case "outside":
                s = (0, b.qE)(s, g / n - c.w - c.x, (p.w - g) / n - c.x);
                break;
              case "free":
                break;
              default:
                throw (0, a.h6)(E);
            }
            switch (k) {
              case "fixed":
                r = v;
                break;
              case "contain":
                r = n < f ? v : (0, b.qE)(r, w + x, w);
                break;
              case "inside":
                r = n < f ? (0, b.qE)(r, w, (p.h - u) / n - c.h - c.y) : (0, b.qE)(r, w + x, w);
                break;
              case "outside":
                r = (0, b.qE)(r, u / n - c.h - c.y, (p.h - u) / n - c.y);
                break;
              case "free":
                break;
              default:
                throw (0, a.h6)(k);
            }
          }
        } else if (n > l || n < o) {
          let e = n;
          ((n = (0, b.qE)(n, o, l)), (s = h(i.x, s, e, n)), (r = h(i.y, r, e, n)));
        }
      }
      return { x: s, y: r, z: n };
    }
    _setCamera(e, t) {
      let i = this.getCamera(),
        { x: r, y: n, z: a } = this.getConstrainedCamera(e, t);
      return (
        (i.x === r && i.y === n && i.z === a) ||
          (0, s.hL)(() => {
            let e = { ...i, x: r, y: n, z: a };
            this.run(
              () => {
                this.store.put([e]);
              },
              { history: "ignore" },
            );
            let s = this.inputs.getCurrentScreenPoint(),
              h = this.inputs.getCurrentPagePoint();
            ((s.x / a - r !== h.x || s.y / a - n !== h.y) &&
              this.updatePointer({ immediate: t?.immediate, pointerId: u.zm.CAMERA_MOVE }),
              this._tickCameraState());
          }),
        this
      );
    }
    setCamera(e, t) {
      let { isLocked: i } = this._cameraOptions.__unsafe__getWithoutCapture();
      if (i && !t?.force) return this;
      let s = new v.l(e.x, e.y, e.z ?? this.getZoomLevel());
      if (!Number.isFinite(s.x) || !Number.isFinite(s.y) || !Number.isFinite(s.z))
        throw Error(`Editor.setCamera: expected finite values, got (${s.x}, ${s.y}, ${s.z}).`);
      (this.stopCameraAnimation(),
        this.getInstanceState().followingUserId && this.stopFollowingUser());
      let r = this.getConstrainedCamera(s, t);
      if (t?.animation) {
        let { width: e, height: i } = this.getViewportScreenBounds();
        this._animateToViewport(new P.az(-r.x, -r.y, e / r.z, i / r.z), t);
      } else this._setCamera(r, { ...t, force: !0 });
      return this;
    }
    centerOnPoint(e, t) {
      let { isLocked: i } = this.getCameraOptions();
      if (i && !t?.force) return this;
      let { width: s, height: r } = this.getViewportPageBounds();
      return (this.setCamera(new v.l(-(e.x - s / 2), -(e.y - r / 2), this.getCamera().z), t), this);
    }
    zoomToFit(e) {
      let t = [...this.getCurrentPageShapeIds()].filter((e) => !this.isShapeHidden(e));
      if (t.length <= 0) return this;
      let i = P.az.Common((0, a.oE)(t.map((e) => this.getShapePageBounds(e))));
      return (this.zoomToBounds(i, e), this);
    }
    resetZoom(e = this.getViewportScreenCenter(), t) {
      let { isLocked: i, constraints: s } = this.getCameraOptions();
      if (i && !t?.force) return this;
      let { x: r, y: n, z: a } = this.getCamera(),
        { x: h, y: o } = e,
        l = 1;
      if (s) {
        let e = this.getInitialZoom();
        a !== e && (l = e);
      }
      return (
        this.setCamera(new v.l(r + (h / l - h) - (h / a - h), n + (o / l - o) - (o / a - o), l), t),
        this
      );
    }
    zoomIn(e = this.getViewportScreenCenter(), t) {
      let { isLocked: i } = this.getCameraOptions();
      if (i && !t?.force) return this;
      let { x: s, y: r, z: n } = this.getCamera(),
        { zoomSteps: h } = this.getCameraOptions();
      if (null !== h && h.length > 1) {
        let i = this.getBaseZoom(),
          o = (0, a.HV)(h) * i;
        for (let e = 1; e < h.length; e++) {
          let t = h[e - 1] * i,
            s = h[e] * i;
          if (!(s - n <= (s - t) / 2)) {
            o = s;
            break;
          }
        }
        this.setCamera(
          new v.l(s + (e.x / o - e.x) - (e.x / n - e.x), r + (e.y / o - e.y) - (e.y / n - e.y), o),
          t,
        );
      }
      return this;
    }
    zoomOut(e = this.getViewportScreenCenter(), t) {
      let { isLocked: i } = this.getCameraOptions();
      if (i && !t?.force) return this;
      let { zoomSteps: s } = this.getCameraOptions();
      if (null !== s && s.length > 1) {
        let i = this.getBaseZoom(),
          { x: r, y: n, z: a } = this.getCamera(),
          h = s[0] * i;
        for (let e = s.length - 1; e > 0; e--) {
          let t = s[e - 1] * i,
            r = s[e] * i;
          if (!(r - a >= (r - t) / 2)) {
            h = t;
            break;
          }
        }
        this.setCamera(
          new v.l(r + (e.x / h - e.x) - (e.x / a - e.x), n + (e.y / h - e.y) - (e.y / a - e.y), h),
          t,
        );
      }
      return this;
    }
    zoomToSelection(e) {
      let { isLocked: t } = this.getCameraOptions();
      if (t && !e?.force) return this;
      let i = this.getSelectionPageBounds();
      return (
        i &&
          (0.01 > Math.abs(this.getZoomLevel() - 1)
            ? this.zoomToBounds(i, e)
            : this.zoomToBounds(i, { targetZoom: 1, ...e })),
        this
      );
    }
    zoomToSelectionIfOffscreen(e = 16, t) {
      let i = this.getSelectionPageBounds(),
        s = this.getViewportPageBounds();
      if (i && !s.contains(i)) {
        let r = i
            .clone()
            .expandBy(e / this.getZoomLevel())
            .expand(s),
          n = s
            .clone()
            .translate({ x: (r.center.x - s.center.x) * 2, y: (r.center.y - s.center.y) * 2 });
        this.zoomToBounds(n, t);
      }
    }
    zoomToBounds(e, t) {
      let i = this._cameraOptions.__unsafe__getWithoutCapture();
      if (i.isLocked && !t?.force) return this;
      let s = this.getViewportScreenBounds(),
        r = t?.inset ?? Math.min(this.options.zoomToFitPadding, 0.28 * s.width),
        n = this.getBaseZoom(),
        h = i.zoomSteps[0],
        o = (0, a.HV)(i.zoomSteps),
        l = (0, b.qE)(Math.min((s.width - r) / e.w, (s.height - r) / e.h), h * n, o * n);
      return (
        t?.targetZoom !== void 0 && (l = Math.min(t.targetZoom, l)),
        this.setCamera(
          new v.l(-e.x + (s.width - e.w * l) / 2 / l, -e.y + (s.height - e.h * l) / 2 / l, l),
          t,
        ),
        this
      );
    }
    stopCameraAnimation() {
      return (this.emit("stop-camera-animation"), this);
    }
    _viewportAnimation = null;
    _animateViewport(e) {
      if (!this._viewportAnimation) return;
      this._viewportAnimation.elapsed += e;
      let {
        elapsed: t,
        easing: i,
        duration: s,
        start: r,
        end: n,
        opts: h,
      } = this._viewportAnimation;
      if (t > s) {
        (this.off("tick", this._animateViewport),
          (this._viewportAnimation = null),
          this._setCamera(new v.l(-n.x, -n.y, this.getViewportScreenBounds().width / n.width), h));
        return;
      }
      let o = i(1 - (s - t) / s),
        l = (0, a.Cc)(r.minX, n.minX, o),
        p = (0, a.Cc)(r.minY, n.minY, o),
        d = (0, a.Cc)(r.maxX, n.maxX, o);
      this._setCamera(new v.l(-l, -p, this.getViewportScreenBounds().width / (d - l)), {
        force: !0,
      });
    }
    _animateToViewport(e, t = { animation: u.mp }) {
      let { animation: i, ...s } = t;
      if (!i) return;
      let { duration: r = 0, easing: n = w.Z.easeInOutCubic } = i,
        a = this.user.getAnimationSpeed(),
        h = this.getViewportPageBounds();
      return (this.stopCameraAnimation(),
      this.getInstanceState().followingUserId && this.stopFollowingUser(),
      0 === r || 0 === a)
        ? this._setCamera(new v.l(-e.x, -e.y, this.getViewportScreenBounds().width / e.width), {
            ...s,
          })
        : ((this._viewportAnimation = {
            elapsed: 0,
            duration: r / a,
            easing: n,
            start: h.clone(),
            end: e.clone(),
            opts: s,
          }),
          this.once("stop-camera-animation", () => {
            (this.off("tick", this._animateViewport), (this._viewportAnimation = null));
          }),
          this.on("tick", this._animateViewport),
          this);
    }
    slideCamera(e = {}) {
      let { isLocked: t } = this.getCameraOptions();
      if ((t && !e?.force) || 0 === this.user.getAnimationSpeed()) return this;
      this.stopCameraAnimation();
      let {
          speed: i,
          friction: s = this.options.cameraSlideFriction,
          direction: r,
          speedThreshold: n = 0.01,
        } = e,
        a = Math.min(i, 1),
        h = () => {
          (this.off("tick", l), this.off("stop-camera-animation", h));
        };
      this.once("stop-camera-animation", h);
      let o = r.z ?? 0,
        l = (e) => {
          let { x: t, y: i, z: l } = this.getCamera(),
            p = (r.x * (a * e)) / l,
            d = (r.y * (a * e)) / l,
            g = t + p,
            c = i + d,
            S = l;
          if (0 !== o) {
            S = l * Math.exp(o * a * e);
            let t = this.getViewportScreenCenter();
            ((g += t.x / S - t.x / l), (c += t.y / S - t.y / l));
          }
          (a *= (1 - s) ** (e / u.IR)) < n ? h() : this._setCamera(new v.l(g, c, S));
        };
      return (this.on("tick", l), this);
    }
    zoomToUser(e, t = { animation: { duration: 500 } }) {
      let i = this.getCollaborators().find((t) => t.userId === e);
      if (!i) return this;
      let s = i.cursor;
      return (
        s &&
          this.run(() => {
            null !== this.getInstanceState().followingUserId && this.stopFollowingUser();
            let r = i.currentPageId === this.getCurrentPageId();
            (r ||
              (this.markHistoryStoppingPoint("change-page"), this.setCurrentPage(i.currentPageId)),
              t && t.animation && !r && (t.animation = void 0),
              this.centerOnPoint(s, t));
            let { highlightedUserIds: n } = this.getInstanceState();
            (this.updateInstanceState({ highlightedUserIds: [...n, e] }),
              this.timers.setTimeout(() => {
                let t = [...this.getInstanceState().highlightedUserIds],
                  i = t.indexOf(e);
                i < 0 || (t.splice(i, 1), this.updateInstanceState({ highlightedUserIds: t }));
              }, this.options.collaboratorIdleTimeoutMs));
          }),
        this
      );
    }
    _willSetInitialBounds = !0;
    updateViewportScreenBounds(e, t = !1) {
      if (e instanceof P.az) ((e.width = Math.max(e.width, 1)), (e.height = Math.max(e.height, 1)));
      else {
        let t = e.getBoundingClientRect();
        e = new P.az(t.left || t.x, t.top || t.y, Math.max(t.width, 1), Math.max(t.height, 1));
      }
      let i = this.getContainerDocument();
      if (!i.body) return this;
      let s = [
          0 !== e.minY,
          !(0, b.YY)(i.body.scrollWidth, e.maxX, 1),
          !(0, b.YY)(i.body.scrollHeight, e.maxY, 1),
          0 !== e.minX,
        ],
        { _willSetInitialBounds: r } = this;
      this._willSetInitialBounds = !1;
      let { screenBounds: n, insets: a } = this.getInstanceState();
      if (e.equals(n) && s.every((e, t) => e === a[t])) return this;
      if (r)
        (this.updateInstanceState({ screenBounds: e.toJson(), insets: s }),
          this.emit("resize", e.toJson()),
          this.setCamera(this.getCamera()));
      else if (t && !this.getInstanceState().followingUserId) {
        let t = this.getViewportPageBounds().center;
        (this.updateInstanceState({ screenBounds: e.toJson(), insets: s }),
          this.emit("resize", e.toJson()),
          this.centerOnPoint(t));
      } else
        (this.updateInstanceState({ screenBounds: e.toJson(), insets: s }),
          this.emit("resize", e.toJson()),
          this._setCamera(v.l.From({ ...this.getCamera() })));
      return this;
    }
    getViewportScreenBounds() {
      let { x: e, y: t, w: i, h: s } = this.getInstanceState().screenBounds;
      return new P.az(e, t, i, s);
    }
    getViewportScreenCenter() {
      let e = this.getViewportScreenBounds();
      return new v.l(e.w / 2, e.h / 2);
    }
    getViewportPageBounds() {
      let { w: e, h: t } = this.getViewportScreenBounds(),
        { x: i, y: s, z: r } = this.getCamera();
      return new P.az(-i, -s, e / r, t / r);
    }
    screenToPage(e) {
      let { screenBounds: t } = this.store.unsafeGetWithoutCapture(n.O9),
        { x: i, y: s, z: r = 1 } = this.getCamera();
      return new v.l((e.x - t.x) / r - i, (e.y - t.y) / r - s, e.z ?? 0.5);
    }
    pageToScreen(e) {
      let { screenBounds: t } = this.store.unsafeGetWithoutCapture(n.O9),
        { x: i, y: s, z: r = 1 } = this.getCamera();
      return new v.l((e.x + i) * r + t.x, (e.y + s) * r + t.y, e.z ?? 0.5);
    }
    pageToViewport(e) {
      let { x: t, y: i, z: s = 1 } = this.getCamera();
      return new v.l((e.x + t) * s, (e.y + i) * s, e.z ?? 0.5);
    }
    getCollaborators() {
      return this.collaborators.getCollaborators();
    }
    getCollaboratorsOnCurrentPage() {
      return this.collaborators.getCollaboratorsOnCurrentPage();
    }
    getVisibleCollaborators() {
      return this.collaborators.getVisibleCollaborators();
    }
    getVisibleCollaboratorsOnCurrentPage() {
      return this.collaborators.getVisibleCollaboratorsOnCurrentPage();
    }
    getAttributionUserId() {
      let e = this.store.props.users.currentUser.get();
      return e ? (this._ensureUserRecord(e), n.XA.parseId(e.id)) : null;
    }
    _ensureUserRecord(e) {
      let t = this.store.get(e.id);
      (t &&
        t.name === e.name &&
        t.color === e.color &&
        t.imageUrl === e.imageUrl &&
        t.meta === e.meta) ||
        this.run(
          () => {
            this.store.put([e]);
          },
          { history: "ignore" },
        );
    }
    getAttributionDisplayName(e) {
      return e
        ? (this.store.props.users.resolve(e).get()?.name ??
            this.store.get((0, n.dB)(e))?.name ??
            null)
        : null;
    }
    getAttributionUser(e) {
      return e
        ? (this.store.props.users.resolve(e).get() ?? this.store.get((0, n.dB)(e)) ?? null)
        : null;
    }
    _getReferencedUserIds(e) {
      let t = new Set();
      for (let i of e) for (let e of this.getShapeUtil(i).getReferencedUserIds(i)) t.add(e);
      return t;
    }
    _isLockedOnFollowingUser = (0, s.eU)("isLockedOnFollowingUser", !1);
    startFollowingUser(e) {
      if (
        (this.stopFollowingUser(),
        this.user.getExternalId() ||
          console.warn(
            "You should set the userId for the current instance before following a user",
          ),
        !this._getFollowingPresence(e))
      )
        return this;
      let t = (0, s.EW)("latestLeaderPresence", () => this._getFollowingPresence(e));
      return (
        (0, s.hL)(() => {
          this.updateInstanceState({ followingUserId: e }, { history: "ignore" });
          let i = (0, s.wv)("update current page", () => {
              let e = t.get();
              e
                ? e.currentPageId !== this.getCurrentPageId() &&
                  this.getPage(e.currentPageId) &&
                  this.run(
                    () => {
                      (this.store.put([
                        { ...this.getInstanceState(), currentPageId: e.currentPageId },
                      ]),
                        this._isLockedOnFollowingUser.set(!0));
                    },
                    { history: "ignore" },
                  )
                : this.stopFollowingUser();
            }),
            r = () => {
              (i(),
                this._isLockedOnFollowingUser.set(!1),
                this.off("frame", n),
                this.off("stop-following", r));
            },
            n = () => {
              if (!t.get()) return void this.stopFollowingUser();
              if (this._isLockedOnFollowingUser.get()) return;
              let e = this.user.getAnimationSpeed();
              if (0 === e) return void this._isLockedOnFollowingUser.set(!0);
              let i = this.getViewportPageBoundsForFollowing();
              if (!i) return void this.stopFollowingUser();
              let s = this.getViewportPageBounds(),
                r = Math.abs(i.minX - s.minX) + Math.abs(i.maxX - s.maxX),
                n = Math.abs(i.minY - s.minY) + Math.abs(i.maxY - s.maxY);
              if (
                r < this.options.followChaseViewportSnap &&
                n < this.options.followChaseViewportSnap
              )
                return void this._isLockedOnFollowingUser.set(!0);
              let h = (0, b.qE)(0.5 * e, 0.1, 0.8),
                o = new P.az(
                  (0, a.Cc)(s.minX, i.minX, h),
                  (0, a.Cc)(s.minY, i.minY, h),
                  (0, a.Cc)(s.width, i.width, h),
                  (0, a.Cc)(s.height, i.height, h),
                ),
                l = new v.l(-o.x, -o.y, this.getViewportScreenBounds().width / o.width);
              (this.stopCameraAnimation(), this._setCamera(l));
            };
          (this.once("stop-following", r), this.addListener("frame", n), n());
        }),
        this
      );
    }
    stopFollowingUser() {
      return (
        this.run(
          () => {
            (this.store.put([this.getCamera()]),
              this._isLockedOnFollowingUser.set(!1),
              this.updateInstanceState({ followingUserId: null }),
              this.emit("stop-following"));
          },
          { history: "ignore" },
        ),
        this
      );
    }
    getUnorderedRenderingShapes(e) {
      let t = [],
        i = 2 * this.options.maxShapesPerPage,
        s = this.options.maxShapesPerPage,
        r = new Set(this.getErasingShapeIds()),
        n = (a, h, o) => {
          let l = this.getShape(a);
          if (!l) return;
          if (this.isShapeHidden(l)) {
            let e = o || r.has(a);
            for (let t of this.getSortedChildIdsForParent(a)) n(t, h, e);
            return;
          }
          h *= l.opacity;
          let p = !1,
            d = this.getShapeUtil(l);
          (e && (p = !o && r.has(a)) && (h *= 0.32),
            t.push({ id: a, shape: l, util: d, index: i, backgroundIndex: s, opacity: h }),
            (i += 1),
            (s += 1));
          let g = this.getSortedChildIdsForParent(a);
          if (!g.length) return;
          let u = null;
          for (let e of (d.providesBackgroundForChildren(l) &&
            ((u = s), (s = i), (i += this.options.maxShapesPerPage)),
          g))
            n(e, h, o || p);
          null !== u && (s = u);
        };
      for (let t of e ? [this.getCurrentPage()] : this.getPages())
        for (let e of this.getSortedChildIdsForParent(t.id)) n(e, 1, !1);
      return t;
    }
    _cameraStateTimeoutRemaining = 0;
    _decayCameraStateTimeout(e) {
      ((this._cameraStateTimeoutRemaining -= e),
        this._cameraStateTimeoutRemaining > 0 ||
          (this.off("tick", this._decayCameraStateTimeout), this._setCameraState("idle")));
    }
    _tickCameraState() {
      ((this._cameraStateTimeoutRemaining = this.options.cameraMovingTimeoutMs),
        "idle" === this.getInstanceState().cameraState &&
          (this._setCameraState("moving"),
          this._debouncedZoomLevel.set((0, s.Pm)(() => this.getCamera().z)),
          this.on("tick", this._decayCameraStateTimeout)));
    }
    _setCameraState(e) {
      this.updateInstanceState({ cameraState: e }, { history: "ignore" });
    }
    getCameraState() {
      return this.getInstanceState().cameraState;
    }
    getRenderingShapes() {
      let e = this.getUnorderedRenderingShapes(!0);
      if (e.length <= 100) return ((this._renderingShapesSortCache = null), e.sort(a.rb));
      let t = this._renderingShapesSortCache;
      if (null !== t && t.size === e.length) {
        let i = Array(e.length),
          s = !0;
        for (let r = 0; r < e.length; r++) {
          let n = e[r],
            a = t.get(n.id);
          if (void 0 === a) {
            s = !1;
            break;
          }
          i[a] = n;
        }
        if (s) return i;
      }
      e.sort(a.rb);
      let i = new Map();
      for (let t = 0; t < e.length; t++) i.set(e[t].id, t);
      return ((this._renderingShapesSortCache = i), e);
    }
    _renderingShapesSortCache = null;
    _getAllPagesQuery() {
      return this.store.query.records("page");
    }
    getPages() {
      return Array.from(this._getAllPagesQuery().get()).sort(a.Ky);
    }
    getCurrentPage() {
      return this.getPage(this.getCurrentPageId());
    }
    getCurrentPageId() {
      return this.getInstanceState().currentPageId;
    }
    getPage(e) {
      return this.store.get("string" == typeof e ? e : e.id);
    }
    _currentPageShapeIds;
    getCurrentPageShapeIds() {
      return this._currentPageShapeIds.get();
    }
    getCurrentPageShapeIdsSorted() {
      return Array.from(this.getCurrentPageShapeIds()).sort();
    }
    getPageShapeIds(e) {
      let t = "string" == typeof e ? e : e.id,
        i = this.store.query.exec("shape", { parentId: { eq: t } });
      return this.getShapeAndDescendantIds(i.map((e) => e.id));
    }
    setCurrentPage(e) {
      let t = "string" == typeof e ? e : e.id;
      return this.store.has(t)
        ? (this.stopFollowingUser(),
          this.complete(),
          this.run(
            () => {
              (this.store.put([{ ...this.getInstanceState(), currentPageId: t }]),
                this.setCamera(this.getCamera()));
            },
            { history: "record-preserveRedoStack" },
          ))
        : (console.error("Tried to set the current page id to a page that doesn't exist."), this);
    }
    updatePage(e) {
      return this.getIsReadonly() || !this.getPage(e.id)
        ? this
        : this.run(() => this.store.update(e.id, (t) => ({ ...t, ...e })));
    }
    createPage(e) {
      return (
        this.run(() => {
          if (this.getIsReadonly() || this.getPages().length >= this.options.maxPages) return;
          let t = this.getPages(),
            i = (0, M.g)(
              e.name ?? "Page 1",
              t.map((e) => e.name),
            ),
            s = e.index;
          (!s || t.some((e) => e.index === s)) && (s = (0, a.AQ)(t[t.length - 1].index));
          let r = n.tv.create({ meta: {}, ...e, name: i, index: s });
          this.store.put([r]);
        }),
        this
      );
    }
    deletePage(e) {
      let t = "string" == typeof e ? e : e.id;
      return (
        this.run(
          () => {
            if (this.getIsReadonly()) return;
            let e = this.getPages();
            if (1 === e.length) return;
            let i = this.getPage(t);
            if (!i) return;
            if (t === this.getCurrentPageId()) {
              let i = e.findIndex((e) => e.id === t),
                s = e[i - 1] ?? e[i + 1];
              this.setCurrentPage(s.id);
            }
            let s = this.getSortedChildIdsForParent(i.id);
            (this.deleteShapes(s), this.store.remove([i.id]));
          },
          { ignoreShapeLock: !0 },
        ),
        this
      );
    }
    duplicatePage(e, t = n.tv.createId()) {
      if (this.getPages().length >= this.options.maxPages) return this;
      let i = "string" == typeof e ? e : e.id,
        s = this.getPage(i);
      if (!s) return this;
      let r = { ...this.getCamera() },
        h = this.getContentFromCurrentPage(this.getSortedChildIdsForParent(s.id));
      return (
        this.run(() => {
          let e = this.getPages(),
            i = (0, a.HE)(s.index, e[e.indexOf(s) + 1]?.index);
          if (
            (this.createPage({ name: s.name + " Copy", id: t, index: i }),
            this.setCurrentPage(t),
            this.setCamera(r),
            h)
          )
            return this.putContentOntoCurrentPage(h);
        }),
        this
      );
    }
    renamePage(e, t) {
      let i = "string" == typeof e ? e : e.id;
      return (this.getIsReadonly() || this.updatePage({ id: i, name: t }), this);
    }
    _getAllAssetsQuery() {
      return this.store.query.records("asset");
    }
    getAssets() {
      return this._getAllAssetsQuery().get();
    }
    createAssets(e) {
      return (
        this.getIsReadonly() ||
          e.length <= 0 ||
          this.run(() => this.store.put(e), { history: "ignore" }),
        this
      );
    }
    updateAssets(e) {
      return (
        this.getIsReadonly() ||
          e.length <= 0 ||
          this.run(
            () => {
              this.store.put(e.map((e) => ({ ...this.store.get(e.id), ...e })));
            },
            { history: "ignore" },
          ),
        this
      );
    }
    deleteAssets(e) {
      if (this.getIsReadonly()) return this;
      let t = "string" == typeof e[0] ? e : e.map((e) => e.id);
      return (
        t.length <= 0 ||
          this.run(
            () => {
              (Promise.resolve(this.store.props.assets.remove?.(t)).catch((e) =>
                console.error("Error while removing assets from the asset store:", e),
              ),
                this.store.remove(t));
            },
            { history: "ignore" },
          ),
        this
      );
    }
    getAsset(e) {
      return this.store.get("string" == typeof e ? e : e.id);
    }
    async resolveAssetUrl(e, t) {
      if (!e) return null;
      let i = this.getAsset(e);
      if (!i) return null;
      let {
          screenScale: s = 1,
          shouldResolveToOriginal: r = !1,
          dpr: n = this.getInstanceState().devicePixelRatio,
        } = t,
        a = Math.pow(2, Math.ceil(Math.log2(s))),
        h = "connection" in navigator ? (navigator.connection?.effectiveType ?? null) : null;
      return await this.store.props.assets.resolve(i, {
        screenScale: s || 1,
        steppedScreenScale: a,
        dpr: n,
        networkEffectiveType: h,
        shouldResolveToOriginal: r,
      });
    }
    async uploadAsset(e, t, i) {
      return await this.store.props.assets.upload(e, t, i);
    }
    _shapeGeometryCaches = {};
    getShapeGeometry(e, t) {
      let i = t?.context ?? "none";
      return (
        this._shapeGeometryCaches[i] ||
          (this._shapeGeometryCaches[i] = this.store.createComputedCache(
            "bounds",
            (e) => (this.fonts.trackFontsForShape(e), this.getShapeUtil(e).getGeometry(e, t)),
            { areRecordsEqual: E.E },
          )),
        this._shapeGeometryCaches[i].get("string" == typeof e ? e : e.id)
      );
    }
    _getShapeHandlesCache() {
      return this.store.createComputedCache(
        "handles",
        (e) => this.getShapeUtil(e).getHandles?.(e),
        { areRecordsEqual: E.E },
      );
    }
    getShapeHandles(e) {
      return this._getShapeHandlesCache().get("string" == typeof e ? e : e.id);
    }
    getShapeLocalTransform(e) {
      let t = "string" == typeof e ? e : e.id,
        i = this.getShape(t);
      if (!i) throw Error("Editor.getTransform: shape not found");
      return T.V.Identity().translate(i.x, i.y).rotate(i.rotation);
    }
    _getShapePageTransformCache() {
      return this.store.createComputedCache("pageTransformCache", (e) => {
        if ((0, n.xh)(e.parentId)) return this.getShapeLocalTransform(e);
        let t = this._getShapePageTransformCache().get(e.parentId) ?? T.V.Identity();
        return T.V.Compose(t, this.getShapeLocalTransform(e));
      });
    }
    getShapeParentTransform(e) {
      let t = "string" == typeof e ? e : e.id,
        i = this.getShape(t);
      return !i || (0, n.xh)(i.parentId)
        ? T.V.Identity()
        : (this._getShapePageTransformCache().get(i.parentId) ?? T.V.Identity());
    }
    getShapePageTransform(e) {
      let t = "string" == typeof e ? e : e.id;
      return this._getShapePageTransformCache().get(t) ?? T.V.Identity();
    }
    _getShapePageBoundsCache() {
      return this.store.createComputedCache("pageBoundsCache", (e) =>
        P.az.FromPoints(
          this.getShapePageTransform(e).applyToPoints(this.getShapeGeometry(e).boundsVertices),
        ),
      );
    }
    getShapePageBounds(e) {
      return this._getShapePageBoundsCache().get("string" == typeof e ? e : e.id);
    }
    _getShapeClipPathCache() {
      return this.store.createComputedCache("clipPathCache", (e) => {
        let t = this._getShapeMaskCache().get(e.id);
        if (!t) return;
        if (0 === t.length) return "polygon(0px 0px, 0px 0px, 0px 0px)";
        let i = this._getShapePageTransformCache().get(e.id);
        if (!i) return;
        let s = T.V.applyToPoints(T.V.Inverse(i), t);
        return `polygon(${s.map((e) => `${e.x}px ${e.y}px`).join(",")})`;
      });
    }
    getShapeClipPath(e) {
      return this._getShapeClipPathCache().get("string" == typeof e ? e : e.id);
    }
    _getShapeMaskCache() {
      return this.store.createComputedCache("pageMaskCache", (e) => {
        if ((0, n.xh)(e.parentId)) return;
        let t = [];
        for (let i of this.getShapeAncestors(e.id)) {
          let s = this.getShapeUtil(i),
            r = s.getClipPath?.(i);
          if (!r || s.shouldClipChild?.(e) === !1) continue;
          let n = this.getShapePageTransform(i.id);
          t.push(n.applyToPoints(r));
        }
        if (0 !== t.length)
          return t.reduce((e, t) => {
            let i = (0, x.oQ)(e, t);
            return i ? i.map(v.l.Cast) : [];
          });
      });
    }
    getShapeMask(e) {
      return this._getShapeMaskCache().get("string" == typeof e ? e : e.id);
    }
    getShapeMaskedPageBounds(e) {
      return ("string" != typeof e && (e = e.id), this._getShapeMaskedPageBoundsCache().get(e));
    }
    _getShapeMaskedPageBoundsCache() {
      return this.store.createComputedCache("shapeMaskedPageBoundsCache", (e) => {
        let t = this._getShapePageBoundsCache().get(e.id);
        if (!t) return;
        let i = this._getShapeMaskCache().get(e.id);
        if (i) {
          if (0 === i.length) return;
          let { corners: e } = t;
          if (i.length === e.length && e.every((e, t) => v.l.Equals(e, i[t]))) return t.clone();
          let s = (0, x.oQ)(i, e);
          if (!s) return;
          return P.az.FromPoints(s);
        }
        return t;
      });
    }
    getShapeAncestors(e, t = []) {
      let i = "string" == typeof e ? e : e.id,
        s = this.getShape(i);
      if (!s) return t;
      let r = s.parentId;
      if ((0, n.xh)(r)) return (t.reverse(), t);
      let a = this.store.get(r);
      return a ? (t.push(a), this.getShapeAncestors(a, t)) : t;
    }
    findShapeAncestor(e, t) {
      let i = "string" == typeof e ? e : e.id,
        s = this.getShape(i);
      if (!s) return;
      let r = s.parentId;
      if ((0, n.xh)(r)) return;
      let a = this.getShape(r);
      if (a) return t(a) ? a : this.findShapeAncestor(a, t);
    }
    hasAncestor(e, t) {
      let i = "string" == typeof e ? e : e?.id,
        s = i && this.getShape(i);
      return !!s && (s.parentId === t || this.hasAncestor(this.getShapeParent(s), t));
    }
    findCommonAncestor(e, t) {
      if (0 === e.length) return;
      let i = ed(e),
        s = (0, a.oE)(i.map((e) => this.getShape(e)));
      if (1 === s.length) {
        let e = s[0].parentId;
        if ((0, n.xh)(e)) return;
        return t ? this.findShapeAncestor(s[0], t)?.id : e;
      }
      let [r, ...h] = s,
        o = this.getShapeParent(r);
      for (; o; ) {
        if (t && !t(o)) {
          o = this.getShapeParent(o);
          continue;
        }
        if (h.every((e) => this.hasAncestor(e, o.id))) return o.id;
        o = this.getShapeParent(o);
      }
    }
    isShapeOrAncestorLocked(e) {
      let t = e && this.getShape(e);
      return void 0 !== t && (!!t.isLocked || this.isShapeOrAncestorLocked(this.getShapeParent(t)));
    }
    getNotVisibleShapes() {
      return this._notVisibleShapes.get();
    }
    _notVisibleShapes = (0, K.s)(this);
    _culledShapesCache = null;
    getCulledShapes() {
      let e = this.getNotVisibleShapes(),
        t = this.getSelectedShapeIds(),
        i = this.getEditingShapeId(),
        s = new Set(e);
      (i && s.delete(i),
        t.forEach((e) => {
          s.delete(e);
        }));
      let r = this._culledShapesCache;
      if (r) {
        if (r.size !== s.size) return ((this._culledShapesCache = s), s);
        for (let e of r) if (!s.has(e)) return ((this._culledShapesCache = s), s);
        return r;
      }
      return ((this._culledShapesCache = s), s);
    }
    getCurrentPageBounds() {
      let e;
      return (
        this.getCurrentPageShapeIdsSorted().forEach((t) => {
          if (this.isShapeHidden(t)) return;
          let i = this.getShapeMaskedPageBounds(t);
          i && (e = e ? e.expand(i) : i.clone());
        }),
        e
      );
    }
    getHitTestMargin() {
      let { hitTestMargin: e, coarseHitTestMargin: t } = this.options;
      return (this.getInstanceState().isCoarsePointer ? t : e) / this.getZoomLevel();
    }
    getSelectedShapeAtPoint(e) {
      let t = this.getSelectedShapeIds();
      if (0 === t.length) return;
      let i = new Set(t),
        s = this.getHitTestMargin(),
        r = this.getCurrentPageShapesSorted();
      for (let t = r.length - 1; t >= 0; t--) {
        let n = r[t];
        if (
          "group" !== n.type &&
          i.has(n.id) &&
          this.getShapeGeometry(n).hitTestPoint(this.getPointInShapeSpace(n, e), s, !0)
        )
          return n;
      }
    }
    getShapeAtPoint(e, t = {}) {
      let i = this.getViewportPageBounds(),
        {
          filter: s,
          margin: r = 0,
          hitLocked: n = !1,
          hitLabels: a = !1,
          hitInside: h = !1,
          hitFrameInside: o = !1,
        } = t,
        [l, p] = Array.isArray(r) ? r : [r, r],
        d = 1 / 0,
        g = null,
        u = 1 / 0,
        c = null,
        S = Math.max(l, p, this.getHitTestMargin()),
        f = this._spatialIndex.getShapeIdsAtPoint(e, S),
        m = t.renderingOnly
          ? this.getCurrentPageRenderingShapesSorted()
          : this.getCurrentPageShapesSorted();
      for (let t = m.length - 1; t >= 0; t--) {
        let r,
          S = m[t];
        if (
          (!f.has(S.id) && !this.isShapeFrameLike(S)) ||
          (S.isLocked && !n) ||
          this.isShapeHidden(S) ||
          this.isShapeOfType(S, "group")
        )
          continue;
        let y = this.getShapeMask(S);
        if ((y && !(0, b.s3)(e, y)) || (s && !s(S))) continue;
        let I = this.getShapeGeometry(S),
          C = I instanceof _.I,
          P = this.getPointInShapeSpace(S, e),
          w = this.getShapeUtil(S),
          x = this.isShapeFrameLike(S);
        if (
          C &&
          (x ||
            ((this.isShapeOfType(S, "note") ||
              this.isShapeOfType(S, "arrow") ||
              (this.isShapeOfType(S, "geo") && "none" === S.props.fill)) &&
              w.getText(S)?.trim()))
        ) {
          for (let e of I.children) if (e.isLabel && e.isPointInBounds(P)) return S;
        }
        if (x) {
          let e = I.distanceToPoint(P, o);
          if (o ? (e > 0 && e <= p) || (e <= 0 && e > -l) : e > 0 && e <= p) return c || S;
          if (I.hitTestPoint(P, 0, !0)) return c || g || (o ? S : void 0);
          continue;
        }
        if (C) {
          let e = 1 / 0;
          for (let t of I.children) {
            if (t.isLabel && !a) continue;
            let i = t.distanceToPoint(P, h);
            i < e && (e = i);
          }
          r = e;
        } else
          r =
            (0 === p && (I.bounds.w < 1 || I.bounds.h < 1)) || I.bounds.containsPoint(P, p)
              ? I.distanceToPoint(P, h)
              : 1 / 0;
        if (I.isClosed) {
          if (r <= p || (h && r <= 0 && r > -l)) {
            if (I.isFilled || (C && I.children[0].isFilled)) {
              if (I.ignoreHit(P)) continue;
              return c || S;
            } else if (h ? (r > 0 && r <= p) || (r <= 0 && r > -l) : Math.abs(r) <= Math.max(l, p))
              Math.abs(r) < u && ((u = Math.abs(r)), (c = S));
            else if (!c) {
              if (this.getShapePageBounds(S).contains(i)) continue;
              let { area: e } = I;
              e < d && ((d = e), (g = S));
            }
          }
        } else if (r < this.getHitTestMargin()) {
          if (c && u <= r) return c;
          return S;
        }
      }
      return c || g || void 0;
    }
    getShapesAtPoint(e, t = {}) {
      let i = t.margin ?? 0,
        s = this._spatialIndex.getShapeIdsAtPoint(e, i),
        r = this.getCurrentPageShapesSorted(),
        n = [];
      for (let i = r.length - 1; i >= 0; i--) {
        let a = r[i];
        !this.isShapeHidden(a) &&
          (s.has(a.id) || this.isShapeFrameLike(a)) &&
          this.isPointInShape(a, e, t) &&
          n.push(a);
      }
      return n;
    }
    getShapeIdsInsideBounds(e) {
      return this._spatialIndex.getShapeIdsInsideBounds(e);
    }
    isPointInShape(e, t, i = {}) {
      let { hitInside: s = !1, margin: r = 0 } = i,
        n = "string" == typeof e ? e : e.id,
        a = this.getShapeMask(n);
      return (
        (!a || !!(0, b.s3)(t, a)) &&
        this.getShapeGeometry(n).hitTestPoint(this.getPointInShapeSpace(e, t), r, s)
      );
    }
    getPointInShapeSpace(e, t) {
      let i = "string" == typeof e ? e : e.id;
      return this._getShapePageTransformCache().get(i).clone().invert().applyToPoint(t);
    }
    getPointInParentSpace(e, t) {
      let i = "string" == typeof e ? e : e.id,
        s = this.getShape(i);
      return s
        ? (0, n.xh)(s.parentId)
          ? v.l.From(t)
          : this.getShapePageTransform(s.parentId).clone().invert().applyToPoint(t)
        : new v.l(0, 0);
    }
    getCurrentPageShapes() {
      return Array.from(this.getCurrentPageShapeIds(), (e) => this.store.get(e));
    }
    getCurrentPageShapesSorted() {
      let e = [],
        t = this.getSortedChildIdsForParent(this.getCurrentPageId());
      for (let i = 0, s = t.length; i < s; i++)
        !(function e(t, i, s) {
          let r = t.getShape(i);
          if (!r) return;
          s.push(r);
          let n = t.getSortedChildIdsForParent(i);
          for (let i = 0, r = n.length; i < r; i++) e(t, n[i], s);
        })(this, t[i], e);
      return e;
    }
    getCurrentPageRenderingShapesSorted() {
      let e = this.getCulledShapes();
      return this.getCurrentPageShapesSorted().filter(
        ({ id: t }) => !e.has(t) && !this.isShapeHidden(t),
      );
    }
    isShapeOfType(e, t) {
      let i = "string" == typeof e ? this.getShape(e) : e;
      return !!i && i.type === t;
    }
    isShapeFrameLike(e) {
      let t = "string" == typeof e ? this.getShape(e) : e;
      return !!t && this.getShapeUtil(t).isFrameLike(t);
    }
    getShape(e) {
      let t = "string" == typeof e ? e : e.id;
      if ((0, n.vc)(t)) return this.store.get(t);
    }
    getShapeParent(e) {
      let t = "string" == typeof e ? e : e?.id;
      if (!t) return;
      let i = this.getShape(t);
      if (void 0 !== i && (0, n.vc)(i.parentId)) return this.getShape(i.parentId);
    }
    getShapeNearestSibling(e, t) {
      return t
        ? t.parentId === e.parentId
          ? t
          : this.findShapeAncestor(t, (t) => t.parentId === e.parentId)
        : void 0;
    }
    isShapeInPage(e, t = this.getCurrentPageId()) {
      return this.getAncestorPageId(e) === t;
    }
    getAncestorPageId(e) {
      let t = "string" == typeof e ? e : e?.id,
        i = t && this.getShape(t);
      if (i)
        if ((0, n.xh)(i.parentId)) return i.parentId;
        else return this.getAncestorPageId(this.getShape(i.parentId));
    }
    _parentIdsToChildIds;
    reparentShapes(e, t, i) {
      let s = ed(e);
      if (0 === s.length) return this;
      let r = [],
        h = (0, n.xh)(t) ? T.V.Identity() : this.getShapePageTransform(t),
        o = h.rotation(),
        l = [],
        p = (0, a.oE)(this.getSortedChildIdsForParent(t).map((e) => this.getShape(e)));
      if (i) {
        let e = p.find((e) => e.index === i);
        if (e) {
          let t = p[p.indexOf(e) + 1];
          l = t ? (0, a.MT)(i, t.index, s.length) : (0, a.Zo)(i, s.length);
        } else {
          let e = p.sort(a.Ky).find((e) => e.index > i);
          l = e ? (0, a.MT)(i, e.index, s.length) : (0, a.Zo)(i, s.length);
        }
      } else {
        let e = p.length && p[p.length - 1];
        l = e ? (0, a.Zo)(e.index, s.length) : (0, a.uu)(s.length);
      }
      let d = h.clone().invert(),
        g = (0, a.oE)(s.map((e) => this.getShape(e))).sort(a.Ky);
      return (
        this.run(
          () => {
            for (let e = 0; e < g.length; e++) {
              let i = g[e],
                s = this.getShapePageTransform(i),
                n = d.applyToPoint(s.point()),
                a = s.rotation() - o;
              if (i.id === t) throw Error("Attempted to reparent a shape to itself!");
              r.push({
                id: i.id,
                type: i.type,
                parentId: t,
                x: n.x,
                y: n.y,
                rotation: a,
                index: l[e],
              });
            }
            this.updateShapes(r);
          },
          { ignoreShapeLock: !0 },
        ),
        this
      );
    }
    getHighestIndexForParent(e) {
      let t = "string" == typeof e ? e : e.id,
        i = this._parentIdsToChildIds.get()[t];
      if (!i || 0 === i.length) return (0, a.AQ)(a.as);
      let s = this.getShape(i[i.length - 1]);
      return (0, a.AQ)(s.index);
    }
    getSortedChildIdsForParent(e) {
      let t = "string" == typeof e ? e : e.id,
        i = this._parentIdsToChildIds.get()[t];
      return i || s.Ml;
    }
    visitDescendants(e, t) {
      for (let i of this.getSortedChildIdsForParent(e)) !1 !== t(i) && this.visitDescendants(i, t);
      return this;
    }
    getShapeAndDescendantIds(e) {
      let t = new Set();
      for (let i of (0, a.oE)(e.map((e) => this.getShape(e))).sort(a.Ky))
        (t.add(i.id),
          this.visitDescendants(i, (e) => {
            t.add(e);
          }));
      return t;
    }
    getDraggingOverShape(e, t) {
      let i = (0, a.oE)(t.map((e) => this.getShape(e))).filter(
          (e) => !e.isLocked && !this.isShapeHidden(e),
        ),
        s = this.getShapeAndDescendantIds(i.map((e) => e.id));
      for (let i of this.getShapesAtPoint(e, { hitInside: !0, margin: 0 }).filter(
        (e) => !t.includes(e) && !e.isLocked && !this.isShapeHidden(e) && !s.has(e.id),
      )) {
        let e = this.getShapeUtil(i);
        if (e.onDragShapesOver || e.onDragShapesIn || e.onDragShapesOut || e.onDropShapesOver)
          return i;
      }
    }
    getOutermostSelectableShape(e, t) {
      let i = "string" == typeof e ? e : e.id,
        s = this.getShape(i),
        r = s,
        n = s,
        a = this.getFocusedGroup();
      for (; n; ) {
        if (
          this.isShapeOfType(n, "group") &&
          a?.id !== n.id &&
          !this.hasAncestor(a, n.id) &&
          (t?.(n) ?? !0)
        )
          r = n;
        else if (a?.id === n.id) break;
        n = this.getShapeParent(n);
      }
      return r;
    }
    _getBindingsIndexCache() {
      let e = (0, z.V)(this);
      return this.store.createComputedCache("bindingsIndex", (t) => e.get().get(t.id), {
        areRecordsEqual: () => !0,
      });
    }
    getBinding(e) {
      return this.store.get(e);
    }
    getBindingsFromShape(e, t) {
      let i = "string" == typeof e ? e : e.id;
      return this.getBindingsInvolvingShape(i).filter((e) => e.fromId === i && e.type === t);
    }
    getBindingsToShape(e, t) {
      let i = "string" == typeof e ? e : e.id;
      return this.getBindingsInvolvingShape(i).filter((e) => e.toId === i && e.type === t);
    }
    getBindingsInvolvingShape(e, t) {
      let i = "string" == typeof e ? e : e.id,
        r = this._getBindingsIndexCache().get(i) ?? s.Ml;
      return t ? r.filter((e) => e.type === t) : r;
    }
    createBindings(e) {
      if (this.getIsReadonly()) return this;
      let t = [];
      for (let i of e) {
        let e = this.getShape(i.fromId),
          s = this.getShape(i.toId);
        if (!e || !s || !this.canBindShapes({ fromShape: e, toShape: s, binding: i })) continue;
        let r = this.getBindingUtil(i.type).getDefaultProps(),
          a = this.store.schema.types.binding.create({
            ...i,
            id: i.id ?? (0, n.BN)(),
            props: { ...r, ...i.props },
          });
        t.push(a);
      }
      return (this.store.put(t), this);
    }
    createBinding(e) {
      return this.createBindings([e]);
    }
    updateBindings(e) {
      if (this.getIsReadonly()) return this;
      let t = [];
      for (let i of e) {
        if (!i) continue;
        let e = this.getBinding(i.id);
        if (!e) continue;
        let s = ep(e, i);
        if (s === e) continue;
        let r = this.getShape(s.fromId),
          n = this.getShape(s.toId);
        r && n && this.canBindShapes({ fromShape: r, toShape: n, binding: s }) && t.push(s);
      }
      return (this.store.put(t), this);
    }
    updateBinding(e) {
      return this.updateBindings([e]);
    }
    deleteBindings(e, { isolateShapes: t = !1 } = {}) {
      return this.getIsReadonly() ? this : this._deleteBindings(e, { isolateShapes: t });
    }
    _deleteBindings(e, { isolateShapes: t = !1 } = {}) {
      let i = e.map((e) => ("string" == typeof e ? e : e.id));
      return (
        t
          ? this.store.atomic(() => {
              for (let e of i) {
                let t = this.getBinding(e);
                if (!t) continue;
                let i = this.getBindingUtil(t);
                (i.onBeforeIsolateFromShape?.({ binding: t, removedShape: this.getShape(t.toId) }),
                  i.onBeforeIsolateToShape?.({ binding: t, removedShape: this.getShape(t.fromId) }),
                  this.store.remove([e]));
              }
            })
          : this.store.remove(i),
        this
      );
    }
    deleteBinding(e, t) {
      return this.deleteBindings([e], t);
    }
    canBindShapes({ fromShape: e, toShape: t, binding: i }) {
      let s = "string" == typeof e ? e : e.type,
        r = "string" == typeof t ? t : t.type,
        n = {
          fromShape: "string" == typeof e ? { type: e } : e,
          toShape: "string" == typeof t ? { type: t } : t,
          bindingType: "string" == typeof i ? i : i.type,
          fromShapeType: s,
          toShapeType: r,
        };
      return s === r
        ? this.getShapeUtil(s).canBind(n)
        : this.getShapeUtil(s).canBind(n) && this.getShapeUtil(r).canBind(n);
    }
    rotateShapesBy(e, t, i) {
      let s = ed(e);
      if (s.length <= 0) return this;
      let r = (0, R.f)({ editor: this, ids: s });
      return (
        r &&
          (0, R._)({
            delta: t,
            snapshot: r,
            editor: this,
            stage: "one-off",
            centerOverride: i?.center,
          }),
        this
      );
    }
    getChangesToTranslateShape(e, t) {
      let i = e,
        s = this.getShapeUtil(e),
        r = s.onTranslateStart?.(i);
      (r && (i = ep(i, r)), (i = ep(i, { id: e.id, type: e.type, x: t.x, y: t.y })));
      let n = s.onTranslate?.(e, i);
      n && (i = ep(i, n));
      let a = s.onTranslateEnd?.(e, i);
      return (a && (i = ep(i, a)), i);
    }
    getChangesToTranslateShapeByPageDelta(e, t) {
      let i = v.l.From(t).rot(-this.getShapeParentTransform(e).rotation());
      return this.getChangesToTranslateShape(e, i.add(e));
    }
    nudgeShapes(e, t) {
      let i = ed(e);
      if (i.length <= 0) return this;
      let s = [];
      for (let e of i) {
        let i = this.getShape(e);
        s.push(this.getChangesToTranslateShapeByPageDelta(i, t));
      }
      return (this.updateShapes(s), this);
    }
    duplicateShapes(e, t) {
      return (
        this.run(() => {
          let i = ed(e),
            s = this._shouldIgnoreShapeLock ? i : this._getUnlockedShapeIds(i);
          if (s.length <= 0) return this;
          let r = new Set(s),
            h = this.getShapeAndDescendantIds(s),
            o = [...h].reverse(),
            l = new Map();
          for (let e of h) l.set(e, (0, n.n6)());
          let { shapesToCreateWithOriginals: p, bindingsToCreate: d } = eg(this, h, (e) => {
            let i = [];
            for (let t of e) {
              let e = this.getBinding(t);
              if (!e) continue;
              let s = (0, n.BN)();
              i.push({
                ...e,
                id: s,
                fromId: (0, a.Z1)(l.get(e.fromId)),
                toId: (0, a.Z1)(l.get(e.toId)),
              });
            }
            let s = [];
            for (let e of o) {
              let i = (0, a.Z1)(l.get(e)),
                n = this.getShape(e);
              if (!n) continue;
              let o = 0,
                p = 0;
              if (t && r.has(e) && !h.has(n.parentId)) {
                let e = this.getShapeParentTransform(n),
                  i = new v.l(t.x, t.y).rot(-e.rotation());
                ((o = i.x), (p = i.y));
              }
              s.push({
                shape: {
                  ...n,
                  id: i,
                  x: n.x + o,
                  y: n.y + p,
                  index: "a1",
                  parentId: l.get(n.parentId) ?? n.parentId,
                },
                originalShape: n,
              });
            }
            return { shapesToCreateWithOriginals: s, bindingsToCreate: i };
          });
          p.forEach(({ shape: e, originalShape: t }) => {
            let i = t.parentId,
              s = this.getSortedChildIdsForParent(i),
              r = s.indexOf(t.id),
              n = s[r + 1],
              h = n ? this.getShape(n) : void 0;
            e.index = (0, a.HE)(t.index, h?.index);
          });
          let g = p.map(
            ({ shape: e, originalShape: t }) => this.getShapeUtil(e).onBeforeDuplicate?.(t, e) ?? e,
          );
          if (!this.canCreateShapes(g)) return void el(this);
          if (
            (this.createShapes(g),
            this.createBindings(d),
            this.setSelectedShapes(
              (0, a.oE)(
                s.map((e) => {
                  let t = l.get(e);
                  return t && this.getShape(t) ? t : null;
                }),
              ),
            ),
            void 0 !== t)
          ) {
            let e = this.getSelectionPageBounds(),
              t = this.getViewportPageBounds();
            e &&
              !t.contains(e) &&
              this.centerOnPoint(e.center, {
                animation: { duration: this.options.animationMediumMs },
              });
          }
        }),
        this
      );
    }
    moveShapesToPage(e, t) {
      let i = ed(e);
      if (
        0 === i.length ||
        this.getIsReadonly() ||
        t === this.getCurrentPageId() ||
        !this.store.has(t)
      )
        return this;
      let s = this.getContentFromCurrentPage(i);
      if (!s) return this;
      if (this.getPageShapeIds(t).size + s.shapes.length > this.options.maxShapesPerPage)
        return (el(this, t), this);
      let r = this.getCamera().z;
      return (
        this.run(() => {
          (this.deleteShapes(i),
            this.setCurrentPage(t),
            this.setFocusedGroup(null),
            this.selectNone(),
            this.putContentOntoCurrentPage(s, {
              select: !0,
              preserveIds: !0,
              preservePosition: !0,
            }),
            this.setCamera({ ...this.getCamera(), z: r }),
            this.centerOnPoint(this.getSelectionRotatedPageBounds().center));
        }),
        this
      );
    }
    toggleLock(e) {
      let t = ed(e);
      if (this.getIsReadonly() || 0 === t.length) return this;
      let i = !0,
        s = [];
      for (let e of t) {
        let t = this.getShape(e);
        t && (s.push(t), t.isLocked || (i = !1));
      }
      return (
        this.run(() => {
          i
            ? this.updateShapes(s.map((e) => ({ id: e.id, type: e.type, isLocked: !1 })))
            : (this.updateShapes(s.map((e) => ({ id: e.id, type: e.type, isLocked: !0 }))),
              this.setSelectedShapes([]));
        }),
        this
      );
    }
    sendToBack(e) {
      let t = ed(e),
        i = (0, F.T)(this, "toBack", t, { considerAllShapes: !0 });
      return (i && this.updateShapes(i), this);
    }
    sendBackward(e, t = {}) {
      let i = ed(e),
        s = (0, F.T)(this, "backward", i, t);
      return (s && this.updateShapes(s), this);
    }
    bringForward(e, t = {}) {
      let i = ed(e),
        s = (0, F.T)(this, "forward", i, t);
      return (s && this.updateShapes(s), this);
    }
    bringToFront(e) {
      let t = ed(e),
        i = (0, F.T)(this, "toFront", t);
      return (i && this.updateShapes(i), this);
    }
    getShapeClusters(e, t, i) {
      let s = ed(e),
        r = (0, a.oE)(s.map((e) => this.getShape(e)));
      i?.filterAxisAligned &&
        (r = r.filter((e) => {
          let t = Math.abs(this.getShapePageTransform(e).rotation() % b.sK);
          return 1e-9 > Math.min(t, b.sK - t);
        }));
      let n = [],
        h = [],
        o = new Set();
      for (let e of r) {
        if (o.has(e.id)) continue;
        o.add(e.id);
        let i = this.getShapePageBounds(e);
        if (!i || !this.getShapeUtil(e).canBeLaidOut?.(e, { type: t, shapes: r })) continue;
        let s = [e],
          a = [i];
        this.collectShapesViaArrowBindings({
          bindings: this.getBindingsInvolvingShape(e.id, "arrow"),
          initialShapes: r,
          resultShapes: s,
          resultBounds: a,
          visited: o,
        });
        let l = P.az.Common(a);
        l && (n.push({ shapes: s, pageBounds: l }), h.push(l));
      }
      return { clusters: n, allBounds: h };
    }
    collectShapesViaArrowBindings(e) {
      let { initialShapes: t, resultShapes: i, resultBounds: s, bindings: r, visited: n } = e;
      for (let a of r)
        for (let r of [a.fromId, a.toId])
          if (!n.has(r)) {
            let a = t.find((e) => e.id === r);
            if (a && !n.has(a.id)) {
              n.add(a.id);
              let t = this.getShapePageBounds(a);
              if (!t) continue;
              (i.push(a),
                s.push(t),
                this.collectShapesViaArrowBindings({
                  ...e,
                  bindings: this.getBindingsInvolvingShape(a, "arrow"),
                }));
            }
          }
    }
    flipShapes(e, t) {
      if (this.getIsReadonly()) return this;
      let i = ed(e),
        s = (0, a.oE)(i.map((e) => this.getShape(e)));
      for (let e of s)
        if (this.isShapeOfType(e, "group")) {
          let t = (0, a.oE)(this.getSortedChildIdsForParent(e.id).map((e) => this.getShape(e)));
          s.push(...t);
        }
      let r = [],
        n = [];
      for (let e of s) {
        let t = this.getShapeUtil(e);
        if (!t.canBeLaidOut(e, { type: "flip", shapes: s })) continue;
        let i = this.getShapePageBounds(e),
          a = this.getShapeGeometry(e).bounds,
          h = this.getShapePageTransform(e.id);
        i &&
          a &&
          h &&
          (r.push({
            shape: e,
            localBounds: a,
            pageTransform: h,
            isAspectRatioLocked: t.isAspectRatioLocked(e),
          }),
          n.push(i));
      }
      if (!r.length) return this;
      let h = P.az.Common(n).center;
      return (
        this.run(() => {
          for (let { shape: e, localBounds: i, pageTransform: s, isAspectRatioLocked: n } of r)
            this.resizeShape(
              e.id,
              { x: "horizontal" === t ? -1 : 1, y: "vertical" === t ? -1 : 1 },
              {
                initialBounds: i,
                initialPageTransform: s,
                initialShape: e,
                isAspectRatioLocked: n,
                mode: "scale_shape",
                scaleOrigin: h,
                scaleAxisRotation: 0,
              },
            );
        }),
        this
      );
    }
    stackShapes(e, t, i) {
      let s = i ?? this.options.adjacentShapeMargin;
      if (this.getIsReadonly()) return this;
      let { clusters: r } = this.getShapeClusters(e, "stack"),
        n = r.length;
      if ((0 === s && n < 3) || n < 2) return this;
      let { val: a, min: h, max: o, dim: l } = eh[t],
        p = 0;
      if ((r.sort((e, t) => e.pageBounds[h] - t.pageBounds[h]), 0 === s)) {
        let e = {};
        for (let t = 0; t < n - 1; t++) {
          let i = r[t],
            s = r[t + 1].pageBounds[h] - i.pageBounds[o];
          (e[s] || (e[s] = 0), e[s]++);
        }
        let t = 1;
        for (let [i, s] of Object.entries(e)) s > t && ((t = s), (p = parseFloat(i)));
        if (1 === t) {
          let t = 0;
          for (let [i, s] of Object.entries(e)) ((p += parseFloat(i) * s), (t += s));
          p /= t;
        }
      } else p = s;
      let d = [],
        g = r[0].pageBounds[o];
      for (let e = 1; e < r.length; e++) {
        let { shapes: t, pageBounds: i } = r[e],
          s = new v.l();
        for (let e of ((s[a] = g + p - i[a]), t))
          d.push(this.getChangesToTranslateShapeByPageDelta(e, s));
        g += i[l] + p;
      }
      return (this.updateShapes(d), this);
    }
    packShapes(e, t) {
      let i, s;
      if (this.getIsReadonly()) return this;
      let r = t ?? this.options.adjacentShapeMargin,
        { clusters: n, allBounds: a } = this.getShapeClusters(e, "pack"),
        h = n.map((e) => ({ ...e, nextPageBounds: e.pageBounds.clone() }));
      if (h.length < 2) return this;
      let o = 0;
      for (let { pageBounds: e } of h) o += e.width * e.height;
      let l = P.az.Common(a),
        p = l.width;
      h.sort((e, t) => t.pageBounds.width - e.pageBounds.width).sort(
        (e, t) => t.pageBounds.height - e.pageBounds.height,
      );
      let d = Math.max(Math.ceil(Math.sqrt(o / 0.95)), p),
        g = [new P.az(l.x, l.y, d, 1 / 0)],
        u = 0,
        c = 0;
      for (let { nextPageBounds: e } of h)
        for (let t = g.length - 1; t >= 0; t--)
          if (((i = g[t]), !(e.width > i.width) && !(e.height > i.height))) {
            ((e.x = i.x),
              (e.y = i.y),
              (c = Math.max(c, e.maxY)),
              (u = Math.max(u, e.maxX)),
              e.width === i.width && e.height === i.height
                ? ((s = g.pop()), t < g.length && (g[t] = s))
                : e.height === i.height
                  ? ((i.x += e.width + r), (i.width -= e.width + r))
                  : (e.width === i.width ||
                      g.push(new P.az(i.x + (e.width + r), i.y, i.width - (e.width + r), e.height)),
                    (i.y += e.height + r),
                    (i.height -= e.height + r)));
            break;
          }
      let S = P.az.Common(h.map((e) => e.nextPageBounds)),
        f = v.l.Sub(l.center, S.center),
        m = [];
      for (let { shapes: e, pageBounds: t, nextPageBounds: i } of h) {
        let s = v.l.Sub(i.point, t.point).add(f);
        for (let t of e) m.push(this.getChangesToTranslateShapeByPageDelta(t, s));
      }
      return (m.length && this.updateShapes(m), this);
    }
    alignShapes(e, t) {
      if (this.getIsReadonly()) return this;
      if ("center" === t)
        return this.alignShapes(e, "center-horizontal").alignShapes(e, "center-vertical");
      let { clusters: i, allBounds: s } = this.getShapeClusters(e, "align");
      if (i.length < 2) return this;
      let r = P.az.Common(s),
        n = [];
      return (
        i.forEach(({ shapes: e, pageBounds: i }) => {
          let s = new v.l();
          switch (t) {
            case "top":
              s.y = r.minY - i.minY;
              break;
            case "center-vertical":
              s.y = r.midY - i.minY - i.height / 2;
              break;
            case "bottom":
              s.y = r.maxY - i.minY - i.height;
              break;
            case "left":
              s.x = r.minX - i.minX;
              break;
            case "center-horizontal":
              s.x = r.midX - i.minX - i.width / 2;
              break;
            case "right":
              s.x = r.maxX - i.minX - i.width;
          }
          for (let t of e) n.push(this.getChangesToTranslateShapeByPageDelta(t, s));
        }),
        this.updateShapes(n),
        this
      );
    }
    distributeShapes(e, t) {
      if (this.getIsReadonly()) return this;
      let { clusters: i } = this.getShapeClusters(e, "distribute");
      if (i.length < 3) return this;
      let { val: s, min: r, max: n, dim: a } = eh[t],
        h = [],
        o = i.sort((e, t) => e.pageBounds[r] - t.pageBounds[r])[0],
        l = i.sort((e, t) => t.pageBounds[n] - e.pageBounds[n])[0];
      if (o === l) {
        let i = new Set(o.shapes.map((e) => e.id)),
          s = ed(e);
        return this.distributeShapes(
          s.filter((e) => !i.has(e)),
          t,
        );
      }
      let p = i
          .filter((e) => e !== o && e !== l)
          .sort((e, t) =>
            e.pageBounds[r] === t.pageBounds[r]
              ? e.shapes[0].id < t.shapes[0].id
                ? -1
                : 1
              : e.pageBounds[r] - t.pageBounds[r],
          ),
        d = o.pageBounds[n],
        g = (l.pageBounds[r] - d - p.reduce((e, t) => e + t.pageBounds[a], 0)) / (p.length + 1);
      for (let e = d + g, t = 0; t < p.length; t++) {
        let { shapes: i, pageBounds: r } = p[t],
          o = new v.l();
        for (let t of ((o[s] = e - r[s]),
        e + r[a] > l.pageBounds[n] - 1 && (o[s] = l.pageBounds[n] - r[n] - 1),
        i))
          h.push(this.getChangesToTranslateShapeByPageDelta(t, o));
        e += r[a] + g;
      }
      return (this.updateShapes(h), this);
    }
    stretchShapes(e, t) {
      if (this.getIsReadonly()) return this;
      let { clusters: i, allBounds: s } = this.getShapeClusters(e, "stretch", {
        filterAxisAligned: !0,
      });
      if (i.length < 2) return this;
      let r = P.az.Common(s),
        { val: n, min: a, dim: h } = eh[t];
      return (
        this.run(() => {
          i.forEach(({ shapes: e, pageBounds: t }) => {
            let i = new v.l();
            i[n] = r[a] - t[a];
            let s = t.center.clone();
            s[n] = r[a];
            let o = new v.l(1, 1);
            for (let a of ((o[n] = r[h] / t[h]), e))
              (this.updateShape(this.getChangesToTranslateShapeByPageDelta(a, i)),
                this.resizeShape(a.id, o, {
                  initialBounds: this.getShapeGeometry(a).bounds,
                  scaleOrigin: s,
                  isAspectRatioLocked: this.getShapeUtil(a).isAspectRatioLocked(a),
                  scaleAxisRotation: 0,
                }));
          });
        }),
        this
      );
    }
    resizeToBounds(e, t) {
      if (this.getIsReadonly()) return this;
      let i = P.az.From(t),
        { clusters: s, allBounds: r } = this.getShapeClusters(e, "resize_to_bounds", {
          filterAxisAligned: !0,
        });
      if (0 === s.length) return this;
      let n = P.az.Common(r);
      if (!n || 0 === n.width || 0 === n.height) return this;
      let a = i.width / n.width,
        h = i.height / n.height,
        o = new v.l(a, h);
      return (
        s.forEach(({ shapes: e, pageBounds: t }) => {
          let s = new v.l(
              i.minX - n.minX + (t.minX - n.minX) * (a - 1),
              i.minY - n.minY + (t.minY - n.minY) * (h - 1),
            ),
            r = new v.l(i.minX + (t.minX - n.minX) * a, i.minY + (t.minY - n.minY) * h);
          for (let t of e)
            (this.updateShape(this.getChangesToTranslateShapeByPageDelta(t, s)),
              this.resizeShape(t.id, o, {
                initialBounds: this.getShapeGeometry(t).bounds,
                scaleOrigin: r,
                isAspectRatioLocked: this.getShapeUtil(t).isAspectRatioLocked(t),
                scaleAxisRotation: 0,
              }));
        }),
        this
      );
    }
    resizeShape(e, t, i = {}) {
      let s = this.getResizeShapePartial(e, t, i);
      return (s && this.updateShapes([s]), this);
    }
    getResizeShapePartial(e, t, i = {}) {
      let s = "string" == typeof e ? e : e.id;
      if (this.getIsReadonly()) return null;
      (Number.isFinite(t.x) || (t = new v.l(1, t.y)),
        Number.isFinite(t.y) || (t = new v.l(t.x, 1)));
      let r = i.initialShape ?? this.getShape(s);
      if (!r) return null;
      let n = i.scaleOrigin ?? this.getShapePageBounds(s)?.center;
      if (!n) return null;
      let a = i.initialPageTransform
          ? T.V.Cast(i.initialPageTransform)
          : this.getShapePageTransform(s),
        h = a.rotation(),
        o = i.scaleAxisRotation ?? h,
        l = i.initialBounds ?? this.getShapeGeometry(s).bounds;
      if (!l) return null;
      let p = i.isAspectRatioLocked ?? this.getShapeUtil(r).isAspectRatioLocked(r);
      if (!(0, b.jw)(h, o))
        return (
          this._resizeUnalignedShape(s, t, {
            ...i,
            initialBounds: l,
            scaleOrigin: n,
            scaleAxisRotation: o,
            initialPageTransform: a,
            isAspectRatioLocked: p,
            initialShape: r,
          }),
          null
        );
      let d = this.getShapeUtil(r);
      p &&
        (t =
          Math.abs(t.x) > Math.abs(t.y)
            ? new v.l(t.x, Math.sign(t.y) * Math.abs(t.x))
            : new v.l(Math.sign(t.x) * Math.abs(t.y), t.y));
      let g = null;
      if (d.onResize && d.canResize(r)) {
        let e = this._scalePagePoint(T.V.applyToPoint(a, new v.l(0, 0)), n, t, o),
          p = this.getPointInParentSpace(r.id, e),
          u = new v.l(t.x, t.y),
          c = (0, b.YY)((h - o) % Math.PI, 0);
        ((u.x = c ? t.x : t.y), (u.y = c ? t.y : t.x));
        let S = T.V.applyToPoint(a, new v.l()),
          { x: f, y: m } = this.getPointInParentSpace(r.id, S);
        ((g = r), i.skipStartAndEndCallbacks || (g = ep(r, d.onResizeStart?.(r) ?? void 0)));
        let y = d.onResize(
          { ...r, x: f, y: m },
          {
            newPoint: p,
            handle: i.dragHandle ?? "bottom_right",
            mode: i.mode ?? "scale_shape",
            scaleX: u.x,
            scaleY: u.y,
            initialBounds: l,
            initialShape: r,
          },
        );
        if (
          ((g = ep(g, { id: s, type: r.type, x: p.x, y: p.y, ...y })),
          i.skipStartAndEndCallbacks || (g = ep(g, d.onResizeEnd?.(r, g) ?? void 0)),
          y)
        )
          return g;
      }
      let u = T.V.applyToPoint(a, l.center),
        c = this._scalePagePoint(u, n, t, o),
        S = this.getPointInParentSpace(r.id, u),
        f = this.getPointInParentSpace(r.id, c),
        m = v.l.Sub(f, S);
      return g
        ? { ...g, x: r.x + m.x, y: r.y + m.y }
        : { id: s, type: r.type, x: r.x + m.x, y: r.y + m.y };
    }
    _scalePagePoint(e, t, i, s) {
      let r = v.l.RotWith(e, t, -s).sub(t),
        n = v.l.MulV(r, i);
      return v.l.Add(n, t).rotWith(t, s);
    }
    _resizeUnalignedShape(e, t, i) {
      let { type: s } = i.initialShape,
        r = new v.l(t.x, t.y);
      if (
        (Math.abs(t.x) > Math.abs(t.y)
          ? (r.x = Math.sign(t.x) * Math.abs(t.y))
          : (r.y = Math.sign(t.y) * Math.abs(t.x)),
        this.resizeShape(e, r, {
          initialShape: i.initialShape,
          initialBounds: i.initialBounds,
          isAspectRatioLocked: i.isAspectRatioLocked,
          initialPageTransform: i.initialPageTransform,
        }),
        Math.sign(t.x) * Math.sign(t.y) < 0)
      ) {
        let t = this.getShapeParentTransform(e).rotation(),
          r = -i.initialShape.rotation - 2 * t;
        this.updateShapes([{ id: e, type: s, rotation: r }]);
      }
      let n = T.V.applyToPoint(i.initialPageTransform, i.initialBounds.center),
        a = this._scalePagePoint(n, i.scaleOrigin, t, i.scaleAxisRotation),
        h = this.getShapePageTransform(e),
        o = this.getShapeGeometry(e).bounds,
        l = T.V.applyToPoint(h, o.center),
        p = h.point(),
        d = v.l.Sub(a, l),
        g = v.l.Add(p, d),
        { x: u, y: c } = this.getPointInParentSpace(e, g);
      return (this.updateShapes([{ id: e, type: s, x: u, y: c }]), this);
    }
    getInitialMetaForShape(e) {
      return {};
    }
    canCreateShape(e) {
      return this.canCreateShapes([e]);
    }
    canCreateShapes(e) {
      return e.length + this.getCurrentPageShapeIds().size <= this.options.maxShapesPerPage;
    }
    createShape(e) {
      return (this.createShapes([e]), this);
    }
    createShapes(e) {
      if (!Array.isArray(e))
        throw Error("Editor.createShapes: must provide an array of shapes or shape partials");
      if (this.getIsReadonly() || e.length <= 0) return this;
      let t = this.getCurrentPageShapeIds();
      if (e.length + t.size > this.options.maxShapesPerPage) return (el(this), this);
      let i = this.getFocusedGroupId();
      return (
        this.run(() => {
          let t = this.getCurrentPageShapesSorted(),
            s = e.map((s) => {
              if (
                (s.id || (s = { id: (0, n.n6)(), ...s }),
                !s.parentId || !(this.store.has(s.parentId) || e.some((e) => e.id === s.parentId)))
              ) {
                let e = this.getFocusedGroupId();
                if (void 0 !== s.x && void 0 !== s.y)
                  for (let i = t.length - 1; i >= 0; i--) {
                    let r = t[i];
                    if (
                      this.getShapeUtil(r).canReceiveNewChildrenOfType(r, s.type) &&
                      !this.isShapeHidden(r) &&
                      this.isPointInShape(
                        r,
                        { x: s.x ?? 0, y: s.y ?? 0 },
                        { margin: 0, hitInside: !0 },
                      )
                    ) {
                      e = r.id;
                      break;
                    }
                  }
                let r = s.parentId;
                if (
                  (e === s.id && (e = i), e !== r && (((s = { ...s }).parentId = e), (0, n.vc)(e)))
                ) {
                  let t = this.getPointInShapeSpace(this.getShape(e), { x: s.x ?? 0, y: s.y ?? 0 });
                  ((s.x = t.x),
                    (s.y = t.y),
                    (s.rotation = -this.getShapePageTransform(e).rotation() + (s.rotation ?? 0)));
                }
              }
              return s;
            }),
            r = new Map(),
            h = [],
            { opacityForNextShape: o } = this.getInstanceState();
          for (let e of s) {
            let t = this.getShapeUtil(e),
              s = e.index;
            if (!s) {
              let t = e.parentId ?? i;
              (r.has(t) || r.set(t, this.getHighestIndexForParent(t)),
                (s = r.get(t)),
                r.set(t, (0, a.AQ)(s)));
            }
            let n = t.getDefaultProps();
            for (let [t, i] of this.styleProps[e.type]) n[i] = this.getStyleForNextShape(t);
            let l = this.store.schema.types.shape.create({
              ...e,
              index: s,
              opacity: e.opacity ?? o,
              parentId: e.parentId ?? i,
              props: "props" in e ? { ...n, ...e.props } : n,
            });
            if (void 0 === l.index) throw Error("no index!");
            let p = this.getShapeUtil(l).onBeforeCreate?.(l);
            (p && (l = p), h.push(l));
          }
          (h.forEach((e) => {
            e.meta = { ...this.getInitialMetaForShape(e), ...e.meta };
          }),
            this.emit("created-shapes", h),
            this.emit("edit"),
            this.store.put(h));
        }),
        this
      );
    }
    animatingShapes = new Map();
    animateShape(e, t = { animation: u.mp }) {
      return this.animateShapes([e], t);
    }
    animateShapes(e, t = { animation: u.mp }) {
      let i, s, r;
      if (!t.animation) return this;
      let { duration: n = 500, easing: h = w.Z.linear } = t.animation,
        o = (0, a.NF)(),
        l = n,
        p = [],
        d = this._shouldIgnoreShapeLock;
      for (let t = 0, i = e.length; t < i; t++) {
        if (!(s = e[t])) continue;
        let i = this.getShape(s.id);
        if (!i) continue;
        let n = i.isLocked && Object.hasOwn(s, "isLocked") && !s.isLocked;
        (!d && !n && this.isShapeOrAncestorLocked(i)) ||
          ((r = { start: (0, a.pN)(i), end: ep((0, a.pN)(i), s) }),
          p.push(r),
          this.animatingShapes.set(i.id, o));
      }
      let g = (t) => {
        if ((l -= t) < 0) {
          let { animatingShapes: t } = this,
            i = e.filter((e) => e && t.get(e.id) === o);
          (i.length && this.run(() => this.updateShapes(i), { ignoreShapeLock: d }),
            this.off("tick", g));
          return;
        }
        i = h(1 - l / n);
        let { animatingShapes: s } = this,
          r = [];
        for (let e = 0, t = p.length; e < t; e++) {
          let { start: t, end: n } = p[e];
          s.get(t.id) === o &&
            r.push({
              ...n,
              x: (0, a.Cc)(t.x, n.x, i),
              y: (0, a.Cc)(t.y, n.y, i),
              opacity: (0, a.Cc)(t.opacity, n.opacity, i),
              rotation: (0, a.Cc)(t.rotation, n.rotation, i),
              props: this.getShapeUtil(n).getInterpolatedProps?.(t, n, i) ?? n.props,
            });
        }
        this._updateShapes(r);
      };
      return (this.on("tick", g), this);
    }
    groupShapes(e, t = {}) {
      let { groupId: i = (0, n.n6)(), select: s = !0 } = t;
      if (!Array.isArray(e))
        throw Error("Editor.groupShapes: must provide an array of shapes or shape ids");
      if (this.getIsReadonly()) return this;
      let r = ed(e),
        h = (0, a.oE)(
          (this._shouldIgnoreShapeLock ? r : this._getUnlockedShapeIds(r)).map((e) =>
            this.getShape(e),
          ),
        );
      if (h.length <= 1) return this;
      let o = h.sort(a.Ky).map((e) => e.id),
        l = (0, a.oE)(h.map((e) => this.getShapePageBounds(e))),
        p = P.az.Common(l);
      if (!p.isValid()) throw Error("Editor.groupShapes: group bounds are invalid (NaN).");
      let { x: d, y: g } = p.point,
        u = this.findCommonAncestor(h) ?? this.getCurrentPageId();
      if (!this.canCreateShapes([i])) return (el(this), this);
      this.isIn("select") && !this.isIn("select.idle") && this.cancel();
      let c = h.filter((e) => e.parentId === u).sort(a.Ky),
        S = c[c.length - 1]?.index;
      return (
        this.run(() => {
          (this.createShapes([
            { id: i, type: "group", parentId: u, index: S, x: d, y: g, opacity: 1, props: {} },
          ]),
            this.reparentShapes(o, i),
            s && this.select(i));
        }),
        this
      );
    }
    ungroupShapes(e, t = {}) {
      if (this.getIsReadonly()) return this;
      let { select: i = !0 } = t,
        s = ed(e),
        r = (0, a.oE)(
          (this._shouldIgnoreShapeLock ? s : this._getUnlockedShapeIds(s)).map((e) =>
            this.getShape(e),
          ),
        );
      if (0 === r.length) return this;
      this.isIn("select") && !this.isIn("select.idle") && this.cancel();
      let n = new Set(),
        h = [];
      return (
        r.forEach((e) => {
          this.isShapeOfType(e, "group") ? h.push(e) : n.add(e.id);
        }),
        0 === h.length ||
          this.run(() => {
            for (let e = 0, t = h.length; e < t; e++) {
              let t = this.getShape(h[e].id);
              if (!t) continue;
              let i = this.getSortedChildIdsForParent(t.id);
              for (let e = 0, t = i.length; e < t; e++) n.add(i[e]);
              this.reparentShapes(i, t.parentId, t.index);
            }
            (this.deleteShapes(h.map((e) => e.id)), i && this.select(...n));
          }),
        this
      );
    }
    updateShape(e) {
      return (this.updateShapes([e]), this);
    }
    updateShapes(e) {
      let t = [];
      for (let i = 0, s = e.length; i < s; i++) {
        let s = e[i];
        if (!s) continue;
        let r = this.getShape(s.id);
        if (r) {
          if (!this._shouldIgnoreShapeLock) {
            if (r.isLocked) {
              if (!(Object.hasOwn(s, "isLocked") && !s.isLocked)) continue;
            } else if (this.isShapeOrAncestorLocked(r)) continue;
          }
          (this.animatingShapes.delete(s.id), t.push(s));
        }
      }
      return (this._updateShapes(t), this);
    }
    _updateShapes(e) {
      this.getIsReadonly() ||
        this.run(() => {
          let t,
            i,
            s = [];
          for (let r = 0, n = e.length; r < n; r++) {
            let n = e[r];
            n &&
              (t = this.getShape(n.id)) &&
              (i = ep(t, n)) !== t &&
              ((i = this.getShapeUtil(t).onBeforeUpdate?.(t, i) ?? i), s.push(i));
          }
          (this.emit("edited-shapes", s), this.emit("edit"), this.store.put(s));
        });
    }
    _getUnlockedShapeIds(e) {
      return e.filter((e) => !this.isShapeOrAncestorLocked(e));
    }
    deleteShapes(e) {
      if (this.getIsReadonly()) return this;
      if (!Array.isArray(e))
        throw Error("Editor.deleteShapes: must provide an array of shapes or shapeIds");
      let t = ed(e),
        i = this._shouldIgnoreShapeLock ? t : this._getUnlockedShapeIds(t);
      if (0 === i.length) return this;
      let s = new Set(i);
      for (let e of i)
        this.visitDescendants(e, (e) => {
          s.add(e);
        });
      return (
        this.emit("deleted-shapes", [...s]),
        this.emit("edit"),
        this.run(() => this.store.remove([...s]))
      );
    }
    deleteShape(e) {
      return (this.deleteShapes(["string" == typeof e ? e : e.id]), this);
    }
    _getStyleableShapes(e) {
      let t = [],
        i = (e) => {
          if (this.isShapeOfType(e, "group"))
            for (let t of this.getSortedChildIdsForParent(e.id)) {
              let e = this.getShape(t);
              e && i(e);
            }
          else t.push(e);
        };
      for (let t of e) i(t);
      return t;
    }
    _getSelectionSharedStyles() {
      let e = new O.b();
      for (let t of this._getStyleableShapes(this.getSelectedShapes()))
        for (let [i, s] of this.styleProps[t.type]) e.applyValue(i, (0, a.g5)(t.props, s));
      return e;
    }
    getStyleForNextShape(e) {
      let t = this.getInstanceState().stylesForNextShape[e.id];
      return void 0 === t ? e.defaultValue : t;
    }
    getShapeStyleIfExists(e, t) {
      let i = this.styleProps[e.type].get(t);
      if (void 0 !== i) return (0, a.g5)(e.props, i);
    }
    getSharedStyles() {
      if (this.isIn("select") && this.getSelectedShapeIds().length > 0)
        return this._getSelectionSharedStyles();
      let e = this.root.getCurrent(),
        t = new O.b();
      if (!e) return t;
      if (e.shapeType)
        for (let i of this.styleProps[e.shapeType].keys())
          t.applyValue(i, this.getStyleForNextShape(i));
      return t;
    }
    getSharedOpacity() {
      if (this.isIn("select") && this.getSelectedShapeIds().length > 0) {
        let e = null;
        for (let t of this._getStyleableShapes(this.getSelectedShapes()))
          if (null === e) e = t.opacity;
          else if (e !== t.opacity) return { type: "mixed" };
        if (null !== e) return { type: "shared", value: e };
      }
      return { type: "shared", value: this.getInstanceState().opacityForNextShape };
    }
    setOpacityForNextShapes(e, t) {
      return (this.updateInstanceState({ opacityForNextShape: e }, t), this);
    }
    setOpacityForSelectedShapes(e) {
      let t = this.getSelectedShapes();
      return (
        t.length > 0 &&
          this.updateShapes(
            this._getStyleableShapes(t).map((t) => ({ id: t.id, type: t.type, opacity: e })),
          ),
        this
      );
    }
    setStyleForNextShapes(e, t, i) {
      let s = this.getInstanceState().stylesForNextShape;
      return (this.updateInstanceState({ stylesForNextShape: { ...s, [e.id]: t } }, i), this);
    }
    setStyleForSelectedShapes(e, t) {
      let i = this.getSelectedShapes();
      if (i.length > 0) {
        let s = [];
        for (let r of this._getStyleableShapes(i)) {
          let i = this.styleProps[r.type].get(e);
          i && s.push({ id: r.id, type: r.type, props: { [i]: t } });
        }
        this.updateShapes(s);
      }
      return this;
    }
    externalAssetContentHandlers = { file: null, url: null };
    temporaryAssetPreview = new Map();
    registerExternalAssetHandler(e, t) {
      return ((this.externalAssetContentHandlers[e] = t), this);
    }
    createTemporaryAssetPreview(e, t) {
      if (this.temporaryAssetPreview.has(e)) return this.temporaryAssetPreview.get(e);
      let i = URL.createObjectURL(t);
      return (
        this.temporaryAssetPreview.set(e, i),
        setTimeout(() => {
          (this.temporaryAssetPreview.delete(e), URL.revokeObjectURL(i));
        }, this.options.temporaryAssetPreviewLifetimeMs),
        i
      );
    }
    getTemporaryAssetPreview(e) {
      return this.temporaryAssetPreview.get(e);
    }
    async getAssetForExternalContent(e) {
      return await this.externalAssetContentHandlers[e.type]?.(e);
    }
    hasExternalAssetHandler(e) {
      return !!this.externalAssetContentHandlers[e];
    }
    externalContentHandlers = {
      text: null,
      files: null,
      "file-replace": null,
      embed: null,
      "svg-text": null,
      url: null,
      tldraw: null,
      excalidraw: null,
    };
    registerExternalContentHandler(e, t) {
      return ((this.externalContentHandlers[e] = t), this);
    }
    async putExternalContent(e, t = {}) {
      if (!(!t.force && this.getIsReadonly())) return this.externalContentHandlers[e.type]?.(e);
    }
    async replaceExternalContent(e, t = {}) {
      if (!(!t.force && this.getIsReadonly())) return this.externalContentHandlers[e.type]?.(e);
    }
    getContentFromCurrentPage(e) {
      let t = ed(e);
      if (!t || 0 === t.length) return;
      let i = this.getShapeAndDescendantIds(t);
      return eg(this, i, (e) => {
        let t = [];
        for (let i of e) {
          let e = this.getBinding(i);
          e && t.push(e);
        }
        let s = [],
          r = [];
        for (let e of i) {
          let t = this.getShape(e);
          if (t)
            if (i.has(t.parentId)) r.push(t);
            else {
              let e = this.getShapePageTransform(t.id),
                i = e.point();
              (r.push({
                ...t,
                x: i.x,
                y: i.y,
                rotation: e.rotation(),
                parentId: this.getCurrentPageId(),
              }),
                s.push(t.id));
            }
        }
        let a = [],
          h = new Set();
        for (let e of r) {
          if (!("assetId" in e.props)) continue;
          let t = e.props.assetId;
          if (!t || h.has(t)) continue;
          h.add(t);
          let i = this.getAsset(t);
          i && a.push(i);
        }
        let o = [],
          l = new Set();
        for (let e of this._getReferencedUserIds(r)) {
          let t = (0, n.dB)(e);
          if (l.has(t)) continue;
          l.add(t);
          let i = this.store.get(t);
          i && o.push(i);
        }
        return {
          schema: this.store.schema.serialize(),
          shapes: r,
          rootShapeIds: s,
          bindings: t,
          assets: a,
          users: o,
        };
      });
    }
    async resolveAssetsInContent(e) {
      if (!e) return;
      let t = [];
      return (
        await Promise.allSettled(
          e.assets.map(async (e) => {
            if (
              ("image" === e.type || "video" === e.type) &&
              !e.props.src?.startsWith("data:image") &&
              !e.props.src?.startsWith("data:video") &&
              !e.props.src?.startsWith("http")
            )
              try {
                let i = await this.store.props.assets.resolve(e, {
                  screenScale: 1,
                  steppedScreenScale: 1,
                  dpr: 1,
                  networkEffectiveType: null,
                  shouldResolveToOriginal: !0,
                });
                if (i) {
                  let s = await (0, a.hd)(i);
                  if (s.ok) {
                    let i = (0, a.pN)(e);
                    ((i.props.src = await a.Sm.blobToDataUrl(await s.blob())), t.push(i));
                    return;
                  }
                  console.warn(`Could not inline asset ${e.id}: fetch returned ${s.status}`);
                }
              } catch (t) {
                console.warn(`Could not inline asset ${e.id}`, t);
              }
            t.push(e);
          }),
        ),
        (e.assets = t),
        e
      );
    }
    putContentOntoCurrentPage(e, t = {}) {
      if (this.getIsReadonly()) return this;
      if (!e.schema) throw Error("Could not put content:\ncontent is missing a schema.");
      let { select: i = !1, preserveIds: s = !1, preservePosition: r = !1 } = t,
        { point: h } = t,
        o = this.getCurrentPageId(),
        { rootShapeIds: l } = e,
        p = [],
        d = [],
        g = [],
        u = [],
        c = {
          store: {
            ...Object.fromEntries(e.assets.map((e) => [e.id, e])),
            ...Object.fromEntries(e.shapes.map((e) => [e.id, e])),
            ...Object.fromEntries(e.bindings?.map((e) => [e.id, e]) ?? []),
            ...Object.fromEntries(e.users?.map((e) => [e.id, e]) ?? []),
          },
          schema: e.schema,
        },
        S = this.store.schema.migrateStoreSnapshot(c);
      if ("error" === S.type) throw Error("Could not put content: could not migrate content");
      for (let e of Object.values(S.value))
        switch (e.typeName) {
          case "asset":
            p.push(e);
            break;
          case "shape":
            d.push(e);
            break;
          case "binding":
            g.push(e);
            break;
          case "user":
            u.push(e);
        }
      if (u.length > 0) {
        let e = new Set(
            this.store
              .allRecords()
              .filter((e) => "user" === e.typeName)
              .map((e) => e.id),
          ),
          t = u.filter((t) => !e.has(t.id));
        t.length > 0 && this.store.put(t);
      }
      let f = new Map(s ? d.map((e) => [e.id, e.id]) : d.map((e) => [e.id, (0, n.n6)()])),
        m = new Map(s ? g.map((e) => [e.id, e.id]) : g.map((e) => [e.id, (0, n.BN)()])),
        y = o,
        I = new Map(d.map((e) => [e.id, e])),
        C = (0, a.oE)(l.map((e) => I.get(e)));
      if (h) {
        if (C.length > 0) {
          let e = this.getShapeAtPoint(h, {
            hitInside: !0,
            hitFrameInside: !0,
            hitLocked: !0,
            filter: (e) => {
              let t = this.getShapeUtil(e);
              return C.every((i) => t.canReceiveNewChildrenOfType?.(e, i.type));
            },
          });
          y = e?.id ?? o;
        }
      } else if (!r) {
        let e = this.getSelectedShapes(),
          t = null,
          i = (e) => {
            let t = this.getShapeUtil(e);
            return C.every((i) => t.canReceiveNewChildrenOfType?.(e, i.type));
          };
        for (let s of e) {
          let e = i(s)
            ? s
            : (this.findShapeAncestor(s, i) ??
              ((0, n.vc)(s.parentId) ? this.getShape(s.parentId) : null));
          if (!e) {
            t = null;
            break;
          }
          if (t) {
            if (t.id !== e.id) {
              let s = this.getShapeAncestors(t);
              i(t) && s.push(t);
              let r = s.filter(i),
                n = new Set([e.id, ...this.getShapeAncestors(e).map((e) => e.id)]),
                a = null;
              for (let e = r.length - 1; e >= 0; e--)
                if (n.has(r[e].id)) {
                  a = r[e];
                  break;
                }
              if (!(t = a)) break;
            }
          } else t = e;
        }
        (t && f.has(t.id) && (t = null), t && (y = t.id));
      }
      let w = this.getHighestIndexForParent(y),
        _ = [],
        x = d.map((e) => {
          let t = f.get(e.id),
            i = { ...e, id: t };
          return (
            s || (i = this.getShapeUtil(i).onBeforeDuplicate?.(e, i) ?? i),
            l.includes(e.id) && ((i.parentId = o), _.push(i)),
            f.has(i.parentId)
              ? (i.parentId = f.get(e.parentId))
              : ((i.index = w), (w = (0, a.AQ)(w))),
            i
          );
        });
      if (x.length + this.getCurrentPageShapeIds().size > this.options.maxShapesPerPage)
        return (el(this), this);
      let b = g.map((e) => ({
          ...e,
          id: (0, a.Z1)(m.get(e.id)),
          fromId: (0, a.Z1)(f.get(e.fromId)),
          toId: (0, a.Z1)(f.get(e.toId)),
        })),
        E = [],
        A = [];
      for (let e of p)
        if (!this.store.has(e.id)) {
          if (
            ("image" === e.type && e.props.src?.startsWith("data:image")) ||
            ("video" === e.type && e.props.src?.startsWith("data:video"))
          ) {
            A.push(e);
            let t = (0, a.pN)(e);
            ((t.props.src = null), E.push(t));
            continue;
          }
          E.push(e);
        }
      return (
        Promise.allSettled(
          A.map(async (e) => {
            let t = await (0, k.b)(e.props.src, e.props.name, e.props.mimeType ?? "image/png"),
              i = await this.getAssetForExternalContent({ type: "file", file: t, assetId: e.id });
            i ? this.updateAssets([{ ...i, id: e.id }]) : this.deleteAssets([e.id]);
          }),
        ),
        this.run(() => {
          (E.length > 0 && this.createAssets(E),
            this.createShapes(x),
            this.createBindings(b),
            i && this.select(..._.map((e) => e.id)),
            y !== o &&
              this.reparentShapes(
                _.map((e) => e.id),
                y,
              ));
          let e = P.az.Common((0, a.oE)(_.map((e) => this.getShapePageBounds(e.id))));
          if (void 0 === h)
            if ((0, n.xh)(y))
              if (r) h = e.center;
              else {
                let t = this.getViewportPageBounds();
                h = _.some((e) => {
                  let i = this.getShapePageBounds(e.id);
                  return i && t.collides(i);
                })
                  ? e.center
                  : t.center;
              }
            else {
              let e = this.getShape(y);
              h = T.V.applyToPoint(
                this.getShapePageTransform(e),
                this.getShapeGeometry(e).bounds.center,
              );
            }
          let t = P.az.Common((0, a.oE)(_.map(({ id: e }) => this.getShapePageBounds(e)))).center,
            s = v.l.Sub(h, t);
          if (
            ((0 !== s.x || 0 !== s.y) &&
              this.updateShapes(
                _.map(({ id: e }) => {
                  let t = this.getShape(e),
                    i = this.getShapeParentTransform(e).decompose().rotation,
                    r = v.l.Rot(s, -i);
                  return { id: t.id, type: t.type, x: t.x + r.x, y: t.y + r.y };
                }),
              ),
            (0, n.xh)(y))
          ) {
            let e = (0, a.oE)(_.map((e) => this.getShape(e.id))),
              { reparenting: t } = (0, U.d)(this, e, (e, t) => {
                if (f.has(t.id)) return !1;
                let i = this.getShapePageBounds(e),
                  s = this.getShapePageBounds(t);
                return !!i && !!s && s.containsPoint(i.center);
              });
            t.forEach((e, t) => {
              0 !== e.length &&
                this.reparentShapes(
                  e.map((e) => e.id),
                  t,
                );
            });
          }
          let l = new Set(x.map((e) => e.id)),
            p = _.map((e) => e.id).filter((e) => {
              let t = this.getShape(e);
              return (
                !(!t || (0, n.xh)(t.parentId)) &&
                !this.getSortedChildIdsForParent(e).some((e) => l.has(e))
              );
            });
          p.length > 0 && (0, U.I)(this, p);
        }),
        this
      );
    }
    async getSvgElement(e, t = {}) {
      let i = 0 === e.length ? this.getCurrentPageShapeIdsSorted() : ed(e);
      if (0 !== i.length)
        return (
          await this.fonts.loadRequiredFontsForCurrentPage(this.options.maxFontsToLoadBeforeRender),
          (0, S.W)(this, i, t)
        );
    }
    async getSvgString(e, t = {}) {
      let i = await this.getSvgElement(e, t);
      if (i)
        return {
          svg: new XMLSerializer().serializeToString(i.svg),
          width: i.width,
          height: i.height,
          trimPadding: i.trimPadding,
        };
    }
    async toImage(e, t = {}) {
      let i = { format: "png", scale: 1, pixelRatio: "svg" === t.format ? void 0 : 2, ...t },
        s = await this.getSvgString(e, i);
      if (!s) throw Error("Could not create SVG");
      switch (i.format) {
        case "svg": {
          let e = s.svg,
            t = s.width,
            r = s.height;
          if (s.trimPadding > 0) {
            let n = await (0, f.XN)(e, {
              width: t,
              height: r,
              trimPadding: s.trimPadding,
              scale: i.scale,
            });
            n && ((e = n.svg), (t = n.width), (r = n.height));
          }
          return { blob: new Blob([e], { type: "image/svg+xml" }), width: t, height: r };
        }
        case "jpeg":
        case "png":
        case "webp": {
          let e = await (0, f.q1)(s.svg, {
            type: i.format,
            quality: i.quality,
            pixelRatio: i.pixelRatio,
            width: s.width,
            height: s.height,
            trimPadding: s.trimPadding,
            scale: i.scale,
          });
          if (!e) throw Error("Could not construct image.");
          return e;
        }
        default:
          (0, a.h6)(i.format);
      }
    }
    async toImageDataUrl(e, t = {}) {
      let { blob: i, width: s, height: r } = await this.toImage(e, t);
      return { url: await a.Sm.blobToDataUrl(i), width: s, height: r };
    }
    cancel() {
      return (this.dispatch({ type: "misc", name: "cancel" }), this);
    }
    interrupt() {
      return (this.dispatch({ type: "misc", name: "interrupt" }), this);
    }
    complete() {
      return (this.dispatch({ type: "misc", name: "complete" }), this);
    }
    updatePointer(e) {
      let t = {
        type: "pointer",
        target: "canvas",
        name: "pointer_move",
        point:
          e?.point ??
          v.l.Add(
            this.inputs.getCurrentScreenPoint(),
            this.store.unsafeGetWithoutCapture(n.O9).screenBounds,
          ),
        pointerId: e?.pointerId ?? 0,
        button: e?.button ?? 0,
        isPen: e?.isPen ?? this.inputs.getIsPen(),
        shiftKey: e?.shiftKey ?? this.inputs.getShiftKey(),
        altKey: e?.altKey ?? this.inputs.getAltKey(),
        ctrlKey: e?.ctrlKey ?? this.inputs.getCtrlKey(),
        metaKey: e?.metaKey ?? this.inputs.getMetaKey(),
        accelKey: !1,
      };
      return (
        (t.accelKey = e?.accelKey ?? this.inputs.getAccelKey()),
        e?.immediate ? this._flushEventForTick(t) : this.dispatch(t),
        this
      );
    }
    focus({ focusContainer: e = !0 } = {}) {
      return (
        this.getIsFocused() ||
          (e && this.focusManager.focus(), this.updateInstanceState({ isFocused: !0 })),
        this
      );
    }
    blur({ blurContainer: e = !0 } = {}) {
      return (
        this.getIsFocused() &&
          (this.focusManager.blur({ blurContainer: e }),
          this.updateInstanceState({ isFocused: !1 })),
        this
      );
    }
    getIsFocused() {
      return this.getInstanceState().isFocused;
    }
    getIsReadonly() {
      return this.getInstanceState().isReadonly;
    }
    getSnapshot() {
      return (0, g.d)(this.store);
    }
    loadSnapshot(e, t) {
      return ((0, g.N)(this.store, e, t), this);
    }
    _zoomToFitPageContentAt100Percent() {
      let e = this.getCurrentPageBounds();
      e && this.zoomToBounds(e, { immediate: !0, targetZoom: this.getBaseZoom() });
    }
    _navigateToDeepLink(e) {
      this.run(() => {
        switch (e.type) {
          case "page": {
            let t = this.getPage(e.pageId);
            (t && this.setCurrentPage(t), this._zoomToFitPageContentAt100Percent());
            return;
          }
          case "shapes": {
            let t = (0, a.oE)(e.shapeIds.map((e) => this.getShape(e))),
              i = {};
            for (let e of t) {
              let t = this.getAncestorPageId(e);
              t && ((i[t] ??= []), i[t].push(e));
            }
            let [s, r] = Object.entries(i).sort(([e, t], [i, s]) => s.length - t.length)[0] ?? [
              "",
              [],
            ];
            if (s && r.length) {
              this.setCurrentPage(s);
              let e = P.az.Common(r.map((e) => this.getShapePageBounds(e)));
              this.zoomToBounds(e, { immediate: !0, targetZoom: this.getBaseZoom() });
            } else this._zoomToFitPageContentAt100Percent();
            return;
          }
          case "viewport":
            if (e.pageId) {
              if (!this.getPage(e.pageId)) return void this._zoomToFitPageContentAt100Percent();
              this.setCurrentPage(e.pageId);
            }
            this.zoomToBounds(e.bounds, { immediate: !0, inset: 0 });
            return;
          default:
            (0, a.h6)(e);
        }
      });
    }
    navigateToDeepLink(e) {
      if (e && "type" in e) return (this._navigateToDeepLink(e), this);
      let t = new URL(e?.url ?? window.location.href).searchParams.get(e?.param ?? "d");
      if (!t) return (this._zoomToFitPageContentAt100Percent(), this);
      try {
        this._navigateToDeepLink((0, B.H)(t));
      } catch (e) {
        (console.warn(e), this._zoomToFitPageContentAt100Percent());
      }
      return this;
    }
    createDeepLink(e) {
      let t = new URL(e?.url ?? window.location.href);
      return (
        t.searchParams.set(
          e?.param ?? "d",
          (0, B.w)(
            e?.to ?? {
              type: "viewport",
              pageId: 1 === this.options.maxPages ? void 0 : this.getCurrentPageId(),
              bounds: this.getViewportPageBounds(),
            },
          ),
        ),
        t
      );
    }
    registerDeepLinkListener(e) {
      if (e?.getUrl && !e?.onChange)
        throw Error(
          "[tldraw:urlStateSync] If you specify getUrl, you must also specify the onChange callback.",
        );
      let t = (0, s.EW)("url with state", () => {
          let t = e?.getUrl?.(this) ?? window.location.href;
          return this.createDeepLink({
            param: e?.param,
            url: t,
            to: e?.getTarget?.(this),
          }).toString();
        }),
        i =
          e?.onChange ??
          (() => {
            let t = this.createDeepLink({ param: e?.param, to: e?.getTarget?.(this) });
            window.history.replaceState({}, this.getContainerDocument().title, t.toString());
          }),
        r = (0, a.sg)((e) => e(), e?.debounceMs ?? 500),
        n = (0, s.wv)("update url on state change", () => i(new URL(t.get()), this), {
          scheduleEffect: r,
        });
      return () => {
        (n(), r.cancel());
      };
    }
    _clickManager = new V.s(this);
    cancelDoubleClick() {
      this._clickManager.cancelDoubleClickTimeout();
    }
    _prevCursor = "default";
    _shiftKeyTimeout = -1;
    _releaseShiftKey() {
      ((this._shiftKeyTimeout = -1),
        this.inputs.setShiftKey(!1),
        this.dispatch({
          type: "keyboard",
          name: "key_up",
          key: "Shift",
          shiftKey: this.inputs.getShiftKey(),
          ctrlKey: this.inputs.getCtrlKey(),
          altKey: this.inputs.getAltKey(),
          metaKey: this.inputs.getMetaKey(),
          accelKey: this.inputs.getAccelKey(),
          code: "ShiftLeft",
        }));
    }
    _altKeyTimeout = -1;
    _releaseAltKey() {
      ((this._altKeyTimeout = -1),
        this.inputs.setAltKey(!1),
        this.dispatch({
          type: "keyboard",
          name: "key_up",
          key: "Alt",
          shiftKey: this.inputs.getShiftKey(),
          ctrlKey: this.inputs.getCtrlKey(),
          altKey: this.inputs.getAltKey(),
          metaKey: this.inputs.getMetaKey(),
          accelKey: this.inputs.getAccelKey(),
          code: "AltLeft",
        }));
    }
    _ctrlKeyTimeout = -1;
    _releaseCtrlKey() {
      ((this._ctrlKeyTimeout = -1),
        this.inputs.setCtrlKey(!1),
        this.dispatch({
          type: "keyboard",
          name: "key_up",
          key: "Ctrl",
          shiftKey: this.inputs.getShiftKey(),
          ctrlKey: this.inputs.getCtrlKey(),
          altKey: this.inputs.getAltKey(),
          metaKey: this.inputs.getMetaKey(),
          accelKey: this.inputs.getAccelKey(),
          code: "ControlLeft",
        }));
    }
    _metaKeyTimeout = -1;
    _releaseMetaKey() {
      ((this._metaKeyTimeout = -1),
        this.inputs.setMetaKey(!1),
        this.dispatch({
          type: "keyboard",
          name: "key_up",
          key: "Meta",
          shiftKey: this.inputs.getShiftKey(),
          ctrlKey: this.inputs.getCtrlKey(),
          altKey: this.inputs.getAltKey(),
          metaKey: this.inputs.getMetaKey(),
          accelKey: this.inputs.getAccelKey(),
          code: "MetaLeft",
        }));
    }
    _releaseDebouncedModifiers() {
      let e = -1 !== this._shiftKeyTimeout,
        t = -1 !== this._altKeyTimeout,
        i = -1 !== this._ctrlKeyTimeout,
        s = -1 !== this._metaKeyTimeout;
      (e &&
        (this.timers.clearTimeout(this._shiftKeyTimeout),
        (this._shiftKeyTimeout = -1),
        this.inputs.setShiftKey(!1)),
        t &&
          (this.timers.clearTimeout(this._altKeyTimeout),
          (this._altKeyTimeout = -1),
          this.inputs.setAltKey(!1)),
        i &&
          (this.timers.clearTimeout(this._ctrlKeyTimeout),
          (this._ctrlKeyTimeout = -1),
          this.inputs.setCtrlKey(!1)),
        s &&
          (this.timers.clearTimeout(this._metaKeyTimeout),
          (this._metaKeyTimeout = -1),
          this.inputs.setMetaKey(!1)),
        e && this._releaseShiftKey(),
        t && this._releaseAltKey(),
        i && this._releaseCtrlKey(),
        s && this._releaseMetaKey());
    }
    _restoreToolId = "select";
    _didPinch = !1;
    _selectedShapeIdsAtPointerDown = [];
    _didCaptureSelectionAtPointerDown = !1;
    _longPressTimeout = -1;
    capturedPointerId = null;
    performanceTracker;
    performanceTrackerTimeout = -1;
    handledEvents = new WeakSet();
    markEventAsHandled(e) {
      let t = "nativeEvent" in e ? e.nativeEvent : e;
      this.handledEvents.add(t);
    }
    wasEventAlreadyHandled(e) {
      let t = "nativeEvent" in e ? e.nativeEvent : e;
      return this.handledEvents.has(t);
    }
    dispatch(e) {
      return (
        this._pendingEventsForNextTick.push(e),
        ("pointer" !== e.type || "pointer_move" !== e.name) &&
          "wheel" !== e.type &&
          "pinch" !== e.type &&
          this._flushEventsForTick(0),
        this
      );
    }
    _pendingEventsForNextTick = [];
    _flushEventsForTick(e) {
      this.run(() => {
        if (this._pendingEventsForNextTick.length > 0) {
          let e = [...this._pendingEventsForNextTick];
          for (let t of ((this._pendingEventsForNextTick.length = 0), e))
            this._flushEventForTick(t);
        }
        (e > 0 && this.root.handleEvent({ type: "misc", name: "tick", elapsed: e }),
          this.scribbles.tick(e));
      });
    }
    _flushEventForTick(e) {
      if (this.getCrashingError()) return this;
      this.emit("before-event", e);
      let { inputs: t } = this,
        { type: i } = e;
      if ("misc" === e.type) {
        (("cancel" === e.name || "complete" === e.name) &&
          (this.inputs.setIsDragging(!1),
          this.inputs.getIsPanning() &&
            !this.inputs.keys.has("Space") &&
            (this.inputs.setIsPanning(!1),
            this.inputs.setIsSpacebarPanning(!1),
            this.setCursor({ type: this._prevCursor, rotation: 0 }))),
          this.root.handleEvent(e),
          this.emit("event", e));
        return;
      }
      (e.shiftKey
        ? (this.timers.clearTimeout(this._shiftKeyTimeout),
          (this._shiftKeyTimeout = -1),
          t.setShiftKey(!0))
        : !e.shiftKey &&
          t.getShiftKey() &&
          -1 === this._shiftKeyTimeout &&
          (this._shiftKeyTimeout = this.timers.setTimeout(this._releaseShiftKey, 150)),
        e.altKey
          ? (this.timers.clearTimeout(this._altKeyTimeout),
            (this._altKeyTimeout = -1),
            t.setAltKey(!0))
          : !e.altKey &&
            t.getAltKey() &&
            -1 === this._altKeyTimeout &&
            (this._altKeyTimeout = this.timers.setTimeout(this._releaseAltKey, 150)),
        e.ctrlKey
          ? (this.timers.clearTimeout(this._ctrlKeyTimeout),
            (this._ctrlKeyTimeout = -1),
            t.setCtrlKey(!0))
          : !e.ctrlKey &&
            t.getCtrlKey() &&
            -1 === this._ctrlKeyTimeout &&
            (this._ctrlKeyTimeout = this.timers.setTimeout(this._releaseCtrlKey, 150)),
        e.metaKey && "key_up" !== e.name
          ? (this.timers.clearTimeout(this._metaKeyTimeout),
            (this._metaKeyTimeout = -1),
            t.setMetaKey(!0))
          : !e.metaKey &&
            t.getMetaKey() &&
            -1 === this._metaKeyTimeout &&
            (this._metaKeyTimeout = this.timers.setTimeout(this._releaseMetaKey, 150)),
        t.getIsPointing() || t.setIsDragging(!1));
      let r = this.store.unsafeGetWithoutCapture(n.O9),
        a = this.store.get(this._getCurrentPageStateId()),
        h = this._cameraOptions.__unsafe__getWithoutCapture();
      switch (i) {
        case "pinch":
          switch (
            (this.timers.clearTimeout(this._longPressTimeout),
            this.inputs.updateFromEvent(e),
            e.name)
          ) {
            case "pinch_start":
              if (t.getIsPinching()) return;
              (!t.getIsEditing() &&
                (this._didCaptureSelectionAtPointerDown ||
                  (this._selectedShapeIdsAtPointerDown = [...a.selectedShapeIds]),
                (this._didPinch = !0),
                t.setIsPinching(!0),
                this.interrupt(),
                this._didCaptureSelectionAtPointerDown &&
                  this.setSelectedShapes(this._selectedShapeIdsAtPointerDown)),
                this.emit("event", e));
              return;
            case "pinch": {
              if (!t.getIsPinching() || h.isLocked) return;
              let {
                  point: { z: i = 1 },
                  delta: { x: n, y: a },
                } = e,
                { x: o, y: l } = v.l.SubXY(e.point, r.screenBounds.x, r.screenBounds.y);
              (this.stopCameraAnimation(), r.followingUserId && this.stopFollowingUser());
              let { x: p, y: d, z: g } = (0, s.Pm)(() => this.getCamera()),
                { panSpeed: u } = h;
              (this._setCamera(
                new v.l(p + (n * u) / g - o / g + o / i, d + (a * u) / g - l / g + l / i, i),
                { immediate: !0 },
              ),
                this.performance._notifyCameraOperation("zooming"),
                this.emit("event", e));
              return;
            }
            case "pinch_end": {
              if (!t.getIsPinching()) return this;
              t.setIsPinching(!1);
              let { _selectedShapeIdsAtPointerDown: i } = this;
              (this.setSelectedShapes(this._selectedShapeIdsAtPointerDown),
                (this._selectedShapeIdsAtPointerDown = []),
                (this._didCaptureSelectionAtPointerDown = !1),
                this._didPinch &&
                  ((this._didPinch = !1),
                  i.length > 0 &&
                    this.once("tick", () => {
                      this._didPinch || this.setSelectedShapes(i);
                    })),
                this.emit("event", e));
              return;
            }
          }
        case "wheel": {
          if (h.isLocked) return;
          this.inputs.updateFromEvent(e);
          let { panSpeed: t, zoomSpeed: i } = h,
            n = h.wheelBehavior,
            a = this.user.getUserPreferences().inputMode;
          if (
            (null !== a && "none" !== n && (n = "trackpad" === a ? "pan" : "zoom"), "none" !== n)
          ) {
            (this.stopCameraAnimation(), r.followingUserId && this.stopFollowingUser());
            let { x: h, y: o, z: l } = (0, s.Pm)(() => this.getCamera()),
              { x: p, y: d, z: g = 0 } = e.delta,
              u = n;
            switch ((e.ctrlKey && (u = "pan" === n ? "zoom" : "pan"), u)) {
              case "zoom": {
                let { x: t, y: s } = this.inputs.getCurrentScreenPoint(),
                  r = g;
                "zoom" === n && (r = Math.abs(d) > 10 ? (10 * Math.sign(d)) / 100 : d / 100);
                let p =
                    (this.user.getUserPreferences().isZoomDirectionInverted && "mouse" === a) ?? !1,
                  u = r ?? 0,
                  c = l + (p ? -u : u) * i * l;
                (this._setCamera(new v.l(h + t / c - t / l, o + s / c - s / l, c), {
                  immediate: !0,
                }),
                  this.maybeTrackPerformance("Zooming"),
                  this.performance._notifyCameraOperation("zooming"),
                  this.root.handleEvent(e),
                  this.emit("event", e));
                return;
              }
              case "pan":
                (this._setCamera(new v.l(h + (p * t) / l, o + (d * t) / l, l), { immediate: !0 }),
                  this.maybeTrackPerformance("Panning"),
                  this.performance._notifyCameraOperation("panning"),
                  this.root.handleEvent(e),
                  this.emit("event", e));
                return;
            }
          }
          break;
        }
        case "pointer": {
          if (t.getIsPinching()) return;
          let { isPen: i } = e,
            { isPenMode: n } = r;
          if (n && !i) return;
          switch ((this.inputs.updateFromEvent(e), e.name)) {
            case "pointer_down":
              if (
                (this._releaseDebouncedModifiers(),
                this.inputs.getIsPanning() ||
                  (this._longPressTimeout = this.timers.setTimeout(() => {
                    let t = this.getViewportScreenBounds();
                    this.dispatch({
                      ...e,
                      point: this.inputs.getOriginScreenPoint().clone().addXY(t.x, t.y),
                      name: "long_press",
                    });
                  }, this.options.longPressDurationMs)),
                this._didCaptureSelectionAtPointerDown ||
                  ((this._selectedShapeIdsAtPointerDown = this.getSelectedShapeIds()),
                  (this._didCaptureSelectionAtPointerDown = !0)),
                e.button === u.bH && (this.capturedPointerId = e.pointerId),
                t.buttons.add(e.button),
                t.setIsPointing(!0),
                t.setIsDragging(!1),
                this.stopCameraAnimation(),
                !n &&
                  e.isPenDirect &&
                  (this.updateInstanceState({ isPenMode: !0 }), this.interrupt()),
                e.button === u.Tf && this.getStateDescendant("eraser"))
              )
                ((this._restoreToolId = this.getCurrentToolId()),
                  this.complete(),
                  this.setCurrentTool("eraser"));
              else if (e.button === u.R_)
                (this.inputs.getIsPanning() ||
                  (this._prevCursor = this.getInstanceState().cursor.type),
                  this.inputs.setIsPanning(!0),
                  this.timers.clearTimeout(this._longPressTimeout));
              else if (e.button === u.EI && this.options.rightClickPanning)
                return (
                  this.inputs.setIsRightPointing(!0),
                  this.timers.clearTimeout(this._longPressTimeout),
                  this
                );
              if (this.inputs.getIsPanning())
                return (
                  this.stopCameraAnimation(),
                  this.setCursor({ type: "grabbing", rotation: 0 }),
                  this
                );
              break;
            case "pointer_move": {
              let { x: e, y: i, z: n } = (0, s.Pm)(() => this.getCamera());
              if (this.inputs.getIsRightPointing() && !this.inputs.getIsPanning()) {
                let t = this.inputs.getCurrentScreenPoint(),
                  s = this.inputs.getOriginScreenPoint();
                if (v.l.Dist2(s, t) > this.options.dragDistanceSquared) {
                  ((this._prevCursor = this.getInstanceState().cursor.type),
                    this.inputs.setIsPanning(!0),
                    this.setCursor({ type: "grabbing", rotation: 0 }),
                    this.stopCameraAnimation());
                  let r = v.l.Sub(t, s);
                  (this.setCamera(new v.l(e + r.x / n, i + r.y / n, n), { immediate: !0 }),
                    this.maybeTrackPerformance("Panning"));
                }
                return;
              }
              if (this.inputs.getIsPanning() && this.inputs.getIsPointing()) {
                let t = this.inputs.getCurrentScreenPoint(),
                  s = this.inputs.getPreviousScreenPoint(),
                  r = v.l.Sub(t, s);
                (this.setCamera(new v.l(e + r.x / n, i + r.y / n, n), { immediate: !0 }),
                  this.maybeTrackPerformance("Panning"),
                  this.performance._notifyCameraOperation("panning"));
                return;
              }
              t.getIsPointing() &&
                !t.getIsDragging() &&
                v.l.Dist2(t.getOriginPagePoint(), t.getCurrentPagePoint()) * this.getZoomLevel() >
                  (r.isCoarsePointer
                    ? this.options.coarseDragDistanceSquared
                    : this.options.dragDistanceSquared) /
                    n &&
                (t.setIsDragging(!0), this.timers.clearTimeout(this._longPressTimeout));
              break;
            }
            case "pointer_up":
              if (
                (t.setIsDragging(!1),
                t.setIsPointing(!1),
                this.timers.clearTimeout(this._longPressTimeout),
                t.buttons.delete(e.button),
                this.inputs.getIsRightPointing() && !this.inputs.getIsPanning())
              ) {
                (this.inputs.setIsRightPointing(!1),
                  (this._selectedShapeIdsAtPointerDown = []),
                  (this._didCaptureSelectionAtPointerDown = !1));
                break;
              }
              if (
                (this.inputs.setIsRightPointing(!1),
                this.capturedPointerId === e.pointerId &&
                  ((this.capturedPointerId = null), (e.button = 0)),
                t.getIsPanning())
              ) {
                t.keys.has("Space") || (t.setIsPanning(!1), t.setIsSpacebarPanning(!1));
                let i = this.inputs.getPointerVelocity(),
                  s = Math.min(2, i.len());
                switch (e.button) {
                  case u.bH:
                    this.setCursor({ type: "grab", rotation: 0 });
                    break;
                  case u.R_:
                    this.inputs.keys.has("Space")
                      ? this.setCursor({ type: "grab", rotation: 0 })
                      : this.setCursor({ type: this._prevCursor, rotation: 0 });
                    break;
                  case u.EI:
                    return (
                      this.inputs.keys.has("Space")
                        ? this.setCursor({ type: "grab", rotation: 0 })
                        : this.setCursor({ type: this._prevCursor, rotation: 0 }),
                      s > 0 && this.slideCamera({ speed: s, direction: { x: i.x, y: i.y, z: 0 } }),
                      (this._selectedShapeIdsAtPointerDown = []),
                      (this._didCaptureSelectionAtPointerDown = !1),
                      this
                    );
                }
                s > 0 && this.slideCamera({ speed: s, direction: { x: i.x, y: i.y, z: 0 } });
              } else
                e.button === u.Tf &&
                  this.getStateDescendant("eraser") &&
                  (this.complete(), this.setCurrentTool(this._restoreToolId));
              ((this._selectedShapeIdsAtPointerDown = []),
                (this._didCaptureSelectionAtPointerDown = !1));
          }
          break;
        }
        case "keyboard":
          switch (
            ("ShiftRight" === e.code && (e.code = "ShiftLeft"),
            "AltRight" === e.code && (e.code = "AltLeft"),
            "ControlRight" === e.code && (e.code = "ControlLeft"),
            "MetaRight" === e.code && (e.code = "MetaLeft"),
            e.name)
          ) {
            case "key_down":
              if (
                (t.keys.add(e.code),
                this.options.spacebarPanning &&
                  ("Space" !== e.code ||
                    e.ctrlKey ||
                    (this.inputs.getIsPanning() || (this._prevCursor = r.cursor.type),
                    this.inputs.setIsPanning(!0),
                    this.inputs.setIsSpacebarPanning(!0),
                    this.timers.clearTimeout(this._longPressTimeout),
                    this.setCursor({
                      type: this.inputs.getIsPointing() ? "grabbing" : "grab",
                      rotation: 0,
                    })),
                  this.inputs.getIsSpacebarPanning()))
              ) {
                let t;
                switch (e.code) {
                  case "ArrowUp":
                    t = new v.l(0, -1);
                    break;
                  case "ArrowRight":
                    t = new v.l(1, 0);
                    break;
                  case "ArrowDown":
                    t = new v.l(0, 1);
                    break;
                  case "ArrowLeft":
                    t = new v.l(-1, 0);
                }
                if (t && !h.isLocked) {
                  let e = this.getViewportPageBounds(),
                    i = e.clone().translate(t.mulV({ x: e.w, y: e.h }));
                  this._animateToViewport(i, { animation: { duration: 320 } });
                }
              }
              break;
            case "key_up":
              (t.keys.delete(e.code),
                this.options.spacebarPanning &&
                  "Space" === e.code &&
                  (this.inputs.buttons.has(u.R_) ||
                    (this.inputs.setIsPanning(!1),
                    this.inputs.setIsSpacebarPanning(!1),
                    this.setCursor({ type: this._prevCursor, rotation: 0 }))));
          }
      }
      if ("pointer" === e.type) {
        (e.button === u.R_
          ? (e.name = "middle_click")
          : e.button === u.EI && (e.name = "right_click"),
          "right_click" === e.name &&
            "select" !== this.getCurrentToolId() &&
            this.getStateDescendant("select") &&
            this.setCurrentTool("select"));
        let { isPenMode: t } = this.store.unsafeGetWithoutCapture(n.O9);
        if (!t || e.isPen) {
          let t = this._clickManager.handlePointerEvent(e);
          if (e.name !== t.name) {
            (this.root.handleEvent(e),
              this.emit("event", e),
              this.root.handleEvent(t),
              this.emit("event", t));
            return;
          }
        }
      }
      return (
        this.root.handleEvent(e),
        this.emit("event", e),
        "pointer" === e.type && "pointer_down" === e.name && this.menus.clearOpenMenus(),
        this
      );
    }
    maybeTrackPerformance(e) {
      A.bG.measurePerformance.get() &&
        (this.performanceTracker.isStarted()
          ? this.timers.clearTimeout(this.performanceTrackerTimeout)
          : this.performanceTracker.start(e),
        (this.performanceTrackerTimeout = this.timers.setTimeout(() => {
          this.performanceTracker.stop();
        }, 50)));
    }
  }
  function el(e, t = e.getCurrentPageId()) {
    let i = e.getPage(t).name;
    e.emit("max-shapes", { name: i, pageId: t, count: e.options.maxShapesPerPage });
  }
  function ep(e, t) {
    if (!t) return e;
    let i = null,
      s = Object.entries(t);
    for (let t = 0, r = s.length; t < r; t++) {
      let [r, n] = s[t];
      if (void 0 !== n && "id" !== r && "type" !== r && "typeName" !== r && n !== e[r]) {
        if ((i || (i = { ...e }), "props" === r || "meta" === r)) {
          for (let [t, s] of ((i[r] = { ...e[r] }), Object.entries(n))) i[r][t] = s;
          continue;
        }
        i[r] = n;
      }
    }
    return i || e;
  }
  function ed(e) {
    return "string" == typeof e[0] ? e : e.map((e) => e.id);
  }
  function eg(e, t, i) {
    let s;
    if (
      (e.run(
        () => {
          let n = e.store.extractingChanges(() => {
            let r = new Set(),
              n = new Set();
            for (let i of t)
              if (e.getShape(i))
                for (let s of e.getBindingsInvolvingShape(i)) {
                  let e = t.has(s.fromId),
                    i = t.has(s.toId);
                  if (e && i) {
                    r.add(s.id);
                    continue;
                  }
                  (e && i) || n.add(s.id);
                }
            e._deleteBindings([...n], { isolateShapes: !0 });
            try {
              s = a.Q7.ok(i(r));
            } catch (e) {
              s = a.Q7.err(e);
            }
          });
          e.store.applyDiff((0, r.E8)(n), { runCallbacks: !1 });
        },
        { history: "ignore" },
      ),
      s.ok)
    )
      return s.value;
    throw s.error;
  }
  (ea([s.EW], eo.prototype, "getIsShapeHiddenCache", 1),
    ea([s.EW], eo.prototype, "getIsMounted", 1),
    ea([s.EW], eo.prototype, "canUndo", 1),
    ea([s.EW], eo.prototype, "canRedo", 1),
    ea([s.EW], eo.prototype, "getPath", 1),
    ea([s.EW], eo.prototype, "getCurrentTool", 1),
    ea([s.EW], eo.prototype, "getCurrentToolId", 1),
    ea([s.EW], eo.prototype, "getDocumentSettings", 1),
    ea([s.EW], eo.prototype, "getInstanceState", 1),
    ea([s.EW], eo.prototype, "getPageStates", 1),
    ea([s.EW], eo.prototype, "_getPageStatesQuery", 1),
    ea([s.EW], eo.prototype, "getCurrentPageState", 1),
    ea([s.EW], eo.prototype, "_getCurrentPageStateId", 1),
    ea([s.EW], eo.prototype, "getSelectedShapeIds", 1),
    ea([s.EW], eo.prototype, "getSelectedShapes", 1),
    ea([s.EW], eo.prototype, "getCurrentPageShapesInReadingOrder", 1),
    ea([s.EW], eo.prototype, "getOnlySelectedShapeId", 1),
    ea([s.EW], eo.prototype, "getOnlySelectedShape", 1),
    ea([s.EW], eo.prototype, "getSelectionPageBounds", 1),
    ea([s.EW], eo.prototype, "getSelectionRotation", 1),
    ea([s.EW], eo.prototype, "getSelectionRotatedPageBounds", 1),
    ea([s.EW], eo.prototype, "getSelectionRotatedScreenBounds", 1),
    ea([s.EW], eo.prototype, "getFocusedGroupId", 1),
    ea([s.EW], eo.prototype, "getFocusedGroup", 1),
    ea([s.EW], eo.prototype, "getEditingShapeId", 1),
    ea([s.EW], eo.prototype, "getEditingShape", 1),
    ea([s.EW], eo.prototype, "getRichTextEditor", 1),
    ea([s.EW], eo.prototype, "getHoveredShapeId", 1),
    ea([s.EW], eo.prototype, "getHoveredShape", 1),
    ea([s.EW], eo.prototype, "getHintingShapeIds", 1),
    ea([s.EW], eo.prototype, "getHintingShape", 1),
    ea([s.EW], eo.prototype, "getErasingShapeIds", 1),
    ea([s.EW], eo.prototype, "getErasingShapes", 1),
    ea([s.EW], eo.prototype, "_unsafe_getCameraId", 1),
    ea([s.EW], eo.prototype, "getCamera", 1),
    ea([s.EW], eo.prototype, "getViewportPageBoundsForFollowing", 1),
    ea([s.EW], eo.prototype, "getCameraForFollowing", 1),
    ea([s.EW], eo.prototype, "getZoomLevel", 1),
    ea([s.EW], eo.prototype, "getResizeScaleFactor", 1),
    ea([s.EW], eo.prototype, "getDebouncedZoomLevel", 1),
    ea([s.EW], eo.prototype, "_getAboveDebouncedZoomThreshold", 1),
    ea([s.EW], eo.prototype, "getEfficientZoomLevel", 1),
    ea([s.EW], eo.prototype, "getViewportScreenBounds", 1),
    ea([s.EW], eo.prototype, "getViewportScreenCenter", 1),
    ea([s.EW], eo.prototype, "getViewportPageBounds", 1),
    ea([s.EW], eo.prototype, "getRenderingShapes", 1),
    ea([s.EW], eo.prototype, "_getAllPagesQuery", 1),
    ea([s.EW], eo.prototype, "getPages", 1),
    ea([s.EW], eo.prototype, "getCurrentPageId", 1),
    ea([s.EW], eo.prototype, "getCurrentPageShapeIdsSorted", 1),
    ea([s.EW], eo.prototype, "_getAllAssetsQuery", 1),
    ea([s.EW], eo.prototype, "_getShapeHandlesCache", 1),
    ea([s.EW], eo.prototype, "_getShapePageTransformCache", 1),
    ea([s.EW], eo.prototype, "_getShapePageBoundsCache", 1),
    ea([s.EW], eo.prototype, "_getShapeClipPathCache", 1),
    ea([s.EW], eo.prototype, "_getShapeMaskCache", 1),
    ea([s.EW], eo.prototype, "_getShapeMaskedPageBoundsCache", 1),
    ea([s.EW], eo.prototype, "getNotVisibleShapes", 1),
    ea([s.EW], eo.prototype, "getCulledShapes", 1),
    ea([s.EW], eo.prototype, "getCurrentPageBounds", 1),
    ea([s.EW], eo.prototype, "getHitTestMargin", 1),
    ea([s.EW], eo.prototype, "getCurrentPageShapes", 1),
    ea([s.EW], eo.prototype, "getCurrentPageShapesSorted", 1),
    ea([s.EW], eo.prototype, "getCurrentPageRenderingShapesSorted", 1),
    ea([s.EW], eo.prototype, "_getBindingsIndexCache", 1),
    ea([s.EW], eo.prototype, "_getSelectionSharedStyles", 1),
    ea([(0, s.EW)({ isEqual: (e, t) => e.equals(t) })], eo.prototype, "getSharedStyles", 1),
    ea([s.EW], eo.prototype, "getSharedOpacity", 1),
    ea([s.EW], eo.prototype, "getIsFocused", 1),
    ea([s.EW], eo.prototype, "getIsReadonly", 1),
    ea([a.oI], eo.prototype, "_releaseShiftKey", 1),
    ea([a.oI], eo.prototype, "_releaseAltKey", 1),
    ea([a.oI], eo.prototype, "_releaseCtrlKey", 1),
    ea([a.oI], eo.prototype, "_releaseMetaKey", 1));
};
export default factory;
