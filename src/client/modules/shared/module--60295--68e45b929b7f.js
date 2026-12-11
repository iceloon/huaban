// Webpack 60295
const factory = (e, a, t) => {
  t.d(a, { CK: () => r, Cj: () => n, Wq: () => l, iV: () => o, vd: () => s, zQ: () => i });
  let i = "thera-edsr-air",
    o = "seedvr2-realesrgan-photo",
    r = [
      {
        id: "realesrgan-video-1080",
        name: "高清超分",
        badge: "1080p",
        description: "极速提升至 1080p，最长支持 30 秒",
        size: "本机模型",
        pipeline: "realesrgan-frame",
      },
      {
        id: "realesrgan-video-2k",
        name: "超清超分",
        badge: "2K",
        description: "极速提升至 2K 画质，最长支持 30 秒",
        size: "本机模型",
        pipeline: "realesrgan-frame",
      },
    ],
    n = [
      {
        id: i,
        backendId: i,
        name: "Thera EDSR Air",
        badge: "2\xd7",
        size: "14.8 MB",
        pickerDescription: "本机运行，生成 2 倍清晰图片。",
      },
      {
        id: `${o}-2k`,
        backendId: o,
        name: "SeedVR2 + Real-ESRGAN",
        badge: "2K",
        size: "约 2.6 GB",
        pickerDescription: "SeedVR2 恢复细节，Real-ESRGAN 输出 2K。",
        targetEdge: 2560,
      },
      {
        id: `${o}-4k`,
        backendId: o,
        name: "SeedVR2 + Real-ESRGAN",
        badge: "4K",
        size: "约 2.6 GB",
        pickerDescription: "SeedVR2 恢复细节，Real-ESRGAN 输出 4K。",
        targetEdge: 3840,
      },
    ],
    l = "asui:super-resolution-models-changed";
  function s(e) {
    return n.find((a) => a.id === e) ?? n[0];
  }
};
export default factory;
