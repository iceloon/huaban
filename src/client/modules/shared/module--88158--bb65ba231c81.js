// Webpack 88158
const factory = (t, e, i) => {
  i.d(e, { V: () => a });
  var n = i(49637),
    s = i(11048),
    r = i(71939),
    o = i(82163);
  let a = {
    test: (0, o.$)("hsl", "hue"),
    parse: (0, o.q)("hue", "saturation", "lightness"),
    transform: ({ hue: t, saturation: e, lightness: i, alpha: o = 1 }) =>
      "hsla(" +
      Math.round(t) +
      ", " +
      s.KN.transform((0, r.a)(e)) +
      ", " +
      s.KN.transform((0, r.a)(i)) +
      ", " +
      (0, r.a)(n.X4.transform(o)) +
      ")",
  };
};
export default factory;
