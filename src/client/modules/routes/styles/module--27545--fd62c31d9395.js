// Webpack 27545
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { b: () => c, r: () => a });
  let a = ["姿势", "深度姿势", "服装", "动画服装", "历史服装", "人像", "表情", "发型"],
    l = {
      姿势: "pose",
      深度姿势: "depth",
      服装: "costume",
      动画服装: "anime",
      历史服装: "dyn",
      人像: "portrait",
      表情: "expr",
      发型: "hair",
    },
    i = (e) => `/api/pose-atlas/${e.replace(/^\/+/, "")}`;
  async function n(e) {
    let t = await fetch(i(e), { cache: "force-cache" });
    if (!t.ok) throw Error(`本地图鉴资源库返回 HTTP ${t.status}`);
    return t.json();
  }
  function s(e) {
    return e.records.flatMap((t) => {
      let r = t.variants.map((e) => ({
          thumbnailSrc: i(e.thumbPath),
          fullImageUrl: i(e.fullPath),
          title: e.title,
        })),
        a = r[0];
      return a
        ? [
            {
              id: `pose-atlas-posewear-${t.categoryKey}-${t.id}`,
              name: t.name,
              source: "PoseWear",
              thumbnailSrc: a.thumbnailSrc,
              category: e.category,
              categories: [e.category],
              tags: [...(t.tags ?? []), t.id],
              prompt: t.prompt,
              promptPreview: t.promptZh,
              description: [t.promptZh, t.tags?.join(" \xb7 ")].filter(Boolean).join("\n"),
              sampleCount: r.length,
              samples: r,
            },
          ]
        : [];
    });
  }
  let o = new Map();
  function c(e) {
    let t = o.get(e);
    if (t) return t;
    let r = n(`data/${l[e]}.json`)
      .then(s)
      .catch((t) => {
        throw (o.delete(e), t);
      });
    return (o.set(e, r), r);
  }
};
export default factory;
