// Webpack 37617
const factory = (e, t, a) => {
  a.d(t, { U: () => i });
  function i(e = "xyflow") {
    return e?.trim().toLowerCase() === "tldraw" ? "tldraw" : "xyflow";
  }
};
export default factory;
