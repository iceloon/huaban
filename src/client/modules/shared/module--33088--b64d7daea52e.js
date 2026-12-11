// Webpack 33088
const factory = (e, a, t) => {
  t.d(a, { kF: () => d, oD: () => p, yb: () => s });
  let i =
      /(?:gpt[-/][^\s/]*image|gpt-[\d.]+-image|dall[-_. ]?e|imagen|flux(?:[./_-]|$)|seedream|qwen[-_/ .]?image|recraft|gemini[^\s/]*[-_. ]image|nano[-_. ]?banana|grok[-_/ .]?imagine(?:[-_/ .]?image)?|cogview|glm[-_/ .]?image|wan(?:x|\d)[^\s/]*(?:t2i|i2i|image)|stable[-_/ .]?diffusion|sdxl|ideogram)/i,
    o =
      /(?:^|\/)(?:banana-(?:2(?:\.1)?|pro)(?:-token)?|tt-image-\d+(?:\.\d+)?(?:-(?:flare|sunburst))?(?:-token)?|vidu-image-\d+|gk-image-\d+(?:\.\d+)?|mj_imagine)(?:$|\/)/i,
    r = new Set(["kling-v3", "kling-v3-omni"]),
    n = /(?:video|seedance|wan[-_/ .]?video|\bwan\d[^\s/]*(?:t2v|i2v)|veo|sora|cogvideo|hailuo)/i,
    l = /(?:audio|speech|tts|whisper)/i;
  function s(e, a = "") {
    return (
      i.test(e) ||
      o.test(e) ||
      ((function (e) {
        try {
          return ["api.lk888.ai", "may.lk888.ai"].includes(new URL(e).hostname);
        } catch {
          return !1;
        }
      })(a) &&
        r.has(e.toLowerCase()))
    );
  }
  function c(e, a) {
    return e.some((e) => a.test(e));
  }
  function d({
    name: e,
    endpoint: a = "",
    capabilities: t = [],
    architecture: i,
    supportedGenerationMethods: o = [],
  }) {
    let r = i?.output_modalities ?? [],
      p = [...t, ...o],
      m = i?.modality ?? "";
    return r.some((e) => /^image$/i.test(e)) ||
      c(
        p,
        /(?:image[-_ ]?generation|generate[-_ ]?images?|text[-_ ]?to[-_ ]?image|生图|图像(?:生成)?)/i,
      ) ||
      /(?:->|to)[^>]*image/i.test(m) ||
      s(e, a)
      ? ["生图"]
      : r.some((e) => /^video$/i.test(e)) ||
          c(
            p,
            /(?:video[-_ ]?generation|generate[-_ ]?videos?|text[-_ ]?to[-_ ]?video|视频(?:生成)?)/i,
          ) ||
          n.test(`${e} ${m}`)
        ? ["视频"]
        : r.some((e) => /^(?:audio|speech)$/i.test(e)) ||
            c(p, /(?:audio|speech|tts|音频)/i) ||
            l.test(`${e} ${m}`)
          ? ["音频"]
          : ["Agent", "文本"];
  }
  function p(e, a) {
    let t = new Map(a.map((e) => [e.name, e])),
      i = new Set(e.map((e) => e.name)),
      o = !1,
      r = e.map((e) => {
        let a = t.get(e.name);
        return a &&
          a.capabilities.some((e) => ["生图", "图像", "视频", "音频"].includes(e)) &&
          e.capabilities.join("\0") !== a.capabilities.join("\0")
          ? ((o = !0), { ...e, capabilities: a.capabilities })
          : e;
      }),
      n = a.filter((e) => !i.has(e.name));
    return (n.length && (o = !0), o ? [...r, ...n] : e);
  }
};
export default factory;
