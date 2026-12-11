// Webpack 57040 · SettingsPage
const factory = (e, s, n) => {
  (n.r(s), n.d(s, { SettingsPage: () => ej }));
  var t = n(95155),
    i = n(58546),
    a = n(32949),
    l = n(47169),
    o = n(29579),
    r = n(11975),
    c = n(31799),
    d = n(52579),
    p = n(82741),
    m = n(90630),
    h = n(54747),
    u = n(88332),
    x = n(58426),
    g = n(28777),
    j = n(54005),
    v = n(13125),
    w = n(57282),
    k = n(20750),
    b = n(79966),
    f = n(79548),
    y = n(88437),
    _ = n(85580),
    N = n(38693),
    C = n(39309),
    A = n(34193),
    z = n(57523),
    S = n(88910),
    I = n(67796),
    $ = n(25701),
    E = n(1902),
    U = n(98975),
    L = n(38812),
    R = n(48500),
    F = n(12115),
    M = n(89239),
    W = n(60529),
    O = n(16381),
    K = n(69581),
    B = n(33088),
    T = n(45782),
    G = n(73885),
    V = n(19782),
    D = n(17085),
    P = n(28221);
  async function Q() {
    let e = await fetch("/downloads/asui-local-super-resolution-macos-arm64.zip");
    if (!e.ok) throw Error("组件下载失败，请重试");
    let s = (function (e, s) {
        let n = new URL(s);
        if (!["http:", "https:"].includes(n.protocol) || n.origin !== s)
          throw Error("网站地址无效");
        let t = (0, P.AO)(e);
        return (
          (t["asui-local-super-resolution/canvas-origin.json"] = (0, P._u)(
            JSON.stringify({ origin: s }),
          )),
          (0, P.L)(
            Object.fromEntries(
              Object.entries(t).map(([e, s]) => [
                e,
                [s, { os: 3, attrs: (e.endsWith(".command") ? 33261 : 33188) << 16 }],
              ]),
            ),
            { level: 6 },
          )
        );
      })(new Uint8Array(await e.arrayBuffer()), window.location.origin),
      n = URL.createObjectURL(new Blob([new Uint8Array(s)], { type: "application/zip" })),
      t = document.createElement("a");
    ((t.href = n),
      (t.download = "Sub2API-本机超分组件.zip"),
      document.body.appendChild(t),
      t.click(),
      t.remove(),
      setTimeout(() => URL.revokeObjectURL(n), 6e4));
  }
  var Z = n(60295);
  function J() {
    let e = (0, D.M)(!0),
      [s, n] = (0, F.useState)(!1),
      [i, a] = (0, F.useState)(""),
      [l, o] = (0, F.useState)(null),
      r = e.statuses[Z.zQ],
      c = e.status?.models?.[Z.iV],
      d = e.statuses[`${Z.iV}-2k`],
      p = Number(r) + Number(d),
      u = e.status
        ? Math.min(
            100,
            Math.round((e.status.download.received / Math.max(1, e.status.download.total)) * 100),
          )
        : 0,
      x = e.loading || e.downloading,
      g = c ? Math.min(100, Math.round((c.received / Math.max(1, c.total)) * 100)) : 0;
    async function j() {
      if (!s) {
        n(!0);
        try {
          (await Q(),
            a(
              "组件已下载。解压后双击 Start Local Super Resolution.command，启动后点击“重新检测”。无需填写参数。",
            ));
        } catch (e) {
          a(e instanceof Error ? e.message : "组件下载失败");
        } finally {
          n(!1);
        }
      }
    }
    return (0, t.jsxs)("div", {
      className: "workspace-v23-settings__download-group workspace-v23-settings__sr-group",
      "aria-label": "超分模型",
      children: [
        (0, t.jsxs)("div", {
          children: [
            (0, t.jsxs)("div", {
              className: "workspace-v23-settings__download-heading-copy",
              children: [
                (0, t.jsx)("h3", { children: "超分模型" }),
                (0, t.jsx)("p", {
                  children: "提升图片和视频清晰度，选中画布素材后选择模型即可开始。",
                }),
              ],
            }),
            (0, t.jsx)("span", {
              children: e.status
                ? `本地运行 \xb7 ${p} / 2 已下载`
                : e.loading
                  ? "正在检测本机模型…"
                  : "本机组件未连接",
            }),
          ],
        }),
        (0, t.jsxs)("article", {
          children: [
            (0, t.jsx)("span", {
              className: "workspace-v23-settings__download-icon",
              children: (0, t.jsx)(h.n, { icon: m.ZAYI, size: 17 }),
            }),
            (0, t.jsxs)("div", {
              children: [
                (0, t.jsxs)("strong", {
                  children: ["Thera EDSR Air ", (0, t.jsx)("em", { children: "2\xd7" })],
                }),
                (0, t.jsxs)("span", {
                  children: [
                    "图片超分 \xb7 14.8 MB \xb7 ",
                    e.status ? (r ? "已下载" : "未下载") : "等待检测",
                  ],
                }),
              ],
            }),
            (0, t.jsxs)("span", {
              className: "workspace-v23-settings__download-actions",
              children: [
                (0, t.jsx)("button", {
                  type: "button",
                  disabled: x || !e.status || !!e.status.busy,
                  onClick: () => {
                    r ? o(Z.zQ) : e.download(Z.zQ).catch(() => void 0);
                  },
                  children:
                    e.downloadingModel === Z.zQ
                      ? (0, t.jsxs)(t.Fragment, {
                          children: [
                            (0, t.jsx)(h.n, { icon: m.Nzk2, size: 16, className: "animate-spin" }),
                            "下载中 ",
                            u,
                            "%",
                          ],
                        })
                      : r
                        ? "删除"
                        : (0, t.jsxs)(t.Fragment, {
                            children: [(0, t.jsx)(h.n, { icon: m.fQoL, size: 16 }), "下载"],
                          }),
                }),
                e.downloadingModel === Z.zQ &&
                  (0, t.jsx)("button", { type: "button", onClick: e.cancel, children: "取消下载" }),
              ],
            }),
          ],
        }),
        (0, t.jsxs)("article", {
          "aria-label": "本地视频超分模型",
          children: [
            (0, t.jsx)("span", {
              className: "workspace-v23-settings__download-icon",
              children: (0, t.jsx)(h.n, { icon: m.ZAYI, size: 17 }),
            }),
            (0, t.jsxs)("div", {
              children: [
                (0, t.jsxs)("strong", {
                  children: ["本地视频超分 ", (0, t.jsx)("em", { children: "1080p / 2K" })],
                }),
                (0, t.jsx)("span", {
                  children: e.status?.video?.available
                    ? "已就绪 \xb7 可在视频节点使用"
                    : e.status?.video?.reason || (d ? "正在检查视频运行时" : "需要下载本机模型"),
                }),
              ],
            }),
            (0, t.jsx)("span", {
              className: "workspace-v23-settings__download-actions",
              children: (0, t.jsx)("button", {
                type: "button",
                disabled: x || !e.status || !!e.status.busy,
                onClick: () => {
                  e.status?.video?.available ||
                    (d ? e.refresh() : e.download(Z.iV).catch(() => void 0));
                },
                children: e.status?.video?.available
                  ? "已就绪"
                  : e.downloadingModel === Z.iV
                    ? (0, t.jsxs)(t.Fragment, {
                        children: [
                          (0, t.jsx)(h.n, { icon: m.Nzk2, size: 16, className: "animate-spin" }),
                          "下载中 ",
                          g,
                          "%",
                        ],
                      })
                    : d
                      ? "重新检测"
                      : (0, t.jsxs)(t.Fragment, {
                          children: [(0, t.jsx)(h.n, { icon: m.fQoL, size: 16 }), "下载模型"],
                        }),
              }),
            }),
          ],
        }),
        (0, t.jsxs)("article", {
          children: [
            (0, t.jsx)("span", {
              className: "workspace-v23-settings__download-icon",
              children: (0, t.jsx)(h.n, { icon: m.ZAYI, size: 17 }),
            }),
            (0, t.jsxs)("div", {
              children: [
                (0, t.jsxs)("strong", {
                  children: ["SeedVR2 + Real-ESRGAN ", (0, t.jsx)("em", { children: "2K / 4K" })],
                }),
                (0, t.jsxs)("span", {
                  children: [
                    "照片高分辨率 \xb7 约 2.6 GB \xb7 ",
                    c ? (d ? "已下载" : c.error || "未下载") : "等待检测",
                  ],
                }),
              ],
            }),
            (0, t.jsxs)("span", {
              className: "workspace-v23-settings__download-actions",
              children: [
                (0, t.jsx)("button", {
                  type: "button",
                  disabled:
                    x || !e.status || !!e.status.busy || !!(c?.error && "downloading" !== c.state),
                  onClick: () => {
                    d ? o(Z.iV) : e.download(Z.iV).catch(() => void 0);
                  },
                  children:
                    e.downloadingModel === Z.iV
                      ? (0, t.jsxs)(t.Fragment, {
                          children: [
                            (0, t.jsx)(h.n, { icon: m.Nzk2, size: 16, className: "animate-spin" }),
                            "下载中 ",
                            g,
                            "%",
                          ],
                        })
                      : d
                        ? "删除"
                        : (0, t.jsxs)(t.Fragment, {
                            children: [(0, t.jsx)(h.n, { icon: m.fQoL, size: 16 }), "下载"],
                          }),
                }),
                e.downloadingModel === Z.iV &&
                  (0, t.jsx)("button", { type: "button", onClick: e.cancel, children: "取消下载" }),
              ],
            }),
          ],
        }),
        l &&
          (0, t.jsxs)("div", {
            className: "workspace-v23-settings__sr-help",
            role: "alert",
            children: [
              (0, t.jsxs)("p", {
                children: [
                  "删除 ",
                  l === Z.iV ? "SeedVR2 + Real-ESRGAN" : "Thera",
                  " 模型？画布中的图片会保留，下次使用需要重新下载。",
                ],
              }),
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsx)("button", {
                    type: "button",
                    onClick: () => o(null),
                    children: "取消",
                  }),
                  (0, t.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      (o(null), e.remove(l));
                    },
                    children: "确认删除",
                  }),
                ],
              }),
            ],
          }),
        !e.status &&
          !e.loading &&
          (0, t.jsxs)("div", {
            className: "workspace-v23-settings__sr-help",
            children: [
              (0, t.jsx)("p", {
                children:
                  "首次使用需启动本机组件。目前支持 Apple Silicon Mac，模型在你的电脑上运行。",
              }),
              (0, t.jsxs)("div", {
                children: [
                  (0, t.jsxs)("button", {
                    type: "button",
                    disabled: s,
                    onClick: () => void j(),
                    children: [
                      (0, t.jsx)(h.n, { icon: m.fQoL, size: 16 }),
                      s ? "正在准备…" : "下载本机组件",
                    ],
                  }),
                  (0, t.jsx)("button", {
                    type: "button",
                    disabled: x,
                    onClick: () => void e.refresh(),
                    children: "重新检测",
                  }),
                ],
              }),
            ],
          }),
        e.error &&
          (0, t.jsx)("p", {
            className: "workspace-v23-settings__warning",
            role: "alert",
            children: e.error,
          }),
        i &&
          (0, t.jsx)("p", {
            className: "workspace-v23-settings__warning",
            role: "status",
            children: i,
          }),
        (0, t.jsx)("p", {
          className: "workspace-v23-settings__warning",
          children:
            "本地视频超分支持 1080p 与 2K 极速放大，最长 30 秒、文件不超过 150 MB、输入长边不超过 1920px。",
        }),
      ],
    });
  }
  let Y = ["workspace", "channels", "general", "downloads"],
    q = "asui-workspace-v23-settings-channels",
    H = "asui-workspace-v23-settings-general",
    X = [
      {
        name: "OpenRouter",
        detail: "多模型聚合 \xb7 Chat Completions",
        logo: "/provider-logos/openrouter-color.svg",
        keyUrl: "https://openrouter.ai/keys",
        draft: { protocol: "completions", endpoint: "https://openrouter.ai/api/v1" },
      },
      {
        name: "Mayou（魔芋）",
        detail: "多模型中转 \xb7 Chat Completions",
        keyUrl: "https://mayou.vip/api/console/keys",
        draft: { protocol: "completions", endpoint: "https://www.moyu.cn/v1" },
      },
      {
        name: "灵泉 AI（lk888）",
        detail: "多模型平台 \xb7 OpenAI 兼容协议",
        keyUrl: "https://may.lk888.ai/api",
        draft: { protocol: "completions", endpoint: "https://api.lk888.ai/v1" },
      },
      {
        name: "Vercel AI Gateway",
        detail: "多模型聚合 \xb7 Chat Completions",
        logo: "/provider-logos/vercel.svg",
        keyUrl: "https://vercel.com/ai-gateway/models",
        draft: {
          protocol: "completions",
          endpoint: "https://ai-gateway.vercel.sh/v1",
          models: [
            { id: "openai/gpt-5.5", name: "openai/gpt-5.5", capabilities: ["Agent", "文本"] },
          ],
        },
      },
      {
        name: "智谱 AI",
        detail: "GLM \xb7 Chat Completions",
        logo: "/provider-logos/zhipu-color.svg",
        keyUrl: "https://open.bigmodel.cn/usercenter/apikeys",
        draft: { protocol: "completions", endpoint: "https://open.bigmodel.cn/api/paas/v4" },
      },
      {
        name: "Kimi",
        detail: "Moonshot AI \xb7 Chat Completions",
        logo: "/provider-logos/kimi-color.svg",
        keyUrl: "https://platform.kimi.com/console/api-keys",
        draft: { protocol: "completions", endpoint: "https://api.moonshot.cn/v1" },
      },
      {
        name: "DeepSeek",
        detail: "OpenAI 兼容 \xb7 Chat Completions",
        logo: "/provider-logos/deepseek-color.svg",
        keyUrl: "https://platform.deepseek.com/api_keys",
        draft: { protocol: "completions", endpoint: "https://api.deepseek.com" },
      },
      {
        name: "OpenAI",
        detail: "官方接口 \xb7 Responses",
        logo: "/provider-logos/openai.svg",
        keyUrl: "https://platform.openai.com/api-keys",
        draft: { protocol: "openai", endpoint: "https://api.openai.com/v1" },
      },
      {
        name: "Anthropic",
        detail: "Claude \xb7 Messages API",
        keyUrl: "https://console.anthropic.com/settings/keys",
        draft: { protocol: "anthropic", endpoint: "https://api.anthropic.com/v1" },
      },
      {
        name: "Google Gemini",
        detail: "Gemini \xb7 generateContent",
        keyUrl: "https://aistudio.google.com/apikey",
        draft: { protocol: "gemini", endpoint: "https://generativelanguage.googleapis.com/v1beta" },
      },
      {
        name: "硅基流动",
        detail: "OpenAI 兼容 \xb7 Chat Completions",
        logo: "/provider-logos/siliconcloud-color.svg",
        keyUrl: "https://cloud.siliconflow.cn/account/ak",
        draft: { protocol: "completions", endpoint: "https://api.siliconflow.cn/v1" },
      },
      {
        name: "阿里云百炼",
        detail: "中国大陆 \xb7 Chat Completions",
        logo: "/provider-logos/bailian-color.svg",
        keyUrl: "https://bailian.console.aliyun.com/cn-beijing/?tab=model#/api-key",
        draft: {
          protocol: "completions",
          endpoint: "https://dashscope.aliyuncs.com/compatible-mode/v1",
        },
      },
      {
        name: "火山方舟",
        detail: "北京地域 \xb7 Chat Completions",
        logo: "/provider-logos/volcengine-color.svg",
        keyUrl: "https://console.volcengine.com/ark/region:ark+cn-beijing/apikey",
        draft: {
          protocol: "completions",
          endpoint: "https://ark.cn-beijing.volces.com/api/v3",
          proxy: !0,
        },
      },
      {
        name: "APIMart",
        detail: "多模型聚合 \xb7 图像与视频",
        keyUrl: "https://apimart.ai/keys",
        draft: { protocol: "completions", endpoint: "https://api.apimart.ai/v1" },
      },
      {
        name: "CCC API",
        detail: "多模型聚合 \xb7 Chat Completions",
        keyUrl: "https://cccapi.cn",
        draft: { protocol: "completions", endpoint: "https://cccapi.cn/v1" },
      },
      {
        name: "ZZSwitch",
        detail: "New API \xb7 Chat Completions",
        keyUrl: "https://api.zzswitch.com/console/token",
        draft: { protocol: "newapi", endpoint: "https://api.zzswitch.com/v1" },
      },
      {
        name: "Codex789",
        detail: "OpenAI 兼容 \xb7 多模型中转",
        keyUrl: "https://www.codex789.com/register",
        draft: { protocol: "completions", endpoint: "https://www.codex789.com/v1" },
      },
      { name: "自定义渠道", detail: "手动填写协议、接口地址和模型", draft: {} },
    ],
    ee = new Set(["ZZSwitch", "Codex789"]),
    es = [
      { value: "openai", label: "OpenAI Responses" },
      { value: "completions", label: "OpenAI Chat Completions" },
      { value: "responses", label: "Responses" },
      { value: "newapi", label: "NewAPI" },
      { value: "apimart", label: "Apimart" },
      { value: "anthropic", label: "Anthropic" },
      { value: "gemini", label: "Gemini" },
    ],
    en = ["Agent", "文本", "生图", "视频", "音频"],
    et = ["全部", "文本", "图像", "视频", "音频"];
  function ei(e) {
    try {
      let s = new URL(e).hostname;
      return "openrouter.ai" === s || s.endsWith(".openrouter.ai");
    } catch {
      return !1;
    }
  }
  function ea(e, s, n = "") {
    if ("全部" === s) return !0;
    let t = (0, B.kF)({ name: e.name, endpoint: n, capabilities: e.capabilities }),
      i = t.includes("生图");
    return "图像" === s || "生图" === s
      ? i
      : "Agent" === s
        ? !i && (t.includes("Agent") || t.includes("文本"))
        : "文本" === s
          ? t.includes("文本") && !i
          : t.includes(s);
  }
  function el(e) {
    return [...e].sort((e, s) => {
      let n = e.id.replace(/^~+/, "").split("/")[0].toLowerCase(),
        t = s.id.replace(/^~+/, "").split("/")[0].toLowerCase();
      return n.localeCompare(t) || e.name.localeCompare(s.name);
    });
  }
  function eo({ name: e, compact: s = !1 }) {
    let n = X.find((s) => s.name === e),
      [i, a] = (0, F.useState)(!1);
    return (0, t.jsx)("span", {
      className: "workspace-v23-settings__provider-icon",
      "data-provider": e,
      "aria-hidden": "true",
      children:
        n?.logo && !i
          ? (0, t.jsx)("img", { src: n.logo, alt: "", width: 20, height: 20, onError: () => a(!0) })
          : (0, t.jsx)(h.n, { icon: m.E23v, size: s ? 16 : 20, strokeWidth: 1.6 }),
    });
  }
  function er({ name: e, id: s = "" }) {
    let n = `${s} ${e}`.toLowerCase(),
      i = "generic",
      a = null;
    n.includes("openai")
      ? ((i = "openai"), (a = u.A))
      : n.includes("openrouter")
        ? ((i = "openrouter"), (a = x.A.Color))
        : n.includes("deepseek")
          ? ((i = "deepseek"), (a = g.A.Color))
          : n.includes("anthropic") || n.includes("claude")
            ? ((i = "claude"), (a = j.A.Color))
            : n.includes("amazon") || n.includes("nova")
              ? ((i = "nova"), (a = v.A.Color))
              : n.includes("microsoft") || n.includes("azure") || /(^|[\/-])phi[-\d]/.test(n)
                ? ((i = "azure"), (a = w.A.Color))
                : n.includes("meta") || n.includes("llama")
                  ? ((i = "meta"), (a = k.A.Color))
                  : n.includes("gemma")
                    ? ((i = "gemma"), (a = b.A.Color))
                    : (n.includes("google") || n.includes("gemini")) && !n.includes("lyria")
                      ? ((i = "gemini"), (a = f.A.Color))
                      : n.includes("mistral")
                        ? ((i = "mistral"), (a = y.A.Color))
                        : n.includes("qwen")
                          ? ((i = "qwen"), (a = _.A.Color))
                          : n.includes("kimi") || n.includes("moonshot")
                            ? ((i = "kimi"), (a = N.A.Color))
                            : n.includes("grok") || n.includes("x-ai")
                              ? ((i = "grok"), (a = C.A))
                              : n.includes("perplexity")
                                ? ((i = "perplexity"), (a = A.A.Color))
                                : n.includes("cohere")
                                  ? ((i = "cohere"), (a = z.A.Color))
                                  : n.includes("minimax")
                                    ? ((i = "minimax"), (a = S.A.Color))
                                    : n.includes("nvidia") || n.includes("nemotron")
                                      ? ((i = "nvidia"), (a = I.A.Color))
                                      : n.includes("z-ai") ||
                                          n.includes("glm") ||
                                          n.includes("chatglm")
                                        ? ((i = "chatglm"), (a = $.A.Color))
                                        : n.includes("baidu") ||
                                            n.includes("wenxin") ||
                                            n.includes("ernie")
                                          ? ((i = "wenxin"), (a = E.A.Color))
                                          : n.includes("tencent") || n.includes("hunyuan")
                                            ? ((i = "hunyuan"), (a = U.A.Color))
                                            : n.includes("thinkingmachines") ||
                                                n.includes("inkling") ||
                                                n.includes("kling")
                                              ? ((i = "kling"), (a = L.A.Color))
                                              : n.includes("stepfun") &&
                                                ((i = "stepfun"), (a = R.A));
    let l = a;
    return (0, t.jsx)("span", {
      className: "workspace-v23-settings__model-icon",
      "data-brand": i,
      "aria-hidden": "true",
      children: l
        ? (0, t.jsx)(l, { "aria-hidden": "true", size: 14 })
        : (0, t.jsx)(h.n, { icon: m.GQJI, size: 14, strokeWidth: 1.5 }),
    });
  }
  let ec = [
      ...T.YA.map((e) => ({ ...e, group: "抠图模型", kind: "runtime" })),
      ...T.TU.map((e) => ({ ...e, group: "元素标记模型", kind: "runtime" })),
      {
        id: "birefnet-hr-ui",
        group: "UI 切图模型",
        name: "BiRefNet HR \xb7 UI 透明提取",
        badge: "已接入",
        description: "当前原生切图使用的透明提取模型，负责从 UI 选区中生成透明前景。",
        size: "首次运行时下载",
        kind: "runtime",
      },
      {
        id: "layerd-birefnet",
        group: "UI 切图模型",
        name: "LayerD BiRefNet \xb7 UI 素材提取",
        badge: "已接入",
        description: "增强 UI 选区透明素材提取，并可修复移除素材后的背景。",
        size: "首次运行时下载",
        kind: "runtime",
      },
      {
        id: "layerd-background",
        group: "UI 切图模型",
        name: "LayerD \xb7 背景修复",
        badge: "增强功能",
        description: "移除 UI 元素后修复留下的背景区域；仅在选择 LayerD 背景修复时运行。",
        size: "首次使用时下载",
        kind: "runtime",
      },
    ],
    ed = [
      { name: "抠图模型", description: "用于人物和普通物体的主体分离。" },
      {
        name: "元素标记模型",
        description: "用于识别 UI、海报和设计稿中的文字、图片、按钮、图标等元素。",
      },
      { name: "UI 切图模型", description: "无限画布使用的 UI 透明提取和背景修复能力。" },
    ];
  function ep(e, s) {
    try {
      return JSON.parse(window.localStorage.getItem(e) ?? "null") ?? s;
    } catch {
      return s;
    }
  }
  function em(e, s) {
    try {
      return (window.localStorage.setItem(e, JSON.stringify(s)), !0);
    } catch {
      return !1;
    }
  }
  function eh() {
    return { name: "", protocol: "openai", endpoint: "", apiKey: "", proxy: !1, models: [] };
  }
  function eu({
    draft: e,
    title: s,
    initialScreen: n,
    closing: i = !1,
    saveError: r,
    onChange: c,
    onCancel: u,
    onSave: x,
  }) {
    let [g, j] = (0, F.useState)(n),
      [v, w] = (0, F.useState)(!1),
      [k, b] = (0, F.useState)(""),
      [f, y] = (0, F.useState)("全部"),
      [_, N] = (0, F.useState)(""),
      [C, A] = (0, F.useState)([]),
      [z, S] = (0, F.useState)("existing"),
      [I, $] = (0, F.useState)(() => new Set(e.models.map((e) => e.name))),
      [E, U] = (0, F.useState)(!1),
      [L, R] = (0, F.useState)(""),
      O = (0, F.useRef)(null),
      K = (0, F.useRef)(null),
      T = (0, F.useRef)(null),
      G = (0, F.useRef)(0),
      V = (0, F.useRef)(e),
      D = (0, F.useRef)(c),
      P = (s) => c({ ...e, ...s }),
      Q = X.find((s) => s.name === e.name)?.keyUrl,
      Z = (0, F.useMemo)(() => {
        let s = new Map();
        return (
          [...C, ...e.models].forEach((e) => {
            s.set(e.name, e);
          }),
          el([...s.values()])
        );
      }, [e.models, C]),
      J = Z.filter((e) => !I.has(e.name)),
      Y = Z.filter((e) => I.has(e.name)),
      q = ("new" === z ? J : Y).filter(
        (s) => s.name.toLowerCase().includes(k.toLowerCase()) && ea(s, f, e.endpoint),
      ),
      H = el(e.models).filter(
        (s) => s.name.toLowerCase().includes(k.toLowerCase()) && ea(s, f, e.endpoint),
      ),
      ec = q.filter((s) => e.models.some((e) => e.name === s.name)).length,
      ed = () => {
        let s = _.trim();
        if (!s) return;
        let n = Z.find((e) => e.name === s);
        e.models.some((e) => e.name === s) ||
          (P({
            models: [
              ...e.models,
              n ?? {
                id: `manual-${Date.now()}`,
                name: s,
                capabilities: (0, B.kF)({ name: s, endpoint: e.endpoint }),
              },
            ],
          }),
          $((e) => new Set(e).add(s)),
          S("existing"),
          N(""));
      },
      ep = (0, F.useCallback)(async () => {
        let s = e.endpoint.trim(),
          n = e.apiKey.trim();
        if (!s || !n) {
          (A([]), R("请先填写接口地址和 API Key"));
          return;
        }
        let t = G.current + 1;
        ((G.current = t), U(!0), R("自动拉取模型中..."));
        try {
          let i,
            a = s.replace(/\/$/, "");
          if (
            ei(a) &&
            !(
              await fetch(
                e.proxy ? "/api/models" : `${a}/auth/key`,
                e.proxy
                  ? {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        endpoint: a,
                        apiKey: n,
                        protocol: e.protocol,
                        validateKey: !0,
                      }),
                    }
                  : { headers: { Authorization: `Bearer ${n}` }, cache: "no-store" },
              )
            ).ok
          )
            throw (A([]), Error("INVALID_API_KEY"));
          let l = e.proxy
              ? ["/api/models"]
              : "gemini" === e.protocol
                ? [`${a}/models?key=${encodeURIComponent(n)}`, `${a}/models`]
                : [
                    `${a}/models`,
                    ...(ei(a) ? [`${a}/models?output_modalities=image`, `${a}/images/models`] : []),
                  ],
            o = [];
          for (let s of l) {
            let t =
                "gemini" === e.protocol
                  ? {}
                  : "anthropic" === e.protocol
                    ? { "x-api-key": n, "anthropic-version": "2023-06-01" }
                    : { Authorization: `Bearer ${n}` },
              l = e.proxy
                ? {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ endpoint: a, apiKey: n, protocol: e.protocol }),
                  }
                : { headers: t },
              r = await fetch(s, l);
            ((i = r), r.ok && o.push(await r.json()));
          }
          if (!o.length) throw Error(`Unable to fetch models (${i?.status ?? "unknown"})`);
          let r = o
            .flatMap((e) => (Array.isArray(e) ? e : [...(e.data ?? []), ...(e.models ?? [])]))
            .map((e) => {
              let s = e.id ?? e.name ?? e.displayName;
              return s
                ? {
                    id: s,
                    name: s,
                    capabilities: (0, B.kF)({
                      name: s,
                      endpoint: a,
                      capabilities: e.capabilities,
                      architecture: e.architecture,
                      supportedGenerationMethods: e.supportedGenerationMethods,
                    }),
                  }
                : null;
            })
            .filter((e) => !!e);
          if (G.current !== t) return;
          let c = Array.from(new Map(r.map((e) => [e.name, e])).values());
          (A(c),
            $((e) => {
              let s = new Set(e);
              return (c.forEach((e) => s.add(e.name)), s);
            }));
          let d = V.current,
            p = (0, B.oD)(d.models, c);
          (p !== d.models && D.current({ ...d, models: p }),
            R(c.length ? `已自动拉取 ${c.length} 个模型` : "上游暂未返回模型"));
        } catch (n) {
          var i;
          G.current === t &&
            R(
              n instanceof Error && "INVALID_API_KEY" === n.message
                ? "API Key 无效，未拉取模型"
                : ((i = e.proxy),
                  (function (e) {
                    try {
                      let s = new URL(e).hostname;
                      return "ark.cn-beijing.volces.com" === s || s.endsWith(".volces.com");
                    } catch {
                      return !1;
                    }
                  })(s) && !i
                    ? "火山方舟不支持浏览器直连，请开启服务器代理"
                    : "拉取失败，请检查接口地址和 API Key"),
            );
        } finally {
          G.current === t && U(!1);
        }
      }, [e.apiKey, e.endpoint, e.protocol, e.proxy]),
      em = async (s) => {
        let n = `// ${e.name} / ${s.name}
model: ${s.name}`;
        try {
          (await navigator.clipboard.writeText(n), R(`已复制 ${s.name} 调用脚本`));
        } catch {
          R("复制失败，请检查浏览器剪贴板权限");
        }
      };
    ((0, F.useEffect)(() => {
      V.current = e;
    }, [e]),
      (0, F.useEffect)(() => {
        D.current = c;
      }, [c]),
      (0, F.useEffect)(() => {
        if (!e.endpoint.trim() || !e.apiKey.trim()) {
          let e = window.setTimeout(() => {
            ((G.current += 1), A([]), R(""), U(!1));
          }, 0);
          return () => window.clearTimeout(e);
        }
        let s = window.setTimeout(() => {
          ep();
        }, 500);
        return () => window.clearTimeout(s);
      }, [e.apiKey, e.endpoint, e.protocol, ep]));
    let ex = E ? "自动拉取模型中..." : L,
      eg = (e) => {
        (c({ ...eh(), ...e.draft, name: "自定义渠道" === e.name ? "" : e.name }),
          A([]),
          $(new Set()),
          b(""),
          y("全部"),
          S("existing"),
          R(""),
          j("config"));
      };
    (0, F.useEffect)(() => {
      let e = window.requestAnimationFrame(() => {
        "platform" === g
          ? O.current?.focus()
          : "models" === g
            ? T.current?.focus()
            : K.current?.focus();
      });
      return () => window.cancelAnimationFrame(e);
    }, [g]);
    let ej =
      "platform" === g
        ? (0, t.jsxs)(t.Fragment, {
            children: [
              (0, t.jsxs)("header", {
                className: "workspace-v23-settings__platform-drawer-header",
                children: [
                  (0, t.jsx)(d.H, {
                    ref: O,
                    "aria-label": "关闭",
                    children: (0, t.jsx)(h.n, { icon: m.bJi8, size: 16, strokeWidth: 1.5 }),
                  }),
                  (0, t.jsx)("h2", { id: "settings-platform-title", children: "添加渠道" }),
                ],
              }),
              (0, t.jsxs)("div", {
                className: "workspace-v23-settings__platform-drawer-content",
                children: [
                  (0, t.jsx)("p", { children: "选择平台后将自动填入推荐配置" }),
                  (0, t.jsx)("div", {
                    className: "workspace-v23-settings__platform-grid",
                    children: X.filter((e) => "自定义渠道" !== e.name && !ee.has(e.name)).map((e) =>
                      (0, t.jsxs)(
                        "button",
                        {
                          type: "button",
                          onClick: () => eg(e),
                          children: [
                            (0, t.jsx)(eo, { name: e.name }),
                            (0, t.jsxs)("span", {
                              children: [
                                (0, t.jsx)("strong", { children: e.name }),
                                (0, t.jsx)("small", { children: e.detail }),
                              ],
                            }),
                          ],
                        },
                        e.name,
                      ),
                    ),
                  }),
                  (0, t.jsxs)("button", {
                    type: "button",
                    className: "workspace-v23-settings__custom-platform",
                    onClick: () => eg(X.find((e) => "自定义渠道" === e.name)),
                    children: [
                      (0, t.jsx)(eo, { name: "自定义渠道", compact: !0 }),
                      (0, t.jsxs)("span", {
                        children: [
                          (0, t.jsx)("strong", { children: "自定义渠道" }),
                          (0, t.jsx)("small", { children: "手动填写协议、接口地址和模型" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          })
        : "models" === g
          ? (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsxs)("header", {
                  className: "workspace-v23-settings__config-drawer-header",
                  children: [
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("button", {
                          type: "button",
                          "aria-label": "返回渠道配置",
                          onClick: () => j("config"),
                          children: (0, t.jsx)(h.n, { icon: m.pQEb, size: 16, strokeWidth: 1.6 }),
                        }),
                        (0, t.jsx)("h2", {
                          id: "settings-model-picker-title",
                          children: "选择渠道模型",
                        }),
                        (0, t.jsxs)("em", {
                          children: ["已选择 ", e.models.length, "/", Z.length],
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)("button", {
                          type: "button",
                          onClick: () => j("config"),
                          children: "取消",
                        }),
                        (0, t.jsxs)(M.$, {
                          type: "button",
                          onClick: () => j("config"),
                          children: [
                            (0, t.jsx)(h.n, { icon: m.zQdu, size: 14, strokeWidth: 1.8 }),
                            "确定",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "workspace-v23-settings__model-drawer-content",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "workspace-v23-settings__model-drawer-tools",
                      children: [
                        (0, t.jsxs)("label", {
                          children: [
                            (0, t.jsx)(h.n, { icon: m.Bbl1, size: 15, strokeWidth: 1.6 }),
                            (0, t.jsx)(W.p, {
                              value: k,
                              placeholder: "搜索模型...",
                              onChange: (e) => b(e.target.value),
                            }),
                          ],
                        }),
                        (0, t.jsx)(W.p, {
                          ref: T,
                          value: _,
                          "aria-label": "手动输入模型名称",
                          placeholder: "输入模型名称",
                          onChange: (e) => N(e.target.value),
                          onKeyDown: (e) => {
                            "Enter" === e.key && ed();
                          },
                        }),
                        (0, t.jsxs)(M.$, {
                          type: "button",
                          variant: "outline",
                          onClick: ed,
                          children: [(0, t.jsx)(h.n, { icon: m._L6I, size: 14 }), "增加"],
                        }),
                        (0, t.jsxs)(M.$, {
                          type: "button",
                          variant: "outline",
                          disabled: E,
                          onClick: () => void ep(),
                          children: [
                            (0, t.jsx)(h.n, { icon: m.GdFb, size: 14 }),
                            E ? "拉取中" : "拉取列表",
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className: "workspace-v23-settings__model-drawer-filters",
                      children: et.map((e) =>
                        (0, t.jsx)(
                          "button",
                          {
                            type: "button",
                            className: f === e ? "is-active" : "",
                            onClick: () => y(e),
                            children: e,
                          },
                          e,
                        ),
                      ),
                    }),
                    (0, t.jsxs)("p", {
                      className: "workspace-v23-settings__model-drawer-hint",
                      children: [
                        "上游无接口可手动新增模型",
                        (0, t.jsx)("span", { children: ex || "请先填写接口地址和 API Key" }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "workspace-v23-settings__model-drawer-tabs",
                      children: [
                        (0, t.jsxs)("button", {
                          type: "button",
                          className: "new" === z ? "is-active" : "",
                          onClick: () => S("new"),
                          children: ["新获取的模型(", J.length, ")"],
                        }),
                        (0, t.jsxs)("button", {
                          type: "button",
                          className: "existing" === z ? "is-active" : "",
                          onClick: () => S("existing"),
                          children: ["已有的模型(", Y.length, ")"],
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "workspace-v23-settings__model-drawer-selection",
                      children: [
                        (0, t.jsxs)("span", { children: ["当前列表已选择 ", ec, "/", q.length] }),
                        (0, t.jsx)("button", {
                          type: "button",
                          onClick: () => {
                            let s = new Set(e.models.map((e) => e.name));
                            P({ models: [...e.models, ...q.filter((e) => !s.has(e.name))] });
                          },
                          children: "全选当前列表",
                        }),
                        (0, t.jsx)("button", {
                          type: "button",
                          onClick: () => {
                            let s = new Set(q.map((e) => e.name));
                            P({ models: e.models.filter((e) => !s.has(e.name)) });
                          },
                          children: "取消当前列表",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "workspace-v23-settings__model-drawer-list",
                      children: [
                        q.map((s) => {
                          let n = e.models.some((e) => e.name === s.name);
                          return (0, t.jsxs)(
                            "button",
                            {
                              type: "button",
                              className: n ? "is-selected" : "",
                              "aria-pressed": n,
                              onClick: () => {
                                P({
                                  models: e.models.some((e) => e.name === s.name)
                                    ? e.models.filter((e) => e.name !== s.name)
                                    : [...e.models, s],
                                });
                              },
                              children: [
                                (0, t.jsx)("span", {
                                  className: "workspace-v23-settings__model-check",
                                  "aria-hidden": "true",
                                  children: n
                                    ? (0, t.jsx)(h.n, { icon: m.zQdu, size: 12, strokeWidth: 2.2 })
                                    : null,
                                }),
                                (0, t.jsx)(er, { name: s.name, id: s.id }),
                                (0, t.jsx)("strong", { title: s.name, children: s.name }),
                              ],
                            },
                            s.id,
                          );
                        }),
                        0 === q.length
                          ? (0, t.jsx)("p", { children: "暂无模型，可手动添加或拉取" })
                          : null,
                      ],
                    }),
                  ],
                }),
              ],
            })
          : (0, t.jsxs)("form", {
              style: { display: "contents" },
              onSubmit: (s) => {
                (s.preventDefault(), e.name.trim() && e.endpoint.trim() && x());
              },
              children: [
                (0, t.jsxs)("header", {
                  className: "workspace-v23-settings__config-drawer-header",
                  children: [
                    (0, t.jsxs)("div", {
                      children: [
                        "platform" === n
                          ? (0, t.jsx)("button", {
                              type: "button",
                              "aria-label": "返回平台选择",
                              onClick: () => j("platform"),
                              children: (0, t.jsx)(h.n, {
                                icon: m.pQEb,
                                size: 16,
                                strokeWidth: 1.6,
                              }),
                            })
                          : null,
                        (0, t.jsx)("h2", { id: "settings-channel-title", children: s }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      children: [
                        (0, t.jsx)(d.H, { children: "取消" }),
                        (0, t.jsx)(M.$, {
                          type: "submit",
                          disabled: !e.name.trim() || !e.endpoint.trim(),
                          children: "保存",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "workspace-v23-settings__config-drawer-content",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "workspace-v23-settings__config-grid",
                      children: [
                        (0, t.jsxs)("label", {
                          children: [
                            "渠道名称",
                            (0, t.jsx)(W.p, {
                              ref: K,
                              value: e.name,
                              placeholder: "例如：OpenRouter",
                              onChange: (e) => P({ name: e.target.value }),
                            }),
                          ],
                        }),
                        (0, t.jsxs)("label", {
                          children: [
                            (0, t.jsxs)("span", {
                              children: [
                                (0, t.jsx)(h.n, { icon: m.E23v, size: 13, strokeWidth: 1.6 }),
                                "协议",
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              className: "workspace-v23-settings__protocol-select",
                              onBlur: (e) => {
                                e.currentTarget.contains(e.relatedTarget) || w(!1);
                              },
                              children: [
                                (0, t.jsxs)("button", {
                                  type: "button",
                                  "aria-haspopup": "listbox",
                                  "aria-expanded": v,
                                  onClick: () => w((e) => !e),
                                  children: [
                                    (0, t.jsx)("span", { children: e.protocol }),
                                    (0, t.jsx)(h.n, { icon: m.eWiX, size: 14, strokeWidth: 1.7 }),
                                  ],
                                }),
                                v
                                  ? (0, t.jsx)("div", {
                                      className: "workspace-v23-settings__protocol-menu",
                                      role: "listbox",
                                      "aria-label": "协议",
                                      children: es.map((s) =>
                                        (0, t.jsx)(
                                          "button",
                                          {
                                            type: "button",
                                            role: "option",
                                            "aria-selected": e.protocol === s.value,
                                            className: e.protocol === s.value ? "is-selected" : "",
                                            onClick: () => {
                                              (P({ protocol: s.value }), w(!1));
                                            },
                                            children: s.label,
                                          },
                                          s.value,
                                        ),
                                      ),
                                    })
                                  : null,
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsxs)("label", {
                      className: "workspace-v23-settings__config-field",
                      children: [
                        (0, t.jsxs)("span", {
                          children: [
                            (0, t.jsx)(h.n, { icon: m.Z9UF, size: 13, strokeWidth: 1.6 }),
                            "接口地址",
                          ],
                        }),
                        (0, t.jsx)(W.p, {
                          value: e.endpoint,
                          placeholder: "https://api.example.com/v1",
                          onChange: (e) => P({ endpoint: e.target.value }),
                        }),
                      ],
                    }),
                    (0, t.jsxs)("label", {
                      className: "workspace-v23-settings__config-field",
                      children: [
                        (0, t.jsxs)("span", {
                          className: "workspace-v23-settings__config-label",
                          children: [
                            (0, t.jsxs)("span", {
                              children: [
                                (0, t.jsx)(h.n, { icon: m.s8iW, size: 13, strokeWidth: 1.6 }),
                                "API Key",
                              ],
                            }),
                            Q
                              ? (0, t.jsxs)("a", {
                                  href: Q,
                                  target: "_blank",
                                  rel: "noreferrer",
                                  children: [
                                    "获取 Key",
                                    (0, t.jsx)(h.n, { icon: m.pTTX, size: 11, strokeWidth: 1.7 }),
                                  ],
                                })
                              : null,
                          ],
                        }),
                        (0, t.jsx)(W.p, {
                          type: "password",
                          autoComplete: "off",
                          "data-1p-ignore": !0,
                          "data-lpignore": "true",
                          value: e.apiKey,
                          placeholder: "sk-...",
                          onChange: (e) => P({ apiKey: e.target.value }),
                        }),
                      ],
                    }),
                    (0, t.jsxs)("section", {
                      className: "workspace-v23-settings__config-proxy",
                      children: [
                        (0, t.jsxs)("div", {
                          children: [
                            (0, t.jsx)("strong", { children: "服务器代理" }),
                            (0, t.jsx)("span", {
                              children: "仅拉取模型列表时使用；开启后 API Key 会临时经过服务器。",
                            }),
                          ],
                        }),
                        (0, t.jsx)("button", {
                          type: "button",
                          role: "switch",
                          "aria-label": "服务器代理",
                          "aria-checked": e.proxy,
                          className: e.proxy ? "is-on" : "",
                          onClick: () => P({ proxy: !e.proxy }),
                          children: (0, t.jsx)("i", {}),
                        }),
                      ],
                    }),
                    (0, t.jsxs)("section", {
                      className: "workspace-v23-settings__channel-models-panel",
                      children: [
                        (0, t.jsxs)("header", {
                          children: [
                            (0, t.jsxs)("div", {
                              children: [
                                (0, t.jsxs)("span", {
                                  children: ["已选 ", e.models.length, " 个模型配置"],
                                }),
                                ex
                                  ? (0, t.jsxs)("em", {
                                      className: E ? "is-loading" : "",
                                      "aria-live": "polite",
                                      children: [
                                        E
                                          ? (0, t.jsx)(h.n, {
                                              icon: m.GdFb,
                                              size: 12,
                                              strokeWidth: 1.7,
                                            })
                                          : null,
                                        ex,
                                      ],
                                    })
                                  : null,
                              ],
                            }),
                            (0, t.jsxs)(M.$, {
                              type: "button",
                              variant: "outline",
                              onClick: () => {
                                ($((e) => {
                                  let s = new Set(e);
                                  return (Z.forEach((e) => s.add(e.name)), s);
                                }),
                                  S("existing"),
                                  j("models"));
                              },
                              children: [(0, t.jsx)(h.n, { icon: m.Z9UF, size: 14 }), "选择模型"],
                            }),
                          ],
                        }),
                        C.length > 0 || e.models.length > 0
                          ? (0, t.jsxs)("div", {
                              className: "workspace-v23-settings__channel-models-tools",
                              children: [
                                (0, t.jsxs)("label", {
                                  children: [
                                    (0, t.jsx)(h.n, { icon: m.Bbl1, size: 14, strokeWidth: 1.6 }),
                                    (0, t.jsx)(W.p, {
                                      value: k,
                                      placeholder: "搜索模型...",
                                      "aria-label": "搜索模型",
                                      onChange: (e) => b(e.target.value),
                                    }),
                                  ],
                                }),
                                (0, t.jsx)("div", {
                                  children: ["全部", ...en].map((e) =>
                                    (0, t.jsx)(
                                      "button",
                                      {
                                        type: "button",
                                        className: f === e ? "is-active" : "",
                                        onClick: () => y(e),
                                        children: e,
                                      },
                                      e,
                                    ),
                                  ),
                                }),
                              ],
                            })
                          : null,
                        (0, t.jsxs)("div", {
                          className: "workspace-v23-settings__channel-models-list",
                          children: [
                            H.map((s) => {
                              let n = (0, B.kF)({
                                name: s.name,
                                endpoint: e.endpoint,
                                capabilities: s.capabilities,
                              });
                              return (0, t.jsxs)(
                                "article",
                                {
                                  children: [
                                    (0, t.jsx)(er, { name: s.name, id: s.id }),
                                    (0, t.jsx)("strong", { title: s.name, children: s.name }),
                                    (0, t.jsx)("div", {
                                      className: "workspace-v23-settings__model-capabilities",
                                      children: en.map((e) =>
                                        (0, t.jsx)(
                                          "button",
                                          {
                                            type: "button",
                                            className: n.includes(e) ? "is-active" : "",
                                            onClick: () => y(e),
                                            children: e,
                                          },
                                          e,
                                        ),
                                      ),
                                    }),
                                    (0, t.jsx)("button", {
                                      type: "button",
                                      title: "复制调用脚本",
                                      "aria-label": `复制 ${s.name} 调用脚本`,
                                      onClick: () => void em(s),
                                      children: (0, t.jsx)(h.n, {
                                        icon: m.efah,
                                        size: 13,
                                        strokeWidth: 1.5,
                                      }),
                                    }),
                                    (0, t.jsx)("button", {
                                      type: "button",
                                      title: "移除模型",
                                      "aria-label": `移除模型 ${s.name}`,
                                      onClick: () =>
                                        P({ models: e.models.filter((e) => e.id !== s.id) }),
                                      children: (0, t.jsx)(h.n, {
                                        icon: m.iG$w,
                                        size: 13,
                                        strokeWidth: 1.5,
                                      }),
                                    }),
                                  ],
                                },
                                s.id,
                              );
                            }),
                            0 === H.length && e.models.length > 0
                              ? (0, t.jsx)("p", { children: "暂无匹配模型" })
                              : null,
                          ],
                        }),
                      ],
                    }),
                    r
                      ? (0, t.jsx)("p", {
                          className: "mt-3 text-xs text-destructive",
                          role: "alert",
                          children: r,
                        })
                      : null,
                  ],
                }),
              ],
            });
    return (0, t.jsx)(p.D, {
      open: !i,
      onOpenChange: (e) => {
        e || u();
      },
      children: (0, t.jsx)(a.Z, {
        children: (0, t.jsx)(l.D, {
          className: `workspace-v23-settings__drawer-backdrop${i ? " is-closing" : ""}`,
          children: (0, t.jsx)(o.h, {
            className: `workspace-v23-settings__channel-flow-drawer${i ? " is-closing" : ""}`,
            "aria-label": "渠道设置",
            initialFocus: () =>
              "platform" === g ? O.current : "models" === g ? T.current : K.current,
            finalFocus: !0,
            children: (0, t.jsx)(
              "div",
              { className: "workspace-v23-settings__drawer-page", children: ej },
              g,
            ),
          }),
        }),
      }),
    });
  }
  function ex({ active: e, onSelect: s }) {
    let n = [
      ["workspace", "工作空间", m.lBc0],
      ["channels", "AI 渠道", m.BZII],
      ["general", "通用", m.AU2G],
      ["downloads", "模型下载", m.fQoL],
    ];
    return (0, t.jsxs)("aside", {
      className: "workspace-v23-settings__sidebar",
      children: [
        (0, t.jsx)("h1", { children: "设置" }),
        (0, t.jsx)("nav", {
          "aria-label": "设置分类",
          children: n.map(([n, i, a]) =>
            (0, t.jsxs)(
              "button",
              {
                type: "button",
                className: e === n ? "is-active" : "",
                onClick: () => s(n),
                children: [(0, t.jsx)(h.n, { icon: a, size: 16, strokeWidth: 1.7 }), i],
              },
              n,
            ),
          ),
        }),
      ],
    });
  }
  function eg({ value: e, groups: s, ariaLabel: n, onChange: i }) {
    let [a, l] = (0, F.useState)(!1),
      [o, r] = (0, F.useState)(""),
      c = e.includes(" / ") ? e.slice(e.indexOf(" / ") + 3) : e,
      d = o.trim().toLowerCase(),
      p = s
        .map((e) => ({
          ...e,
          models: e.models.filter((s) => `${e.name} ${s.name}`.toLowerCase().includes(d)),
        }))
        .filter((e) => e.models.length > 0);
    return (0, t.jsxs)("div", {
      className: "workspace-v23-settings__general-select",
      onBlur: (e) => {
        e.currentTarget.contains(e.relatedTarget) || (l(!1), r(""));
      },
      children: [
        (0, t.jsxs)("button", {
          type: "button",
          "aria-label": n,
          "aria-haspopup": "listbox",
          "aria-expanded": a,
          onClick: () => l((e) => !e),
          children: [
            (0, t.jsx)("span", { children: c || "未设置" }),
            (0, t.jsx)(h.n, { icon: m.eWiX, size: 15, strokeWidth: 1.7 }),
          ],
        }),
        a
          ? (0, t.jsxs)("div", {
              className: "workspace-v23-settings__general-menu",
              role: "listbox",
              children: [
                (0, t.jsxs)("label", {
                  children: [
                    (0, t.jsx)(h.n, { icon: m.Bbl1, size: 15, strokeWidth: 1.6 }),
                    (0, t.jsx)(W.p, {
                      autoFocus: !0,
                      value: o,
                      placeholder: "搜索模型...",
                      "aria-label": "搜索模型",
                      onChange: (e) => r(e.target.value),
                    }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "workspace-v23-settings__general-options",
                  children: [
                    (0, t.jsxs)("button", {
                      type: "button",
                      role: "option",
                      "aria-selected": !e,
                      className: e ? "" : "is-selected",
                      onClick: () => {
                        (i(""), l(!1), r(""));
                      },
                      children: [
                        (0, t.jsx)("span", { children: "未设置" }),
                        e ? null : (0, t.jsx)(h.n, { icon: m.zQdu, size: 15 }),
                      ],
                    }),
                    p.map((s) =>
                      (0, t.jsx)(
                        "div",
                        {
                          className: "workspace-v23-settings__general-group",
                          children: s.models.map((n) => {
                            let a = `${s.name} / ${n.name}`;
                            return (0, t.jsxs)(
                              "button",
                              {
                                type: "button",
                                role: "option",
                                "aria-selected": e === a,
                                className: e === a ? "is-selected" : "",
                                onClick: () => {
                                  (i(a), l(!1), r(""));
                                },
                                children: [
                                  (0, t.jsxs)("span", {
                                    className: "workspace-v23-settings__general-option-label",
                                    children: [
                                      (0, t.jsx)(er, { name: n.name, id: n.id }),
                                      (0, t.jsx)("span", { children: n.name }),
                                    ],
                                  }),
                                  e === a ? (0, t.jsx)(h.n, { icon: m.zQdu, size: 15 }) : null,
                                ],
                              },
                              `${s.id}-${n.id}`,
                            );
                          }),
                        },
                        s.id,
                      ),
                    ),
                    0 === p.length && o ? (0, t.jsx)("p", { children: "没有匹配的模型" }) : null,
                  ],
                }),
              ],
            })
          : null,
      ],
    });
  }
  function ej({ embedded: e = !1, onClose: s, initialSection: n = "workspace" } = {}) {
    let { state: p, switchFolder: u } = (0, G.hA)(),
      x = "ready" === p.status ? p.session : null,
      [g, j] = (0, F.useState)(n);
    (0, F.useEffect)(() => {
      document.getElementById("settings-section-" + n)?.scrollIntoView?.({ block: "start" });
    }, [n]);
    let [v, w] = (0, F.useState)(() => ep(q, [])),
      [k, b] = (0, F.useState)(null),
      [f, y] = (0, F.useState)(!1),
      [_, N] = (0, F.useState)(null),
      [C, A] = (0, F.useState)(null),
      [z, S] = (0, F.useState)(""),
      [I, $] = (0, F.useState)(""),
      E = (0, F.useRef)(null),
      U = (0, F.useRef)(null),
      [L, R] = (0, F.useState)(() => ep(H, { agent: "", text: "", image: "", video: "" })),
      W = (0, F.useMemo)(() => (0, K.Vi)(L, v), [v, L]),
      [B, D] = (0, F.useState)(null),
      [P, Q] = (0, F.useState)({}),
      [Z, X] = (0, F.useState)(() => (0, T.mA)()),
      [ee, es] = (0, F.useState)({ image: 0, video: 0, text: 0, size: "0 B" }),
      [en, et] = (0, F.useState)("");
    ((0, F.useEffect)(() => {
      if (!e || !s) return;
      let n = (e) => {
        "Escape" === e.key && (e.preventDefault(), s());
      };
      return (
        window.addEventListener("keydown", n),
        () => window.removeEventListener("keydown", n)
      );
    }, [e, s]),
      (0, F.useEffect)(() => {
        let e = 0,
          s = () => {
            e = 0;
            let s = Y.reduce((e, s) => {
              let n = document.getElementById(`settings-section-${s}`);
              return n && n.getBoundingClientRect().top <= 132 ? s : e;
            }, Y[0]);
            j((e) => (e === s ? e : s));
          },
          n = () => {
            0 === e && (e = window.requestAnimationFrame(s));
          };
        return (
          s(),
          window.addEventListener("scroll", n, { passive: !0 }),
          window.addEventListener("resize", n),
          () => {
            (window.cancelAnimationFrame(e),
              window.removeEventListener("scroll", n),
              window.removeEventListener("resize", n));
          }
        );
      }, []),
      (0, F.useEffect)(() => {
        let e = !1;
        return (
          fetch("/api/local-models")
            .then((e) => e.json())
            .then((s) => {
              if (e) return;
              let n = s.models ?? {};
              (Q(n),
                X((e) => {
                  let s = (0, T.yA)(e, n);
                  return ((0, T.Ne)(s), s);
                }));
            })
            .catch(() => void 0),
          () => {
            e = !0;
          }
        );
      }, []),
      (0, F.useEffect)(() => {
        if (!x) return;
        let e = !1;
        return (
          x.projects
            .listProjects()
            .then((s) => {
              e || es((e) => ({ ...e, text: s.length }));
            })
            .catch(() => void 0),
          () => {
            e = !0;
          }
        );
      }, [x]));
    let ei = (0, F.useMemo)(
        () =>
          Object.fromEntries(
            Object.entries({
              agent: { capability: "Agent", channels: [] },
              text: { capability: "文本", channels: [] },
              image: { capability: "图像", channels: [] },
              video: { capability: "视频", channels: [] },
            }).map(([e, s]) => [
              e,
              v
                .map((e) => ({
                  ...e,
                  models: e.models.filter((n) => ea(n, s.capability, e.endpoint)),
                }))
                .filter((e) => e.models.length > 0),
            ]),
          ),
        [v],
      ),
      el = v.find((e) => e.id === C),
      er = (e, s = W) => {
        let n = (0, K.Vi)(s, e),
          t = em(q, e),
          i = (s === W && n === W) || em(H, n);
        return !!t && !!i && (n !== L && R(n), w(e), window.dispatchEvent(new Event(K.iF)), !0);
      };
    (0, F.useEffect)(() => {
      W !== L && (em(H, W), window.dispatchEvent(new Event(K.iF)));
    }, [W, L]);
    let ev = () => {
        (N(null), S(""), b(eh()), y(!1));
      },
      ew = () => {
        f ||
          (y(!0),
          window.setTimeout(() => {
            (b(null), y(!1));
          }, 200));
      };
    return (0, t.jsx)("div", {
      className: e ? "workspace-v23-settings-drawer-backdrop" : void 0,
      role: e ? "presentation" : void 0,
      onMouseDown: e
        ? (e) => {
            e.target === e.currentTarget && s?.();
          }
        : void 0,
      children: (0, t.jsx)("div", {
        className: e ? "workspace-v23-settings-drawer" : void 0,
        onMouseDown: e ? (e) => e.stopPropagation() : void 0,
        children: (0, t.jsxs)(V.G, {
          workspaceName: x?.manifest.name ?? "本地工作空间",
          onSwitchWorkspace: () => void u(),
          onOpenChangelog: () => void 0,
          children: [
            e
              ? (0, t.jsxs)("header", {
                  className: "workspace-v23-settings-drawer__header",
                  children: [
                    (0, t.jsx)("div", { children: (0, t.jsx)("h1", { children: "设置" }) }),
                    (0, t.jsx)("button", {
                      type: "button",
                      "aria-label": "关闭设置",
                      title: "关闭设置",
                      onClick: s,
                      children: (0, t.jsx)(h.n, { icon: m.bJi8, size: 19, strokeWidth: 1.6 }),
                    }),
                  ],
                })
              : null,
            (0, t.jsxs)("main", {
              className: `workspace-v23-settings${e ? " workspace-v23-settings--embedded" : ""}`,
              children: [
                (0, t.jsx)(ex, {
                  active: g,
                  onSelect: (e) => {
                    (j(e),
                      document
                        .getElementById(`settings-section-${e}`)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" }));
                  },
                }),
                (0, t.jsxs)("div", {
                  className: "workspace-v23-settings__content",
                  children: [
                    (0, t.jsxs)("section", {
                      id: "settings-section-workspace",
                      className: "workspace-v23-settings__panel",
                      children: [
                        (0, t.jsx)("header", {
                          children: (0, t.jsx)("h2", { children: "工作空间" }),
                        }),
                        (0, t.jsxs)("div", {
                          className: "workspace-v23-settings__card workspace-v23-settings__recent",
                          children: [
                            (0, t.jsxs)("header", {
                              className: "workspace-v23-settings__recent-heading",
                              children: [
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsx)("strong", { children: "最近使用" }),
                                    (0, t.jsx)("span", {
                                      children: "快速切换已打开过的本地工作空间",
                                    }),
                                  ],
                                }),
                                (0, t.jsxs)(M.$, {
                                  type: "button",
                                  variant: "outline",
                                  onClick: () => void u(),
                                  children: [
                                    (0, t.jsx)(h.n, { icon: m.lBc0, size: 16 }),
                                    "打开其他工作空间",
                                  ],
                                }),
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              className: "workspace-v23-settings__workspace-row",
                              children: [
                                (0, t.jsx)("span", {
                                  className: "workspace-v23-settings__workspace-icon",
                                  children: (0, t.jsx)(h.n, { icon: m.lBc0, size: 17 }),
                                }),
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsxs)("span", {
                                      className: "workspace-v23-settings__workspace-name",
                                      children: [
                                        (0, t.jsx)("strong", {
                                          children: x?.manifest.name ?? "本地工作空间",
                                        }),
                                        (0, t.jsx)("em", { children: "当前" }),
                                      ],
                                    }),
                                    (0, t.jsx)("span", { children: "最近打开" }),
                                  ],
                                }),
                                (0, t.jsx)(M.$, {
                                  type: "button",
                                  variant: "outline",
                                  onClick: () => {
                                    (0, O.KD)(x?.manifest.id)
                                      .then(() => et("已打开当前工作空间"))
                                      .catch((e) =>
                                        et(
                                          e instanceof Error
                                            ? e.message
                                            : "无法打开当前工作空间文件夹",
                                        ),
                                      );
                                  },
                                  children: "打开",
                                }),
                              ],
                            }),
                            (0, t.jsx)("p", {
                              children:
                                "每个工作空间完全独立。切换后会加载目标文件夹中的项目、画布资产、AI 渠道和 Skill。",
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className: "workspace-v23-settings__card",
                          children: [
                            (0, t.jsxs)("div", {
                              className: "workspace-v23-settings__card-heading",
                              children: [
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsx)("strong", { children: "数据概览" }),
                                    (0, t.jsx)("span", {
                                      children: "当前工作空间 \xb7 所有空间与画布",
                                    }),
                                  ],
                                }),
                                (0, t.jsx)("button", {
                                  type: "button",
                                  "aria-label": "刷新数据统计",
                                  onClick: () => et("数据统计已刷新"),
                                  children: (0, t.jsx)(h.n, { icon: m.GdFb, size: 16 }),
                                }),
                              ],
                            }),
                            (0, t.jsxs)("div", {
                              className: "workspace-v23-settings__stats",
                              children: [
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsx)(h.n, { icon: m.ExNZ, size: 17 }),
                                    (0, t.jsx)("strong", { children: ee.image }),
                                    (0, t.jsx)("span", { children: "图片" }),
                                  ],
                                }),
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsx)(h.n, { icon: m.AWL8, size: 17 }),
                                    (0, t.jsx)("strong", { children: ee.video }),
                                    (0, t.jsx)("span", { children: "视频" }),
                                  ],
                                }),
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsx)("span", {
                                      className: "workspace-v23-settings__stat-letter",
                                      children: "T",
                                    }),
                                    (0, t.jsx)("strong", { children: ee.text }),
                                    (0, t.jsx)("span", { children: "文本" }),
                                  ],
                                }),
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsx)("span", {
                                      className: "workspace-v23-settings__stat-letter",
                                      children: "▤",
                                    }),
                                    (0, t.jsx)("strong", { children: ee.size }),
                                    (0, t.jsx)("span", { children: "占用空间" }),
                                  ],
                                }),
                              ],
                            }),
                            (0, t.jsx)("small", {
                              children:
                                "数量统计所有仍保留的内容卡片；空间占用包含媒体、画布与配置文件。",
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsxs)("section", {
                      id: "settings-section-channels",
                      className: "workspace-v23-settings__panel",
                      children: [
                        (0, t.jsx)("header", {
                          className: "workspace-v23-settings__channels-title",
                          children: (0, t.jsx)("h2", { children: "AI 渠道" }),
                        }),
                        (0, t.jsxs)("div", {
                          className: "workspace-v23-settings__channel-manager",
                          children: [
                            (0, t.jsxs)("header", {
                              children: [
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsxs)("strong", { children: [v.length, " 个渠道"] }),
                                    (0, t.jsx)("span", {
                                      children: "密钥仅保存在当前浏览器与工作空间配置中。",
                                    }),
                                  ],
                                }),
                                (0, t.jsxs)(M.$, {
                                  type: "button",
                                  onClick: ev,
                                  children: [
                                    (0, t.jsx)(h.n, { icon: m._L6I, size: 16 }),
                                    "添加渠道",
                                  ],
                                }),
                              ],
                            }),
                            0 === v.length
                              ? (0, t.jsxs)("div", {
                                  className: "workspace-v23-settings__channels-empty",
                                  children: [
                                    (0, t.jsx)("span", {
                                      className: "workspace-v23-settings__channels-empty-icon",
                                      children: (0, t.jsx)(h.n, {
                                        icon: m.E23v,
                                        size: 25,
                                        strokeWidth: 1.5,
                                      }),
                                    }),
                                    (0, t.jsx)("strong", { children: "还没有 AI 渠道" }),
                                    (0, t.jsx)("span", {
                                      children:
                                        "添加一个兼容渠道并选择模型，即可开始使用画布中的 AI 能力。",
                                    }),
                                    (0, t.jsx)("button", {
                                      type: "button",
                                      onClick: ev,
                                      children: "添加第一个渠道",
                                    }),
                                  ],
                                })
                              : (0, t.jsx)("div", {
                                  className: "workspace-v23-settings__channel-list",
                                  children: v.map((e) =>
                                    (0, t.jsxs)(
                                      "article",
                                      {
                                        children: [
                                          (0, t.jsx)(eo, { name: e.name, compact: !0 }),
                                          (0, t.jsxs)("div", {
                                            children: [
                                              (0, t.jsx)("strong", { children: e.name }),
                                              (0, t.jsxs)("span", {
                                                children: [
                                                  e.endpoint,
                                                  " \xb7 ",
                                                  e.models.length,
                                                  " 个模型",
                                                ],
                                              }),
                                            ],
                                          }),
                                          (0, t.jsx)("button", {
                                            type: "button",
                                            "aria-label": `编辑渠道 ${e.name}`,
                                            onClick: () => {
                                              (S(""),
                                                N(e.id),
                                                b({
                                                  name: e.name,
                                                  protocol: e.protocol,
                                                  endpoint: e.endpoint,
                                                  apiKey: e.apiKey,
                                                  proxy: e.proxy,
                                                  models: e.models,
                                                }));
                                            },
                                            children: (0, t.jsx)(h.n, { icon: m.NBy_, size: 16 }),
                                          }),
                                          (0, t.jsx)("button", {
                                            type: "button",
                                            "aria-label": `删除渠道 ${e.name}`,
                                            onClick: (s) => {
                                              ((U.current = s.currentTarget), $(""), A(e.id));
                                            },
                                            children: (0, t.jsx)(h.n, { icon: m.iG$w, size: 16 }),
                                          }),
                                        ],
                                      },
                                      e.id,
                                    ),
                                  ),
                                }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsxs)("section", {
                      id: "settings-section-general",
                      className: "workspace-v23-settings__panel",
                      children: [
                        (0, t.jsx)("header", { children: (0, t.jsx)("h2", { children: "通用" }) }),
                        (0, t.jsx)("div", {
                          className: "workspace-v23-settings__general-list",
                          children: [
                            ["agent", "Agent 对话", "画布助理的理解、规划与工具调用"],
                            ["text", "文本生成", "文案生成、改写与文本处理"],
                            ["image", "图片生成", "图片创作、编辑与视觉探索"],
                            ["video", "视频生成", "视频创作与动态内容生成"],
                          ].map(([e, s, n]) =>
                            (0, t.jsxs)(
                              "div",
                              {
                                children: [
                                  (0, t.jsxs)("span", {
                                    children: [
                                      (0, t.jsx)("strong", { children: s }),
                                      (0, t.jsx)("small", { children: n }),
                                    ],
                                  }),
                                  (0, t.jsx)(eg, {
                                    value: W[e] ?? "",
                                    groups: ei[e] ?? [],
                                    ariaLabel: `${s} ${n}`,
                                    onChange: (s) => {
                                      let n = { ...W, [e]: s };
                                      (R(n), em(H, n), window.dispatchEvent(new Event(K.iF)));
                                    },
                                  }),
                                ],
                              },
                              e,
                            ),
                          ),
                        }),
                        (0, t.jsx)("p", {
                          className: "workspace-v23-settings__warning",
                          children: "配置会即时保存到当前工作空间。",
                        }),
                      ],
                    }),
                    (0, t.jsxs)("section", {
                      id: "settings-section-downloads",
                      className: "workspace-v23-settings__panel",
                      children: [
                        (0, t.jsx)("header", {
                          children: (0, t.jsx)("h2", { children: "模型下载" }),
                        }),
                        (0, t.jsx)(J, {}),
                        ed.map(({ name: e, description: s }) =>
                          (0, t.jsxs)(
                            "div",
                            {
                              className: "workspace-v23-settings__download-group",
                              children: [
                                (0, t.jsxs)("div", {
                                  children: [
                                    (0, t.jsxs)("div", {
                                      className: "workspace-v23-settings__download-heading-copy",
                                      children: [
                                        (0, t.jsx)("h3", { children: e }),
                                        (0, t.jsx)("p", { children: s }),
                                      ],
                                    }),
                                    (0, t.jsxs)("span", {
                                      children: [
                                        "UI 切图模型" === e ? "画布运行 \xb7 " : "本地运行 \xb7 ",
                                        `${ec.filter((s) => s.group === e && P[s.id]).length} / ${ec.filter((s) => s.group === e).length} 已下载`,
                                      ],
                                    }),
                                  ],
                                }),
                                ec
                                  .filter((s) => s.group === e)
                                  .map((s) => {
                                    let n = !0 === P[s.id],
                                      i = (0, T.JN)(s.id) ? s.id : null,
                                      a = i === Z;
                                    return (0, t.jsxs)(
                                      "article",
                                      {
                                        className: a ? "is-active" : void 0,
                                        children: [
                                          (0, t.jsx)("span", {
                                            className: "workspace-v23-settings__download-icon",
                                            children: (0, t.jsx)(h.n, {
                                              icon:
                                                "抠图模型" === e
                                                  ? m.ExNZ
                                                  : "元素标记模型" === e
                                                    ? m.BZII
                                                    : m.GQJI,
                                              size: 17,
                                            }),
                                          }),
                                          (0, t.jsxs)("div", {
                                            children: [
                                              (0, t.jsxs)("strong", {
                                                children: [
                                                  s.name,
                                                  " ",
                                                  (0, t.jsx)("em", { children: s.badge }),
                                                ],
                                              }),
                                              (0, t.jsxs)("span", {
                                                children: [s.description, " \xb7 ", s.size],
                                              }),
                                            ],
                                          }),
                                          (0, t.jsxs)("span", {
                                            className: "workspace-v23-settings__download-actions",
                                            children: [
                                              i && n
                                                ? (0, t.jsxs)("button", {
                                                    type: "button",
                                                    className: a ? "is-active" : void 0,
                                                    disabled: null !== B,
                                                    onClick: () =>
                                                      ((e) => {
                                                        if (!P[e]) return;
                                                        (X(e), (0, T.Ne)(e));
                                                        let s = ec.find((s) => s.id === e);
                                                        et(`抠图将使用 ${s?.name ?? e}`);
                                                      })(i),
                                                    children: [
                                                      a
                                                        ? (0, t.jsx)(h.n, {
                                                            icon: m.XL2z,
                                                            size: 15,
                                                          })
                                                        : null,
                                                      a ? "使用中" : "使用",
                                                    ],
                                                  })
                                                : null,
                                              (0, t.jsx)("button", {
                                                type: "button",
                                                disabled: null !== B && B !== s.id,
                                                onClick: () =>
                                                  ((e) => {
                                                    if ("runtime" === e.kind) {
                                                      let s = !0 === P[e.id];
                                                      (D(e.id),
                                                        fetch("/api/local-models", {
                                                          method: "POST",
                                                          headers: {
                                                            "Content-Type": "application/json",
                                                          },
                                                          body: JSON.stringify({
                                                            id: e.id,
                                                            action: s ? "delete" : "download",
                                                          }),
                                                        })
                                                          .then(async (n) => {
                                                            let t = await n.json();
                                                            if (!n.ok)
                                                              throw Error(
                                                                t.error ?? "本地模型操作失败",
                                                              );
                                                            let i = t.models ?? {};
                                                            if ((Q(i), (0, T.JN)(e.id))) {
                                                              let n = e.id;
                                                              X((e) => {
                                                                let t = (0, T.yA)(
                                                                  s && e === n ? null : (e ?? n),
                                                                  i,
                                                                );
                                                                return ((0, T.Ne)(t), t);
                                                              });
                                                            }
                                                            et(
                                                              s
                                                                ? `${e.name} 已删除`
                                                                : `${e.name} 已下载`,
                                                            );
                                                          })
                                                          .catch((e) => {
                                                            et(
                                                              e instanceof Error
                                                                ? e.message
                                                                : "本地模型操作失败",
                                                            );
                                                          })
                                                          .finally(() => D(null)));
                                                      return;
                                                    }
                                                  })(s),
                                                children:
                                                  B === s.id
                                                    ? "处理中..."
                                                    : "runtime" === s.kind && n
                                                      ? "删除"
                                                      : (0, t.jsxs)(t.Fragment, {
                                                          children: [
                                                            (0, t.jsx)(h.n, {
                                                              icon: m.fQoL,
                                                              size: 16,
                                                            }),
                                                            "下载",
                                                          ],
                                                        }),
                                              }),
                                            ],
                                          }),
                                        ],
                                      },
                                      s.id,
                                    );
                                  }),
                              ],
                            },
                            e,
                          ),
                        ),
                        (0, t.jsx)("p", {
                          className: "workspace-v23-settings__warning",
                          children:
                            "模型按需下载；超分模型保存在本机组件中。图片处理不调用收费模型服务。",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            en
              ? (0, t.jsx)("p", {
                  className: "workspace-v23-settings__notice",
                  role: "status",
                  children: en,
                })
              : null,
            k
              ? (0, t.jsx)(eu, {
                  draft: k,
                  initialScreen: _ ? "config" : "platform",
                  closing: f,
                  title: _
                    ? `编辑 ${k.name || "渠道"}`
                    : k.name
                      ? `添加 ${k.name} 渠道`
                      : "添加自定义渠道",
                  saveError: z,
                  onChange: (e) => {
                    (S(""), b(e));
                  },
                  onCancel: ew,
                  onSave: () => {
                    if (!k) return;
                    let e = v.find((e) => e.id === _),
                      s = { ...k, id: _ ?? `channel-${Date.now()}` },
                      n = e ? (0, K.Vk)(W, e.name, s.name) : W;
                    if (!er(_ ? v.map((e) => (e.id === _ ? s : e)) : [...v, s], n)) {
                      let e =
                        "渠道保存失败：浏览器无法写入本地存储，请检查隐私模式或存储空间后重试。";
                      (S(e), et(e));
                      return;
                    }
                    (S(""), ew(), et(_ ? "渠道已更新" : "渠道已添加"));
                  },
                })
              : null,
            el
              ? (0, t.jsx)(i.V, {
                  open: !!el,
                  onOpenChange: (e) => {
                    e || ($(""), A(null));
                  },
                  children: (0, t.jsx)(a.Z, {
                    children: (0, t.jsx)(l.D, {
                      className: `workspace-v23-settings__modal-backdrop${e ? " is-embedded" : ""}`,
                      children: (0, t.jsxs)(o.h, {
                        className: "workspace-v23-settings__confirm",
                        initialFocus: E,
                        finalFocus: U,
                        children: [
                          (0, t.jsx)(r.L, { children: "删除渠道？" }),
                          (0, t.jsxs)(c.r, {
                            children: ["将删除「", el.name, "」及其模型配置，此操作无法撤销。"],
                          }),
                          I
                            ? (0, t.jsx)("p", {
                                role: "alert",
                                className: "text-xs text-destructive",
                                children: I,
                              })
                            : null,
                          (0, t.jsxs)("footer", {
                            children: [
                              (0, t.jsx)(d.H, {
                                ref: E,
                                render: (0, t.jsx)(M.$, { type: "button", variant: "outline" }),
                                children: "取消",
                              }),
                              (0, t.jsx)(M.$, {
                                type: "button",
                                variant: "destructive",
                                onClick: () => {
                                  er(v.filter((e) => e.id !== el.id))
                                    ? (A(null), et("渠道已删除"))
                                    : $("删除失败：浏览器无法写入本地存储，请重试。");
                                },
                                children: "删除",
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                })
              : null,
          ],
        }),
      }),
    });
  }
};
export default factory;
