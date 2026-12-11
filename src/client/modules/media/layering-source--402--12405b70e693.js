// Webpack 402 · Layer source upload and extract requests
const factory = (e, t, a) => {
  a.d(t, { $3: () => s, Iq: () => o, MW: () => r, hc: () => l });
  var i = a(34220);
  async function n(e, t) {
    let a = await e.json().catch(() => ({}));
    return "string" == typeof a.error ? a.error : t;
  }
  async function r(e, t = "canvas-source.png") {
    let a = await fetch("/api/layering/source", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sourceImageSrc: e, filename: t }),
    });
    if (!a.ok) throw Error(await n(a, "分层源图上传失败"));
    return i.N.parse(await a.json());
  }
  async function s(e) {
    let t = await fetch("/api/layering/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(e),
    });
    if (!t.ok) throw Error(await n(t, "图层拆分失败"));
    return i.q.parse(await t.json());
  }
  async function o(e, t, a) {
    let i = await fetch("/api/layering/artifact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sourceKey: e, sourceToken: t, artifactKey: a }),
    });
    if (!i.ok) throw Error(await n(i, "图层文件读取失败"));
    let r = await i.blob();
    return new Promise((e, t) => {
      let a = new Image(),
        i = URL.createObjectURL(r);
      ((a.onload = () => {
        URL.revokeObjectURL(i);
        let n = new FileReader();
        ((n.onerror = () => t(Error("图层文件读取失败"))),
          (n.onload = () => {
            "string" != typeof n.result
              ? t(Error("图层文件读取失败"))
              : e({
                  src: n.result,
                  width: Math.max(1, a.naturalWidth),
                  height: Math.max(1, a.naturalHeight),
                });
          }),
          n.readAsDataURL(r));
      }),
        (a.onerror = () => {
          (URL.revokeObjectURL(i), t(Error("图层文件不是有效图片")));
        }),
        (a.src = i));
    });
  }
  async function l(e) {
    let t = await fetch("/api/layering/archive", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(e),
    });
    if (!t.ok) throw Error(await n(t, "批量下载失败"));
    return t.blob();
  }
};
export default factory;
