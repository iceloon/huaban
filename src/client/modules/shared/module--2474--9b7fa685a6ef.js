// Webpack 2474
const factory = (e, t, n) => {
  n.d(t, { u: () => o });
  var r = n(66652),
    i = n(14187);
  function o(e) {
    let t = (0, i.j)(l, e).current;
    return ((t.next = e), (0, r.g)(t.effect), t);
  }
  function l(e) {
    let t = {
      current: e,
      next: e,
      effect: () => {
        t.current = t.next;
      },
    };
    return t;
  }
};
export default factory;
