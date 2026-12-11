// Webpack 73578
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { y: () => o });
  var r = n(24167),
    i = n(46195);
  class o {
    constructor(e) {
      this.editor = e;
    }
    editor;
    sessions = new Map();
    startSession(e = {}) {
      let t = e.id ?? (0, r.NF)(),
        n = {
          id: t,
          pageId: this.editor.getCurrentPageId(),
          items: [],
          state: "active",
          options: {
            selfConsume: e.selfConsume ?? !0,
            idleTimeoutMs: e.idleTimeoutMs ?? 0,
            fadeMode: e.fadeMode ?? "individual",
            fadeEasing: e.fadeEasing ?? ("grouped" === e.fadeMode ? "ease-in" : "linear"),
            fadeDurationMs: e.fadeDurationMs ?? this.editor.options.laserFadeoutMs,
          },
          fadeElapsed: 0,
          totalPointsAtFadeStart: 0,
        };
      return (this.sessions.set(t, n), n.options.idleTimeoutMs > 0 && this.resetIdleTimeout(n), t);
    }
    addScribbleToSession(e, t, n = (0, r.NF)()) {
      let i = this.sessions.get(e);
      if (!i) throw Error(`Session ${e} not found`);
      let o = {
        id: n,
        scribble: {
          id: n,
          size: 20,
          color: "accent",
          opacity: 0.8,
          delay: 0,
          points: [],
          shrink: 0.1,
          taper: !0,
          ...t,
          state: "starting",
        },
        timeoutMs: 0,
        delayRemaining: t.delay ?? 0,
        prev: null,
        next: null,
      };
      return (i.items.push(o), i.options.idleTimeoutMs > 0 && this.resetIdleTimeout(i), o);
    }
    addPointToSession(e, t, n, r, o = 0.5) {
      let s = this.sessions.get(e);
      if (!s) throw Error(`Session ${e} not found`);
      let a = s.items.find((e) => e.id === t);
      if (!a) throw Error(`Scribble ${t} not found in session ${e}`);
      let l = { x: n, y: r, z: o };
      return (
        (!a.prev || i.l.Dist(a.prev, l) >= 1) && (a.next = l),
        s.options.idleTimeoutMs > 0 && this.resetIdleTimeout(s),
        a
      );
    }
    extendSession(e) {
      let t = this.sessions.get(e);
      t && t.options.idleTimeoutMs > 0 && this.resetIdleTimeout(t);
    }
    stopSession(e) {
      let t = this.sessions.get(e);
      if (t && "active" === t.state)
        if ((this.clearIdleTimeout(t), (t.state = "stopping"), "grouped" === t.options.fadeMode))
          for (let e of ((t.totalPointsAtFadeStart = t.items.reduce(
            (e, t) => e + t.scribble.points.length,
            0,
          )),
          (t.fadeElapsed = 0),
          t.items))
            e.scribble.state = "stopping";
        else
          for (let e of t.items)
            ((e.delayRemaining = Math.min(e.delayRemaining, 200)), (e.scribble.state = "stopping"));
    }
    clearSession(e) {
      let t = this.sessions.get(e);
      if (t) {
        for (let e of (this.clearIdleTimeout(t), t.items)) e.scribble.points.length = 0;
        t.state = "complete";
      }
    }
    isSessionActive(e) {
      let t = this.sessions.get(e);
      return t?.state === "active";
    }
    addScribble(e, t = (0, r.NF)()) {
      let n = this.startSession();
      return this.addScribbleToSession(n, e, t);
    }
    addPoint(e, t, n, r = 0.5) {
      for (let o of this.sessions.values()) {
        let s = o.items.find((t) => t.id === e);
        if (s) {
          let e = { x: t, y: n, z: r };
          return (
            (!s.prev || i.l.Dist(s.prev, e) >= 1) && (s.next = e),
            o.options.idleTimeoutMs > 0 && this.resetIdleTimeout(o),
            s
          );
        }
      }
      throw Error(`Scribble with id ${e} not found`);
    }
    complete(e) {
      for (let t of this.sessions.values()) {
        let n = t.items.find((t) => t.id === e);
        if (n)
          return (
            ("starting" === n.scribble.state || "active" === n.scribble.state) &&
              (n.scribble.state = "complete"),
            n
          );
      }
      throw Error(`Scribble with id ${e} not found`);
    }
    stop(e) {
      for (let t of this.sessions.values()) {
        let n = t.items.find((t) => t.id === e);
        if (n)
          return (
            (n.delayRemaining = Math.min(n.delayRemaining, 200)),
            (n.scribble.state = "stopping"),
            n
          );
      }
      throw Error(`Scribble with id ${e} not found`);
    }
    reset() {
      for (let e of this.sessions.values()) this.clearIdleTimeout(e);
      (this.sessions.clear(), this.editor.updateInstanceState({ scribbles: [] }));
    }
    tick(e) {
      let t = this.editor.getInstanceState().scribbles;
      (0 !== this.sessions.size || 0 !== t.length) &&
        this.editor.run(() => {
          let t = this.editor.getCurrentPageId();
          for (let e of this.sessions.values()) e.pageId !== t && this.clearSession(e.id);
          for (let t of this.sessions.values()) this.tickSession(t, e);
          for (let [e, t] of this.sessions)
            "complete" === t.state && (this.clearIdleTimeout(t), this.sessions.delete(e));
          let n = [];
          for (let e of this.sessions.values())
            for (let t of e.items)
              t.scribble.points.length > 0 &&
                n.push({ ...t.scribble, points: [...t.scribble.points] });
          this.editor.updateInstanceState({ scribbles: n });
        });
    }
    resetIdleTimeout(e) {
      (this.clearIdleTimeout(e),
        (e.idleTimeoutHandle = this.editor.timers.setTimeout(() => {
          this.stopSession(e.id);
        }, e.options.idleTimeoutMs)));
    }
    clearIdleTimeout(e) {
      void 0 !== e.idleTimeoutHandle &&
        (this.editor.timers.clearTimeout(e.idleTimeoutHandle), (e.idleTimeoutHandle = void 0));
    }
    tickSession(e, t) {
      "complete" === e.state ||
        ("stopping" === e.state && "grouped" === e.options.fadeMode
          ? this.tickGroupedFade(e, t)
          : this.tickSessionItems(e, t),
        e.items.some((e) => e.scribble.points.length > 0) ||
          ("stopping" !== e.state && 0 !== e.items.length) ||
          (e.state = "complete"));
    }
    tickSessionItems(e, t) {
      for (let n of e.items)
        e.options.selfConsume || "stopping" === e.state || "stopping" === n.scribble.state
          ? this.tickSelfConsumingItem(n, t)
          : this.tickPersistentItem(n);
      if ("individual" === e.options.fadeMode)
        for (let t = e.items.length - 1; t >= 0; t--)
          0 === e.items[t].scribble.points.length && e.items.splice(t, 1);
    }
    tickPersistentItem(e) {
      let { scribble: t } = e;
      if ("starting" === t.state) {
        let { next: n, prev: r } = e;
        (n && n !== r && ((e.prev = n), t.points.push(n)),
          t.points.length > 8 && (t.state = "active"));
        return;
      }
      if ("active" === t.state) {
        let { next: n, prev: r } = e;
        n && n !== r && ((e.prev = n), t.points.push(n));
      }
    }
    tickSelfConsumingItem(e, t) {
      let { scribble: n } = e;
      if ("starting" === n.state) {
        let { next: t, prev: r } = e;
        (t && t !== r && ((e.prev = t), n.points.push(t)),
          n.points.length > 8 && (n.state = "active"));
        return;
      }
      (e.delayRemaining > 0 && (e.delayRemaining = Math.max(0, e.delayRemaining - t)),
        (e.timeoutMs += t),
        e.timeoutMs >= 16 && (e.timeoutMs = 0));
      let { delayRemaining: r, timeoutMs: i, prev: o, next: s } = e;
      switch (n.state) {
        case "active":
          s && s !== o
            ? ((e.prev = s), n.points.push(s), 0 === r && n.points.length > 8 && n.points.shift())
            : 0 === i && (n.points.length > 1 ? n.points.shift() : (e.delayRemaining = n.delay));
          break;
        case "stopping":
          if (0 === r && 0 === i) {
            if (n.points.length <= 1) {
              n.points.length = 0;
              return;
            }
            (n.shrink && (n.size = Math.max(1, n.size * (1 - n.shrink))), n.points.shift());
          }
      }
    }
    tickGroupedFade(e, t) {
      e.fadeElapsed += t;
      let n = 0;
      for (let t of e.items) n += t.scribble.points.length;
      if (0 === n) return;
      if (e.fadeElapsed >= e.options.fadeDurationMs) {
        for (let t of e.items) t.scribble.points.length = 0;
        return;
      }
      let r = e.fadeElapsed / e.options.fadeDurationMs,
        i = Math.max(
          1,
          Math.floor(("ease-in" === e.options.fadeEasing ? r * r : r) * e.totalPointsAtFadeStart) -
            (e.totalPointsAtFadeStart - n),
        ),
        o = 0,
        s = 0;
      for (; o < i && s < e.items.length; ) {
        let t = e.items[s];
        t.scribble.points.length > 0 ? (t.scribble.points.shift(), o++) : s++;
      }
    }
  }
};
export default factory;
