// Webpack 97827
const factory = (e, t, n) => {
  n.d(t, { Bt: () => s, Md: () => u, s4: () => i, yA: () => l });
  var r = n(77450);
  let i = /^i(os$|p)/.test(r.JG) || ("macintel" === r.JG && r.RT > 1),
    o = "android",
    l = r.JG === o || r.ST.includes(o),
    u = !i && r.JG.startsWith("mac");
  (r.JG.startsWith("win"), l || /^(linux|chrome os)/.test(r.JG));
  let s = u || i;
};
export default factory;
