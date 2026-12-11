// Webpack 83399
const factory = (t, e, i) => {
  i.d(e, { V: () => u, f: () => c });
  var n = i(77054);
  let s =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
  var r = i(21620),
    o = i(71939);
  let a = "number",
    l = "color",
    h =
      /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
  function u(t) {
    let e = t.toString(),
      i = [],
      s = { color: [], number: [], var: [] },
      r = [],
      o = 0,
      u = e
        .replace(
          h,
          (t) => (
            n.y.test(t)
              ? (s.color.push(o), r.push(l), i.push(n.y.parse(t)))
              : t.startsWith("var(")
                ? (s.var.push(o), r.push("var"), i.push(t))
                : (s.number.push(o), r.push(a), i.push(parseFloat(t))),
            ++o,
            "${}"
          ),
        )
        .split("${}");
    return { values: i, split: u, indexes: s, types: r };
  }
  function d({ split: t, types: e }) {
    let i = t.length;
    return (s) => {
      let r = "";
      for (let h = 0; h < i; h++)
        if (((r += t[h]), void 0 !== s[h])) {
          let t = e[h];
          t === a ? (r += (0, o.a)(s[h])) : t === l ? (r += n.y.transform(s[h])) : (r += s[h]);
        }
      return r;
    };
  }
  let c = {
    test: function (t) {
      return (
        isNaN(t) &&
        "string" == typeof t &&
        (t.match(r.S)?.length || 0) + (t.match(s)?.length || 0) > 0
      );
    },
    parse: function (t) {
      return u(t).values;
    },
    createTransformer: function (t) {
      return d(u(t));
    },
    getAnimatableNone: function (t) {
      let e = u(t);
      return d(e)(
        e.values.map((t, i) =>
          ((t, e) =>
            "number" == typeof t
              ? e?.trim().endsWith("/")
                ? t
                : 0
              : "number" == typeof t
                ? 0
                : n.y.test(t)
                  ? n.y.getAnimatableNone(t)
                  : t)(t, e.split[i]),
        ),
      );
    },
  };
};
export default factory;
