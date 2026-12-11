// Webpack 49450
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { i: () => a });
  var r = n(83102),
    i = n(81467),
    o = n(24167);
  function s(e, t) {
    let n = {};
    return (
      Array.from(e.get(), (e) => t.get(e))
        .sort(o.Ky)
        .forEach((e) => {
          ((n[e.parentId] ??= []), n[e.parentId].push(e.id));
        }),
      n
    );
  }
  function a(e) {
    let t = e.query.ids("shape"),
      n = e.query.filterHistory("shape");
    return (0, r.EW)("parentsToChildrenWithIndexes", (a, l) => {
      let d;
      if ((0, r._O)(a)) return s(t, e);
      let c = n.getDiffSince(l);
      if (c === r.c2) return s(t, e);
      if (0 === c.length) return a;
      let u = null,
        h = (e) => {
          (u || (u = { ...a }), u[e] ? u[e] === a[e] && (u[e] = [...u[e]]) : (u[e] = []));
        },
        p = new Set();
      for (let e = 0, t = c.length; e < t; e++) {
        for (let t of Object.values((d = c[e]).added))
          (0, i.o2)(t) && (h(t.parentId), u[t.parentId].push(t.id), p.add(u[t.parentId]));
        for (let [e, t] of Object.values(d.updated))
          if ((0, i.o2)(t) && (0, i.o2)(e)) {
            if (e.parentId !== t.parentId)
              (h(e.parentId),
                h(t.parentId),
                u[e.parentId].splice(u[e.parentId].indexOf(t.id), 1),
                u[t.parentId].push(t.id),
                p.add(u[t.parentId]));
            else if (e.index !== t.index) {
              h(t.parentId);
              let e = u[t.parentId].indexOf(t.id);
              ((u[t.parentId][e] = t.id), p.add(u[t.parentId]));
            }
          }
        for (let e of Object.values(d.removed))
          (0, i.o2)(e) && (h(e.parentId), u[e.parentId].splice(u[e.parentId].indexOf(e.id), 1));
      }
      for (let t of p) {
        let n = 0;
        for (let r = 0; r < t.length; r++) e.get(t[r]) && (t[n++] = t[r]);
        ((t.length = n),
          t.sort((t, n) => {
            let r = e.get(t),
              i = e.get(n);
            return (0, o.Ky)(r, i);
          }));
      }
      return u ?? a;
    });
  }
};
export default factory;
