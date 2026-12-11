# 页面与 Flight 兼容层

此处是可编辑的静态首屏和 App Router 兼容协议，不是原站的 Next.js 服务端源码。浏览器接管首屏后仍运行原客户端引擎。

- `routes.mjs`：6 个页面模型、HTML 别名、模块导出、CSS、预取策略与 RSC 路由；`settings` 分别保留有/无 `?dpl` 的两个版本。`canvas` 的 `__PROJECT_ID__` 由现有服务在请求时替换。
- `templates/document.html` 与 `templates/first-run.html`：文档和等候画面。`document.mjs` 插入资源、预加载和首屏 Flight 脚本。每一行是完整标记或占位符；渲染时去除模板行间缩进，以保留 React 水合标记的位置。
- `site.mjs`：页面标题、说明、图标、主题及视口；HTML 和内联 Flight 共用。历史导航响应中已有的不同文案与编码保留在 `navigationText`。
- `client-assets.mjs`：旧客户端加载所需的 chunk 文件名以及有序依赖。模块号、资源 URL 和导出名属于引擎接口；修改时需与客户端对应。
- `flight/routes/`：首页/项目、图库/风格库、动态画布的模型。`flight/writer.mjs` 和 `flight/boundaries.mjs` 负责共享布局、边界、预取和序列化。流控制帧可复用行号，绝不要把整份响应按键排序或合并为对象。
- `../styles/entries.mjs`：9 个原始请求文件名映射到具名 CSS 源文件。有序拼接，`components` 层只包裹一次。可在对应页面/组件目录中修改选择器和声明。模块哈希类名也属于旧引擎接口。

在仓库根目录单独构建页面时，传入**独立输出目录**（与源目录分开）：

```sh
node --input-type=module -e 'import {buildViews} from "./scripts/build-views.mjs"; await buildViews(process.argv[1])' "$(mktemp -d)"
```

该步骤只需 Node 内置模块和本目录、样式目录内的源文件；不抓取网页、不查 Git、不读旧 HTML/RSC/CSS。构建结果有 12 个 HTML、5 个 Flight 文本、1 个从实际响应字节数派生的索引、9 个 CSS。它不生成被这些页面引用的 JavaScript、字体或媒体；它们由整站构建的其他阶段处理。
