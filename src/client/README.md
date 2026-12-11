# 客户端源码：从哪个文件开始改？

`modules/` 中一个文件就是一个可编辑的 webpack 工厂，不是一份完整的 chunk。文件是普通 ES 模块：`const factory = (module, exports, require) => { ... }; export default factory;`。实际形参沿用发行包中的短名；第三个参数是 webpack 加载器。构建器用 Acorn 取初始化表达式，放回注册表，在浏览器原来的脚本作用域和严格模式下运行。**改文件内的函数即可改变页面行为，不需要改原始抓包。** 文件名末尾的 digest 是来源指纹，改代码后不需要手动改名。

## 先看这些模块

| 页面或功能 | 建议从这里读 | 代码中的依据 |
| --- | --- | --- |
| `/projects/[projectId]` → 画板 | [项目详情入口](modules/routes/project-detail/project-detail-page--12546--5ed160e02126.js) → [主画板宿主](modules/canvas/project-canvas-host--40339--958ec31da9c5.js) | 前者读取项目、处理失效地址，向 `ProjectCanvasHost` 传 `projectId / canvasId`。原始宿主中 `iJ` 处理视频任务轮询；`iZ` 发起生成请求。 |
| AI 画板与 Agent | [AiCanvas](modules/canvas/ai-canvas--49540--b764c1f6e59c.js)、[CanvasAgentShell](modules/canvas/canvas-agent-shell--95072--e1930b806258.js) | 前者还导出 `exportAgentCanvasContextSnapshot`；后者处理对话会话和任务。 |
| `/styles` → 在画板应用风格 | [风格库页面](modules/routes/styles/style-library-page--9922--1884eb2595cc.js) → [页面侧风格桥](modules/styles/style-application--1171--f7822e3a86e9.js)；[画板侧风格桥](modules/styles/style-application--1171--0dd3bd827673.js) → [面板控件](modules/canvas/camera-motion-and-style-controls--91873--4bf97657de94.js) | 页面保存收藏；桥以 `asui-pending-applied-style` 持久化并派发 `asui-style-library-applied`。面板中可定位消费选择的回调。两侧桥的 ID 都是 `1171`，源码不是同一份。 |
| `/assets` | [AssetLibrary](modules/routes/assets/asset-library--32130--e6faf0dc5a8c.js) | 素材分类、查看模式与资产持久化。 |
| `/projects`、`/` | [项目列表](modules/routes/projects/project-home--52183--1c3b1bd3038c.js)、[首页入口](modules/routes/home/workspace-entry-router--37714--d427d7c1260f.js) | 搜索 `ProjectHome` 或 `WorkspaceEntryRouter`。 |
| 工作区状态 | [WorkspaceProvider](modules/workspace/workspace-provider--73885--7e4a4c1af17f.js) | 会话状态、项目与资产访问的上下文；各页面由 Gate 决定渲染时机。 |
| webpack 加载、入口顺序 | [加载器](runtime/webpack-loader.js)、[项目详情启动](runtime/startup/project-detail.js)、[Next 主入口启动](runtime/startup/next-main-app.js) | 注册队列、懒加载 chunk 路径及 `require.O` 调度；它们不是页面组件。 |

## 索引与变体

- [完整索引](index.json)：`routes` 列出五个页面、共享布局和 Next 主入口；`variants[id]` 给出同 ID 不同工厂；`modules[]` 提供每个工厂的来源 chunk、原始 UTF-16 范围、可见导出、直接 `require(id)` 候选、`/api/...` 及 `asui...` 字面量。单独出现字面量不证明网络可达；动态调用、别名和短名遮蔽会影响静态索引。
- [构建清单](manifest.json)：`chunks[]` 严格保留输出路径、数字 ID/顺序、指令序言、启动表达式、发行件指纹。查一个具体 chunk 时，应取它自己的 `modules: [[id, source], ...]`，不要用全局“最后一个 ID 获胜”。
- 完全相同的工厂源码跨 chunk/ID 共用一份；相同 ID 即便只差局部变量拼写，也保留独立源码。无可靠导出/语义证据时用 `module--ID--摘要.js`，不伪造原项目名。路由目录和可读名字是分析标签，不是恢复出来的原始 TSX 路径。原有紧凑变量、JSX 运行时调用和数字依赖仍保留在基线工厂中。

