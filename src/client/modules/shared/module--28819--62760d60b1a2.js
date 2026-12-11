// Webpack 28819
const factory = (t, e, i) => {
  i.d(e, { M: () => s });
  var n = i(12115);
  function s(t) {
    let e = (0, n.useRef)(null);
    return (null === e.current && (e.current = t()), e.current);
  }
};
export default factory;
