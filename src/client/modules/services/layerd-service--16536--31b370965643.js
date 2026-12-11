// Webpack 16536 · Contains API path literal(s); see index
const factory = (e, t, a) => {
  a.d(t, { k: () => o });
  let i = (e) => new Promise((t) => setTimeout(t, e));
  async function n() {
    let e = await fetch("/api/layerd/service"),
      t = await e.json().catch(() => ({}));
    if (!e.ok) throw Error(t.error ?? "无法检查 LayerD 分解服务状态");
    return t;
  }
  async function r(e) {
    let t = await fetch("/api/layerd/service", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: e }),
      }),
      a = await t.json().catch(() => ({}));
    if (!t.ok) throw Error(a.error ?? `LayerD 分解服务${"start" === e ? "启动" : "关闭"}失败`);
    return a;
  }
  async function s({ initialStatus: e, pollIntervalMs: t, startupTimeoutMs: a, onStatus: r }) {
    if ((r?.(e), e.running)) return;
    let o = Date.now() + a;
    for (; Date.now() < o; ) {
      let a = await n();
      if ((r?.(a), a.running)) return;
      if (e.managed && !1 === a.managed)
        throw Error(a.error ?? a.logs?.at(-1) ?? a.message ?? "LayerD 分解服务启动失败");
      await i(t);
    }
    throw Error("LayerD 分解服务启动超时，请检查项目 Python 环境");
  }
  async function o({
    run: e,
    onPhase: t,
    onStatus: a,
    pollIntervalMs: i = 700,
    startupTimeoutMs: l = 6e5,
  }) {
    let c = await n(),
      d = !1;
    try {
      if (!c.running) {
        t?.("starting");
        let e = await r("start");
        ((d = !0 !== c.managed && !0 === e.managed),
          await s({ initialStatus: e, pollIntervalMs: i, startupTimeoutMs: l, onStatus: a }));
      }
      return (t?.("processing"), await e());
    } finally {
      if (d) {
        t?.("stopping");
        try {
          await r("stop");
        } catch (e) {
          console.warn("Failed to stop auto-started LayerD service", e);
        }
      }
    }
  }
};
export default factory;
