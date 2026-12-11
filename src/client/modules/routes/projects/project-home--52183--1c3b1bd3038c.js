// Webpack 52183 · ProjectHome: list, rename, duplicate and delete projects
const factory = (e, r, t) => {
  "use strict";
  t.d(r, { ProjectHome: () => O });
  var a = t(95155),
    s = t(90630),
    n = t(54747),
    c = t(73321),
    i = t(12115),
    o = t(89239),
    l = t(60529),
    d = t(58546),
    u = t(32949),
    p = t(45477),
    m = t(47169),
    h = t(29579),
    j = t(11975),
    v = t(31799),
    k = t(52579),
    w = t(31139),
    f = t(69894),
    x = t(90469),
    _ = t(56385),
    b = t(8613),
    y = t(83227);
  async function N(e, r) {
    let t = await e();
    return (t && r(), t);
  }
  function g({
    project: e,
    themeIndex: r = 0,
    isCurrent: t,
    busy: c,
    onOpen: S,
    onRename: C,
    onDuplicate: P,
    onTrash: z,
  }) {
    let R = "legacy-root" === e.kind,
      $ = (0, i.useRef)(null),
      W = (0, i.useRef)(null),
      O = (0, i.useRef)(null),
      [E, D] = (0, i.useState)(!1),
      [I, M] = (0, i.useState)(!1),
      [F, L] = (0, i.useState)(e.name);
    return (0, a.jsxs)("article", {
      className: "workspace-v23-project-card-item workspace-v23-project-card-item--project",
      inert: I || void 0,
      children: [
        (0, a.jsxs)("div", {
          className: "workspace-v23-project-card-shell",
          children: [
            (0, a.jsxs)("div", {
              className: "workspace-v23-project-card-frame",
              children: [
                (0, a.jsx)("button", {
                  type: "button",
                  className: "workspace-v23-project-card workspace-v23-project-card__open",
                  "data-current": t ? "true" : "false",
                  "aria-label": `打开项目 ${e.name}`,
                  disabled: c || E || I,
                  onClick: () => S(e),
                  children: (0, a.jsxs)("span", {
                    className: "workspace-v23-project-card__preview",
                    "data-theme": r % 6,
                    "aria-hidden": "true",
                    children: [
                      (0, a.jsx)("span", { className: "workspace-v23-project-card__artwork" }),
                      (0, a.jsx)("span", {
                        className: "workspace-v23-project-card__preview-icon",
                        children: (0, a.jsx)(n.n, { icon: s.lBc0, size: 21, strokeWidth: 1.45 }),
                      }),
                      t
                        ? (0, a.jsxs)("span", {
                            className: "workspace-v23-project-card__current",
                            children: [
                              (0, a.jsx)(n.n, { icon: s.zQdu, size: 13, strokeWidth: 2 }),
                              "当前",
                            ],
                          })
                        : null,
                    ],
                  }),
                }),
                R
                  ? null
                  : (0, a.jsx)("button", {
                      type: "button",
                      className: "workspace-v23-project-card__trash-trigger",
                      "aria-label": `删除项目：${e.name}`,
                      title: "删除项目",
                      disabled: c || E || I,
                      onClick: () => M(!0),
                      children: (0, a.jsx)(n.n, { icon: s.rvSs, size: 17, strokeWidth: 1.7 }),
                    }),
                (0, a.jsxs)(w.i, {
                  actionsRef: W,
                  children: [
                    (0, a.jsx)(f.c, {
                      ref: $,
                      className: "workspace-v23-project-card__menu-trigger",
                      "aria-label": `项目操作：${e.name}`,
                      disabled: c || E || I,
                      children: (0, a.jsx)(n.n, { icon: s.FHPL, size: 18, strokeWidth: 1.8 }),
                    }),
                    (0, a.jsx)(x.g, {
                      children: (0, a.jsx)(_.y, {
                        className: "workspace-v23-project-card__menu-positioner",
                        side: "top",
                        align: "end",
                        sideOffset: 6,
                        disableAnchorTracking: !0,
                        children: (0, a.jsxs)(b._, {
                          className: "workspace-v23-project-card__menu",
                          children: [
                            (0, a.jsxs)(y.D, {
                              className: "workspace-v23-project-card__menu-item",
                              disabled: c,
                              onClick: () => D(!0),
                              children: [
                                (0, a.jsx)(n.n, { icon: s.yvQR, size: 19, strokeWidth: 1.7 }),
                                "重命名",
                              ],
                            }),
                            (0, a.jsxs)(y.D, {
                              className: "workspace-v23-project-card__menu-item",
                              closeOnClick: !1,
                              disabled: c,
                              onClick: () =>
                                N(
                                  () => P(e),
                                  () => W.current?.close(),
                                ),
                              children: [
                                (0, a.jsx)(n.n, { icon: s.efah, size: 19, strokeWidth: 1.7 }),
                                "复制",
                              ],
                            }),
                            R
                              ? null
                              : (0, a.jsxs)(y.D, {
                                  className:
                                    "workspace-v23-project-card__menu-item workspace-v23-project-card__destructive",
                                  disabled: c,
                                  onClick: () => M(!0),
                                  children: [
                                    (0, a.jsx)(n.n, { icon: s.rvSs, size: 19, strokeWidth: 1.7 }),
                                    "移入回收站",
                                  ],
                                }),
                          ],
                        }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "workspace-v23-project-card-item__meta",
              children: [
                (0, a.jsx)("strong", {
                  className: "workspace-v23-project-card__name",
                  title: e.name,
                  children: e.name,
                }),
                (0, a.jsx)("span", {
                  className: "workspace-v23-project-card__detail",
                  children: (function (e, r = Date.now()) {
                    let t = Date.parse(e);
                    if (!Number.isFinite(t)) return "更新时间未知";
                    let a = Math.max(0, r - t);
                    return a < 6e4
                      ? "刚刚更新"
                      : a < 36e5
                        ? `${Math.floor(a / 6e4)} 分钟前更新`
                        : a < 864e5
                          ? `${Math.floor(a / 36e5)} 小时前更新`
                          : a < 6048e5
                            ? `${Math.floor(a / 864e5)} 天前更新`
                            : `更新于 ${new Intl.DateTimeFormat("zh-CN", { month: "short", day: "numeric" }).format(t)}`;
                  })(e.updatedAt),
                }),
              ],
            }),
          ],
        }),
        E
          ? (0, a.jsxs)("form", {
              className: "workspace-v23-project-card__dialog",
              "aria-label": `重命名项目：${e.name}`,
              onSubmit: async (r) => {
                (r.preventDefault(),
                  await N(
                    () => C(e, F),
                    () => D(!1),
                  ));
              },
              children: [
                (0, a.jsx)("label", { htmlFor: `rename-${e.id}`, children: "项目名称" }),
                (0, a.jsx)(l.p, {
                  id: `rename-${e.id}`,
                  value: F,
                  autoFocus: !0,
                  disabled: c,
                  onChange: (e) => L(e.target.value),
                }),
                (0, a.jsxs)("div", {
                  className: "workspace-v23-project-card__dialog-actions",
                  children: [
                    (0, a.jsx)(o.$, {
                      type: "button",
                      size: "icon-sm",
                      variant: "ghost",
                      "aria-label": "取消重命名",
                      disabled: c,
                      onClick: () => {
                        (L(e.name), D(!1));
                      },
                      children: (0, a.jsx)(n.n, { icon: s.bJi8, size: 16, strokeWidth: 1.8 }),
                    }),
                    (0, a.jsx)(o.$, {
                      type: "submit",
                      size: "icon-sm",
                      "aria-label": "保存项目名称",
                      disabled: c || 0 === F.trim().length,
                      children: (0, a.jsx)(n.n, { icon: s.zQdu, size: 16, strokeWidth: 1.8 }),
                    }),
                  ],
                }),
              ],
            })
          : null,
        (0, a.jsx)(d.V, {
          open: I,
          onOpenChange: (e, r) => {
            c && !e ? r.cancel() : M(e);
          },
          children: (0, a.jsxs)(u.Z, {
            children: [
              (0, a.jsx)(p.X, { className: "workspace-v23-project-card__alert-backdrop" }),
              (0, a.jsx)(m.D, {
                className: "workspace-v23-project-card__alert-viewport",
                children: (0, a.jsxs)(h.h, {
                  className: "workspace-v23-project-card__alert",
                  initialFocus: O,
                  finalFocus: $,
                  children: [
                    (0, a.jsx)(j.L, { children: "确认移入回收站？" }),
                    (0, a.jsxs)(v.r, { title: e.name, children: [e.name, " 将从项目首页移除。"] }),
                    (0, a.jsxs)("div", {
                      className: "workspace-v23-project-card__alert-actions",
                      children: [
                        (0, a.jsx)(k.H, {
                          ref: O,
                          className: "workspace-v23-project-card__alert-cancel",
                          disabled: c,
                          children: "取消",
                        }),
                        (0, a.jsxs)(o.$, {
                          type: "button",
                          size: "sm",
                          variant: "destructive",
                          "aria-label": `确认移入回收站：${e.name}`,
                          disabled: c,
                          onClick: () => {
                            (M(!1), z(e));
                          },
                          children: [
                            (0, a.jsx)(n.n, { icon: s.rvSs, size: 15, strokeWidth: 1.8 }),
                            "确认移入回收站",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
        }),
      ],
    });
  }
  var S = t(73885),
    C = t(19782);
  function P(e) {
    return `/projects/${encodeURIComponent(e.id)}`;
  }
  let z = {
    create: "新建项目失败，请检查工作空间权限后重试。",
    open: "打开项目失败，请确认项目仍存在且工作空间可写。",
    rename: "重命名失败，请检查名称或工作空间权限后重试。",
    duplicate: "复制项目失败，请检查工作空间权限后重试。",
    trash: "移入回收站失败，请检查工作空间权限后重试。",
  };
  async function R(e, r) {
    try {
      return { ok: !0, value: await r() };
    } catch {
      return { ok: !1, error: z[e] };
    }
  }
  function $({
    projects: e,
    activeProjectId: r,
    query: t,
    loading: c,
    busy: i,
    error: d,
    onRetry: u,
    onQueryChange: p,
    onCreate: m,
    onOpen: h,
    onRename: j,
    onDuplicate: v,
    onTrash: k,
  }) {
    let w,
      f =
        0 === (w = t.trim().toLocaleLowerCase()).length
          ? [...e]
          : e.filter((e) => e.name.trim().toLocaleLowerCase().includes(w)),
      x = t.trim().length > 0;
    return (0, a.jsxs)("main", {
      className: "workspace-v23-project-home",
      children: [
        (0, a.jsxs)("header", {
          className: "workspace-v23-project-home__header",
          children: [
            (0, a.jsx)("div", {
              children: (0, a.jsxs)("div", {
                className: "workspace-v23-project-home__title-row",
                children: [
                  (0, a.jsx)("h1", { children: "我的项目" }),
                  (0, a.jsxs)("p", { children: [e.length, " 个项目"] }),
                ],
              }),
            }),
            (0, a.jsx)("div", {
              className: "workspace-v23-project-home__toolbar",
              children: (0, a.jsxs)("label", {
                className: "workspace-v23-project-home__search",
                children: [
                  (0, a.jsx)(n.n, { icon: s.Bbl1, size: 17, strokeWidth: 1.5 }),
                  (0, a.jsx)("span", { className: "sr-only", children: "搜索项目" }),
                  (0, a.jsx)(l.p, {
                    type: "search",
                    value: t,
                    placeholder: "搜索项目",
                    "aria-label": "搜索项目",
                    onChange: (e) => p(e.target.value),
                  }),
                ],
              }),
            }),
          ],
        }),
        d
          ? (0, a.jsxs)("div", {
              className:
                "workspace-v23-project-home__error flex items-center justify-between gap-3",
              role: "alert",
              children: [
                (0, a.jsx)("span", { children: d }),
                u
                  ? (0, a.jsx)(o.$, {
                      type: "button",
                      size: "sm",
                      variant: "outline",
                      disabled: c,
                      onClick: () => void u(),
                      children: "重试",
                    })
                  : null,
              ],
            })
          : null,
        c
          ? (0, a.jsx)("p", {
              className: "workspace-v23-project-home__status",
              role: "status",
              children: "正在读取项目",
            })
          : f.length > 0 || !x
            ? (0, a.jsxs)("section", {
                className: "workspace-v23-project-home__grid",
                "aria-label": "项目列表",
                children: [
                  (0, a.jsxs)("article", {
                    className: "workspace-v23-project-card-item",
                    children: [
                      (0, a.jsx)("button", {
                        type: "button",
                        className: "workspace-v23-project-card workspace-v23-project-card--create",
                        "aria-label": "新建项目",
                        disabled: i,
                        onClick: () => void m(),
                        children: (0, a.jsx)("span", {
                          className: "workspace-v23-project-card__create-preview",
                          "aria-hidden": "true",
                          children: (0, a.jsxs)("span", {
                            className: "workspace-v23-project-card__create-content",
                            children: [
                              (0, a.jsx)("span", {
                                className: "workspace-v23-project-card__create-icon",
                                children: (0, a.jsx)(n.n, {
                                  icon: s._L6I,
                                  size: 21,
                                  strokeWidth: 2,
                                }),
                              }),
                              (0, a.jsx)("span", {
                                className: "workspace-v23-project-card__create-label",
                                children: "新建项目",
                              }),
                            ],
                          }),
                        }),
                      }),
                      (0, a.jsxs)("div", {
                        className: "workspace-v23-project-card-item__meta",
                        children: [
                          (0, a.jsx)("strong", { children: "从空白项目开始" }),
                          (0, a.jsx)("span", { children: "自动创建第一张画布" }),
                        ],
                      }),
                    ],
                  }),
                  f.map((t) =>
                    (0, a.jsx)(
                      g,
                      {
                        project: t,
                        themeIndex: e.findIndex((e) => e.id === t.id),
                        isCurrent: t.id === r,
                        busy: i,
                        onOpen: h,
                        onRename: j,
                        onDuplicate: v,
                        onTrash: k,
                      },
                      t.id,
                    ),
                  ),
                ],
              })
            : (0, a.jsxs)("div", {
                className: "workspace-v23-project-home__empty",
                role: "status",
                children: [
                  (0, a.jsx)(n.n, { icon: s.Bbl1, size: 28, strokeWidth: 1.45 }),
                  (0, a.jsx)("strong", { children: "没有匹配的项目" }),
                  (0, a.jsx)("p", { children: "换一个关键词再试试" }),
                ],
              }),
      ],
    });
  }
  function W({ session: e, onSwitchWorkspace: r }) {
    let t = (0, c.useRouter)(),
      s = (0, i.useMemo)(() => {
        var r, a;
        return (
          (r = e.projects),
          (a = (e) => t.push(e)),
          {
            list: () => r.listProjects(),
            create: async (e) => {
              let t = await r.createProject(e);
              return (a(P(t)), t);
            },
            open: async (e) => {
              let t = await r.openProject(e.id);
              return (a(P(t)), t);
            },
            rename: (e, t) => r.renameProject(e.id, t),
            duplicate: (e) => {
              var t, a;
              return r.duplicateProject(
                e.id,
                ((t = e.name),
                `${
                  ((a = t.trim()),
                  "function" == typeof Intl.Segmenter
                    ? Array.from(
                        new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(a),
                        ({ segment: e }) => e,
                      )
                        .slice(0, 77)
                        .join("")
                    : Array.from(a).slice(0, 77).join(""))
                } 副本`),
              );
            },
            trash: (e) => r.trashProject(e.id),
          }
        );
      }, [t, e.projects]),
      [n, o] = (0, i.useState)([]),
      [l, d] = (0, i.useState)(e.manifest.activeProjectId),
      [u, p] = (0, i.useState)(""),
      [m, h] = (0, i.useState)(!0),
      [j, v] = (0, i.useState)(!1),
      [k, w] = (0, i.useState)(null),
      f = (0, i.useRef)(0),
      x = (0, i.useCallback)(async () => {
        let e = f.current + 1;
        ((f.current = e), h(!0), w(null));
        try {
          let r = await s.list();
          if (f.current !== e) return;
          o(r);
        } catch {
          if (f.current !== e) return;
          w("无法读取项目，请重试。");
        } finally {
          f.current === e && h(!1);
        }
      }, [s]);
    (0, i.useEffect)(() => {
      let e = window.setTimeout(() => void x(), 0);
      return () => {
        (window.clearTimeout(e), (f.current += 1));
      };
    }, [x]);
    let _ = async (e, r) => {
      (v(!0), w(null));
      let t = await R(e, r);
      return (t.ok || w(t.error), v(!1), t);
    };
    return (0, a.jsx)(C.G, {
      workspaceName: e.manifest.name,
      onSwitchWorkspace: r,
      onOpenChangelog: () => void 0,
      children: (0, a.jsx)($, {
        projects: n,
        activeProjectId: l,
        query: u,
        loading: m,
        busy: j,
        error: k,
        onRetry: x,
        onQueryChange: p,
        onCreate: async () => {
          let e = await _("create", () => s.create("未命名项目"));
          e.ok && (o((r) => [...r, e.value]), d(e.value.id));
        },
        onOpen: (e) => {
          _("open", () => s.open(e)).then((e) => {
            e.ok && d(e.value.id);
          });
        },
        onRename: async (e, r) => {
          let t = await _("rename", () => s.rename(e, r));
          return (t.ok && o((e) => e.map((e) => (e.id === t.value.id ? t.value : e))), t.ok);
        },
        onDuplicate: async (e) => {
          let r = await _("duplicate", () => s.duplicate(e));
          return (r.ok && (o((e) => [...e, r.value]), d(r.value.id)), r.ok);
        },
        onTrash: async (e) => {
          let r = n.findIndex((r) => r.id === e.id),
            t = l === e.id;
          (w(null),
            o((r) => r.filter((r) => r.id !== e.id)),
            d((r) => (r === e.id ? null : r)),
            await new Promise((e) => {
              "hidden" === document.visibilityState
                ? window.setTimeout(e, 0)
                : requestAnimationFrame(() => requestAnimationFrame(() => e()));
            }));
          let a = await R("trash", () => s.trash(e));
          return (
            !!a.ok ||
            (o((t) => {
              if (t.some((r) => r.id === e.id)) return t;
              let a = [...t];
              return (a.splice(Math.max(0, Math.min(r, a.length)), 0, e), a);
            }),
            t && d(e.id),
            w(a.error),
            !1)
          );
        },
      }),
    });
  }
  function O() {
    let e = (0, S.hA)();
    return "ready" !== e.state.status
      ? null
      : (0, a.jsx)(W, { session: e.state.session, onSwitchWorkspace: e.switchFolder });
  }
};
export default factory;
