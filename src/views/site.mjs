// Shared by the HTML head and React Flight metadata records.
export const site = {
  lang: "zh-CN",
  htmlClass: "__variable_178a67 __variable_f6976f dark h-full antialiased",
  bodyClass: "min-h-full flex flex-col",
  title: "Sub2API · AI Image Workspace",
  description: "在无限画布中生成、标注并迭代图片。",
  viewport:
    "width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content",
  themeColor: "#101012",
  scheme: "dark",
  icons: [
    {
      rel: "shortcut icon",
      href: "/brand/asui-canvas-icon.svg?v=sub2api1",
    },
    {
      rel: "icon",
      href: "/favicon.ico?sub2api1",
      type: "image/x-icon",
      sizes: "16x16",
    },
    {
      rel: "icon",
      href: "/brand/asui-canvas-icon.svg?v=sub2api1",
    },
    {
      rel: "apple-touch-icon",
      href: "/brand/asui-canvas-icon.svg?v=sub2api1",
    },
  ],
};

// Old navigation responses contain mojibake; the HTML had already been relabeled.
// Keep them separate to replay the original client without silently rewriting the wire.
export const navigationText = {
  title: "é˜¿æ°´ç”»å¸ƒ Â· AI Image Workspace",
  description: "åœ¨æ— é™ç”»å¸ƒä¸­ç”Ÿæˆã€æ ‡æ³¨å¹¶è¿­ä»£å›¾ç‰‡ã€‚",
};
