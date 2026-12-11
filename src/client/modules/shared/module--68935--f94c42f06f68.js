// Webpack 68935
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { A: () => a });
  var r = n(83102),
    i = n(54530),
    o = n(81467);
  let s = (e, t, n) => {
    for (; !(0, o.xh)(n.parentId); ) {
      let t = e.get(n.parentId);
      if (!t) return !1;
      n = t;
    }
    return n.parentId === t;
  };
  function a(e, t) {
    let n = e.query.ids("shape"),
      a = null;
    function l() {
      let r = t();
      a = r;
      let i = new Set();
      for (let t of n.get()) s(e, r, e.get(t)) && i.add(t);
      return i;
    }
    return (0, r.EW)("_shapeIdsInCurrentPage", (n, d) => {
      if ((0, r._O)(n)) return l();
      let c = t();
      if (c !== a) return l();
      let u = e.history.getDiffSince(d);
      if (u === r.c2) return l();
      let h = new i.zq(n);
      for (let t of u) {
        for (let n of Object.values(t.added)) (0, o.o2)(n) && s(e, c, n) && h.add(n.id);
        for (let [n, r] of Object.values(t.updated))
          (0, o.o2)(r) && (s(e, c, r) ? h.add(r.id) : h.remove(r.id));
        for (let e of Object.keys(t.removed)) (0, o.vc)(e) && h.remove(e);
      }
      let p = h.get();
      return p ? (0, r._D)(p.value, p.diff) : n;
    });
  }
};
export default factory;
