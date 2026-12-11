// Webpack 1793
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { V: () => s });
  var r = n(83102),
    i = n(24167);
  function o(e) {
    let t = e.get(),
      n = new Map();
    for (let e of t) {
      let { fromId: t, toId: r } = e,
        i = n.get(t);
      if ((i ? i.push(e) : n.set(t, [e]), r === t)) continue;
      let o = n.get(r);
      o ? o.push(e) : n.set(r, [e]);
    }
    return n;
  }
  function s(e) {
    let { store: t } = e,
      n = t.query.filterHistory("binding"),
      s = t.query.records("binding");
    return (0, r.EW)("arrowBindingsIndex", (e, t) => {
      let a;
      if ((0, r._O)(e)) return o(s);
      let l = n.getDiffSince(t);
      if (l === r.c2) return o(s);
      function d(t) {
        let n = (a ??= new Map(e)).get(t.fromId),
          r = n?.filter((e) => e.id !== t.id);
        r?.length ? a.set(t.fromId, r) : a.delete(t.fromId);
        let i = a.get(t.toId),
          o = i?.filter((e) => e.id !== t.id);
        o?.length ? a.set(t.toId, o) : a.delete(t.toId);
      }
      function c(t) {
        let n = (a ??= new Map(e)).get(t);
        return (n ? n === e.get(t) && ((n = n.slice(0)), a.set(t, n)) : ((n = []), a.set(t, n)), n);
      }
      function u(e) {
        (c(e.fromId).push(e), e.toId !== e.fromId && c(e.toId).push(e));
      }
      for (let e of l) {
        for (let t of (0, i.Ic)(e.added)) u(t);
        for (let [t, n] of (0, i.Ic)(e.updated)) (d(t), u(n));
        for (let t of (0, i.Ic)(e.removed)) d(t);
      }
      return a ?? e;
    });
  }
};
export default factory;
