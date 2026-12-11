// Webpack 93457 · Contains API path literal(s); see index
const factory = (e, t, a) => {
  a.d(t, { P: () => o });
  let i = (e) => new Promise((t) => window.setTimeout(t, e));
  async function n() {
    let e = await fetch("/api/cutout/service"),
      t = await e.json().catch(() => ({}));
    if (!e.ok) throw Error(t.error ?? "无法检查 BiRefNet HR 服务状态");
    return t;
  }
  async function r(e) {
    let t = await fetch("/api/cutout/service", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: e }),
      }),
      a = await t.json().catch(() => ({}));
    if (!t.ok) throw Error(a.error ?? `BiRefNet HR 服务${"start" === e ? "启动" : "关闭"}失败`);
    return a;
  }
  async function s({ initialStatus: e, pollIntervalMs: t, startupTimeoutMs: a }) {
    if (e.running) return;
    let r = Date.now() + a;
    for (; Date.now() < r; ) {
      let a = await n();
      if (a.running) return;
      if (e.managed && !1 === a.managed)
        throw Error(a.error ?? a.logs?.at(-1) ?? a.message ?? "BiRefNet HR 服务启动失败");
      await i(t);
    }
    throw Error("BiRefNet HR 服务启动超时，请检查本地 Python 环境和模型文件");
  }
  async function o({ run: e, onPhase: t, pollIntervalMs: a = 700, startupTimeoutMs: i = 6e5 }) {
    let l = await n(),
      c = !1;
    try {
      if (!l.running) {
        t?.("starting");
        let e = await r("start");
        ((c = !0 !== l.managed && !0 === e.managed),
          await s({ initialStatus: e, pollIntervalMs: a, startupTimeoutMs: i }));
      }
      return (t?.("processing"), await e());
    } finally {
      if (c) {
        t?.("stopping");
        try {
          await r("stop");
        } catch (e) {
          console.warn("Failed to stop auto-started BiRefNet HR service", e);
        }
      }
    }
  }
};
export default factory;
