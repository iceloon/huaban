// Webpack 78233
const factory = (e, t, a) => {
  a.d(t, {
    CF: () => p,
    JJ: () => o,
    JR: () => d,
    Kf: () => f,
    Nt: () => u,
    YQ: () => c,
    cT: () => m,
    hs: () => x,
    jV: () => h,
    kG: () => g,
    r1: () => s,
  });
  var i = a(69581),
    n = a(75272),
    r = a(33088);
  let s = { quality: "auto", aspectRatio: "16:9", count: 1, background: "auto" };
  function o(e) {
    let t = e.findIndex((e) => !!e.src.trim() && "video" !== e.mediaType);
    return t < 0
      ? { primaryImage: void 0, supportingReferences: [...e] }
      : { primaryImage: e[t], supportingReferences: e.filter((e, a) => a !== t) };
  }
  function l(e, t) {
    try {
      return JSON.parse(window.localStorage.getItem(e) ?? "null") ?? t;
    } catch {
      return t;
    }
  }
  function c(e) {
    return l("asui-workspace-v23-settings-channels", []).flatMap((t, a) => {
      let s = t.name?.trim() || `渠道 ${a + 1}`,
        o = t.endpoint?.trim() ?? "";
      return (t.models ?? [])
        .filter((t) => {
          let a;
          return (
            t.name?.trim() &&
            ((a = t.capabilities ?? []),
            "video" === e
              ? a.includes("视频") || /video|seedance|wan-video|veo|sora/i.test(t.name ?? "")
              : a.includes("图像") || a.includes("生图") || (0, r.yb)(t.name ?? "", o))
          );
        })
        .map((a, r) => {
          let l = a.name.trim(),
            c = (0, n.dr)(e, o, l),
            d = "image" === e ? (0, i.gL)(c, l) : l;
          return {
            id: `${t.id ?? s}:${a.id ?? d}:${r}`,
            channelName: s,
            modelName: d,
            endpoint: o,
            apiKey: t.apiKey ?? "",
            provider: c,
          };
        });
    });
  }
  function d(e, t, a = (0, i.HU)()) {
    let n = "image" === e ? a.baseUrl : a.videoBaseUrl,
      r = "image" === e ? a.model : a.videoModel;
    return (
      t.find((e) => e.endpoint === n && e.modelName === r)?.id ??
      t.find((e) => e.modelName === r)?.id ??
      t[0]?.id ??
      ""
    );
  }
  function m(e, t, a = (0, i.HU)()) {
    if (!t) return a;
    let n = c(e).find((e) => e.id === t);
    if (!n) return a;
    if ("image" === e) {
      let e = (0, i.gL)(n.provider, n.modelName);
      return { ...a, baseUrl: n.endpoint, apiKey: n.apiKey, imageProvider: n.provider, model: e };
    }
    return {
      ...a,
      videoBaseUrl: n.endpoint,
      videoApiKey: n.apiKey,
      videoProvider: n.provider,
      videoModel: n.modelName,
    };
  }
  function p(e) {
    let t = e.trim().toLowerCase();
    return /image[-_. ]?2(?:[._-]?5)?(?:$|[/_.:-])/.test(t);
  }
  function u(e, t) {
    if ("auto" === t) return e;
    let [a, i] = t.split(":").map(Number),
      n = a / i;
    return e.width / e.height >= n
      ? { width: e.width, height: Math.max(1, Math.round(e.width / n)) }
      : { width: Math.max(1, Math.round(e.height * n)), height: e.height };
  }
  function h(e, t = 400) {
    let [a, i] = ("auto" === e ? "16:9" : e).split(":").map(Number);
    return { width: t, height: Math.max(48, Math.round((t * i) / a)) };
  }
  function g(e) {
    return e && "object" == typeof e
      ? {
          quality: ["auto", "standard", "hd", "ultra"].includes(e.quality) ? e.quality : s.quality,
          aspectRatio: ["auto", "1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3", "21:9"].includes(
            e.aspectRatio,
          )
            ? e.aspectRatio
            : s.aspectRatio,
          count:
            "number" == typeof e.count && Number.isFinite(e.count)
              ? Math.min(10, Math.max(1, Math.round(e.count)))
              : s.count,
          background: "transparent" === e.background ? "transparent" : "auto",
        }
      : { ...s };
  }
  function f(e) {
    return l("asui-workspace-v23-assets", []).flatMap((t, a) => {
      let i = t.id ?? `asset-${a}`,
        n = t.name?.trim() || `素材 ${a + 1}`,
        r = t.category?.trim() || "不分类",
        s = t.promptText?.trim();
      if ("prompt" === t.type)
        return s
          ? [
              {
                id: i,
                name: n,
                category: r,
                kind: "prompt",
                mediaType: "image",
                src: t.previewUrl ?? void 0,
                promptText: s,
                attachedUrls: (t.attachedUrls ?? []).filter(Boolean),
              },
            ]
          : [];
      if (!t.previewUrl || ("image" !== t.type && ("video" !== e || "video" !== t.type))) return [];
      let o = "video" === t.type ? "video" : "image";
      return [
        {
          id: i,
          name: n,
          category: r,
          kind: "media",
          mediaType: o,
          src: t.previewUrl,
          mimeType: `${o}/*`,
        },
      ];
    });
  }
  function x(e) {
    return [
      "全部",
      "角色",
      "场景",
      "商品",
      "风格",
      ...l("asui-workspace-v23-asset-categories", []),
      ...f(e).map((e) => e.category),
    ].filter((e, t, a) => e && a.indexOf(e) === t && "不分类" !== e);
  }
};
export default factory;
