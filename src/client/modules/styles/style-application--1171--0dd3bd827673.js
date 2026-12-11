// Webpack 1171 · Pending style selection, cross-page application events and prompt/sample helpers
const factory = (e, t, a) => {
  a.d(t, {
    DP: () => m,
    Nk: () => I,
    PF: () => l,
    QI: () => s,
    RS: () => r,
    Yi: () => y,
    Zs: () => w,
    _E: () => S,
    _r: () => o,
    hK: () => N,
    n2: () => h,
    pZ: () => d,
    tp: () => c,
    w2: () => p,
  });
  let i = "asui-pending-applied-style",
    n = "asui-pending-style-canvas-application";
  function r(e) {
    try {
      (window.localStorage.setItem(i, JSON.stringify(e)),
        window.dispatchEvent(new CustomEvent("asui-style-library-applied", { detail: e })));
    } catch {}
  }
  function s() {
    try {
      let e = JSON.parse(window.localStorage.getItem(i) ?? "null");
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
  function o() {
    try {
      window.localStorage.setItem(n, JSON.stringify({ kind: "image-node", createdAt: Date.now() }));
    } catch {}
  }
  function l() {
    try {
      let e = JSON.parse(window.localStorage.getItem(n) ?? "null");
      return (window.localStorage.removeItem(n), e?.kind === "image-node");
    } catch {
      return !1;
    }
  }
  function c() {
    try {
      window.localStorage.removeItem(i);
    } catch {}
  }
  function d(e) {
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
  function m(e) {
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
  function u(e) {
    if (!e || /^https?:\/\//i.test(e)) return e;
    let t = e.replace(/^\/+/, "");
    return "file:" === window.location.protocol ? `./${t}` : `/${t}`;
  }
  function h(e) {
    let t = d(e).find((e) => e.thumbnailSrc.trim());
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
  let g = [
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
    f = "asui-style-library-remote-v2",
    x = null,
    v = new Map();
  function y(e) {
    let t = Math.max(1, Math.floor(e.page)),
      a = Math.min(60, Math.max(1, Math.floor(e.pageSize ?? 50))),
      i = e.query?.trim() ?? "",
      n = e.category ?? "全部",
      r = JSON.stringify({ page: t, pageSize: a, query: i, category: n }),
      s = v.get(r);
    if (s) return s;
    let o = new URLSearchParams({
        page: String(t),
        pageSize: String(a),
        groupPanels: "1",
        ...(i ? { q: i } : {}),
        ...("全部" !== n ? { category: n } : {}),
      }),
      l = fetch(`/api/style-library?${o}`, { cache: "no-store" })
        .then(async (e) => {
          if (!e.ok) throw Error(`Style library API returned ${e.status}`);
          let a = await e.json(),
            r = Array.isArray(a.items)
              ? a.items.filter((e) => !!e && "object" == typeof e && "string" == typeof e.id)
              : [],
            s = k().filter(
              (e) =>
                ("全部" === n || e.categories?.includes(n)) &&
                (!i ||
                  [e.name, e.prompt ?? "", ...(e.categories ?? [])].some((e) =>
                    e.toLocaleLowerCase().includes(i.toLocaleLowerCase()),
                  )),
            );
          return {
            styles: [...(1 === t ? s : []), ...r.map(b)],
            total: ("number" == typeof a.total ? a.total : r.length) + s.length,
          };
        })
        .finally(() => {
          v.delete(r);
        });
    return (v.set(r, l), l);
  }
  function b(e) {
    return {
      id: e.id,
      name: e.name,
      source: e.source,
      promptPreview: e.promptPreview,
      ...(e.promptFingerprint ? { promptFingerprint: e.promptFingerprint } : {}),
      ...(e.relatedStyleIds ? { relatedStyleIds: e.relatedStyleIds } : {}),
      thumbnailSrc: u(e.thumbnailPath),
      category: e.category,
      categories: e.categories,
      tags: e.tags,
      sampleCount: e.sampleCount,
      styleIndex: e.styleIndex,
      samples: (e.samplePreviews ?? []).map((e) => ({
        thumbnailSrc: u(e.thumbnailPath),
        position: e.position,
      })),
    };
  }
  async function j() {
    let e = [],
      t = 1,
      a = 1 / 0;
    for (; e.length < a; ) {
      let i = await fetch(`/api/style-library?page=${t}&pageSize=60`, { cache: "no-store" });
      if (!i.ok) throw Error(`Style library API returned ${i.status}`);
      let n = await i.json(),
        r = Array.isArray(n.items)
          ? n.items.filter((e) => !!e && "object" == typeof e && "string" == typeof e.id)
          : [];
      if (
        (e.push(...r.map(b)),
        (a = "number" == typeof n.total ? n.total : e.length),
        0 === r.length || e.length >= a)
      )
        break;
      t += 1;
    }
    return (function (e) {
      let t = [],
        a = new Map();
      for (let i of e) {
        if (!/^panel-/i.test(i.name) || !i.promptFingerprint) {
          t.push(i);
          continue;
        }
        let e = i.promptFingerprint,
          n = a.get(e);
        if (!n) {
          let n = { ...i, relatedStyleIds: [i.id] };
          (a.set(e, n), t.push(n));
          continue;
        }
        n.relatedStyleIds = [...(n.relatedStyleIds ?? []), i.id];
        let r = [...d(n), ...d(i)],
          s = new Set();
        ((n.samples = r.filter((e) => {
          let t = e.thumbnailSrc || e.thumbnailUrl || "";
          return !(!t || s.has(t)) && (s.add(t), !0);
        })),
          (n.sampleCount =
            (n.sampleCount ?? n.samples.length) + (i.sampleCount ?? i.samples?.length ?? 1)));
      }
      return t;
    })(e);
  }
  const { loadStyleDetails } = a('@huaban/style-catalog');
  function w(style) {
    return loadStyleDetails(style, { normalize: b, assetUrl: u, samplesFor: d });
  }
  function k() {
    try {
      return JSON.parse(window.localStorage.getItem("asui-workspace-v23-assets") ?? "[]").flatMap(
        (e, t) => {
          var a;
          let i, n;
          return "prompt" === e.type && "风格" === e.category && e.promptText?.trim()
            ? [
                {
                  id: e.id ?? `local-style-${t}`,
                  name: e.name?.trim() || `我的风格 ${t + 1}`,
                  source: "我的资产库",
                  prompt: e.promptText.trim(),
                  thumbnailSrc: e.previewUrl || "",
                  categories:
                    ((i = [
                      (a = {
                        name: e.name?.trim() || `我的风格 ${t + 1}`,
                        prompt: e.promptText.trim(),
                      }).name,
                      ...(a.tags ?? []),
                      a.prompt,
                    ].join(" ")),
                    (n = g.filter(({ pattern: e }) => e.test(i)).map(({ category: e }) => e)),
                    (a.requiresReference || /需要参考图|reference image/i.test(i)) &&
                      n.push("需要参考图"),
                    0 === n.length && n.push("其他"),
                    n.filter((e, t) => n.indexOf(e) === t)),
                },
              ]
            : [];
        },
      );
    } catch {
      return [];
    }
  }
  function I() {
    let e = k();
    try {
      let t = JSON.parse(window.sessionStorage.getItem(f) ?? "null");
      return Array.isArray(t) ? [...e, ...t] : e;
    } catch {
      return e;
    }
  }
  function N() {
    return (
      x ||
        (x = j()
          .then((e) => {
            try {
              window.sessionStorage.setItem(f, JSON.stringify(e));
            } catch {}
            return [...k(), ...e];
          })
          .catch(() => I())
          .finally(() => {
            x = null;
          })),
      x
    );
  }
  async function S() {
    let e = await fetch("/api/style-library/categories", { cache: "no-store" });
    if (!e.ok) throw Error("风格分类暂时不可用");
    let t = await e.json();
    return [
      ...new Set([
        ...(Array.isArray(t.items)
          ? t.items.flatMap((e) => ("string" == typeof e?.name && e.name ? [e.name] : []))
          : []),
        ...k().flatMap((e) => e.categories ?? []),
      ]),
    ];
  }
};
export default factory;
