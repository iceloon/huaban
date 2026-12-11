// Webpack 95413
const factory = (e, t, r) => {
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "getImgProps", {
      enumerable: !0,
      get: function () {
        return s;
      },
    }));
  let n = r(53887),
    i = r(12590),
    o = ["-moz-initial", "fill", "none", "scale-down", void 0];
  function l(e) {
    return void 0 !== e.default;
  }
  function a(e) {
    return void 0 === e
      ? e
      : "number" == typeof e
        ? Number.isFinite(e)
          ? e
          : 0 / 0
        : "string" == typeof e && /^[0-9]+$/.test(e)
          ? parseInt(e, 10)
          : 0 / 0;
  }
  function s(
    {
      src: e,
      sizes: t,
      unoptimized: r = !1,
      priority: u = !1,
      preload: d = !1,
      loading: c,
      className: f,
      quality: p,
      width: g,
      height: m,
      fill: h = !1,
      style: y,
      overrideSrc: v,
      onLoad: b,
      onLoadingComplete: w,
      placeholder: _ = "empty",
      blurDataURL: x,
      fetchPriority: S,
      decoding: j = "async",
      layout: P,
      objectFit: C,
      objectPosition: O,
      lazyBoundary: E,
      lazyRoot: M,
      ...R
    },
    k,
  ) {
    var z;
    let I,
      $,
      { imgConf: A, showAltText: D, blurComplete: L, defaultLoader: W } = k;
    if (void 0 === W)
      throw Error(
        "images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config",
      );
    let q = R.loader || W;
    (delete R.loader, delete R.srcSet);
    let U = "__next_img_default" in q;
    if (U) {
      if ("custom" === A.loader)
        throw Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`);
    } else {
      let e = q;
      q = (t) => {
        let { config: r, ...n } = t;
        return e(n);
      };
    }
    if (P) {
      "fill" === P && (h = !0);
      let e = {
        intrinsic: { maxWidth: "100%", height: "auto" },
        responsive: { width: "100%", height: "auto" },
      }[P];
      e && (y = { ...y, ...e });
      let r = { responsive: "100vw", fill: "100vw" }[P];
      r && !t && (t = r);
    }
    let F = "",
      B = a(g),
      G = a(m);
    if ((z = e) && "object" == typeof z && (l(z) || void 0 !== z.src)) {
      let t = l(e) ? e.default : e;
      if (!t.src)
        throw Error(
          `An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(t)}`,
        );
      if (!t.height || !t.width)
        throw Error(
          `An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(t)}`,
        );
      if (((I = t.blurWidth), ($ = t.blurHeight), (x = x || t.blurDataURL), (F = t.src), !h))
        if (B || G) {
          if (B && !G) {
            let e = B / t.width;
            G = Math.round(t.height * e);
          } else if (!B && G) {
            let e = G / t.height;
            B = Math.round(t.width * e);
          }
        } else ((B = t.width), (G = t.height));
    }
    let N = !u && !d && ("lazy" === c || void 0 === c);
    ((!(e = "string" == typeof e ? e : F) || e.startsWith("data:") || e.startsWith("blob:")) &&
      ((r = !0), (N = !1)),
      A.unoptimized && (r = !0),
      U && !A.dangerouslyAllowSVG && e.split("?", 1)[0].endsWith(".svg") && (r = !0));
    let T = a(p),
      V = Object.assign(
        h
          ? {
              position: "absolute",
              height: "100%",
              width: "100%",
              left: 0,
              top: 0,
              right: 0,
              bottom: 0,
              objectFit: C,
              objectPosition: O,
            }
          : {},
        D ? {} : { color: "transparent" },
        y,
      ),
      H =
        L || "empty" === _
          ? null
          : "blur" === _
            ? `url("data:image/svg+xml;charset=utf-8,${(0, i.getImageBlurSvg)({ widthInt: B, heightInt: G, blurWidth: I, blurHeight: $, blurDataURL: x || "", objectFit: V.objectFit })}")`
            : `url("${_}")`,
      J = o.includes(V.objectFit) ? ("fill" === V.objectFit ? "100% 100%" : "cover") : V.objectFit,
      Q = H
        ? {
            backgroundSize: J,
            backgroundPosition: V.objectPosition || "50% 50%",
            backgroundRepeat: "no-repeat",
            backgroundImage: H,
          }
        : {},
      Y = (function ({
        config: e,
        src: t,
        unoptimized: r,
        width: i,
        quality: o,
        sizes: l,
        loader: a,
      }) {
        if (r) {
          if (t.startsWith("/") && !t.startsWith("//")) {
            let e = (0, n.getDeploymentId)();
            if (t.includes("/_next/static/immutable") && !(0, n.getAssetToken)()) e = void 0;
            else if (e) {
              let r = t.indexOf("?");
              if (-1 !== r) {
                let n = new URLSearchParams(t.slice(r + 1));
                n.get("dpl") || (n.append("dpl", e), (t = t.slice(0, r) + "?" + n.toString()));
              } else t += `?dpl=${e}`;
            }
          }
          return { src: t, srcSet: void 0, sizes: void 0 };
        }
        let { widths: s, kind: u } = (function ({ deviceSizes: e, allSizes: t }, r, n) {
            if (n) {
              let r = /(^|\s)(1?\d?\d)vw/g,
                i = [];
              for (let e; (e = r.exec(n)); ) i.push(parseInt(e[2]));
              if (i.length) {
                let r = 0.01 * Math.min(...i);
                return { widths: t.filter((t) => t >= e[0] * r), kind: "w" };
              }
              return { widths: t, kind: "w" };
            }
            return "number" != typeof r
              ? { widths: e, kind: "w" }
              : {
                  widths: [
                    ...new Set([r, 2 * r].map((e) => t.find((t) => t >= e) || t[t.length - 1])),
                  ],
                  kind: "x",
                };
          })(e, i, l),
          d = s.length - 1;
        return {
          sizes: l || "w" !== u ? l : "100vw",
          srcSet: s
            .map(
              (r, n) =>
                `${a({ config: e, src: t, quality: o, width: r })} ${"w" === u ? r : n + 1}${u}`,
            )
            .join(", "),
          src: a({ config: e, src: t, quality: o, width: s[d] }),
        };
      })({ config: A, src: e, unoptimized: r, width: B, quality: T, sizes: t, loader: q }),
      K = N ? "lazy" : c;
    return {
      props: {
        ...R,
        loading: K,
        fetchPriority: S,
        width: B,
        height: G,
        decoding: j,
        className: f,
        style: { ...V, ...Q },
        sizes: Y.sizes,
        srcSet: Y.srcSet,
        src: v || Y.src,
      },
      meta: { unoptimized: r, preload: d || u, placeholder: _, fill: h },
    };
  }
};
export default factory;
