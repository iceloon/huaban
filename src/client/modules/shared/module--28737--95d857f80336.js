// Webpack 28737
const factory = (e, a, t) => {
  t.d(a, { B4: () => r, IU: () => n, f0: () => s, px: () => l, vy: () => o });
  let i = "http://127.0.0.1:47831",
    o = 4194304,
    r = 0x9600000;
  class n {
    constructor(e) {
      this.token = e;
    }
    static async connect() {
      let e = new n(""),
        a = await e.request("/v1/session"),
        t = await a.json();
      if (1 !== t.protocol || !t.token) throw Error("请在设置中更新本机超分组件");
      return new n(t.token);
    }
    async request(e, a = "GET", t) {
      let o = new AbortController(),
        r = setTimeout(() => o.abort(), 3e4);
      try {
        let r = await fetch(`${i}${e}`, {
          method: a,
          headers: {
            Authorization: `Bearer ${this.token}`,
            ...(void 0 === t ? {} : { "Content-Type": "application/json" }),
          },
          body: void 0 === t ? void 0 : JSON.stringify(t),
          signal: o.signal,
          credentials: "omit",
          cache: "no-store",
          redirect: "error",
        });
        if (!r.ok) {
          let e = await r.json().catch(() => ({}));
          throw Error(e.error || `本机组件返回错误（${r.status}）`);
        }
        return r;
      } catch (e) {
        if (e instanceof TypeError || o.signal.aborted)
          throw Error("未连接本机超分组件，请在设置 → 模型下载中下载并启动组件后重试。");
        throw e;
      } finally {
        clearTimeout(r);
      }
    }
    async requestBinary(e, a, t = 18e4) {
      let o = new AbortController(),
        r = setTimeout(() => o.abort(), t);
      try {
        let t = await fetch(`${i}${e}`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${this.token}`,
            "Content-Type": a.type || "application/octet-stream",
          },
          body: a,
          signal: o.signal,
          credentials: "omit",
          cache: "no-store",
          redirect: "error",
        });
        if (!t.ok) {
          let e = await t.json().catch(() => ({}));
          throw Error(e.error || `本机组件返回错误（${t.status}）`);
        }
        return t;
      } catch (e) {
        if (e instanceof TypeError || o.signal.aborted)
          throw Error("视频上传到本机组件超时，请检查视频大小和本机组件状态。");
        throw e;
      } finally {
        clearTimeout(r);
      }
    }
    async status() {
      let e = await (await this.request("/v1/status")).json();
      if (1 !== e.protocol) throw Error("本机组件版本不匹配，请更新后重试");
      return e;
    }
    async download(e = "thera-edsr-air") {
      return (await this.request("/v1/model", "POST", { modelId: e })).json();
    }
    async removeModel(e = "thera-edsr-air") {
      return (
        await this.request(`/v1/model/files?modelId=${encodeURIComponent(e)}`, "DELETE")
      ).json();
    }
    async cancelDownload(e = "thera-edsr-air") {
      await this.request(`/v1/model?modelId=${encodeURIComponent(e)}`, "DELETE");
    }
    async start(e, a, t = "thera-edsr-air", i) {
      return (
        await this.request("/v1/jobs", "POST", {
          image: e,
          scale: a,
          modelId: t,
          ...(i ? { targetEdge: i } : {}),
        })
      ).json();
    }
    async startVideo(e, a, t = "video.mp4") {
      let i = encodeURIComponent(t.replace(/[\\/]/g, "-") || "video.mp4");
      return (
        await this.requestBinary(`/v1/video/jobs?preset=${encodeURIComponent(a)}&filename=${i}`, e)
      ).json();
    }
    async job(e) {
      return (await this.request(`/v1/jobs/${encodeURIComponent(e)}`)).json();
    }
    async cancel(e) {
      await this.request(`/v1/jobs/${encodeURIComponent(e)}`, "DELETE");
    }
    async result(e) {
      return (await this.request(`/v1/jobs/${encodeURIComponent(e)}/result`)).blob();
    }
  }
  function l(e) {
    return new Promise((a, t) => {
      let i = new FileReader();
      ((i.onerror = () => t(Error("无法读取图片文件"))),
        (i.onload = () => a(String(i.result))),
        i.readAsDataURL(e));
    });
  }
  async function s(e, a) {
    let t = await fetch(e, { signal: a });
    if (!t.ok) throw Error("无法读取原图，请重新载入图片后再试");
    let i = t.body?.getReader();
    if (!i) throw Error("无法读取原图内容");
    let o = [],
      r = 0;
    try {
      for (;;) {
        let e = await i.read();
        if (e.done) break;
        if ((r += e.value.byteLength) > 8388608)
          throw (await i.cancel(), Error("图片文件超过 8 MB，请选择较小图片"));
        o.push(new Uint8Array(e.value));
      }
    } finally {
      i.releaseLock();
    }
    let n = new Blob(o, { type: t.headers.get("Content-Type") || "application/octet-stream" });
    return (await l(n)).split(",")[1];
  }
};
export default factory;
