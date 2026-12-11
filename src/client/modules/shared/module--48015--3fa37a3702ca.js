// Webpack 48015
const factory = (e, t, a) => {
  a.d(t, { L: () => r, N: () => n });
  let i = "/style-library/thumbnails/";
  function n(e) {
    return e;
  }
  function r(e) {
    if (!e.startsWith(i)) return null;
    let t = e.slice(i.length);
    return !t || t.includes("/") || t.includes("..") || !/\.(?:jpe?g|png|webp)$/i.test(t)
      ? null
      : `/style-library/placeholders/${t.replace(/\.(?:jpe?g|png|webp)$/i, ".webp")}`;
  }
};
export default factory;
