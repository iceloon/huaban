// Webpack 27149
const factory = (e, t, r) => {
  function n(e) {
    let t = new Map(),
      r = new Map(),
      n = e.clone();
    return (
      (function e(t, r, n) {
        n(t, r);
        for (let i = 0; i < t.children.length; i++) e(t.children[i], r.children[i], n);
      })(e, n, function (e, n) {
        (t.set(n, e), r.set(e, n));
      }),
      n.traverse(function (e) {
        if (!e.isSkinnedMesh) return;
        let n = t.get(e),
          i = n.skeleton.bones;
        ((e.skeleton = n.skeleton.clone()),
          e.bindMatrix.copy(n.bindMatrix),
          (e.skeleton.bones = i.map(function (e) {
            return r.get(e);
          })),
          e.bind(e.skeleton, e.bindMatrix));
      }),
      n
    );
  }
  r.d(t, { o8: () => n });
};
export default factory;
