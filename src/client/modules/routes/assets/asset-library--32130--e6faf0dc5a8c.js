// Webpack 32130 · AssetLibrary: category filters and asset management
const factory = (e, s, a) => {
  "use strict";
  a.d(s, { AssetLibrary: () => P });
  var t = a(95155),
    r = a(82741),
    i = a(32949),
    l = a(45477),
    n = a(29579),
    o = a(11975),
    c = a(52579),
    d = a(31139),
    u = a(69894),
    p = a(90469),
    h = a(56385),
    m = a(8613),
    x = a(83227),
    v = a(90630),
    b = a(54747),
    y = a(12115),
    g = a(89239),
    j = a(60529),
    w = a(29991),
    k = a(19782),
    f = a(73885);
  let _ = [
      { label: "全部", icon: v.ynXw },
      { label: "角色", icon: v.nysq },
      { label: "场景", icon: v.ExNZ },
      { label: "商品", icon: v.IJjw },
      { label: "风格", icon: v.BZII },
    ],
    N = { image: "图片", video: "视频", markdown: "Markdown", prompt: "提示词" },
    C = "asui-workspace-v23-assets",
    S = "asui-workspace-v23-asset-categories",
    W = "asui-workspace-v23-asset-view-mode";
  function $(e) {
    return e.type.startsWith("image/") || e.type.startsWith("video/")
      ? new Promise((s) => {
          let a = new FileReader();
          ((a.onload = () => s("string" == typeof a.result ? a.result : null)),
            (a.onerror = () => s(null)),
            a.readAsDataURL(e));
        })
      : Promise.resolve(null);
  }
  function z(e) {
    return "image" === e ? v.ExNZ : "video" === e ? v.AWL8 : "prompt" === e ? v.NuNS : v.JS86;
  }
  function R({
    asset: e,
    selected: s,
    deleting: a,
    batchMode: r,
    copied: i,
    viewMode: l,
    onCopy: n,
    onEdit: o,
    onDelete: c,
    onSelect: d,
  }) {
    let u = (0, t.jsxs)("span", {
      className: "workspace-v23-asset-card__card-actions",
      children: [
        "prompt" === e.type
          ? (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)("button", {
                  type: "button",
                  title: "复制",
                  "aria-label": "复制",
                  onClick: () => n(e),
                  children: (0, t.jsx)(b.n, { icon: v.efah, size: 15, strokeWidth: 1.7 }),
                }),
                (0, t.jsx)("button", {
                  type: "button",
                  title: "编辑",
                  "aria-label": "编辑",
                  onClick: () => o(e),
                  children: (0, t.jsx)(b.n, { icon: v.NBy_, size: 15, strokeWidth: 1.7 }),
                }),
              ],
            })
          : null,
        (0, t.jsx)("button", {
          type: "button",
          title: "删除",
          "aria-label": "删除",
          onClick: () => c(e),
          children: (0, t.jsx)(b.n, { icon: v.iG$w, size: 15, strokeWidth: 1.7 }),
        }),
      ],
    });
    return "list" === l
      ? (0, t.jsxs)("div", {
          className: "workspace-v23-asset-card-wrap",
          children: [
            (0, t.jsxs)("article", {
              className: `workspace-v23-asset-card is-list${s ? " is-selected" : ""}${a ? " is-deleting" : ""}`,
              children: [
                (0, t.jsxs)("div", {
                  className: "workspace-v23-asset-card__list-preview",
                  children: [
                    "prompt" === e.type
                      ? (0, t.jsx)(b.n, { icon: v.NuNS, size: 16, strokeWidth: 1.6 })
                      : e.previewUrl && "markdown" !== e.type
                        ? "video" === e.type
                          ? (0, t.jsx)("video", { src: e.previewUrl, muted: !0, playsInline: !0 })
                          : (0, t.jsx)("img", { src: e.previewUrl, alt: "" })
                        : (0, t.jsx)(b.n, { icon: z(e.type), size: 16, strokeWidth: 1.6 }),
                    r
                      ? (0, t.jsx)("button", {
                          type: "button",
                          className: `workspace-v23-asset-card__check${s ? " is-checked" : ""}`,
                          "aria-label": `${s ? "取消选择" : "选择"}${e.name}`,
                          onClick: () => d(e.id),
                          children: s ? "✓" : "",
                        })
                      : null,
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "workspace-v23-asset-card__list-info",
                  children: [
                    (0, t.jsx)("strong", { title: e.name, children: e.name }),
                    (0, t.jsx)("span", {
                      children:
                        "prompt" === e.type
                          ? `提示词${e.attachedCount ? ` \xb7 ${e.attachedCount} 张图片` : ""}`
                          : N[e.type],
                    }),
                  ],
                }),
                u,
              ],
            }),
            i
              ? (0, t.jsx)("p", {
                  className: "workspace-v23-asset-card__copy-notice",
                  role: "status",
                  children: "提示词已复制",
                })
              : null,
          ],
        })
      : (0, t.jsxs)("div", {
          className: "workspace-v23-asset-card-wrap",
          children: [
            (0, t.jsxs)("article", {
              className: `workspace-v23-asset-card${s ? " is-selected" : ""}${a ? " is-deleting" : ""}`,
              children: [
                (0, t.jsxs)("div", {
                  className: "workspace-v23-asset-card__preview",
                  children: [
                    (0, t.jsx)("button", {
                      type: "button",
                      className: "workspace-v23-asset-card__open",
                      "aria-label": `打开${e.name}`,
                      onClick: () => r && d(e.id),
                      children:
                        e.previewUrl && "markdown" !== e.type
                          ? "video" === e.type
                            ? (0, t.jsx)("video", { src: e.previewUrl, muted: !0, playsInline: !0 })
                            : (0, t.jsx)("img", { src: e.previewUrl, alt: "" })
                          : (0, t.jsxs)("span", {
                              className: `workspace-v23-asset-card__fallback${"prompt" === e.type ? " is-prompt" : ""}`,
                              children: [
                                "prompt" !== e.type
                                  ? (0, t.jsx)(b.n, { icon: z(e.type), size: 28, strokeWidth: 1.5 })
                                  : null,
                                "prompt" === e.type && e.promptText
                                  ? (0, t.jsx)("span", { children: e.promptText })
                                  : null,
                              ],
                            }),
                    }),
                    (0, t.jsxs)("span", {
                      className: "workspace-v23-asset-card__type",
                      children: [
                        (0, t.jsx)(b.n, { icon: z(e.type), size: 10, strokeWidth: 1.7 }),
                        N[e.type],
                      ],
                    }),
                    r
                      ? (0, t.jsx)("button", {
                          type: "button",
                          className: `workspace-v23-asset-card__check${s ? " is-checked" : ""}`,
                          "aria-label": `${s ? "取消选择" : "选择"}${e.name}`,
                          onClick: () => d(e.id),
                          children: s ? "✓" : "",
                        })
                      : null,
                  ],
                }),
                u,
                (0, t.jsx)("strong", {
                  title: e.name,
                  children: (0, t.jsx)("span", { children: e.name }),
                }),
              ],
            }),
            i
              ? (0, t.jsx)("p", {
                  className: "workspace-v23-asset-card__copy-notice",
                  role: "status",
                  children: "提示词已复制",
                })
              : null,
          ],
        });
  }
  function I({ session: e, onSwitchWorkspace: s }) {
    let a = (0, y.useRef)(null),
      f = (0, y.useRef)(null),
      P = (0, y.useRef)(null),
      [E, O] = (0, y.useState)("全部"),
      [D, L] = (0, y.useState)([]),
      [T, U] = (0, y.useState)(""),
      [M, A] = (0, y.useState)(null),
      [V, Z] = (0, y.useState)([]),
      [B, H] = (0, y.useState)([]),
      [J, X] = (0, y.useState)(!1),
      [q, G] = (0, y.useState)(!1),
      [F, K] = (0, y.useState)(!1),
      [Y, Q] = (0, y.useState)(null),
      [ee, es] = (0, y.useState)(null),
      [ea, et] = (0, y.useState)(null),
      [er, ei] = (0, y.useState)(!1),
      [el, en] = (0, y.useState)([]),
      [eo, ec] = (0, y.useState)("all"),
      [ed, eu] = (0, y.useState)(!0),
      [ep, eh] = (0, y.useState)(() =>
        "list" === window.localStorage.getItem(W) ? "list" : "grid",
      ),
      [em, ex] = (0, y.useState)(null),
      [ev, eb] = (0, y.useState)(""),
      [ey, eg] = (0, y.useState)(""),
      [ej, ew] = (0, y.useState)(""),
      [ek, ef] = (0, y.useState)(null),
      [e_, eN] = (0, y.useState)([]),
      [eC, eS] = (0, y.useState)(""),
      [eW, e$] = (0, y.useState)(!1);
    ((0, y.useEffect)(() => {
      try {
        let e = window.localStorage.getItem(C),
          s = window.localStorage.getItem(S);
        (e && Z(JSON.parse(e)), s && L(JSON.parse(s)));
      } catch {
        A("资产库本地缓存读取失败");
      } finally {
        e$(!0);
      }
    }, []),
      (0, y.useEffect)(() => {
        if (eW)
          try {
            window.localStorage.setItem(C, JSON.stringify(V));
          } catch {
            A("资产较大，浏览器本地缓存空间不足");
          }
      }, [V, eW]),
      (0, y.useEffect)(() => {
        window.localStorage.setItem(W, ep);
      }, [ep]),
      (0, y.useEffect)(() => {
        if (eW)
          try {
            window.localStorage.setItem(S, JSON.stringify(D));
          } catch {
            A("分类缓存失败");
          }
      }, [D, eW]));
    let ez = [..._, ...D.map((e) => ({ label: e, icon: v.BZII }))],
      eR = (0, y.useMemo)(() => {
        let e = T.trim().toLocaleLowerCase();
        return [...V]
          .filter((e) => "全部" === E || e.category === E)
          .filter((e) => "all" === eo || e.type === eo)
          .filter((s) => !e || s.name.toLocaleLowerCase().includes(e))
          .sort((e, s) => (ed ? s.id.localeCompare(e.id) : e.id.localeCompare(s.id)));
      }, [V, E, eo, T, ed]),
      eI = () => {
        (ex(null), eb(""), eg(""), ew(""), ef(null), eN([]));
      },
      eP = () => {
        (eI(), eg("全部" === E ? "" : E), G(!0));
      },
      eE = () => {
        a.current?.click();
      },
      eO = (e) => {
        (ex(e.id),
          eb(e.name),
          eg("不分类" === e.category ? "" : e.category),
          ew(e.promptText ?? ""),
          ef(e.previewUrl),
          eN([]),
          G(!0));
      },
      eD = async (e) => {
        let s = Array.from(e.target.files ?? []);
        if (0 === s.length) return;
        let a = await Promise.all(
          s.map(async (e, s) => ({
            id: `${Date.now()}-${s}`,
            name: e.name,
            type: e.type.startsWith("image/")
              ? "image"
              : e.type.startsWith("video/")
                ? "video"
                : "markdown",
            category: "全部" === E ? "不分类" : E,
            previewUrl: await $(e),
          })),
        );
        (H((e) => [...e, ...a]), X(!0), (e.target.value = ""));
      },
      eL = (e) => {
        en((s) => (s.includes(e) ? s.filter((s) => s !== e) : [...s, e]));
      },
      eT = async (e) => {
        try {
          (await navigator.clipboard.writeText(e.promptText ?? ""),
            et(e.id),
            window.setTimeout(() => {
              et((s) => (s === e.id ? null : s));
            }, 1800));
        } catch {
          A("无法访问剪贴板");
        }
      },
      eU = () => {
        let e = eC.trim();
        !e || D.includes(e) || (L((s) => [...s, e]), eS(""), K(!1), A(`已新增分类：${e}`));
      };
    return (0, t.jsxs)(k.G, {
      workspaceName: e.manifest.name,
      onSwitchWorkspace: s,
      onOpenChangelog: () => void 0,
      children: [
        (0, t.jsxs)("main", {
          className: "workspace-v23-asset-library",
          children: [
            (0, t.jsxs)("header", {
              className: "workspace-v23-asset-library__header",
              children: [
                (0, t.jsx)("h1", { children: "资产库" }),
                M
                  ? (0, t.jsx)("p", {
                      className: "workspace-v23-asset-library__notice",
                      role: "status",
                      children: M,
                    })
                  : null,
              ],
            }),
            (0, t.jsxs)("div", {
              className: "workspace-v23-asset-library__toolbar",
              children: [
                er
                  ? (0, t.jsxs)("div", {
                      className: "workspace-v23-asset-library__batch-toolbar",
                      children: [
                        (0, t.jsxs)("span", { children: ["已选择 ", el.length, " 项"] }),
                        (0, t.jsx)("button", {
                          type: "button",
                          onClick: () => en(eR.map((e) => e.id)),
                          children: "全选",
                        }),
                        (0, t.jsx)("button", {
                          type: "button",
                          disabled: 0 === el.length,
                          onClick: () => {
                            0 !== el.length &&
                              (Z((e) => e.filter((e) => !el.includes(e.id))),
                              en([]),
                              ei(!1),
                              A("已删除所选资产"));
                          },
                          children: "删除",
                        }),
                        (0, t.jsx)("button", {
                          type: "button",
                          onClick: () => {
                            (ei(!1), en([]));
                          },
                          children: "退出",
                        }),
                      ],
                    })
                  : (0, t.jsx)("div", {
                      className: "workspace-v23-asset-library__categories",
                      role: "tablist",
                      "aria-label": "资产分类",
                      children: ez.map((e) =>
                        (0, t.jsxs)(
                          "button",
                          {
                            type: "button",
                            role: "tab",
                            "aria-selected": E === e.label,
                            className: E === e.label ? "is-active" : "",
                            onClick: () => O(e.label),
                            children: [
                              "全部" !== e.label
                                ? (0, t.jsx)(b.n, { icon: e.icon, size: 16, strokeWidth: 1.7 })
                                : null,
                              e.label,
                            ],
                          },
                          e.label,
                        ),
                      ),
                    }),
                er
                  ? null
                  : (0, t.jsxs)("div", {
                      className: "workspace-v23-asset-library__tools",
                      children: [
                        (0, t.jsx)("button", {
                          type: "button",
                          className: "workspace-v23-asset-library__icon-button",
                          "aria-label": "管理分类",
                          onClick: () => K(!0),
                          children: (0, t.jsx)(b.n, { icon: v.AU2G, size: 17, strokeWidth: 1.7 }),
                        }),
                        (0, t.jsx)("button", {
                          type: "button",
                          className: "workspace-v23-asset-library__icon-button",
                          "aria-label": "批量操作",
                          onClick: () => ei(!0),
                          children: (0, t.jsx)(b.n, { icon: v.ynXw, size: 17, strokeWidth: 1.7 }),
                        }),
                        (0, t.jsx)("span", {
                          className: "workspace-v23-asset-library__divider",
                          "aria-hidden": "true",
                        }),
                        (0, t.jsxs)(d.i, {
                          children: [
                            (0, t.jsx)(u.c, {
                              className: "workspace-v23-asset-library__icon-button",
                              "aria-label": "类型筛选",
                              children: (0, t.jsx)(b.n, {
                                icon: v.YGHd,
                                size: 17,
                                strokeWidth: 1.7,
                              }),
                            }),
                            (0, t.jsx)(p.g, {
                              children: (0, t.jsx)(h.y, {
                                sideOffset: 8,
                                align: "center",
                                children: (0, t.jsx)(m._, {
                                  className: "workspace-v23-asset-library__menu",
                                  children: ["all", "image", "video", "prompt", "markdown"].map(
                                    (e) =>
                                      (0, t.jsx)(
                                        x.D,
                                        {
                                          className: "workspace-v23-asset-library__menu-item",
                                          onClick: () => ec(e),
                                          children: "all" === e ? "全部类型" : N[e],
                                        },
                                        e,
                                      ),
                                  ),
                                }),
                              }),
                            }),
                          ],
                        }),
                        (0, t.jsx)("button", {
                          type: "button",
                          className: "workspace-v23-asset-library__icon-button",
                          "aria-label": "排序方式",
                          onClick: () => eu((e) => !e),
                          children: (0, t.jsx)(b.n, { icon: v.RqXA, size: 17, strokeWidth: 1.7 }),
                        }),
                        (0, t.jsxs)(d.i, {
                          children: [
                            (0, t.jsx)(u.c, {
                              className: "workspace-v23-asset-library__icon-button",
                              "aria-label": "视图设置",
                              title: "视图设置",
                              children: (0, t.jsx)(b.n, {
                                icon: "grid" === ep ? v.vtc7 : v.pun7,
                                size: 17,
                                strokeWidth: 1.7,
                              }),
                            }),
                            (0, t.jsx)(p.g, {
                              children: (0, t.jsx)(h.y, {
                                sideOffset: 8,
                                align: "end",
                                children: (0, t.jsxs)(m._, {
                                  className: "workspace-v23-asset-library__view-menu",
                                  children: [
                                    (0, t.jsxs)(x.D, {
                                      className: `workspace-v23-asset-library__view-menu-item${"grid" === ep ? " is-active" : ""}`,
                                      onClick: () => eh("grid"),
                                      children: [
                                        (0, t.jsx)(b.n, {
                                          icon: v.vtc7,
                                          size: 16,
                                          strokeWidth: 1.7,
                                        }),
                                        "卡片",
                                      ],
                                    }),
                                    (0, t.jsxs)(x.D, {
                                      className: `workspace-v23-asset-library__view-menu-item${"list" === ep ? " is-active" : ""}`,
                                      onClick: () => eh("list"),
                                      children: [
                                        (0, t.jsx)(b.n, {
                                          icon: v.pun7,
                                          size: 16,
                                          strokeWidth: 1.7,
                                        }),
                                        "列表",
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                            }),
                          ],
                        }),
                        (0, t.jsx)("span", {
                          className: "workspace-v23-asset-library__divider",
                          "aria-hidden": "true",
                        }),
                        (0, t.jsxs)("label", {
                          className: "workspace-v23-asset-library__search",
                          children: [
                            (0, t.jsx)(b.n, { icon: v.Bbl1, size: 17, strokeWidth: 1.5 }),
                            (0, t.jsx)("span", { className: "sr-only", children: "搜索资产" }),
                            (0, t.jsx)(j.p, {
                              type: "search",
                              value: T,
                              placeholder: "搜索资产...",
                              "aria-label": "搜索资产",
                              onChange: (e) => U(e.target.value),
                            }),
                          ],
                        }),
                        (0, t.jsxs)(d.i, {
                          children: [
                            (0, t.jsxs)(u.c, {
                              className: "workspace-v23-asset-library__add",
                              title: "添加资产",
                              children: [
                                (0, t.jsx)(b.n, { icon: v._L6I, size: 16, strokeWidth: 2 }),
                                "添加",
                                (0, t.jsx)(b.n, { icon: v.eWiX, size: 14, strokeWidth: 1.8 }),
                              ],
                            }),
                            (0, t.jsx)(p.g, {
                              children: (0, t.jsx)(h.y, {
                                sideOffset: 8,
                                align: "end",
                                children: (0, t.jsxs)(m._, {
                                  className: "workspace-v23-asset-library__menu",
                                  children: [
                                    (0, t.jsxs)(x.D, {
                                      className: "workspace-v23-asset-library__menu-item",
                                      onClick: eE,
                                      children: [
                                        (0, t.jsx)(b.n, {
                                          icon: v.ap1_,
                                          size: 18,
                                          strokeWidth: 1.7,
                                        }),
                                        "上传文件（图片/视频/Markdown）",
                                      ],
                                    }),
                                    (0, t.jsxs)(x.D, {
                                      className: "workspace-v23-asset-library__menu-item",
                                      onClick: eP,
                                      children: [
                                        (0, t.jsx)(b.n, {
                                          icon: v.NuNS,
                                          size: 18,
                                          strokeWidth: 1.7,
                                        }),
                                        "新建提示词",
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                            }),
                          ],
                        }),
                        (0, t.jsx)("input", {
                          ref: a,
                          className: "sr-only",
                          type: "file",
                          accept: "image/*,video/*,.md,.markdown,.txt",
                          multiple: !0,
                          onChange: (e) => void eD(e),
                        }),
                      ],
                    }),
              ],
            }),
            eR.length > 0
              ? (0, t.jsxs)("section", {
                  className: `workspace-v23-asset-library__grid${"list" === ep ? " is-list" : ""}`,
                  "aria-label": "资产列表",
                  children: [
                    eR.map((e) =>
                      (0, t.jsx)(
                        R,
                        {
                          asset: e,
                          selected: el.includes(e.id),
                          deleting: ee === e.id,
                          batchMode: er,
                          copied: ea === e.id,
                          viewMode: ep,
                          onCopy: (e) => void eT(e),
                          onEdit: eO,
                          onDelete: Q,
                          onSelect: eL,
                        },
                        e.id,
                      ),
                    ),
                    (0, t.jsxs)("button", {
                      type: "button",
                      className: "workspace-v23-asset-library__upload-card",
                      "data-view-mode": ep,
                      "aria-label": "上传",
                      onClick: eE,
                      children: [
                        (0, t.jsx)(b.n, { icon: v.ap1_, size: 24, strokeWidth: 1.6 }),
                        (0, t.jsx)("span", { children: "上传" }),
                      ],
                    }),
                  ],
                })
              : V.length > 0
                ? (0, t.jsxs)("section", {
                    className: "workspace-v23-asset-library__empty",
                    "aria-live": "polite",
                    children: [
                      (0, t.jsx)("div", {
                        className: "workspace-v23-asset-library__empty-icon",
                        children: (0, t.jsx)(b.n, { icon: v.IJjw, size: 28, strokeWidth: 1.45 }),
                      }),
                      (0, t.jsx)("strong", { children: "没有匹配的资产" }),
                      (0, t.jsx)("p", { children: "调整筛选条件或搜索关键词试试。" }),
                    ],
                  })
                : (0, t.jsxs)("section", {
                    className: "workspace-v23-asset-library__empty",
                    "aria-live": "polite",
                    children: [
                      (0, t.jsx)("div", {
                        className: "workspace-v23-asset-library__empty-icon",
                        children: (0, t.jsx)(b.n, { icon: v.IJjw, size: 28, strokeWidth: 1.45 }),
                      }),
                      (0, t.jsx)("strong", {
                        children: T.trim()
                          ? "没有匹配的资产"
                          : "全部" !== E
                            ? `${E}分类还是空的`
                            : "资产库还是空的",
                      }),
                      (0, t.jsx)("p", {
                        children:
                          "上传图片、视频、Markdown 文档作为素材，或创建提示词模板，在所有项目间共享使用。",
                      }),
                      (0, t.jsxs)("div", {
                        className: "workspace-v23-asset-library__empty-actions",
                        children: [
                          (0, t.jsxs)(g.$, {
                            type: "button",
                            onClick: eE,
                            children: [
                              (0, t.jsx)(b.n, { icon: v.ap1_, size: 17, strokeWidth: 1.8 }),
                              "上传素材",
                            ],
                          }),
                          (0, t.jsxs)(g.$, {
                            type: "button",
                            variant: "outline",
                            onClick: eP,
                            children: [
                              (0, t.jsx)(b.n, { icon: v.NuNS, size: 17, strokeWidth: 1.8 }),
                              "新建提示词",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
          ],
        }),
        (0, t.jsx)(r.D, {
          open: J,
          onOpenChange: (e) => {
            (X(e), e || H([]));
          },
          children: (0, t.jsxs)(i.Z, {
            children: [
              (0, t.jsx)(l.X, { className: "workspace-v23-asset-library__dialog-backdrop" }),
              (0, t.jsxs)(n.h, {
                className: `workspace-v23-asset-library__dialog workspace-v23-asset-library__upload-dialog${B.length > 0 ? " has-files" : ""}`,
                children: [
                  (0, t.jsx)(o.L, { children: "上传资产" }),
                  (0, t.jsxs)("p", {
                    children: [B.length, " 个文件待上传 \xb7", " ", B[0]?.category ?? "不分类"],
                  }),
                  (0, t.jsxs)("div", {
                    className: "workspace-v23-asset-library__upload-layout",
                    children: [
                      (0, t.jsxs)("div", {
                        className: `workspace-v23-asset-library__pending-grid${0 === B.length ? " is-empty" : ""}`,
                        children: [
                          B.map((e) =>
                            (0, t.jsxs)(
                              "div",
                              {
                                className: "workspace-v23-asset-library__pending-item",
                                children: [
                                  e.previewUrl
                                    ? (0, t.jsx)("img", { src: e.previewUrl, alt: "" })
                                    : (0, t.jsx)(b.n, {
                                        icon: z(e.type),
                                        size: 28,
                                        strokeWidth: 1.5,
                                      }),
                                  (0, t.jsx)("span", { title: e.name, children: e.name }),
                                  (0, t.jsx)("button", {
                                    type: "button",
                                    "aria-label": "移除该文件",
                                    onClick: () => H((s) => s.filter((s) => s.id !== e.id)),
                                    children: "\xd7",
                                  }),
                                ],
                              },
                              e.id,
                            ),
                          ),
                          (0, t.jsxs)("button", {
                            type: "button",
                            className: "workspace-v23-asset-library__pending-empty",
                            onClick: () => a.current?.click(),
                            children: [
                              (0, t.jsx)(b.n, { icon: v.ap1_, size: 24, strokeWidth: 1.6 }),
                              (0, t.jsx)("strong", { children: "上传" }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: "workspace-v23-asset-library__upload-category",
                        children: [
                          (0, t.jsx)("span", { children: "上传到分类" }),
                          (0, t.jsx)("button", {
                            type: "button",
                            className: B[0]?.category === "不分类" ? "is-active" : "",
                            onClick: () => H((e) => e.map((e) => ({ ...e, category: "不分类" }))),
                            children: "不分类",
                          }),
                          ez
                            .filter((e) => "全部" !== e.label)
                            .map((e) =>
                              (0, t.jsxs)(
                                "button",
                                {
                                  type: "button",
                                  className: B[0]?.category === e.label ? "is-active" : "",
                                  onClick: () =>
                                    H((s) => s.map((s) => ({ ...s, category: e.label }))),
                                  children: [
                                    (0, t.jsx)(b.n, { icon: e.icon, size: 15, strokeWidth: 1.7 }),
                                    e.label,
                                  ],
                                },
                                e.label,
                              ),
                            ),
                          (0, t.jsxs)("div", {
                            className: "workspace-v23-asset-library__new-category",
                            children: [
                              (0, t.jsx)(j.p, {
                                value: eC,
                                "aria-label": "新建分类名称",
                                placeholder: "新建分类...",
                                onChange: (e) => eS(e.target.value),
                              }),
                              (0, t.jsx)(g.$, {
                                type: "button",
                                size: "icon",
                                "aria-label": "创建分类",
                                disabled: !eC.trim(),
                                onClick: eU,
                                children: (0, t.jsx)(b.n, {
                                  icon: v._L6I,
                                  size: 16,
                                  strokeWidth: 1.8,
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "workspace-v23-asset-library__dialog-actions",
                    children: [
                      (0, t.jsx)(g.$, {
                        type: "button",
                        variant: "outline",
                        onClick: () => {
                          (X(!1), H([]));
                        },
                        children: "取消",
                      }),
                      (0, t.jsxs)(g.$, {
                        type: "button",
                        disabled: 0 === B.length,
                        onClick: () => {
                          0 !== B.length &&
                            (Z((e) => [
                              ...B.map((e) => ({
                                id: e.id,
                                name: e.name.replace(/\.[^/.]+$/, ""),
                                type: e.type,
                                category: e.category,
                                previewUrl: e.previewUrl,
                              })),
                              ...e,
                            ]),
                            H([]),
                            X(!1),
                            A(`已上传 ${B.length} 个素材`));
                        },
                        children: [
                          (0, t.jsx)(b.n, { icon: v.ap1_, size: 16, strokeWidth: 1.8 }),
                          "上传 (",
                          B.length,
                          ")",
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsx)(c.H, {
                    className: "workspace-v23-asset-library__dialog-close",
                    "aria-label": "关闭",
                    children: "\xd7",
                  }),
                ],
              }),
            ],
          }),
        }),
        (0, t.jsx)(r.D, {
          open: q,
          onOpenChange: G,
          children: (0, t.jsxs)(i.Z, {
            children: [
              (0, t.jsx)(l.X, { className: "workspace-v23-asset-library__dialog-backdrop" }),
              (0, t.jsxs)(n.h, {
                className:
                  "workspace-v23-asset-library__dialog workspace-v23-asset-library__prompt-dialog",
                children: [
                  (0, t.jsx)(o.L, { children: em ? "编辑提示词" : "新建提示词" }),
                  (0, t.jsxs)("label", {
                    children: [
                      "标题",
                      (0, t.jsx)(j.p, {
                        value: ev,
                        placeholder: "输入提示词标题...",
                        onChange: (e) => eb(e.target.value),
                      }),
                    ],
                  }),
                  (0, t.jsxs)("label", {
                    children: [
                      "分类标签（可选）",
                      (0, t.jsxs)(w.l6, {
                        value: ey || null,
                        onValueChange: (e) => eg(e ?? ""),
                        children: [
                          (0, t.jsx)(w.bq, {
                            "aria-label": "选择分类",
                            children: (0, t.jsx)(w.yv, { placeholder: "选择分类..." }),
                          }),
                          (0, t.jsx)(w.gC, {
                            children: ez
                              .filter((e) => "全部" !== e.label)
                              .map((e) =>
                                (0, t.jsx)(w.eb, { value: e.label, children: e.label }, e.label),
                              ),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsxs)("label", {
                    children: [
                      "提示词内容",
                      (0, t.jsx)("textarea", {
                        value: ej,
                        placeholder: "输入提示词文本...",
                        onChange: (e) => ew(e.target.value),
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "workspace-v23-asset-library__dialog-row workspace-v23-asset-library__prompt-media-row",
                    children: [
                      (0, t.jsx)("span", { children: "封面（可选）" }),
                      (0, t.jsxs)(g.$, {
                        type: "button",
                        variant: "outline",
                        onClick: () => f.current?.click(),
                        children: [
                          (0, t.jsx)(b.n, { icon: v.ap1_, size: 16, strokeWidth: 1.7 }),
                          "选择封面",
                        ],
                      }),
                      ek
                        ? (0, t.jsx)("img", {
                            className: "workspace-v23-asset-library__cover-thumb",
                            src: ek,
                            alt: "",
                          })
                        : null,
                      (0, t.jsx)("input", {
                        ref: f,
                        className: "sr-only",
                        type: "file",
                        accept: "image/*",
                        onChange: (e) => {
                          let s = e.target.files?.[0];
                          (s && $(s).then(ef), (e.target.value = ""));
                        },
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className:
                      "workspace-v23-asset-library__dialog-row workspace-v23-asset-library__prompt-media-row workspace-v23-asset-library__attached-row",
                    children: [
                      (0, t.jsx)("span", {
                        children: "附带图片（可选，使用提示词时自动填入节点）",
                      }),
                      (0, t.jsx)("button", {
                        type: "button",
                        className: "workspace-v23-asset-library__attach-button",
                        "aria-label": "添加附带图片",
                        onClick: () => P.current?.click(),
                        children:
                          e_.length > 0
                            ? e_.map((e) => (0, t.jsx)("img", { src: e, alt: "" }, e))
                            : (0, t.jsx)(b.n, { icon: v._L6I, size: 22, strokeWidth: 1.7 }),
                      }),
                      (0, t.jsx)("input", {
                        ref: P,
                        className: "sr-only",
                        type: "file",
                        accept: "image/*",
                        multiple: !0,
                        onChange: (e) => {
                          (Promise.all(Array.from(e.target.files ?? []).map($)).then((e) =>
                            eN(e.filter((e) => !!e)),
                          ),
                            (e.target.value = ""));
                        },
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "workspace-v23-asset-library__dialog-actions",
                    children: [
                      (0, t.jsx)(g.$, {
                        type: "button",
                        variant: "outline",
                        onClick: () => {
                          (G(!1), eI());
                        },
                        children: "取消",
                      }),
                      (0, t.jsx)(g.$, {
                        type: "button",
                        disabled: !ev.trim() || !ej.trim(),
                        onClick: () => {
                          if (!ev.trim() || !ej.trim()) return;
                          let e = {
                            id: em ?? `${Date.now()}`,
                            name: ev.trim(),
                            type: "prompt",
                            category: ey.trim() || "不分类",
                            previewUrl: ek,
                            promptText: ej.trim(),
                            attachedUrls: e_,
                            attachedCount: e_.length,
                          };
                          (Z((s) => (em ? s.map((s) => (s.id === em ? e : s)) : [e, ...s])),
                            G(!1),
                            eI(),
                            A(em ? "提示词已更新" : "提示词已保存"));
                        },
                        children: "保存",
                      }),
                    ],
                  }),
                  (0, t.jsx)(c.H, {
                    className: "workspace-v23-asset-library__dialog-close",
                    "aria-label": "关闭",
                    children: "\xd7",
                  }),
                ],
              }),
            ],
          }),
        }),
        (0, t.jsx)(r.D, {
          open: F,
          onOpenChange: K,
          children: (0, t.jsxs)(i.Z, {
            children: [
              (0, t.jsx)(l.X, { className: "workspace-v23-asset-library__dialog-backdrop" }),
              (0, t.jsxs)(n.h, {
                className:
                  "workspace-v23-asset-library__dialog workspace-v23-asset-library__dialog--small",
                children: [
                  (0, t.jsx)(o.L, { children: "管理分类" }),
                  (0, t.jsx)("p", { children: "管理自定义分类：更换图标、重命名或删除。" }),
                  (0, t.jsx)("strong", { children: "我的分类" }),
                  (0, t.jsx)("div", {
                    className: "workspace-v23-asset-library__category-list",
                    children: D.length
                      ? D.map((e) => (0, t.jsx)("span", { children: e }, e))
                      : (0, t.jsx)("span", { children: "还没有自定义分类。" }),
                  }),
                  (0, t.jsxs)("div", {
                    className: "workspace-v23-asset-library__dialog-row",
                    children: [
                      (0, t.jsx)(j.p, {
                        value: eC,
                        "aria-label": "新增分类名称",
                        placeholder: "新增分类名称",
                        onChange: (e) => eS(e.target.value),
                      }),
                      (0, t.jsxs)(g.$, {
                        type: "button",
                        disabled: !eC.trim(),
                        onClick: eU,
                        children: [
                          (0, t.jsx)(b.n, { icon: v._L6I, size: 16, strokeWidth: 1.8 }),
                          "新增分类",
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsx)(c.H, {
                    className: "workspace-v23-asset-library__dialog-close",
                    "aria-label": "关闭",
                    children: "\xd7",
                  }),
                ],
              }),
            ],
          }),
        }),
        (0, t.jsx)(r.D, {
          open: !!Y,
          onOpenChange: (e) => !e && Q(null),
          children: (0, t.jsxs)(i.Z, {
            children: [
              (0, t.jsx)(l.X, { className: "workspace-v23-asset-library__dialog-backdrop" }),
              (0, t.jsxs)(n.h, {
                className:
                  "workspace-v23-asset-library__dialog workspace-v23-asset-library__dialog--confirm",
                children: [
                  (0, t.jsx)("div", {
                    className: "workspace-v23-asset-library__confirm-icon",
                    children: (0, t.jsx)(b.n, { icon: v.iG$w, size: 22, strokeWidth: 1.7 }),
                  }),
                  (0, t.jsx)(o.L, { children: "删除资产？" }),
                  (0, t.jsxs)("p", {
                    children: ["“", Y?.name, "”将从资产库中移除，此操作无法撤销。"],
                  }),
                  (0, t.jsxs)("div", {
                    className: "workspace-v23-asset-library__dialog-actions",
                    children: [
                      (0, t.jsx)(g.$, {
                        type: "button",
                        variant: "outline",
                        onClick: () => Q(null),
                        children: "取消",
                      }),
                      (0, t.jsx)(g.$, {
                        type: "button",
                        variant: "destructive",
                        onClick: () => {
                          Y &&
                            (es(Y.id),
                            window.setTimeout(() => {
                              (Z((e) => e.filter((e) => e.id !== Y.id)),
                                en((e) => e.filter((e) => e !== Y.id)),
                                es(null),
                                Q(null),
                                A("资产已删除"));
                            }, 180));
                        },
                        children: "删除",
                      }),
                    ],
                  }),
                  (0, t.jsx)(c.H, {
                    className: "workspace-v23-asset-library__dialog-close",
                    "aria-label": "关闭",
                    children: "\xd7",
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    });
  }
  function P() {
    let e = (0, f.hA)();
    return "ready" !== e.state.status
      ? null
      : (0, t.jsx)(I, { session: e.state.session, onSwitchWorkspace: e.switchFolder });
  }
};
export default factory;
