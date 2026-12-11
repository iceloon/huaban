// Webpack 99341 · Crop and image generation API calls
const factory = (e, t, a) => {
  a.d(t, { BN: () => o, Yn: () => l, a_: () => c, p7: () => s });
  var i = a(56774),
    n = a(14569);
  async function r(e, t) {
    let a = await e.json().catch(() => ({}));
    return "string" == typeof a.error ? a.error : t;
  }
  async function s(e, t) {
    let a = await fetch("/api/slices/crop", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sourceImageSrc: e, candidates: t }),
    });
    if (!a.ok) throw Error(await r(a, "读取框选参考图失败"));
    let i = await a.json();
    return { slices: i.slices ?? [], annotatedSrc: i.annotatedSrc };
  }
  async function o(e) {
    let t = await (0, i.H7)("/api/images/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: e.signal,
      body: JSON.stringify({
        ...e.apiConfig,
        prompt: e.prompt,
        qualityPreset: "ultra",
        width: e.width,
        height: e.height,
        sourceImageSrc: e.sourceImageSrc,
        sourceImageMode: "edit",
        referenceImageSrcs: e.referenceImageSrcs,
      }),
    });
    if (!t.ok) throw Error(await r(t, "AI 切图生成失败"));
    let a = await t.json(),
      s = a.version,
      o = n.GP.parse({
        versionId: s?.versionId,
        src: s?.src,
        width: s?.width,
        height: s?.height,
        pixelWidth: s?.pixelWidth,
        pixelHeight: s?.pixelHeight,
        contentType: "image/png",
        chromaKey: a.transparency?.strategy === "chroma-key" ? a.transparency.chromaKey : void 0,
      });
    if (e.trimTransparentPadding) {
      let t = await fetch("/api/ai-slicing/trim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: e.signal,
        body: JSON.stringify({ imageSrc: o.src, padding: 2 }),
      });
      if (!t.ok) throw Error(await r(t, "AI 切图透明边界处理失败"));
      let a = await t.json();
      o = n.GP.parse({
        ...o,
        src: a.src,
        width: a.width,
        height: a.height,
        pixelWidth: a.width,
        pixelHeight: a.height,
      });
    }
    if (o.src.startsWith("/canvas-assets/")) return o;
    let l = await fetch("/api/canvas-assets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: e.signal,
      body: JSON.stringify({
        version: {
          versionId: o.versionId,
          prompt: e.prompt,
          src: o.src,
          width: o.width,
          height: o.height,
          pixelWidth: o.pixelWidth,
          pixelHeight: o.pixelHeight,
          createdAt: new Date().toISOString(),
        },
      }),
    });
    if (!l.ok) throw Error(await r(l, "AI 切图资产保存失败"));
    let c = await l.json();
    return n.GP.parse({
      ...o,
      src: c.version?.src,
      width: c.version?.width ?? o.width,
      height: c.version?.height ?? o.height,
      pixelWidth: c.version?.pixelWidth ?? o.pixelWidth,
      pixelHeight: c.version?.pixelHeight ?? o.pixelHeight,
    });
  }
  async function l(e) {
    return d({ mode: "element", ...e });
  }
  async function c(e) {
    return d({ mode: "background", ...e });
  }
  async function d(e) {
    let t = e.signal instanceof AbortSignal ? e.signal : void 0,
      a = { ...e };
    delete a.signal;
    let i = await fetch("/api/ai-slicing/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: t,
      body: JSON.stringify(a),
    });
    if (!i.ok) throw Error(await r(i, "AI 切图质量校验失败"));
    let s = await i.json();
    return n.jN.parse(s.report);
  }
};
export default factory;
