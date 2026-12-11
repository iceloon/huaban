// Webpack 27545
const factory = (e, t, a) => {
  a.d(t, { b: () => c, r: () => i });
  let i = ["姿势", "深度姿势", "服装", "动画服装", "历史服装", "人像", "表情", "发型"],
    n = {
      姿势: "pose",
      深度姿势: "depth",
      服装: "costume",
      动画服装: "anime",
      历史服装: "dyn",
      人像: "portrait",
      表情: "expr",
      发型: "hair",
    },
    r = (e) => `/api/pose-atlas/${e.replace(/^\/+/, "")}`;
  async function s(e) {
    let t = await fetch(r(e), { cache: "force-cache" });
    if (!t.ok) throw Error(`本地图鉴资源库返回 HTTP ${t.status}`);
    return t.json();
  }
  function o(e) {
    return e.records.flatMap((t) => {
      let a = t.variants.map((e) => ({
          thumbnailSrc: r(e.thumbPath),
          fullImageUrl: r(e.fullPath),
          title: e.title,
        })),
        i = a[0];
      return i
        ? [
            {
              id: `pose-atlas-posewear-${t.categoryKey}-${t.id}`,
              name: t.name,
              source: "PoseWear",
              thumbnailSrc: i.thumbnailSrc,
              category: e.category,
              categories: [e.category],
              tags: [...(t.tags ?? []), t.id],
              prompt: t.prompt,
              promptPreview: t.promptZh,
              description: [t.promptZh, t.tags?.join(" \xb7 ")].filter(Boolean).join("\n"),
              sampleCount: a.length,
              samples: a,
            },
          ]
        : [];
    });
  }
  let l = new Map();
  function c(e) {
    let t = l.get(e);
    if (t) return t;
    let a = s(`data/${n[e]}.json`)
      .then(o)
      .catch((t) => {
        throw (l.delete(e), t);
      });
    return (l.set(e, a), a);
  }
};
export default factory;
