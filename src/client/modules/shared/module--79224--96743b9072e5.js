// Webpack 79224
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { f: () => l });
  var r = n(83102),
    i = n(24167),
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
    _visibilityClockStarted = !1;
    _startVisibilityClock() {
      this._visibilityClockStarted ||
        ((this._visibilityClockStarted = !0),
        this.editor.timers.setInterval(() => {
          this._visibilityClock.set(Date.now());
        }, this.editor.options.collaboratorCheckIntervalMs));
    }
    _visibilityClock = (0, r.eU)("collaboratorVisibilityClock", Date.now());
    _getCollaboratorsQuery() {
      return this.editor.store.query.records("instance_presence", () => ({
        userId: { neq: this.editor.user.getRecordId() },
      }));
    }
    getCollaborators() {
      let e = this._getCollaboratorsQuery().get();
      if (!e.length) return r.Ml;
      let t = new Map();
      for (let n of e) {
        let e = t.get(n.userId);
        (!e || (n.lastActivityTimestamp ?? 0) > (e.lastActivityTimestamp ?? 0)) &&
          t.set(n.userId, n);
      }
      return [...t.keys()].sort().map((e) => t.get(e));
    }
    getCollaboratorsOnCurrentPage() {
      let e = this.editor.getCurrentPageId();
      return this.getCollaborators().filter((t) => t.currentPageId === e);
    }
    getVisibleCollaborators() {
      let { editor: e } = this,
        { collaboratorInactiveTimeoutMs: t, collaboratorIdleTimeoutMs: n } = e.options;
      (this._startVisibilityClock(), this._visibilityClock.get());
      let i = Date.now(),
        o = this.getCollaborators();
      if (!o.length) return r.Ml;
      let { followingUserId: s, highlightedUserIds: a } = this.editor.getInstanceState(),
        l = this.editor.user.getRecordId();
      return o.filter((e) => {
        let { lastActivityTimestamp: r, userId: o, chatMessage: d } = e,
          c = r ? Math.max(0, i - r) : 0;
        return c > t
          ? s === o || a.includes(o)
          : !(c > n) || e.followingUserId !== l || !!(d || a.includes(o));
      });
    }
    getVisibleCollaboratorsOnCurrentPage() {
      let e = this.editor.getCurrentPageId();
      return this.getVisibleCollaborators().filter((t) => t.currentPageId === e);
    }
  }
  (a([r.EW], l.prototype, "_getCollaboratorsQuery", 1),
    a([(0, r.EW)({ isEqual: i.vq })], l.prototype, "getCollaborators", 1),
    a([(0, r.EW)({ isEqual: i.vq })], l.prototype, "getCollaboratorsOnCurrentPage", 1),
    a([(0, r.EW)({ isEqual: i.vq })], l.prototype, "getVisibleCollaborators", 1),
    a([(0, r.EW)({ isEqual: i.vq })], l.prototype, "getVisibleCollaboratorsOnCurrentPage", 1));
};
export default factory;
