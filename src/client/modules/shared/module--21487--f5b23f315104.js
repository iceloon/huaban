// Webpack 21487
const factory = (l, e, t) => {
  t.d(e, { M: () => i, z: () => a });
  var r = t(12115);
  let o =
    /\p{Lu}?\p{Ll}+|[0-9]+|\p{Lu}+(?!\p{Ll})|\p{Emoji_Presentation}|\p{Extended_Pictographic}|\p{L}+/gu;
  function c(l) {
    return Array.from(l.match(o) ?? [])
      .map((l) => l.toLowerCase())
      .join("-");
  }
  let i = (l) => {
      let e = (0, r.useId)(),
        t = `lobe-icons-${c(l)}-${e}`;
      return (0, r.useMemo)(() => ({ fill: `url(#${t})`, id: t }), [l]);
    },
    a = (l, e) => {
      let t = (0, r.useId)();
      return (0, r.useMemo)(
        () =>
          Array.from({ length: e }, (e, r) => {
            let o = `lobe-icons-${c(l)}-${r}-${t}`;
            return { fill: `url(#${o})`, id: o };
          }),
        [l, e, t],
      );
    };
};
export default factory;
