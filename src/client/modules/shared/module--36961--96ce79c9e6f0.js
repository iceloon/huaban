// Webpack 36961
const factory = (e, t, a) => {
  function i(e) {
    return "icon" !== e.layerType;
  }
  function n(e) {
    return (
      "string" == typeof e.src &&
      e.src.length > 0 &&
      Number.isFinite(e.width) &&
      e.width > 0 &&
      Number.isFinite(e.height) &&
      e.height > 0
    );
  }
  function r(e, t) {
    if (t.length !== e.length) throw Error("原生切图裁切结果数量不一致");
    let a = new Map();
    for (let e of t) {
      if (a.has(e.candidate.id)) throw Error("原生切图裁切结果包含重复元素");
      if (!n(e)) throw Error("原生切图裁切结果尺寸无效");
      a.set(e.candidate.id, e);
    }
    return e.map((e) => {
      let t = a.get(e.id);
      if (!t) throw Error(`原生切图裁切结果无法对应：${e.name}`);
      return t;
    });
  }
  async function s(e, t, a = {}) {
    let i = [],
      r = a.engine ?? "birefnet-hr";
    for (let a of e)
      try {
        let e = await t(a);
        if (!n(e)) throw Error("透明抠图返回的图片无效");
        i.push({
          ...a,
          ...e,
          status: "transparent",
          engine: r,
          originalCropSrc: a.src,
          transparentSrc: e.src,
        });
      } catch (e) {
        i.push({
          ...a,
          status: "rectangle-fallback",
          engine: r,
          originalCropSrc: a.src,
          warning: e instanceof Error && e.message.trim() ? e.message.trim() : "透明抠图失败",
        });
      }
    return {
      items: i,
      fallbackCount: i.filter(({ status: e }) => "rectangle-fallback" === e).length,
    };
  }
  function o(e, t, a = {}) {
    let i = a.engine ?? "birefnet-hr";
    return {
      items: e.map((e) => ({
        ...e,
        status: "rectangle-fallback",
        engine: i,
        originalCropSrc: e.src,
        warning: t,
      })),
      fallbackCount: e.length,
    };
  }
  function l(e, t = {}) {
    let a = t.engine ?? "birefnet-hr";
    return {
      items: e.map((e) => ({ ...e, status: "original", engine: a, originalCropSrc: e.src })),
      fallbackCount: 0,
    };
  }
  function c(e) {
    let t = e.items.find((e) => "rectangle-fallback" === e.status);
    if (t) throw Error(`透明背景生成失败：${t.warning || "透明提取模型不可用"}`);
  }
  function d(e, t, a = "birefnet-hr", i = "transparent") {
    let n = Math.max(0, Math.floor(e)),
      r = Math.min(n, Math.max(0, Math.floor(t)));
    if ("original" === i) return `原生切图完成，已生成 ${n} 个保留原背景的裁切素材`;
    let s = "layerd" === a ? "LayerD 增强切图" : "原生切图";
    return 0 === r
      ? `${s}完成，已生成 ${n} 个透明素材`
      : `${s}完成：${n - r} 个透明素材，${r} 个矩形回退`;
  }
  a.d(t, {
    CI: () => s,
    Ke: () => r,
    UT: () => d,
    Vj: () => c,
    _m: () => o,
    ew: () => l,
    zr: () => i,
  });
};
export default factory;
