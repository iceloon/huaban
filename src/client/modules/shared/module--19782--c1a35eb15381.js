// Webpack 19782
const factory = (e, a, s) => {
  s.d(a, { G: () => I });
  var t = s(95155),
    n = s(54747),
    l = s(24459),
    r = s(90630),
    i = s(98500),
    d = s.n(i),
    o = s(73321),
    c = s(12115),
    h = s(89239),
    p = s(70872),
    x = s(82741),
    m = s(32949),
    j = s(45477),
    g = s(29579),
    v = s(52579),
    f = s(11975),
    u = s(31799),
    b = s(40980),
    _ = s(9005);
  function k({ ...e }) {
    return (0, t.jsx)(x.D, { "data-slot": "sheet", ...e });
  }
  function w({ ...e }) {
    return (0, t.jsx)(m.Z, { "data-slot": "sheet-portal", ...e });
  }
  function N({ className: e, ...a }) {
    return (0, t.jsx)(j.X, {
      "data-slot": "sheet-overlay",
      className: (0, b.cn)(
        "fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs",
        e,
      ),
      ...a,
    });
  }
  function y({
    className: e,
    children: a,
    side: s = "right",
    showCloseButton: n = !0,
    overlayClassName: l,
    ...r
  }) {
    return (0, t.jsxs)(w, {
      children: [
        (0, t.jsx)(N, { className: l }),
        (0, t.jsxs)(g.h, {
          "data-slot": "sheet-content",
          "data-side": s,
          className: (0, b.cn)(
            "fixed z-50 flex flex-col gap-4 bg-popover bg-clip-padding text-sm text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
            e,
          ),
          ...r,
          children: [
            a,
            n &&
              (0, t.jsxs)(v.H, {
                "data-slot": "sheet-close",
                render: (0, t.jsx)(h.$, {
                  variant: "ghost",
                  className: "absolute top-3 right-3",
                  size: "icon-sm",
                }),
                children: [
                  (0, t.jsx)(_.A, {}),
                  (0, t.jsx)("span", { className: "sr-only", children: "Close" }),
                ],
              }),
          ],
        }),
      ],
    });
  }
  function z({ className: e, ...a }) {
    return (0, t.jsx)("div", {
      "data-slot": "sheet-header",
      className: (0, b.cn)("flex flex-col gap-0.5 p-4", e),
      ...a,
    });
  }
  function C({ className: e, ...a }) {
    return (0, t.jsx)(f.L, {
      "data-slot": "sheet-title",
      className: (0, b.cn)("font-heading text-base font-medium text-foreground", e),
      ...a,
    });
  }
  function $({ className: e, ...a }) {
    return (0, t.jsx)(u.r, {
      "data-slot": "sheet-description",
      className: (0, b.cn)("text-sm text-muted-foreground", e),
      ...a,
    });
  }
  let S = [
    {
      version: "2.3.1.16",
      date: "2026-11-01",
      changes: [
        "支持图片与视频生成任务并发执行，不再因已有任务锁住提示词输入。",
        "完善多图、视频参考和远程视频提交，自动持久化本地参考帧并校验失败原因。",
        "风格库接入姿势、深度姿势、服装、动画服装、历史服装、人像、表情、发型八类本地素材。",
        "完善创建白模的 480p、720p 分辨率处理和 ECS 首次运行依赖准备。",
        "导演台入口暂置为开发中，保留已有画布数据，待功能完成后再开放。",
      ],
    },
    {
      version: "2.3.1.6",
      date: "2026-10-27",
      changes: [
        "新增图片与视频节点框选多选，支持拖拽框选、Shift 加选和混合媒体选择。",
        "新增视频元素替换、片段重拍、逐帧拉片、动作迁移和 720\xb0 全景扩图节点。",
        "新增智能抠像与视频处理能力，统一节点交互、画布缩放和生成进度反馈。",
        "修复框选状态重复更新导致的页面崩溃，并完善视频生成任务的校验和失败返回。",
      ],
    },
    {
      version: "2.3.1.4",
      date: "2026-10-20",
      changes: [
        "新增管理后台工作台、生成记录、风格与分类管理、系统设置和使用分析。",
        "接入页面访问、画布、风格、生成、视频、创建白模、运镜、导出与关键异常埋点。",
        "打通画布事件、服务端生成记录和后台真实数据统计，并支持匿名留存与创作漏斗。",
        "埋点采用异步批量上报，失败不阻断创作流程，并严格排除提示词、密钥和媒体内容。",
      ],
    },
    {
      version: "2.3.1.3",
      date: "2026-10-18",
      changes: [
        "打通文生、单图、多图和视频参考的视频生成链路，并补全真实任务状态与失败重试。",
        "统一图片、视频和白模生成中的画布进度反馈，完成后平滑显示结果。",
        "修复裁剪、透明切图、抠图偏移、工作空间切换和视频画布尺寸等问题。",
        "完善移动端安全区、弹窗键盘操作、失败恢复和触摸交互。",
        "升级生产依赖并清除已知生产依赖漏洞，增强上线稳定性。",
      ],
    },
    {
      version: "2.3.1.2",
      date: "2026-10-17",
      changes: [
        "优化图片与视频节点的深色视觉、悬浮工具栏和空画布上传体验。",
        "新增创建白模功能，支持提取动作深度并在关联画布上查看实时进度。",
        "新增运镜库与多运镜组合，并打通视频生成、提示词编辑和画布 Agent。",
        "支持拖入、粘贴图片与视频并自动适配比例，修复图片裁剪和重复粘贴问题。",
        "风格应用支持载入完整提示词，便于在生成前继续修改。",
      ],
    },
    {
      version: "2.3.1.1",
      date: "2026-10-14",
      changes: [
        "新增扩图与图片调整，完善切图、抠图、精修和透明图片生成。",
        "风格库新增 12 组、48 张参考图，支持分页浏览。",
        "优化画布 Agent 提示词确认、项目删除和返回首页的响应速度。",
      ],
    },
    {
      version: "2.3.1",
      date: "2026-10-08",
      changes: [
        "新增版本更新日志，集中查看版本功能与体验改进。",
        "新增联系我们弹窗，支持扫码添加阿水客服。",
        "优化正式环境工作空间的首次初始化与恢复体验。",
      ],
    },
    {
      version: "2.3.0",
      date: "2026-10-07",
      changes: [
        "新增项目管理与多画布工作空间。",
        "新增共享资源库、风格库和工作空间设置。",
        "支持服务器工作空间部署，并将工作数据保存在发布目录之外。",
      ],
    },
  ];
  function Z({ open: e, onOpenChange: a }) {
    return (0, t.jsx)(k, {
      open: e,
      onOpenChange: a,
      children: (0, t.jsxs)(y, {
        className: "workspace-v23-release-panel",
        overlayClassName: "workspace-v23-release-overlay",
        side: "right",
        children: [
          (0, t.jsxs)(z, {
            className: "workspace-v23-release-panel__header",
            children: [
              (0, t.jsx)(C, { children: "更新日志" }),
              (0, t.jsx)($, { children: "记录Sub2API的功能更新与体验改进。" }),
            ],
          }),
          (0, t.jsx)("div", {
            className: "workspace-v23-release-panel__list",
            children: S.map((e, a) =>
              (0, t.jsxs)(
                "article",
                {
                  className: "workspace-v23-release",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "workspace-v23-release__meta",
                      children: [
                        (0, t.jsx)("span", {
                          className: "workspace-v23-release__version",
                          children: e.version,
                        }),
                        0 === a
                          ? (0, t.jsx)("span", {
                              className: "workspace-v23-release__current",
                              children: "当前版本",
                            })
                          : null,
                        (0, t.jsx)("time", { dateTime: e.date, children: e.date }),
                      ],
                    }),
                    (0, t.jsx)("ul", {
                      children: e.changes.map((e) => (0, t.jsx)("li", { children: e }, e)),
                    }),
                  ],
                },
                e.version,
              ),
            ),
          }),
        ],
      }),
    });
  }
  let O = [
    {
      src: "/contact/customer-service.jpg",
      alt: "阿水客服微信二维码",
      label: "添加阿水客服",
      description: "扫码添加阿水客服微信，获取一对一支持",
    },
  ];
  function W({ open: e, onOpenChange: a }) {
    return (0, t.jsx)(x.D, {
      open: e,
      onOpenChange: a,
      children: (0, t.jsxs)(m.Z, {
        children: [
          (0, t.jsx)(j.X, { className: "workspace-v23-contact__backdrop" }),
          (0, t.jsxs)(g.h, {
            className: "workspace-v23-contact__dialog",
            children: [
              (0, t.jsx)(v.H, {
                className: "workspace-v23-contact__close",
                "aria-label": "关闭",
                children: (0, t.jsx)(_.A, { size: 18, "aria-hidden": "true" }),
              }),
              (0, t.jsxs)("header", {
                className: "workspace-v23-contact__header",
                children: [
                  (0, t.jsx)(f.L, {
                    className: "workspace-v23-contact__title",
                    children: "联系我们",
                  }),
                  (0, t.jsx)(u.r, {
                    className: "workspace-v23-contact__description",
                    children: "扫码添加阿水客服微信，获取一对一支持。",
                  }),
                ],
              }),
              (0, t.jsx)("div", {
                className: "workspace-v23-contact__channels",
                children: O.map((e) =>
                  (0, t.jsxs)(
                    "section",
                    {
                      className: "workspace-v23-contact__channel",
                      children: [
                        (0, t.jsx)("div", {
                          className: "workspace-v23-contact__image-wrap",
                          children: (0, t.jsx)("img", { src: e.src, alt: e.alt }),
                        }),
                        (0, t.jsx)("h3", { children: e.label }),
                        (0, t.jsx)("p", { children: e.description }),
                      ],
                    },
                    e.label,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
    });
  }
  let A = [
    { href: "/projects", label: "首页", icon: r.wfdk },
    { href: "/styles", label: "风格库", icon: r.Ql31 },
    { href: "/assets", label: "资源库", icon: r.L5rS },
    { href: "/projects?tab=settings", label: "设置", icon: r.AU2G },
  ];
  function I({ children: e, workspaceName: a, onSwitchWorkspace: s, onOpenChangelog: i }) {
    let [x, m] = (0, c.useState)(!1),
      [j, g] = (0, c.useState)(!1),
      v = (0, o.usePathname)() ?? "",
      f = (0, o.useSearchParams)(),
      u = f?.get("tab");
    return (0, t.jsxs)("div", {
      className: "workspace-v23-shell",
      children: [
        (0, t.jsxs)("header", {
          className: "workspace-v23-shell__header",
          children: [
            (0, t.jsxs)("div", {
              className: "workspace-v23-shell__brand",
              title: `${a} \xb7 Sub2API`,
              children: [
                (0, t.jsxs)("picture", {
                  className: "workspace-v23-shell__logo-picture",
                  children: [
                    (0, t.jsx)("source", {
                      media: "(max-width: 720px)",
                      srcSet: "/brand/asui-canvas-icon.svg?v=sub2api1",
                    }),
                    (0, t.jsx)("img", {
                      className: "workspace-v23-shell__logo",
                      src: "/brand/asui-canvas-logo.svg?v=sub2api1",
                      alt: "Sub2API",
                    }),
                  ],
                }),
                (0, t.jsx)("div", {
                  className: "workspace-v23-shell__brand-copy",
                  "aria-hidden": "true",
                  children: (0, t.jsx)("strong", { children: "Sub2API" }),
                }),
              ],
            }),
            (0, t.jsx)("nav", {
              className: "workspace-v23-shell__nav",
              "aria-label": "工作空间导航",
              children: A.map((e) => {
                var a;
                return (0, t.jsxs)(
                  p.m_,
                  {
                    children: [
                      (
                        "/projects?tab=settings" === (a = e.href)
                          ? "/projects" === v && "settings" === u
                          : "/projects" === a
                            ? "/projects" === v && "settings" !== u
                            : v === a || v.startsWith(`${a}/`)
                      )
                        ? (0, t.jsx)(p.k$, {
                            render: (0, t.jsx)(l.YM, {
                              className: "workspace-v23-shell__nav-current",
                              preset: "silver",
                              theme: "dark",
                              strength: 0.9,
                              disableGlow: !0,
                              children: (0, t.jsxs)(d(), {
                                href: e.href,
                                className: "workspace-v23-shell__nav-link",
                                "aria-label": e.label,
                                "aria-current": "page",
                                children: [
                                  (0, t.jsx)(n.n, { icon: e.icon, size: 18, strokeWidth: 1.7 }),
                                  (0, t.jsx)("span", {
                                    className: "workspace-v23-shell__label",
                                    children: e.label,
                                  }),
                                ],
                              }),
                            }),
                          })
                        : (0, t.jsx)(p.k$, {
                            render: (0, t.jsxs)(d(), {
                              href: e.href,
                              className: "workspace-v23-shell__nav-link",
                              "aria-label": e.label,
                              children: [
                                (0, t.jsx)(n.n, { icon: e.icon, size: 18, strokeWidth: 1.7 }),
                                (0, t.jsx)("span", {
                                  className: "workspace-v23-shell__label",
                                  children: e.label,
                                }),
                              ],
                            }),
                          }),
                      (0, t.jsx)(p.ZI, { children: e.label }),
                    ],
                  },
                  e.href,
                );
              }),
            }),
            (0, t.jsxs)("div", {
              className: "workspace-v23-shell__actions",
              children: [
                (0, t.jsxs)(p.m_, {
                  children: [
                    (0, t.jsx)(p.k$, {
                      render: (0, t.jsxs)(h.$, {
                        type: "button",
                        variant: "ghost",
                        "aria-label": "更换工作空间",
                        onClick: () => void s(),
                        children: [
                          (0, t.jsx)(n.n, { icon: r.Em3S, size: 18, strokeWidth: 1.7 }),
                          (0, t.jsx)("span", {
                            className: "workspace-v23-shell__label",
                            children: "更换工作空间",
                          }),
                        ],
                      }),
                    }),
                    (0, t.jsx)(p.ZI, { children: "更换工作空间" }),
                  ],
                }),
                (0, t.jsxs)(p.m_, {
                  children: [
                    (0, t.jsx)(p.k$, {
                      render: (0, t.jsxs)(h.$, {
                        type: "button",
                        variant: "ghost",
                        "aria-label": "更新日志",
                        onClick: () => {
                          (m(!0), i());
                        },
                        children: [
                          (0, t.jsx)(n.n, { icon: r.uCQi, size: 18, strokeWidth: 1.7 }),
                          (0, t.jsx)("span", {
                            className: "workspace-v23-shell__label",
                            children: "更新日志",
                          }),
                        ],
                      }),
                    }),
                    (0, t.jsx)(p.ZI, { children: "更新日志" }),
                  ],
                }),
                (0, t.jsxs)(p.m_, {
                  children: [
                    (0, t.jsx)(p.k$, {
                      render: (0, t.jsxs)(h.$, {
                        type: "button",
                        variant: "ghost",
                        "aria-label": "联系我们",
                        onClick: () => g(!0),
                        children: [
                          (0, t.jsx)(n.n, { icon: r.XxRh, size: 18, strokeWidth: 1.7 }),
                          (0, t.jsx)("span", {
                            className: "workspace-v23-shell__label",
                            children: "联系我们",
                          }),
                        ],
                      }),
                    }),
                    (0, t.jsx)(p.ZI, { children: "联系我们" }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, t.jsx)("div", { className: "workspace-v23-shell__content", children: e }),
        (0, t.jsx)(Z, { open: x, onOpenChange: m }),
        (0, t.jsx)(W, { open: j, onOpenChange: g }),
      ],
    });
  }
};
export default factory;
