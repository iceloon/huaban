// Webpack 92044
const factory = (e, t, n) => {
  n.d(t, {
    $4: () => r,
    CM: () =>
      function e(t, n, r = !0) {
        return t
          .filter((e) => e.parentId === n)
          .flatMap((n) => [...(!r || n.context?.open ? [n] : []), ...e(t, n.id, r)]);
      },
  });
  function r(e, t) {
    let n = [],
      r = e.find((e) => e.id === t)?.parentId;
    for (; r; ) {
      let t = e.find((e) => e.id === r);
      ((r = t?.parentId), t && (n = n.concat(t)));
    }
    return n;
  }
};
export default factory;
