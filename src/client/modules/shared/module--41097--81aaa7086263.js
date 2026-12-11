// Webpack 41097
const factory = (e, t, a) => {
  function i(e) {
    let t = new Map();
    return (a) => {
      let i = t.get(a);
      if (i) return i;
      let n = e(a);
      return (t.set(a, n), n);
    };
  }
  async function n(e, t = {}) {
    let a = e,
      i = !1;
    if (a.startsWith("asset:")) {
      if (((i = !0), !t.resolveLocalAsset))
        throw Error("画布中的本地参考图片尚未解析，请重新选择视频节点后再试");
      if (!(a = (await t.resolveLocalAsset(a)) ?? ""))
        throw Error("画布中的本地参考图片读取失败，请重新放入图片后再试");
    }
    if (
      !(
        a.startsWith("blob:") ||
        (t.forceDataUrl &&
          (a.startsWith("data:image/") ||
            a.startsWith("/canvas-assets/") ||
            a.startsWith("/builtin-skill-assets/") ||
            (i && /^https?:\/\//.test(a))))
      ) ||
      (a.startsWith("data:image/") && !t.toDataUrl)
    )
      return a;
    let r = t.fetchSource ?? ((e) => fetch(e)),
      s = await r(a);
    if (!s.ok) throw Error("画布中的本地参考图片读取失败，请重新放入图片后再试");
    let o = await s.blob();
    return (
      t.toDataUrl ??
      ((e) =>
        new Promise((t, a) => {
          let i = new FileReader();
          ((i.onload = () => {
            "string" == typeof i.result ? t(i.result) : a(Error("本地参考图片读取失败"));
          }),
            (i.onerror = () => a(i.error ?? Error("本地参考图片读取失败"))),
            i.readAsDataURL(e));
        }))
    )(o);
  }
  a.d(t, { R: () => i, z: () => n });
};
export default factory;
