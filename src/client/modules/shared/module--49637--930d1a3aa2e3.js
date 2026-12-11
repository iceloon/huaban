// Webpack 49637
const factory = (t, e, i) => {
  i.d(e, { X4: () => r, ai: () => s, hs: () => o });
  var n = i(94712);
  let s = { test: (t) => "number" == typeof t, parse: parseFloat, transform: (t) => t },
    r = { ...s, transform: (t) => (0, n.q)(0, 1, t) },
    o = { ...s, default: 1 };
};
export default factory;
