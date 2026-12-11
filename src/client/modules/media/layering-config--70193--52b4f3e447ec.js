// Webpack 70193 · Layering configuration API
const factory = (e, t, a) => {
  a.d(t, { gP: () => i, h1: () => n, sB: () => s, v6: () => l, vL: () => o });
  let i = {
    configured: !1,
    fields: { dashscopeApiKey: !1, accessKeyId: !1, accessKeySecret: !1, ossBucket: !1 },
    ossBucket: "",
    alibabaRegionId: "cn-shanghai",
    ossRegion: "oss-cn-beijing",
  };
  function n(e) {
    return "model" === e;
  }
  async function r(e) {
    let t = await e.json().catch(() => ({}));
    if (!e.ok) throw Error(t.error || `模型切图配置请求失败（HTTP ${e.status}）`);
    return t;
  }
  async function s() {
    return r(await fetch("/api/layering/config", { cache: "no-store" }));
  }
  async function o(e) {
    return r(
      await fetch("/api/layering/config", {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(e),
      }),
    );
  }
  async function l() {
    return r(await fetch("/api/layering/config", { method: "DELETE" }));
  }
};
export default factory;
