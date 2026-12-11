// Webpack 36095
const factory = (e, t, r) => {
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "default", {
      enumerable: !0,
      get: function () {
        return l;
      },
    }));
  let n = r(18857),
    i = r(53887);
  function o({ config: e, src: t, width: r, quality: l }) {
    let a = (0, i.getDeploymentId)();
    if (t.startsWith("/") && !t.startsWith("//"))
      if (t.includes("/_next/static/immutable") && !(0, i.getAssetToken)()) a = void 0;
      else {
        let e = t.indexOf("?");
        if (-1 !== e) {
          let r = new URLSearchParams(t.slice(e + 1)),
            n = r.get("dpl");
          if (n) {
            ((a = n), r.delete("dpl"));
            let i = r.toString();
            t = t.slice(0, e) + (i ? "?" + i : "");
          }
        }
      }
    if (
      t.startsWith("/") &&
      t.includes("?") &&
      e.localPatterns?.length === 1 &&
      "**" === e.localPatterns[0].pathname &&
      "" === e.localPatterns[0].search
    )
      throw Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`);
    let s = (0, n.findClosestQuality)(l, e);
    return `${e.path}?url=${encodeURIComponent(t)}&w=${r}&q=${s}${t.startsWith("/") && a ? `&dpl=${a}` : ""}`;
  }
  o.__next_img_default = !0;
  let l = o;
};
export default factory;
