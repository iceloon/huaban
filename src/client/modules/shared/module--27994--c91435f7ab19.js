// Webpack 27994
const factory = (t, e, i) => {
  i.d(e, { B: () => l });
  var n = i(94712),
    s = i(49637),
    r = i(71939),
    o = i(82163);
  let a = { ...s.ai, transform: (t) => Math.round((0, n.q)(0, 255, t)) },
    l = {
      test: (0, o.$)("rgb", "red"),
      parse: (0, o.q)("red", "green", "blue"),
      transform: ({ red: t, green: e, blue: i, alpha: n = 1 }) =>
        "rgba(" +
        a.transform(t) +
        ", " +
        a.transform(e) +
        ", " +
        a.transform(i) +
        ", " +
        (0, r.a)(s.X4.transform(n)) +
        ")",
    };
};
export default factory;
