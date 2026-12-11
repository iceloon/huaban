// Webpack 78179
const factory = (e, t, a) => {
  a.d(t, { v: () => v });
  var i = a(95155),
    n = a(31139),
    r = a(69894),
    s = a(90469),
    o = a(56385),
    l = a(8613),
    c = a(83227),
    d = a(30030),
    m = a(97450),
    p = a(48348),
    u = a(90630),
    h = a(54747),
    g = a(12115);
  let f = [
    { id: "star", label: "星星", icon: u.Gg53 },
    { id: "image", label: "图片", icon: u.ExNZ },
    { id: "video", label: "视频", icon: u.AWL8 },
    { id: "product", label: "商品", icon: u.zVqX },
    { id: "commerce", label: "电商", icon: u.IJjw },
    { id: "sun", label: "太阳", icon: u.$UEN },
    { id: "moon", label: "月亮", icon: u.GPlG },
    { id: "camera", label: "照相", icon: u.eqTB },
    { id: "travel", label: "旅行", icon: u.luhF },
    { id: "security", label: "安全", icon: u.cz_u },
    { id: "gift", label: "礼物", icon: u.okOx },
    { id: "data", label: "数据", icon: u.tG2W },
    { id: "mountain", label: "山峰", icon: u.L8AB },
    { id: "basketball", label: "篮球", icon: u.u06t },
    { id: "football", label: "足球", icon: u.bhmJ },
    { id: "business", label: "商务", icon: u.CEcZ },
    { id: "time", label: "时间", icon: u.p19M },
    { id: "canvas", label: "画板", icon: u.WUqy },
    { id: "earth", label: "地球", icon: u.OV8f },
    { id: "camera-alt", label: "照相", icon: u.SlpX },
    { id: "ice-cream", label: "雪糕", icon: u.CeVk },
    { id: "folder", label: "文件夹", icon: u.lBc0 },
    { id: "palette", label: "配色", icon: u.orG$ },
    { id: "briefcase", label: "项目", icon: u.PZ7C },
  ];
  function x(e) {
    return f.find((t) => t.id === e)?.icon ?? u.lBc0;
  }
  function v({
    projectId: e,
    projectName: t,
    projectIcon: a,
    canvasCount: y,
    recentProjects: b,
    projectCanvases: j,
    activeCanvasId: w,
    onOpenCanvas: k,
    onCreateCanvas: I,
    onRenameProject: N,
    onSetProjectIcon: S,
    onOpenProject: C,
    onGoHome: M,
    onCollapse: _,
  }) {
    let Y = (0, g.useRef)(null),
      [P, $] = (0, g.useState)(!1),
      [A, E] = (0, g.useState)(!1),
      [T, z] = (0, g.useState)(!1),
      [O, D] = (0, g.useState)(t),
      [L, R] = (0, g.useState)(a),
      [W, U] = (0, g.useState)(null),
      F = (0, g.useRef)(!1),
      B = (0, g.useRef)(null);
    async function H(e, t = "操作失败，请重试。") {
      if (!P) {
        ($(!0), U(null));
        try {
          await e();
        } catch {
          U(t);
        } finally {
          $(!1);
        }
      }
    }
    function q() {
      ((F.current = !0), D(t), E(!1));
    }
    async function J() {
      if (F.current) {
        F.current = !1;
        return;
      }
      let e = O.trim();
      e
        ? e === t.trim()
          ? E(!1)
          : await H(async () => {
              (await N(e), E(!1));
            }, "重命名项目失败，请检查名称或工作空间权限。")
        : q();
    }
    async function K(e) {
      if (e === L) return void z(!1);
      (R(e), z(!1), U(null));
      try {
        await S(e);
      } catch {
        (R(L), U("更换项目图标失败，请检查工作空间权限。"));
      }
    }
    (0, g.useEffect)(() => {
      if (!T) return;
      let e = (e) => {
          let t = e.target;
          t instanceof Node && !B.current?.contains(t) && z(!1);
        },
        t = (e) => {
          "Escape" === e.key && z(!1);
        };
      return (
        document.addEventListener("pointerdown", e),
        document.addEventListener("keydown", t),
        () => {
          (document.removeEventListener("pointerdown", e),
            document.removeEventListener("keydown", t));
        }
      );
    }, [T]);
    let X = b.length > 0 ? b : [{ id: e, name: t, icon: L }],
      V = (function (e = [], t) {
        let a = new Map();
        for (let t of e) a.set(t.name, (a.get(t.name) ?? 0) + 1);
        return e.map((e, i) => ({
          ...e,
          displayName: (a.get(e.name) ?? 0) > 1 ? `${e.name} ${i + 1}` : e.name,
          active: e.id === t,
        }));
      })(j, w);
    return (0, i.jsxs)("section", {
      className: "canvas-project-switcher",
      "aria-label": "项目",
      children: [
        (0, i.jsxs)("div", {
          className: "canvas-project-switcher__row",
          children: [
            A
              ? (0, i.jsxs)("form", {
                  className: "canvas-project-switcher__rename-inline",
                  "aria-label": `重命名项目：${t}`,
                  onSubmit: (e) => {
                    (e.preventDefault(), J());
                  },
                  children: [
                    (0, i.jsx)("span", {
                      className: "canvas-project-switcher__rename-icon",
                      "aria-hidden": "true",
                      children: (0, i.jsx)(h.n, { icon: x(L), size: 14, strokeWidth: 1.8 }),
                    }),
                    (0, i.jsx)("input", {
                      value: O,
                      autoFocus: !0,
                      disabled: P,
                      maxLength: 80,
                      "aria-label": "项目名称",
                      onBlur: () => void J(),
                      onChange: (e) => D(e.target.value),
                      onKeyDown: function (e) {
                        "Escape" === e.key && (e.preventDefault(), q());
                      },
                    }),
                  ],
                })
              : (0, i.jsxs)(n.i, {
                  actionsRef: Y,
                  children: [
                    (0, i.jsxs)(r.c, {
                      className: "canvas-project-switcher__trigger",
                      "aria-label": `项目操作：${t}`,
                      disabled: P,
                      children: [
                        (0, i.jsx)(h.n, { icon: x(L), size: 14, strokeWidth: 1.8 }),
                        (0, i.jsx)("strong", { title: t, children: t }),
                        (0, i.jsx)("span", { children: y }),
                        (0, i.jsx)(h.n, {
                          className: "canvas-project-switcher__chevron",
                          icon: u.D3Dn,
                          size: 14,
                          strokeWidth: 1.8,
                        }),
                      ],
                    }),
                    (0, i.jsx)(s.g, {
                      children: (0, i.jsx)(o.y, {
                        className: "canvas-project-switcher__menu-positioner",
                        side: "bottom",
                        align: "start",
                        sideOffset: 6,
                        collisionPadding: 8,
                        children: (0, i.jsxs)(l._, {
                          className: "canvas-project-switcher__menu",
                          children: [
                            V.length > 0 && k
                              ? (0, i.jsxs)(i.Fragment, {
                                  children: [
                                    (0, i.jsx)("div", {
                                      className: "canvas-project-switcher__menu-heading",
                                      children: "项目画布",
                                    }),
                                    V.map((e) =>
                                      (0, i.jsxs)(
                                        c.D,
                                        {
                                          className: `canvas-project-switcher__canvas-item${e.active ? " is-current" : ""}`,
                                          "aria-label": `切换到画布：${e.displayName}`,
                                          disabled: P,
                                          onClick: () => {
                                            e.active || H(() => k(e.id), "无法打开项目画布。");
                                          },
                                          children: [
                                            (0, i.jsx)(h.n, {
                                              icon: u.WUqy,
                                              size: 16,
                                              strokeWidth: 1.8,
                                            }),
                                            (0, i.jsx)("span", {
                                              title: e.displayName,
                                              children: e.displayName,
                                            }),
                                            e.active
                                              ? (0, i.jsx)(h.n, {
                                                  className:
                                                    "canvas-project-switcher__recent-check",
                                                  icon: u.zQdu,
                                                  size: 15,
                                                  strokeWidth: 2.1,
                                                })
                                              : null,
                                          ],
                                        },
                                        e.id,
                                      ),
                                    ),
                                    (0, i.jsx)(d.w, {
                                      className: "canvas-project-switcher__menu-separator",
                                    }),
                                  ],
                                })
                              : null,
                            (0, i.jsxs)(c.D, {
                              className: "canvas-project-switcher__menu-item",
                              disabled: P,
                              onClick: function () {
                                (Y.current?.close(), (F.current = !1), D(t), E(!0), z(!1));
                              },
                              children: [
                                (0, i.jsx)(h.n, { icon: u.yvQR, size: 16, strokeWidth: 1.8 }),
                                "重命名项目",
                              ],
                            }),
                            (0, i.jsxs)(c.D, {
                              className: "canvas-project-switcher__menu-item",
                              disabled: P,
                              onClick: () => {
                                (Y.current?.close(), z(!0), E(!1));
                              },
                              children: [
                                (0, i.jsx)(h.n, { icon: u.ExNZ, size: 16, strokeWidth: 1.8 }),
                                "更换项目图标",
                              ],
                            }),
                            (0, i.jsxs)(m.h, {
                              children: [
                                (0, i.jsxs)(p.f, {
                                  className: "canvas-project-switcher__menu-item",
                                  disabled: P,
                                  openOnHover: !0,
                                  delay: 80,
                                  children: [
                                    (0, i.jsx)(h.n, { icon: u.p19M, size: 16, strokeWidth: 1.8 }),
                                    "最近打开项目",
                                    (0, i.jsx)(h.n, {
                                      className: "canvas-project-switcher__menu-arrow",
                                      icon: u.eXOi,
                                      size: 14,
                                      strokeWidth: 1.8,
                                    }),
                                  ],
                                }),
                                (0, i.jsx)(s.g, {
                                  children: (0, i.jsx)(o.y, {
                                    className: "canvas-project-switcher__menu-positioner",
                                    side: "right",
                                    align: "start",
                                    sideOffset: 8,
                                    alignOffset: -4,
                                    collisionPadding: 8,
                                    children: (0, i.jsx)(l._, {
                                      className: "canvas-project-switcher__recent-menu",
                                      children: X.map((t) => {
                                        let a = t.id === e;
                                        return (0, i.jsxs)(
                                          c.D,
                                          {
                                            className: `canvas-project-switcher__recent-item${a ? " is-current" : ""}`,
                                            disabled: P,
                                            onClick: () => {
                                              a || H(() => C(t.id), "无法打开最近项目。");
                                            },
                                            children: [
                                              (0, i.jsx)(h.n, {
                                                icon: x(t.icon),
                                                size: 18,
                                                strokeWidth: 1.8,
                                              }),
                                              (0, i.jsx)("span", {
                                                title: t.name,
                                                children: t.name,
                                              }),
                                              a
                                                ? (0, i.jsx)(h.n, {
                                                    className:
                                                      "canvas-project-switcher__recent-check",
                                                    icon: u.zQdu,
                                                    size: 16,
                                                    strokeWidth: 2.1,
                                                  })
                                                : null,
                                            ],
                                          },
                                          t.id,
                                        );
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            (0, i.jsx)(d.w, {
                              className: "canvas-project-switcher__menu-separator",
                            }),
                            (0, i.jsxs)(c.D, {
                              className: "canvas-project-switcher__menu-item",
                              disabled: P,
                              onClick: () => void H(M, "无法回到主页。"),
                              children: [
                                (0, i.jsx)(h.n, { icon: u.wfdk, size: 16, strokeWidth: 1.8 }),
                                "回到主页",
                              ],
                            }),
                          ],
                        }),
                      }),
                    }),
                  ],
                }),
            (0, i.jsx)("button", {
              type: "button",
              className: "canvas-project-switcher__icon-button",
              "aria-label": "新建画布",
              title: "新建画布",
              disabled: P,
              onClick: () => void H(I, "新建画布失败，请检查工作空间权限。"),
              children: (0, i.jsx)(h.n, { icon: u._L6I, size: 14, strokeWidth: 1.8 }),
            }),
            (0, i.jsx)("button", {
              type: "button",
              className: "canvas-project-switcher__icon-button",
              "aria-label": "收起图层侧栏",
              title: "收起侧栏",
              onClick: _,
              children: (0, i.jsx)(h.n, { icon: u.CmS9, size: 14, strokeWidth: 1.8 }),
            }),
          ],
        }),
        T
          ? (0, i.jsxs)("div", {
              ref: B,
              className: "canvas-project-switcher__icon-picker",
              "aria-label": "更换项目图标",
              children: [
                (0, i.jsx)("div", {
                  className: "canvas-project-switcher__icon-picker-title",
                  children: "选择项目图标",
                }),
                (0, i.jsx)("button", {
                  type: "button",
                  className: "canvas-project-switcher__icon-picker-close",
                  "aria-label": "关闭项目图标选择",
                  title: "关闭",
                  onClick: () => z(!1),
                  children: (0, i.jsx)(h.n, { icon: u.bJi8, size: 14, strokeWidth: 1.8 }),
                }),
                f.map((e) =>
                  (0, i.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: e.id === L ? "is-selected" : void 0,
                      onClick: () => void K(e.id),
                      children: [
                        (0, i.jsx)(h.n, {
                          icon: e.icon,
                          size: 14,
                          strokeWidth: 1.8,
                          "aria-hidden": "true",
                        }),
                        (0, i.jsx)("span", { className: "sr-only", children: e.label }),
                      ],
                    },
                    e.id,
                  ),
                ),
              ],
            })
          : null,
        W ? (0, i.jsx)("p", { className: "canvas-project-switcher__error", children: W }) : null,
      ],
    });
  }
};
export default factory;
