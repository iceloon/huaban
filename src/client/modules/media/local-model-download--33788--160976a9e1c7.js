// Webpack 33788 · Local model download requests
const factory = (e, t, a) => {
  a.d(t, { T: () => i });
  async function i(e, t = {}) {
    let a = t.intervalMs ?? 2e3,
      n = Date.now() + (t.timeoutMs ?? 18e5),
      r = await fetch("/api/local-models", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: e, action: "download" }),
      }),
      s = await r.json().catch(() => ({}));
    if (!r.ok || !s.jobId) throw Error(s.error ?? "无法启动模型下载");
    for (; Date.now() < n; ) {
      await new Promise((e) => setTimeout(e, a));
      let t = await fetch(`/api/local-models?downloadId=${encodeURIComponent(s.jobId)}`, {
          cache: "no-store",
        }),
        i = await t.json().catch(() => ({}));
      if (!t.ok || "failed" === i.state) throw Error(i.error ?? "模型下载失败");
      if ("completed" === i.state) {
        if (!i.models?.[e]) throw Error("下载完成但模型校验未通过");
        return i.models;
      }
    }
    throw Error("模型下载超时，请重试；已下载部分会保留并续传");
  }
};
export default factory;
