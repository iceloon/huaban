// Webpack 48015
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { L: () => i, N: () => l });
  let a = "/style-library/thumbnails/";
  function l(e) {
    return e;
  }
  function i(e) {
    if (!e.startsWith(a)) return null;
    let t = e.slice(a.length);
    return !t || t.includes("/") || t.includes("..") || !/\.(?:jpe?g|png|webp)$/i.test(t)
      ? null
      : `/style-library/placeholders/${t.replace(/\.(?:jpe?g|png|webp)$/i, ".webp")}`;
  }
};
export default factory;
