// Webpack 64388
const factory = (e, a, t) => {
  t.d(a, { PE: () => r, YE: () => n, fH: () => c, oF: () => l });
  var i = t(75272);
  let o = [
    ...i.hx.map((e) => {
      let a = i.JC.find((a) => a.id === e);
      if (!a) throw Error(`缺少推理中转平台配置：${e}`);
      return {
        id: a.id,
        label: a.label,
        category: "relay",
        website: a.website,
        baseUrl: "",
        model: "gpt-5.5",
      };
    }),
    {
      id: "relay-cccapi",
      label: "CCC API",
      category: "relay",
      website: "https://cccapi.cn",
      baseUrl: "https://cccapi.cn/v1",
      model: "gpt-5.5",
    },
    {
      id: "relay-grsai",
      label: "GRS AI / 神问 AI",
      category: "relay",
      website: "https://grsai.ai",
      hostnames: ["grsai.dakka.com.cn", "shenwenai.com"],
      baseUrl: "https://grsaiapi.com/v1",
      model: "gpt-5.5",
    },
    {
      id: "vercel-ai-gateway",
      label: "Vercel AI Gateway",
      category: "relay",
      website: "https://vercel.com/ai-gateway/models",
      hostnames: ["ai-gateway.vercel.sh"],
      baseUrl: "https://ai-gateway.vercel.sh/v1",
      model: "openai/gpt-5.5",
    },
    {
      id: "openrouter",
      label: "OpenRouter",
      category: "relay",
      website: "https://openrouter.ai",
      baseUrl: "https://openrouter.ai/api/v1",
      model: "openai/gpt-5.5",
    },
    {
      id: "mayou",
      label: "Mayou（魔芋）",
      category: "relay",
      website: "https://mayou.vip",
      hostnames: [
        "api.vv666.ai",
        "api.lk666.ai",
        "www.moyu.cn",
        "moyu.cn",
        "www.moyu.info",
        "moyu.info",
      ],
      baseUrl: "https://www.moyu.cn/v1",
      model: "gpt-5.5",
    },
    {
      id: "lk888",
      label: "灵泉 AI（lk888）",
      category: "relay",
      website: "https://may.lk888.ai/api",
      hostnames: ["api.lk888.ai", "may.lk888.ai"],
      baseUrl: "https://api.lk888.ai/v1",
      model: "tt-6-luna",
    },
    {
      id: "openai",
      label: "OpenAI",
      category: "official-overseas",
      website: "https://platform.openai.com",
      baseUrl: "https://api.openai.com/v1",
      model: "gpt-5.5",
    },
    {
      id: "anthropic",
      label: "Anthropic Claude",
      category: "official-overseas",
      website: "https://www.anthropic.com",
      hostnames: ["api.anthropic.com"],
      baseUrl: "https://api.anthropic.com/v1",
      model: "claude-sonnet-4-5",
    },
    {
      id: "google-gemini",
      label: "Google Gemini",
      category: "official-overseas",
      website: "https://ai.google.dev",
      hostnames: ["generativelanguage.googleapis.com"],
      baseUrl: "https://generativelanguage.googleapis.com/v1beta",
      model: "gemini-2.5-flash",
    },
    { id: "custom", label: "自定义兼容接口", category: "custom", baseUrl: "", model: "gpt-5.5" },
  ];
  function r() {
    return o;
  }
  function n(e) {
    return o.find(({ id: a }) => a === e) ?? o.find(({ id: e }) => "custom" === e);
  }
  function l(e) {
    let a = n(e);
    return { baseUrl: a.baseUrl, model: a.model };
  }
  function s(e) {
    if (!e) return "";
    try {
      return new URL(e).hostname.toLowerCase();
    } catch {
      return "";
    }
  }
  function c(e) {
    let a = s(e);
    if (!a) return "custom";
    let t = o.find((e) =>
      [s(e.baseUrl), s(e.website), ...(e.hostnames ?? [])]
        .filter(Boolean)
        .some((e) => a === e || a.endsWith(`.${e}`) || e.endsWith(`.${a}`)),
    );
    return t?.id ?? "custom";
  }
};
export default factory;
