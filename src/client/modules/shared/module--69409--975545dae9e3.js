// Webpack 69409
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { T: () => i });
  var r = n(24167);
  function i(e, t, n, i) {
    if (0 === n.length) return [];
    let s = new Map();
    for (let t of (0, r.oE)(n.map((t) => e.getShape(t)))) {
      let { parentId: n } = t;
      (s.has(n) ||
        s.set(n, {
          children: (0, r.oE)(e.getSortedChildIdsForParent(n).map((t) => e.getShape(t))),
          moving: new Set(),
        }),
        s.get(n).moving.add(t));
    }
    let a = [];
    switch (t) {
      case "toBack":
        s.forEach(({ moving: e, children: t }) =>
          (function (e, t, n) {
            let i,
              o,
              s = t.length;
            if (e.size !== s) {
              for (let n = 0; n < s; n++) {
                let r = t[n];
                if (e.has(r)) ((i = r.index), e.delete(r));
                else {
                  o = r.index;
                  break;
                }
              }
              if (0 === e.size) return;
              {
                let t = (0, r.MT)(i, o, e.size);
                n.push(
                  ...Array.from(e.values())
                    .sort(r.Ky)
                    .map((e, n) => ({ ...e, index: t[n] })),
                );
              }
            }
          })(e, t, a),
        );
        break;
      case "toFront":
        s.forEach(({ moving: e, children: t }) =>
          (function (e, t, n) {
            let i,
              o,
              s = t.length;
            if (e.size !== s) {
              for (let n = s - 1; n > -1; n--) {
                let r = t[n];
                if (e.has(r)) ((o = r.index), e.delete(r));
                else {
                  i = r.index;
                  break;
                }
              }
              if (0 === e.size) return;
              {
                let t = (0, r.MT)(i, o, e.size);
                n.push(
                  ...Array.from(e.values())
                    .sort(r.Ky)
                    .map((e, n) => ({ ...e, index: t[n] })),
                );
              }
            }
          })(e, t, a),
        );
        break;
      case "forward":
        s.forEach(({ moving: t, children: n }) =>
          (function (e, t, n, i, s) {
            let a = o(e, t),
              l = n.length;
            if (t.size === l) return;
            let d = { name: "skipping" };
            for (let e = 0; e < l; e++) {
              let o = t.has(n[e]);
              switch (d.name) {
                case "skipping":
                  if (!o) continue;
                  d = { name: "selecting", selectIndex: e };
                  break;
                case "selecting": {
                  if (o || (!s?.considerAllShapes && !a(n[e]))) continue;
                  let { selectIndex: l } = d;
                  ((0, r.MT)(n[e].index, n[e + 1]?.index, e - l).forEach((e, r) => {
                    let o = n[l + r];
                    t.has(o) && i.push({ ...o, index: e });
                  }),
                    (d = { name: "skipping" }));
                }
              }
            }
          })(e, t, n, a, i),
        );
        break;
      case "backward":
        s.forEach(({ moving: t, children: n }) =>
          (function (e, t, n, i, s) {
            let a = o(e, t),
              l = n.length;
            if (t.size === l) return;
            let d = { name: "skipping" };
            for (let e = l - 1; e > -1; e--) {
              let o = t.has(n[e]);
              switch (d.name) {
                case "skipping":
                  if (!o) continue;
                  d = { name: "selecting", selectIndex: e };
                  break;
                case "selecting":
                  if (o || (!s?.considerAllShapes && !a(n[e]))) continue;
                  ((0, r.MT)(n[e - 1]?.index, n[e].index, d.selectIndex - e).forEach((r, o) => {
                    let s = n[e + o + 1];
                    t.has(s) && i.push({ ...s, index: r });
                  }),
                    (d = { name: "skipping" }));
              }
            }
          })(e, t, n, a, i),
        );
    }
    return a;
  }
  function o(e, t) {
    let n = (0, r.oE)(
      Array.from(t).map((t) => {
        let n = e.getShapePageBounds(t);
        return n ? { shape: t, bounds: n } : null;
      }),
    );
    return (t) => {
      let r = e.getShapePageBounds(t);
      return !!r && n.some((e) => e.bounds.includes(r));
    };
  }
};
export default factory;
