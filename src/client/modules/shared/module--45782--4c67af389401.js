// Webpack 45782
const factory = (e, a, t) => {
  t.d(a, {
    JN: () => c,
    Ne: () => p,
    TU: () => l,
    WE: () => o,
    YA: () => n,
    mA: () => d,
    yA: () => m,
  });
  let i = "asui-canvas:active-matting-model",
    o = "asui-canvas:active-matting-model-changed",
    r = ["matting-u2netp", "matting-silueta", "matting-isnet-general"],
    n = [
      {
        id: "matting-u2netp",
        name: "轻量抠图",
        badge: "快速",
        description: "用于人物与常见物体的本地背景移除。",
        pickerDescription: "速度优先，适合轮廓清晰的人物和物体。",
        size: "约 4.6 MB",
      },
      {
        id: "matting-silueta",
        name: "均衡抠图",
        badge: "推荐",
        description: "适合人物、商品和普通图片。",
        pickerDescription: "质量与速度平衡，适合人物、商品和普通图片。",
        size: "约 44.2 MB",
      },
      {
        id: "matting-isnet-general",
        name: "精细抠图",
        badge: "精度优先",
        description: "适合头发、半透明边缘和复杂物体；内存占用与推理时间更高。",
        pickerDescription: "细节优先，适合发丝、半透明边缘和复杂物体。",
        size: "约 178.6 MB",
      },
    ],
    l = [
      {
        id: "marking-nano",
        name: "轻量标记",
        badge: "速度优先",
        description: "快速识别照片中的人物、动物和常见物体；不识别界面按钮或文字。",
        pickerDescription: "速度优先，适合主体清晰的照片，不识别 UI 元素。",
        size: "约 3.7 MB",
      },
      {
        id: "marking-small",
        name: "均衡标记",
        badge: "推荐",
        description: "识别照片和插画中的常见物体；不负责拆解 UI 截图。",
        pickerDescription: "质量与速度平衡，适合照片和插画中的物体。",
        size: "约 36 MB",
      },
      {
        id: "marking-medium",
        name: "精细标记",
        badge: "精度优先",
        description: "更准确地识别照片和插画中的常见物体；不识别 UI 图层。",
        pickerDescription: "精度优先，适合复杂照片中的物体，不识别 UI 图层。",
        size: "约 101 MB",
      },
    ],
    s = ["matting-silueta", "matting-u2netp", "matting-isnet-general"];
  function c(e) {
    return "string" == typeof e && r.includes(e);
  }
  function d() {
    try {
      let e = window.localStorage.getItem(i);
      if ("matting-human" === e || "matting-portrait" === e) return "matting-isnet-general";
      return c(e) ? e : null;
    } catch {
      return null;
    }
  }
  function p(e) {
    try {
      (e ? window.localStorage.setItem(i, e) : window.localStorage.removeItem(i),
        window.dispatchEvent(new Event(o)));
    } catch {}
  }
  function m(e, a) {
    return e && a[e] ? e : (s.find((e) => a[e]) ?? null);
  }
};
export default factory;
