# 画板 Huaban

本地运行的 AI 画板，基于 asaicv.com 的前端静态快照和本地 Node.js 适配层。支持画布项目、风格库、文本、图片与视频渠道。仓库包含浏览器运行所用的前端包，而非原站的未编译源码。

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
node serve.mjs 8899
```

打开 `http://127.0.0.1:8899`，选择工作目录，在画板设置中分别填写自己的文本、图片和视频渠道。服务面向本机使用，不要直接暴露到公网。项目与渠道配置不随代码分发。风格首次应用时需要联网读取完整提示词，成功后缓存到本地。

## 测试

```sh
node --test _tools/seedream.test.mjs _tools/test-local-videos.mjs _tools/style-details.test.mjs
```

以上测试使用模拟渠道，不需要真实 Key。请勿将密钥、运行日志、网络抓包、浏览器数据或私人生成素材加入版本控制。