例如，用 `jq` 从索引查询，而不是到 1,004 个文件中猜：

```sh
jq -r '.variants["1171"][]' src/client/index.json
jq -r '.modules[] | select(.namedExports | index("ProjectCanvasHost")) | .source' src/client/index.json
jq -r '.modules[] | select(.apiLiterals | index("/api/videos/generate")) | .source' src/client/index.json
```

## 构建和复验

```sh
# 从仓库根运行。目标目录本身对应 /_next/static/chunks，不是站点根。
node scripts/build-client.mjs dist/_next/static/chunks
# 程序接口：import { buildClient } from './scripts/build-client.mjs'; await buildClient(dir)

# 对照原始采集的结构指纹；提炼逻辑、引入 @huaban/... 后，相应差异是预期的。
node scripts/build-client.mjs --check-baseline
# 如要单独审阅已写业务模块的差异，用 --diff-baseline。它列出每个变化的路径及摘要。
node scripts/build-client.mjs --diff-baseline

# 可选维护工具，非构建依赖。只导入到一个尚不存在的源码目录，防止覆盖手工编辑。
node scripts/import-client.mjs _next/static/chunks /path/to/new-client-src
```

构建只读源码清单、引用的工厂、启动程序和真实的响应文本，不访问 Git、网络、原始 chunk，也不执行源工厂。新增业务若使用第三个形参直接请求字符串 ID（例如 `a("@huaban/style-prompt")`），构建器只在含该调用的 chunk 内加上由项目 `featureFactories()` 返回的对应工厂。

### 初始还原的验证记录（业务提炼前）

| 项目 | 实际结果 |
| --- | ---: |
| 递归输出路径 | 66 / 66 |
| webpack 注册脚本 / 独立脚本（webpack 本体、polyfills） | 57 / 2 |
| 完整程序 AST 与原件相同 | 59 / 59 |
| 名为 `.js`、正文实为 `Not Found` 的响应 | 7 / 7 逐字节相同，没有当作 JS 解析 |
| 注册次数 / 不同数字 ID / 实际工厂源文件 | 1,013 / 953 / 1,004 |
| 多内容版本的数字 ID | 35 |
| 通过 Prettier 格式化及工厂 AST 校验 | 1,004 / 1,004 |

独立验证用 Node 24 权限模式只读构建脚本、源码和锁定依赖，确认主动读取原 chunk 报 `ERR_ACCESS_DENIED`，再实际写出全套资源。另一个进程按相对路径对照原目录，使用 Acorn 比较整程序（排除起止坐标和 Literal 原始拼写，保留标签模板的 raw、指令、正则与语法结构）；非脚本直接对比响应。按排序后 `路径:输出UTF8字节的SHA256`、以换行连接不加末尾换行，得到基线树摘要 `3d3e9c697942f633b68d3de044f92e0a53b9593db02a052da2d4ae8281c70620`。JS 格式和字节与压缩原件不同，此证明不是浏览器交互或在线服务测试。7 个缺失响应标为 `kind: "missing-response"`，构建复现原正文；HTTP 状态应由服务器决定。

REA 另对真实的风格路由 chunk 做了不执行代码的静态检查：源解析完成，用 AST 识别 webpack 工厂；保留的主证据 ID 为 `ev_cfe39ccc1756d8bd9f0dc3535557a9023ab4f2ac361deaaee715e4667da82b4c`。该源单独不产生经其识别的路由候选；上面的路径来自已捕获的 App Router 文件位置，而不是对整个站点路由的推断。

### 厂商信息

[core-js polyfills](vendor/core-js-polyfills.js#L187-L189) 保留了 `© 2014-2024 Denis Pushkarev`、版本化 LICENSE 链接及上游地址。React Flow 的归属链接、[tldraw](modules/vendor/tldraw-editor--35614--0131381c30aa.js) 与 [Three.js](modules/vendor/three-core--97650--3c1b24b7c230.js) 的包标识/版本、内嵌程序的字符串和模板原值均保留。59 个有效输入脚本中 Acorn 读到的 JavaScript 注释数为 0，采集中没有单独的 `LICENSE` sidecar；这些事实不表示依赖没有许可证，也不据此补写或替换厂商的声明。
