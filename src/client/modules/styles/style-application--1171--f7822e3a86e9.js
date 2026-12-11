// Webpack 1171 · Pending style selection, cross-page application events and prompt/sample helpers
const factory = (e, t, r) => {
  "use strict";
  r.d(t, {
    DP: () => d,
    Nk: () => j,
    PF: () => o,
    QI: () => n,
    RS: () => i,
    Yi: () => _,
    Zs: () => x,
    _E: () => I,
    _r: () => s,
    hK: () => N,
    n2: () => y,
    pZ: () => u,
    tp: () => c,
    w2: () => p,
  });
  let a = "asui-pending-applied-style",
    l = "asui-pending-style-canvas-application";
  function i(e) {
    try {
      (window.localStorage.setItem(a, JSON.stringify(e)),
        window.dispatchEvent(new CustomEvent("asui-style-library-applied", { detail: e })));
    } catch {}
  }
  function n() {
    try {
      let e = JSON.parse(window.localStorage.getItem(a) ?? "null");
      if (!e || "string" != typeof e.styleId) return null;
      return {
        styleId: e.styleId,
        styleName: "string" == typeof e.styleName ? e.styleName : e.styleId,
        category: "string" == typeof e.category ? e.category : "其他",
        ...("string" == typeof e.prompt ? { prompt: e.prompt } : {}),
        ...("string" == typeof e.promptPreview ? { promptPreview: e.promptPreview } : {}),
        ...("string" == typeof e.thumbnailSrc ? { thumbnailSrc: e.thumbnailSrc } : {}),
        ...("string" == typeof e.thumbnailLocal ? { thumbnailLocal: e.thumbnailLocal } : {}),
        ...("string" == typeof e.thumbnailUrl ? { thumbnailUrl: e.thumbnailUrl } : {}),
        ...(Array.isArray(e.referenceImages)
          ? {
              referenceImages: e.referenceImages.flatMap((e) =>
                e &&
                "object" == typeof e &&
                "string" == typeof e.id &&
                "string" == typeof e.name &&
                "string" == typeof e.src &&
                e.src.trim()
                  ? [
                      {
                        id: e.id,
                        name: e.name,
                        src: e.src,
                        mediaType: "image",
                        ...("string" == typeof e.mimeType ? { mimeType: e.mimeType } : {}),
                      },
                    ]
                  : [],
              ),
            }
          : {}),
      };
    } catch {
      return null;
    }
  }
  function s() {
    try {
      window.localStorage.setItem(l, JSON.stringify({ kind: "image-node", createdAt: Date.now() }));
    } catch {}
  }
  function o() {
    try {
      let e = JSON.parse(window.localStorage.getItem(l) ?? "null");
      return (window.localStorage.removeItem(l), e?.kind === "image-node");
    } catch {
      return !1;
    }
  }
  function c() {
    try {
      window.localStorage.removeItem(a);
    } catch {}
  }
  function u(e) {
    return e.samples?.length
      ? e.samples
      : e.thumbnailSrc
        ? [
            {
              prompt: e.prompt ?? e.promptPreview ?? "",
              thumbnailSrc: e.thumbnailSrc,
              ...(e.thumbnailLocal ? { thumbnailLocal: e.thumbnailLocal } : {}),
              ...(e.thumbnailUrl ? { thumbnailUrl: e.thumbnailUrl } : {}),
              fullImageUrl: e.thumbnailSrc,
              ...(e.sourceUrl ? { imagePageUrl: e.sourceUrl } : {}),
            },
          ]
        : [];
  }
  function d(e) {
    return "number" == typeof e.sampleCount
      ? e.sampleCount
      : e.samples?.length
        ? e.samples.length
        : +!!e.thumbnailSrc;
  }
  let p = [
    "写实摄影",
    "插画 / 卡通 / 漫画",
    "3D / 材质 / 潮玩",
    "UI / 界面",
    "海报 / 品牌 / 排版",
    "产品 / 电商",
    "信息图 / 教育",
    "人像 / 角色",
    "游戏 / 娱乐",
    "场景 / 建筑 / 历史",
    "视频 / 动画模板",
    "需要参考图",
    "其他",
  ];
  function m(e) {
    if (!e || /^https?:\/\//i.test(e)) return e;
    let t = e.replace(/^\/+/, "");
    return "file:" === window.location.protocol ? `./${t}` : `/${t}`;
  }
  function y(e) {
    let t = u(e).find((e) => e.thumbnailSrc.trim());
    return {
      styleId: e.id,
      styleName: e.name,
      category: e.category ?? e.categories?.[0] ?? "其他",
      ...(e.prompt ? { prompt: e.prompt } : {}),
      ...(e.promptPreview ? { promptPreview: e.promptPreview } : {}),
      ...(e.thumbnailSrc ? { thumbnailSrc: e.thumbnailSrc } : {}),
      ...(e.thumbnailLocal ? { thumbnailLocal: e.thumbnailLocal } : {}),
      ...(e.thumbnailUrl ? { thumbnailUrl: e.thumbnailUrl } : {}),
      ...(t
        ? {
            referenceImages: [
              {
                id: `${e.id}-reference-1`,
                name: `${e.name} 参考图`,
                src: t.fullImageUrl ?? t.thumbnailSrc,
                mediaType: "image",
                mimeType: "image/*",
              },
            ],
          }
        : {}),
    };
  }
  let h = [
      {
        category: "写实摄影",
        pattern: /摄影|写真|照片级|写实|photograph|photoreal|cinematic|editorial/i,
      },
      {
        category: "插画 / 卡通 / 漫画",
        pattern:
          /插画|艺术|卡通|动漫|漫画|故事板|illustration|cartoon|anime|manga|comic|chibi|sketch|watercolor|涂色/i,
      },
      {
        category: "3D / 材质 / 潮玩",
        pattern: /3d|cgi|render|渲染|材质|手办|潮玩|玩具|keycap|clay|diorama|玻璃材质/i,
      },
      {
        category: "UI / 界面",
        pattern: /\bui\b|\bux\b|界面|仪表盘|dashboard|app screen|游戏截图|软件界面/i,
      },
      {
        category: "海报 / 品牌 / 排版",
        pattern: /海报|poster|logo|品牌|排版|字体|广告设计|advertising|typography|social media/i,
      },
      {
        category: "产品 / 电商",
        pattern: /产品|商品|电商|\bproduct\b|packaging|包装|产品展示|product photography/i,
      },
      {
        category: "信息图 / 教育",
        pattern: /信息图|教育|文档|infographic|document|explanatory slide|diagram/i,
      },
      {
        category: "人像 / 角色",
        pattern:
          /人像|头像|角色|人物|portrait|character|selfie|\bface\b|\bgirl\b|\bboy\b|\bprofile\b/i,
      },
      { category: "游戏 / 娱乐", pattern: /游戏|\bgame\b|\brpg\b|\bgame_ui\b|游戏素材|娱乐/i },
      {
        category: "场景 / 建筑 / 历史",
        pattern: /场景|建筑|空间|风景|历史|古风|scene|architecture|landscape|ancient|wuxia/i,
      },
      {
        category: "视频 / 动画模板",
        pattern: /视频模板|短视频|电影叙事|video template|short_video|动画模板/i,
      },
    ],
    g = "asui-style-library-remote-v2",
    b = null,
    f = new Map();
  function _(e) {
    let t = Math.max(1, Math.floor(e.page)),
      r = Math.min(60, Math.max(1, Math.floor(e.pageSize ?? 50))),
      a = e.query?.trim() ?? "",
      l = e.category ?? "全部",
      i = JSON.stringify({ page: t, pageSize: r, query: a, category: l }),
      n = f.get(i);
    if (n) return n;
    let s = new URLSearchParams({
        page: String(t),
        pageSize: String(r),
        groupPanels: "1",
        ...(a ? { q: a } : {}),
        ...("全部" !== l ? { category: l } : {}),
      }),
      o = fetch(`/api/style-library?${s}`, { cache: "no-store" })
        .then(async (e) => {
          if (!e.ok) throw Error(`Style library API returned ${e.status}`);
          let r = await e.json(),
            i = Array.isArray(r.items)
              ? r.items.filter((e) => !!e && "object" == typeof e && "string" == typeof e.id)
              : [],
            n = S().filter(
              (e) =>
                ("全部" === l || e.categories?.includes(l)) &&
                (!a ||
                  [e.name, e.prompt ?? "", ...(e.categories ?? [])].some((e) =>
                    e.toLocaleLowerCase().includes(a.toLocaleLowerCase()),
                  )),
            );
          return {
            styles: [...(1 === t ? n : []), ...i.map(w)],
            total: ("number" == typeof r.total ? r.total : i.length) + n.length,
          };
        })
        .finally(() => {
          f.delete(i);
        });
    return (f.set(i, o), o);
  }
  function w(e) {
    return {
      id: e.id,
      name: e.name,
      source: e.source,
      promptPreview: e.promptPreview,
      ...(e.promptFingerprint ? { promptFingerprint: e.promptFingerprint } : {}),
      ...(e.relatedStyleIds ? { relatedStyleIds: e.relatedStyleIds } : {}),
      thumbnailSrc: m(e.thumbnailPath),
      category: e.category,
      categories: e.categories,
      tags: e.tags,
      sampleCount: e.sampleCount,
      styleIndex: e.styleIndex,
      samples: (e.samplePreviews ?? []).map((e) => ({
        thumbnailSrc: m(e.thumbnailPath),
        position: e.position,
      })),
    };
  }
  async function v() {
    let e = [],
      t = 1,
      r = 1 / 0;
    for (; e.length < r; ) {
      let a = await fetch(`/api/style-library?page=${t}&pageSize=60`, { cache: "no-store" });
      if (!a.ok) throw Error(`Style library API returned ${a.status}`);
      let l = await a.json(),
        i = Array.isArray(l.items)
          ? l.items.filter((e) => !!e && "object" == typeof e && "string" == typeof e.id)
          : [];
      if (
        (e.push(...i.map(w)),
        (r = "number" == typeof l.total ? l.total : e.length),
        0 === i.length || e.length >= r)
      )
        break;
      t += 1;
    }
    return (function (e) {
      let t = [],
        r = new Map();
      for (let a of e) {
        if (!/^panel-/i.test(a.name) || !a.promptFingerprint) {
          t.push(a);
          continue;
        }
        let e = a.promptFingerprint,
          l = r.get(e);
        if (!l) {
          let l = { ...a, relatedStyleIds: [a.id] };
          (r.set(e, l), t.push(l));
          continue;
        }
        l.relatedStyleIds = [...(l.relatedStyleIds ?? []), a.id];
        let i = [...u(l), ...u(a)],
          n = new Set();
        ((l.samples = i.filter((e) => {
          let t = e.thumbnailSrc || e.thumbnailUrl || "";
          return !(!t || n.has(t)) && (n.add(t), !0);
        })),
          (l.sampleCount =
            (l.sampleCount ?? l.samples.length) + (a.sampleCount ?? a.samples?.length ?? 1)));
      }
      return t;
    })(e);
  }
  const { loadStyleDetails } = r('@huaban/style-catalog');
  function x(style) {
    return loadStyleDetails(style, { normalize: w, assetUrl: m, samplesFor: u });
  }
  function S() {
    try {
      return JSON.parse(window.localStorage.getItem("asui-workspace-v23-assets") ?? "[]").flatMap(
        (e, t) => {
          var r;
          let a, l;
          return "prompt" === e.type && "风格" === e.category && e.promptText?.trim()
            ? [
                {
                  id: e.id ?? `local-style-${t}`,
                  name: e.name?.trim() || `我的风格 ${t + 1}`,
                  source: "我的资产库",
                  prompt: e.promptText.trim(),
                  thumbnailSrc: e.previewUrl || "",
                  categories:
                    ((a = [
                      (r = {
                        name: e.name?.trim() || `我的风格 ${t + 1}`,
                        prompt: e.promptText.trim(),
                      }).name,
                      ...(r.tags ?? []),
                      r.prompt,
                    ].join(" ")),
                    (l = h.filter(({ pattern: e }) => e.test(a)).map(({ category: e }) => e)),
                    (r.requiresReference || /需要参考图|reference image/i.test(a)) &&
                      l.push("需要参考图"),
                    0 === l.length && l.push("其他"),
                    l.filter((e, t) => l.indexOf(e) === t)),
                },
              ]
            : [];
        },
      );
    } catch {
      return [];
    }
  }
  function j() {
    let e = S();
    try {
      let t = JSON.parse(window.sessionStorage.getItem(g) ?? "null");
      return Array.isArray(t) ? [...e, ...t] : e;
    } catch {
      return e;
    }
  }
  function N() {
    return (
      b ||
        (b = v()
          .then((e) => {
            try {
              window.sessionStorage.setItem(g, JSON.stringify(e));
            } catch {}
            return [...S(), ...e];
          })
          .catch(() => j())
          .finally(() => {
            b = null;
          })),
      b
    );
  }
  async function I() {
    let e = await fetch("/api/style-library/categories", { cache: "no-store" });
    if (!e.ok) throw Error("风格分类暂时不可用");
    let t = await e.json();
    return [
      ...new Set([
        ...(Array.isArray(t.items)
          ? t.items.flatMap((e) => ("string" == typeof e?.name && e.name ? [e.name] : []))
          : []),
        ...S().flatMap((e) => e.categories ?? []),
      ]),
    ];
  }
};
export default factory;
