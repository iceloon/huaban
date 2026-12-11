// Webpack 42429
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "useRouterBFCache", {
      enumerable: !0,
      get: function () {
        return a;
      },
    }));
  let n = r(12115);
  function a(e, t, r) {
    let [a, u] = (0, n.useState)(() => ({ tree: e, renderTree: t, stateKey: r, next: null }));
    if (a.tree === e) return a;
    let l = { tree: e, renderTree: t, stateKey: r, next: null },
      o = 1,
      i = a,
      s = l;
    for (; null !== i && o < 1; ) {
      if (i.stateKey === r) {
        s.next = i.next;
        break;
      }
      {
        o++;
        let e = { tree: i.tree, renderTree: i.renderTree, stateKey: i.stateKey, next: null };
        ((s.next = e), (s = e));
      }
      i = i.next;
    }
    return (u(l), l);
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
