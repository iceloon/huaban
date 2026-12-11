// Webpack 25903
const factory = (t, e, i) => {
  i.d(e, { b: () => s });
  var n = i(1406);
  let s = (t) =>
    t >= 1 ? 1 : (t *= 2) < 1 ? 0.5 * (0, n.dg)(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1)));
};
export default factory;
