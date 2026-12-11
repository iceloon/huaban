// Webpack 69581
const factory = (e, a, t) => {
  t.d(a, {
    HU: () => u,
    Vi: () => b,
    Vk: () => h,
    XL: () => v,
    bZ: () => c,
    gL: () => g,
    iF: () => l,
    oO: () => f,
    su: () => s,
  });
  var i = t(75272),
    o = t(64388),
    r = t(33088);
  let n = "asui-ai-canvas:api-config",
    l = "asui-ai-canvas:api-config-changed",
    s = "asui:open-api-config";
  function c(e) {
    window.dispatchEvent(new CustomEvent(s, { detail: e ? { section: e } : void 0 }));
  }
  let d = {
    agentProvider: "custom",
    agentProtocol: "completions",
    agentBaseUrl: "",
    agentApiKey: "",
    agentModel: "gpt-4.1-mini",
    textProvider: "custom",
    textProtocol: "completions",
    textBaseUrl: "",
    textApiKey: "",
    textModel: "gpt-4.1-mini",
    baseUrl: "",
    apiKey: "",
    imageApiSecret: "",
    imageProvider: "custom",
    model: "gpt-image-1",
    videoBaseUrl: "",
    videoApiKey: "",
    videoApiSecret: "",
    videoProvider: "custom",
    videoModel: "kling-v2.1",
  };
  function p(e, a, t, o) {
    return "string" == typeof a && (0, i.ik)(a, e).id === a
      ? a
      : t.trim()
        ? (0, i.dr)(e, t, o)
        : "custom";
  }
  function m(e) {
    let a = e.trim(),
      t = Array.from(a.matchAll(/gpt-/gi)),
      i = t.length < 2 ? a : a.slice(t[t.length - 1].index),
      o = i.match(/^((?:[^/\s]+\/)?)gpt-5\.4-image-2(?:-1)?$/i);
    return o ? `${o[1] ?? ""}gpt-5.4-image-2` : i;
  }
  function g(e, a) {
    let t = m(a);
    return /^(?:openai\/)?gpt-image-2\.5-flare$/i.test(t)
      ? "openrouter" === e
        ? "openai/gpt-5.4-image-2"
        : "openai" === e
          ? "gpt-image-1"
          : t
      : t;
  }
  function u() {
    var e;
    let a, t, l, s, c, u, b, h, v;
    return (
      window.localStorage.removeItem(n),
      (e = (function (e) {
        if (!e) return d;
        try {
          let a = JSON.parse(e),
            t = "string" == typeof a.textBaseUrl ? a.textBaseUrl : d.textBaseUrl,
            r = "string" == typeof a.textApiKey ? a.textApiKey : d.textApiKey,
            n = "string" == typeof a.textModel ? a.textModel : d.textModel,
            l = "string" == typeof a.agentBaseUrl ? a.agentBaseUrl : t,
            s = "string" == typeof a.agentApiKey ? a.agentApiKey : r,
            c = "string" == typeof a.agentModel ? a.agentModel : n,
            u = (e) =>
              "openai" === e ||
              "completions" === e ||
              "responses" === e ||
              "newapi" === e ||
              "apimart" === e ||
              "anthropic" === e ||
              "gemini" === e
                ? e
                : void 0,
            b =
              "string" == typeof a.textProvider && (0, o.YE)(a.textProvider).id === a.textProvider
                ? a.textProvider
                : (0, o.fH)(t),
            h =
              "string" == typeof a.agentProvider &&
              (0, o.YE)(a.agentProvider).id === a.agentProvider
                ? a.agentProvider
                : (0, o.fH)(l),
            y = "string" == typeof a.baseUrl ? a.baseUrl : d.baseUrl,
            v = "string" == typeof a.model ? m(a.model) : d.model,
            f = p("image", a.imageProvider, y, v),
            w = "custom" === f ? (0, i.dr)("image", y, v) : f,
            k = g(w, v),
            U = "string" == typeof a.videoBaseUrl ? a.videoBaseUrl : d.videoBaseUrl,
            A = "string" == typeof a.videoModel ? a.videoModel : d.videoModel;
          return {
            agentProvider: h,
            agentProtocol: u(a.agentProtocol) ?? d.agentProtocol,
            agentBaseUrl: l,
            agentApiKey: s,
            agentModel: c,
            textProvider: b,
            textProtocol: u(a.textProtocol) ?? d.textProtocol,
            textBaseUrl: t,
            textApiKey: r,
            textModel: n,
            baseUrl: y,
            apiKey: "string" == typeof a.apiKey ? a.apiKey : d.apiKey,
            imageApiSecret: "string" == typeof a.imageApiSecret ? a.imageApiSecret : "",
            imageProvider: f,
            model: k,
            videoBaseUrl: U,
            videoApiKey: "string" == typeof a.videoApiKey ? a.videoApiKey : d.videoApiKey,
            videoApiSecret: "string" == typeof a.videoApiSecret ? a.videoApiSecret : "",
            videoProvider: p("video", a.videoProvider, U, A),
            videoModel: A,
          };
        } catch {
          return d;
        }
      })(window.sessionStorage.getItem(n))),
      (a = y("asui-workspace-v23-settings-channels", [])),
      (t = y("asui-workspace-v23-settings-general", {})),
      (s = (l = (e, t) => {
        if ("string" != typeof e) return;
        let i = e.indexOf(" / ");
        if (i < 1) return;
        let o = e.slice(0, i),
          n = e.slice(i + 3),
          l = a.find((e) => e.name === o && e.models?.some((e) => e.name === n)),
          s = l?.models?.find((e) => e.name === n);
        if (!l?.endpoint || !s?.name) return;
        let c = s.capabilities ?? [],
          d = (0, r.yb)(s.name, l.endpoint) || c.some((e) => /^(?:生图|图像|image)$/i.test(e));
        if (("agent" !== t && "text" !== t) || !d)
          return {
            endpoint: l.endpoint,
            apiKey: l.apiKey ?? "",
            model: s.name,
            protocol: l.protocol ?? "completions",
          };
      })(t.agent, "agent")),
      (c = l(t.text, "text")),
      (u = s ?? c),
      (b = c ?? s),
      (h = l(t.image, "image")),
      (v = l(t.video, "video")),
      {
        ...e,
        ...(u
          ? {
              agentBaseUrl: u.endpoint,
              agentApiKey: u.apiKey,
              agentModel: u.model,
              agentProtocol: u.protocol,
              agentProvider: (0, o.fH)(u.endpoint),
            }
          : {}),
        ...(b
          ? {
              textBaseUrl: b.endpoint,
              textApiKey: b.apiKey,
              textModel: b.model,
              textProtocol: b.protocol,
              textProvider: (0, o.fH)(b.endpoint),
            }
          : {}),
        ...(h
          ? {
              baseUrl: h.endpoint,
              apiKey: h.apiKey,
              model: g((0, i.dr)("image", h.endpoint, h.model), h.model),
              imageProvider: (0, i.dr)("image", h.endpoint, h.model),
            }
          : {}),
        ...(v
          ? {
              videoBaseUrl: v.endpoint,
              videoApiKey: v.apiKey,
              videoModel: v.model,
              videoProvider: (0, i.dr)("video", v.endpoint, v.model),
            }
          : {}),
      }
    );
  }
  function b(e, a) {
    let t = new Set(
        a.flatMap((e) =>
          (e.models ?? []).flatMap((a) => (e.name && a.name ? [`${e.name} / ${a.name}`] : [])),
        ),
      ),
      i = !1,
      o = Object.fromEntries(
        Object.entries(e).map(([e, a]) => (!a || t.has(a) ? [e, a] : ((i = !0), [e, ""]))),
      );
    return i ? o : e;
  }
  function h(e, a, t) {
    if (!a || a === t) return e;
    let i = `${a} / `,
      o = !1,
      r = Object.fromEntries(
        Object.entries(e).map(([e, a]) =>
          a.startsWith(i) ? ((o = !0), [e, `${t} / ${a.slice(i.length)}`]) : [e, a],
        ),
      );
    return o ? r : e;
  }
  function y(e, a) {
    try {
      return JSON.parse(window.localStorage.getItem(e) ?? "null") ?? a;
    } catch {
      return a;
    }
  }
  function v(e) {
    let a = "custom" === e.imageProvider ? (0, i.dr)("image", e.baseUrl, e.model) : e.imageProvider,
      t = { ...e, model: g(a, e.model) };
    (window.localStorage.removeItem(n),
      window.sessionStorage.setItem(n, JSON.stringify(t)),
      window.dispatchEvent(new Event(l)));
  }
  function f(e) {
    return e ? (e.length <= 8 ? "已配置" : `${e.slice(0, 4)}••••${e.slice(-4)}`) : "未配置";
  }
};
export default factory;
