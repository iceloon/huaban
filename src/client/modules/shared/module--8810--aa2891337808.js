// Webpack 8810
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { c: () => d });
  var r = n(83102),
    i = n(54530),
    o = n(24167);
  let s = "recording",
    a = "recordingPreserveRedoStack",
    l = "paused";
  class d {
    store;
    dispose;
    state = s;
    pendingDiff = new u();
    stacks = (0, r.eU)(
      "HistoryManager.stacks",
      { undos: f, redos: f },
      { isEqual: (e, t) => e.undos === t.undos && e.redos === t.redos },
    );
    annotateError;
    constructor(e) {
      ((this.store = e.store),
        (this.annotateError = e.annotateError ?? o.lQ),
        (this.dispose = this.store.addHistoryInterceptor((e, t) => {
          if ("user" === t)
            switch (this.state) {
              case s:
                (this.pendingDiff.apply(e.changes),
                  this.stacks.get().redos.length > 0 &&
                    this.stacks.update(({ undos: e }) => ({ undos: e, redos: f })));
                break;
              case a:
                this.pendingDiff.apply(e.changes);
                break;
              case l:
                break;
              default:
                (0, o.h6)(this.state);
            }
        })));
    }
    flushPendingDiff() {
      if (this.pendingDiff.isEmpty()) return;
      let e = this.pendingDiff.clear();
      this.stacks.update(({ undos: t, redos: n }) => ({
        undos: t.push({ type: "diff", diff: e }),
        redos: n,
      }));
    }
    getNumUndos() {
      return this.stacks.get().undos.length + +!this.pendingDiff.isEmpty();
    }
    getNumRedos() {
      return this.stacks.get().redos.length;
    }
    _isReplaying = !1;
    isReplaying() {
      return this._isReplaying;
    }
    _isInBatch = !1;
    batch(e, t) {
      let n = this.state;
      n !== l && t?.history && (this.state = c[t.history]);
      try {
        if (this._isInBatch) return ((0, r.hL)(e), this);
        this._isInBatch = !0;
        try {
          (0, r.hL)(e);
        } catch (e) {
          throw (this.annotateError(e), e);
        } finally {
          this._isInBatch = !1;
        }
        return this;
      } finally {
        this.state = n;
      }
    }
    _undo({ pushToRedoStack: e, toMark: t }) {
      let n = this.state,
        r = this._isReplaying;
      ((this.state = l), (this._isReplaying = !0));
      try {
        let { undos: n, redos: r } = this.stacks.get(),
          s = this.pendingDiff.clear(),
          a = (0, i.RF)(s),
          l = (0, i.E8)(s);
        e && !a && (r = r.push({ type: "diff", diff: s }));
        let d = !1;
        if (a)
          for (; n.head?.type === "stop"; ) {
            let i = n.head;
            if (((n = n.tail), e && (r = r.push(i)), i.id === t)) {
              d = !0;
              break;
            }
          }
        if (!d)
          n: for (; n.head; ) {
            let s = n.head;
            switch (((n = n.tail), e && (r = r.push(s)), s.type)) {
              case "diff":
                (0, i.Fl)(l, [(0, i.E8)(s.diff)]);
                break;
              case "stop":
                if (!t) break n;
                if (s.id === t) {
                  d = !0;
                  break n;
                }
                break;
              default:
                (0, o.h6)(s);
            }
          }
        if (!d && t) return (this.pendingDiff.restore(s), this);
        (this.store.applyDiff(l, { ignoreEphemeralKeys: !0 }),
          this.store.ensureStoreIsUsable(),
          this.stacks.set({ undos: n, redos: r }));
      } finally {
        ((this._isReplaying = r), (this.state = n));
      }
      return this;
    }
    undo() {
      return (this._undo({ pushToRedoStack: !0 }), this);
    }
    redo() {
      let e = this.state,
        t = this._isReplaying;
      ((this.state = l), (this._isReplaying = !0));
      try {
        this.flushPendingDiff();
        let { undos: e, redos: t } = this.stacks.get();
        if (0 === t.length) return this;
        for (; t.head?.type === "stop"; ) ((e = e.push(t.head)), (t = t.tail));
        let n = (0, i.L4)();
        for (; t.head; ) {
          let r = t.head;
          if (((e = e.push(r)), (t = t.tail), "diff" === r.type)) (0, i.Fl)(n, [r.diff]);
          else break;
        }
        (this.store.applyDiff(n, { ignoreEphemeralKeys: !0 }),
          this.store.ensureStoreIsUsable(),
          this.stacks.set({ undos: e, redos: t }));
      } finally {
        ((this._isReplaying = t), (this.state = e));
      }
      return this;
    }
    bail() {
      return (this._undo({ pushToRedoStack: !1 }), this);
    }
    bailToMark(e) {
      return (e && this._undo({ pushToRedoStack: !1, toMark: e }), this);
    }
    squashToMark(e) {
      let t = this.stacks.get().undos,
        n = [];
      for (; t.head && ("stop" !== t.head.type || t.head.id !== e); )
        ("diff" === t.head.type && n.push(t.head.diff), (t = t.tail));
      if (!t.head || t.head?.id !== e)
        return (console.error("Could not find mark to squash to: ", e), this);
      if (0 === n.length) return this;
      let r = (0, i.L4)();
      return (
        (0, i.Fl)(r, n.reverse()),
        this.stacks.update(({ redos: e }) => ({
          undos: t.push({ type: "diff", diff: r }),
          redos: e,
        })),
        this
      );
    }
    _mark(e) {
      (0, r.hL)(() => {
        (this.flushPendingDiff(),
          this.stacks.update(({ undos: t, redos: n }) => ({
            undos: t.push({ type: "stop", id: e }),
            redos: n,
          })));
      });
    }
    clear() {
      (this.stacks.set({ undos: f, redos: f }), this.pendingDiff.clear());
    }
    getMarkIdMatching(e) {
      let t = this.stacks.get().undos;
      for (; t.head; ) {
        if ("stop" === t.head.type && t.head.id.includes(e)) return t.head.id;
        t = t.tail;
      }
      return null;
    }
    debug() {
      let { undos: e, redos: t } = this.stacks.get();
      return { undos: m(e), redos: m(t), pendingDiff: this.pendingDiff.debug(), state: this.state };
    }
  }
  let c = { record: s, "record-preserveRedoStack": a, ignore: l };
  class u {
    diff = (0, i.L4)();
    isEmptyAtom = (0, r.eU)("PendingDiff.isEmpty", !0);
    clear() {
      let e = this.diff;
      return ((this.diff = (0, i.L4)()), this.isEmptyAtom.set(!0), e);
    }
    restore(e) {
      ((this.diff = e), this.isEmptyAtom.set((0, i.RF)(e)));
    }
    isEmpty() {
      return this.isEmptyAtom.get();
    }
    apply(e) {
      ((0, i.Fl)(this.diff, [e]),
        h(e.added) || h(e.removed)
          ? this.isEmptyAtom.set((0, i.RF)(this.diff))
          : this.isEmptyAtom.__unsafe__getWithoutCapture() && this.isEmptyAtom.set(!h(e.updated)));
    }
    debug() {
      return { diff: this.diff, isEmpty: this.isEmpty() };
    }
  }
  function h(e) {
    for (let t in e) return !0;
    return !1;
  }
  class p {
    length = 0;
    head = null;
    tail = this;
    push(e) {
      return new g(e, this);
    }
  }
  let f = new p();
  class g {
    constructor(e, t) {
      ((this.head = e), (this.tail = t), (this.length = t.length + 1));
    }
    head;
    tail;
    length;
    push(e) {
      return new g(e, this);
    }
  }
  function m(e) {
    if (!e.length) return r.Ml;
    let t = [];
    for (; e.length; ) (t.push(e.head), (e = e.tail));
    return t;
  }
};
export default factory;
