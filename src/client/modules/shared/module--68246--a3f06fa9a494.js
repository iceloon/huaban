// Webpack 68246
const factory = (e, t, r) => {
  "use strict";
  r.d(t, {
    M3: () => c,
    Ph: () => l,
    Yd: () => n,
    iA: () => u,
    jN: () => i,
    jx: () => o,
    ku: () => a,
  });
  var s = r(46959);
  let i = (e) => ({
      version: 0,
      committedVersion: 0,
      context: (0, s.xT)(),
      dispatchUpdate: e,
      changelog: [],
      rollbackCallbacks: [],
    }),
    n = (e) => {
      ((e.committedVersion = e.version),
        (e.changelog.length = 0),
        (e.rollbackCallbacks.length = 0));
    },
    o = (e, t) => {
      let r = e.version > t;
      if (((e.version = t), r)) {
        for (let t = 0; t < e.rollbackCallbacks.length; t++) e.rollbackCallbacks[t]();
        if (((e.rollbackCallbacks.length = 0), t === e.committedVersion)) e.changelog.length = 0;
        else {
          if (e.committedVersion > t) throw Error("Version is less than committed version");
          for (; e.committedVersion + e.changelog.length > t; ) e.changelog.pop();
          for (let t = 0; t < e.changelog.length; t++) a(e.changelog[t]);
          n(e);
        }
      }
    },
    a = (e) => {
      (u(e.fiber, e.cell), e.queued || ((e.queued = !0), (e.cell.queue ??= []).push(e)));
    },
    l = (e, t, r) => {
      let s = e.wipCommitCallbacks;
      (s[t] ??= []).push(r);
    },
    c = (e, t) => {
      e.rollbackCallbacks.push(t);
    },
    u = (e, t) => {
      t.isDirty ||
        ((t.isDirty = !0),
        e.markDirty?.(),
        c(e.root, () => {
          if (null !== t.queue) {
            for (let e of t.queue) e.queued = !1;
            t.queue = null;
          }
          ((t.workInProgress = t.current), (t.isDirty = !1));
        }));
    };
};
export default factory;
