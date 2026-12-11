// Webpack 14187
const factory = (e, t, n) => {
  n.d(t, { j: () => o });
  var r = n(12115);
  let i = {};
  function o(e, t) {
    let n = r.useRef(i);
    return (n.current === i && (n.current = e(t)), n);
  }
};
export default factory;
