// Webpack 28835
const factory = (e, t, a) => {
  a.d(t, { M: () => r });
  var i = a(14569),
    n = a(26769);
  async function r(e) {
    let t = e.job,
      a = (a) => {
        ((t = a), e.onUpdate?.(t));
      };
    for (;;) {
      if (e.signal?.aborted) return t;
      let r = (0, n.MR)(t);
      if (!r) return t;
      a((0, n.Y6)(t, r.id));
      let s = r.id === t.backgroundTask.id,
        o = s ? null : r,
        l = r.lastQuality,
        c = s
          ? (function ({ sourceSize: e, removals: t }) {
              return `[ASUI AI Slice Background Prompt ${i.Jy}]
这张参考图是带红色框选标注的完整原图，红色线框只是机器可读的删除范围标记，不是原图内容。
帮我去掉这张图中每一个红色框框住的${(t.length, "元素")}，并自然补充每个被移除区域的背景。所有红框都必须处理，不能漏掉任何一个。
最终结果中不得保留红色线框、红色像素或被框选元素的残留。除红框和框内目标元素外，其他内容必须保持不变。
只使用红框周围真实存在的纹理、颜色、光照和结构进行补全；不要模糊整张图，不要重绘框外内容，不要新增人物、文字、图标、装饰或阴影。
不改变原图的尺寸、比例和其他内容，严格保持 ${e.width} \xd7 ${e.height}px。
背景结果必须是完整的原图画布，不要裁切成局部，不要输出透明棋盘格，不要输出说明或多个版本。
只返回处理后的完整背景图。`;
            })({
              sourceSize: t.sourceImageSize,
              removals: t.tasks.map((e) => ({ name: e.name, rect: e.sourceRect })),
            })
          : (function ({ type: e, sourceRect: t }) {
              return [
                `[ASUI AI Slice Prompt ${i.zU}]`,
                "你正在执行严格的参考图生图（image-to-image）和高保真视觉资产复刻，不是自由创作，也不得重新设计。",
                "第一张且唯一一张参考图就是用户在画布上框选出的局部截图，是本次图生图的唯一主参考和最高优先级依据。截图外没有任何可供参考的内容，不要索取、推断或依赖整张原图。",
                `唯一目标：严格复刻这张局部截图中的一个${"icon" === e ? " Icon" : "text" === e ? "效果文字元素" : "图片主体"}，不要根据常识、名称或界面上下文重新设计。`,
                `局部参考图尺寸：${t.width} \xd7 ${t.height}px。输出目标尺寸：${t.width} \xd7 ${t.height}px 的比例。`,
                "严格参考并保持截图中主体的视觉风格、视觉占比、轮廓、宽高比例、朝向、姿态、内部结构、主色、辅色、渐变、材质、原有描边、阴影、光照方向和所有可见细节。",
                ...("image" === e
                  ? [
                      "将复刻后的完整图片水平、垂直居中放置在输出画布正中央，使用 contain 逻辑完整适配，不得中心裁切、拉伸或压缩。",
                      "图片的全部边缘、圆角和内容必须完整可见；如果参考图本身填满框选区域，完整图片边界可以保持与输出边缘贴合，但任何内部内容都不得被裁切。",
                      "只保留完整图片本体，不要额外扩展透明画布；系统会在生成后自动移除多余透明区域。",
                    ]
                  : [
                      "将复刻后的元素水平、垂直居中放置在输出画布正中央，元素的视觉中心必须与画布中心对齐。",
                      "元素必须完整可见，不得被上、下、左、右任何画布边缘裁切，不得缺角、断边或超出画布。",
                      "只保留元素本体和必要的抗锯齿边缘，不要制造大面积透明留白；系统会在生成后按 Alpha 边界自动紧裁。",
                      "保持原元素自身的宽高比例，不得拉伸、压缩、旋转或缺失任何部分；元素的实际显示尺寸由画布图层精确控制。",
                    ]),
                ...("image" === e
                  ? [
                      "这是图片图层：严格复刻这张局部截图中的完整摄影、插画或 Banner，不得重新构图、补充内容或拆成零散物体。截图内出现的墙面、桌面、风景、纹理、阴影和固有底色都属于图片本体。",
                      "截图边界就是唯一取样范围；保持截图中的视觉风格、圆角、边界、比例、内容和画面一致，不需要做任何额外添加。",
                      "如果截图中的图片具有圆角，圆角外区域必须是真实透明像素；不要用白色、黑色、纯色或棋盘格伪装透明。",
                      "图片主体必须完整可见，不得被输出画布边缘裁切、拉伸或压缩。",
                    ]
                  : "text" === e
                    ? [
                        "这是不可编辑的效果文字图层：只保留截图中的原文字字形及其原有的字号、字重、颜色、材质、描边和阴影，必须保持文案字符完全一致。不要把文字改成可编辑文本，也不要替换、翻译或纠正文字。",
                        "文字之外的页面底色必须透明，但不得新增原图不存在的描边、发光、底板或装饰。",
                      ]
                    : [
                        "这是 Icon 图层：只保留截图中的 Icon 本体及原有的内部填充、描边和阴影；Icon 内部原有的镂空和透明区域必须保留。",
                        "Icon 之外的白色、灰色、纯色或界面背景不属于主体，必须透明，不得借此改变 Icon 的边界和占比。",
                      ]),
                "输出一个高清、尽可能接近 4K 级细节质量的 PNG；在模型像素预算允许的范围内保留原生细节和清晰边缘，不要通过扩大透明画布冒充 4K。只包含这一项素材并使用真实 RGBA 透明通道；元素以外的所有像素 Alpha 必须为 0。",
                "禁止白底、黑底、纯色底、棋盘格、展示底板、额外外轮廓、光晕、水印、边框、说明文字和任何新增元素。",
                "禁止美化、简化、替换、风格迁移、补画不存在的内容，或根据常识重新解释参考内容。",
                "只返回一个最终透明素材，不返回多个版本、拼图或说明。",
              ].join("\n");
            })({
              name: o.name,
              type: o.type,
              sourceRect: o.sourceRect,
              sourceSize: t.sourceImageSize,
            }),
        d = l
          ? (function (e, t) {
              let a = Object.entries(t.metrics)
                .map(([e, t]) => `${e}=${t}`)
                .join(", ");
              return [
                e,
                "",
                "这是第二次且最后一次尝试。第一次输出未通过质量校验，必须只修正下面的失败项，不得放松原始约束：",
                `失败代码：${t.codes.join(", ") || "unknown"}`,
                `失败说明：${t.summary}`,
                a ? `检测指标：${a}` : "",
                a
                  ? "如果指标包含参考主体与结果主体的宽高占比，必须按比例差精确放大或缩小主体，并把 x/y 中心偏移修正为 0。"
                  : "",
                "再次输出前逐项核对失败原因；如果无法严格满足，也不要用近似设计替代参考元素。",
              ]
                .filter(Boolean)
                .join("\n");
            })(c, l)
          : c,
        m =
          e.apiConfig.textBaseUrl && e.apiConfig.textApiKey && e.apiConfig.textModel
            ? {
                textBaseUrl: e.apiConfig.textBaseUrl,
                textApiKey: e.apiConfig.textApiKey,
                textModel: e.apiConfig.textModel,
              }
            : void 0,
        p = new AbortController(),
        u = Math.max(1, e.attemptTimeoutMs ?? 6e5),
        h = !1,
        g = () => p.abort(e.signal?.reason);
      e.signal?.addEventListener("abort", g, { once: !0 });
      let f = setTimeout(() => {
        ((h = !0), p.abort(new DOMException("AI 切图单项超时", "TimeoutError")));
      }, u);
      try {
        let i = s
            ? null
            : (function (e, t) {
                let a = Math.min(
                    Math.min(8, Math.max(2, 512 / Math.max(1, Math.min(e, t)))),
                    1024 / Math.max(e, t),
                  ),
                  i = Math.max(1, Math.round(e * a)),
                  n = Math.max(1, Math.round(t * a));
                return (
                  i > 3 * n && (i = Math.max(1, 3 * n)),
                  n > 3 * i && (n = Math.max(1, 3 * i)),
                  { width: i, height: n }
                );
              })(o.sourceRect.width, o.sourceRect.height),
          l = o ? e.referenceByCandidateId[o.candidateId] : void 0,
          c = await e.dependencies.generate({
            apiConfig: e.apiConfig,
            prompt: d,
            width: s ? t.sourceImageSize.width : i.width,
            height: s ? t.sourceImageSize.height : i.height,
            sourceImageSrc: s
              ? (e.annotatedSourceImageSrc ?? e.sourceImageSrc)
              : (l ?? e.sourceImageSrc),
            trimTransparentPadding: !s,
            signal: p.signal,
            referenceImageSrcs: [],
          }),
          u =
            !1 === e.verifyQuality
              ? {
                  passed: !0,
                  score: 1,
                  codes: [],
                  summary: "审核临时关闭，保留原始 AI 生成结果",
                  metrics: {},
                }
              : s
                ? await e.dependencies.verifyBackground({
                    sourceImageSrc: e.sourceImageSrc,
                    generatedImageSrc: c.src,
                    removalRects: t.tasks.map((e) => e.sourceRect),
                    visionConfig: m,
                    signal: p.signal,
                  })
                : await e.dependencies.verifyElement({
                    generatedImageSrc: c.src,
                    expectedAspectRatio: o.sourceRect.width / o.sourceRect.height,
                    layerType: o.type,
                    forbiddenChromaKey: c.chromaKey,
                    referenceImageSrc: e.referenceByCandidateId[o.candidateId],
                    visionConfig: m,
                    signal: p.signal,
                  });
        a(u.passed ? (0, n.CN)(t, r.id, c) : (0, n.OW)(t, r.id, u));
      } catch (i) {
        if (e.signal?.aborted) return t;
        a(
          (0, n.wc)(
            t,
            r.id,
            h
              ? `AI 切图单项生成或校验超时（${Math.round(u / 1e3)} 秒）`
              : i instanceof Error
                ? i.message
                : "AI 切图生成失败",
          ),
        );
      } finally {
        (clearTimeout(f), e.signal?.removeEventListener("abort", g));
      }
    }
  }
};
export default factory;
