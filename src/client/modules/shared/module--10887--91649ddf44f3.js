// Webpack 10887
const factory = (t, e, i) => {
  i.d(e, { Uu: () => r });
  var n = i(25620);
  let s = "u" > typeof window;
  function r() {
    if (((n.r.current = !0), s))
      if (window.matchMedia) {
        let t = window.matchMedia("(prefers-reduced-motion)"),
          e = () => (n.O.current = t.matches);
        (t.addEventListener("change", e), e());
      } else n.O.current = !1;
  }
};
export default factory;
