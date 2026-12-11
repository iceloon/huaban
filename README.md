# Sub2API

本地运行的 AI 画板，支持项目、风格库和独立的文本、图片、视频渠道。**本分支是从发行版重建的可编辑源码工程，不是 asaicv.com 的原始 Next.js/TypeScript 仓库。** 旧镜像版保留在 [历史版本 `6af9317`](https://github.com/iceloon/huaban/tree/6af9317)。

## 开发从哪里开始？

| 想修改什么 | 源码入口 |
| --- | --- |
| 工作空间选择、重新授权、风格分类与搜索界面 | [WorkspaceChooser.jsx](src/components/WorkspaceChooser.jsx)、[StyleLibraryFilters.jsx](src/components/StyleLibraryFilters.jsx) |
| 风格详情、提示词和参考图如何带入画板 | [style-catalog.mjs](src/features/style-catalog.mjs)、[style-prompt.mjs](src/features/style-prompt.mjs) |
| 视频任务首次查询时间、轮询、恢复和重试 | [video-tasks.mjs](src/features/video-tasks.mjs)；创建任务与查询状态是不同操作 |
| 项目路由、页面布局和样式 | [路由声明](src/views/routes.mjs)、[页面模板与 Flight 说明](src/views/README.md)、[CSS 入口](src/styles/entries.mjs) |
| 画布引擎、素材库、设置、Agent 及兼容模块 | [前端源码导航](src/client/README.md)（按页面、模块编号和导出定位） |
| 本地模型接口 | [文本](local-agent.mjs)、[图片](local-images.mjs)、[视频](local-videos.mjs)、[HTTP 入口](serve.mjs) |

JSX 组件和业务模块接在实际页面上，不是演示代码。其余兼容代码从已有包按模块拆出，保留了部分短变量名、数字依赖与第三方运行时；原作者的类型、注释、文件结构和远端后端实现没有随网页发布。构建从 `src/` 生成 `dist/`，不读取历史提交、不下载原站页面，也不需要模型 Key。

## 界面预览

**画板编辑器**：左侧管理图层，中间编辑画布，右侧使用 AI 对话。

![新建项目的画板编辑器，包含图层栏、画布工具栏和 AI 对话面板](docs/screenshots/canvas.webp)

**风格库**：按分类浏览或搜索，点击卡片上的「应用」即可把风格提示词带到画板。

![风格库中的分类筛选、搜索框和带有应用按钮的风格卡片](docs/screenshots/styles.webp)

<details>
<summary>首次启动：选择本地工作空间</summary>

![工作空间选择页，点击「选择文件夹」指定创作文件的保存位置](docs/screenshots/workspace.webp)

</details>

## 启动

使用 Node.js 24，在仓库根目录执行：

```sh
npm ci
npm run build
npm start               # 默认 http://127.0.0.1:8899
```

修改源码后重新运行 `npm run build` 并刷新浏览器；修改服务端代码后还需重启服务。`dist/` 是本地构建目录，不应提交。仓库保留风格素材、字体及本地接口适配器。

打开 `http://127.0.0.1:8899`，选择工作目录，在画板设置中分别填写自己的文本、图片和视频渠道。服务面向本机使用，不要直接暴露到公网。项目与渠道配置不随代码分发。风格首次应用时需要联网读取完整提示词，成功后缓存到本地。

### 修改已添加模型的类型

打开 **设置 → AI 渠道 → 编辑渠道**，在已选模型旁把「自动」改为「视频」「生图」「文本 / Agent」或「音频」，然后点 **保存**。手动类型只对当前渠道里的该模型生效，重新拉取模型列表后仍然保留；切回「自动」会重新使用渠道信息和模型名识别。若要设为默认视频模型，在 **设置 → 通用 → 视频生成** 中选择它。

模型分类只影响模型在哪个选择器中出现；手动标成「视频」不会为其他模型接入生成协议。本地适配器按模型使用 One2API 的对应接口：

- **Seedance、MiniMaxH3**：使用 Ark 任务接口。
- **Grok Imagine Video（含 1.5）**：使用 `POST /v1/videos/generations` 创建任务，再用回执中的 `request_id` 查询 `GET /v1/videos/{id}`。支持文字或文字加一张参考图（可用内联图片）；不支持多张参考图、视频参考或取消上游任务。

## 测试

```sh
npm run build && npm test

# 可选：用独立 Chrome 配置和模拟详情接口检查跨页面风格应用
npm ci --prefix _tools
CHROME_BIN=/path/to/chrome node _tools/check-source-ui.mjs
CHROME_BIN=/path/to/chrome node _tools/check-model-types.mjs
```

以上测试使用模拟渠道，不需要真实 Key。请勿将密钥、运行日志、网络抓包、浏览器数据或私人生成素材加入版本控制。
