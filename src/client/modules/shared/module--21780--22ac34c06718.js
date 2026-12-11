// Webpack 21780
const factory = (e, t, a) => {
  a.d(t, { Ep: () => s, NE: () => n, St: () => c, kQ: () => r, lp: () => l });
  var i = a(38731);
  let n = i.k5([
      "birefnet-hr",
      "layerd",
      "matting-u2netp",
      "matting-silueta",
      "matting-isnet-general",
    ]),
    r = i.k5(["original-preserved", "layerd-repaired"]),
    s = i.k5(["transparent", "original"]);
  i.Ik({
    outputBackground: s.default("transparent"),
    mattingEngine: n.default("birefnet-hr"),
    backgroundMode: r.default("original-preserved"),
  });
  let o = {
    outputBackground: "transparent",
    mattingEngine: "birefnet-hr",
    backgroundMode: "original-preserved",
  };
  function l() {
    return structuredClone(o);
  }
  function c(e, t) {
    return { ...e, mattingEngine: t, backgroundMode: "original-preserved" };
  }
};
export default factory;
