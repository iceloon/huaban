// Webpack 16387
const factory = (e, t, a) => {
  a.d(t, { Ql: () => f, b9: () => d, pH: () => g });
  var i = a(95155),
    n = a(54747),
    r = a(12115),
    s = a(90630),
    o = a(45782),
    l = a(17085),
    c = a(60295);
  function d(e, t = 42, a = 20, i = 12) {
    return Math.max(i, e - t - a);
  }
  function m({
    label: e,
    icon: t,
    onClick: a,
    disabled: r = !1,
    iconOnly: o = !1,
    destructive: l = !1,
    busy: c = !1,
    active: d = !1,
    popupExpanded: p,
  }) {
    return (0, i.jsxs)("button", {
      type: "button",
      className: `canvas-selection-action-bar__button${o ? " is-icon-only" : ""}${l ? " is-destructive" : ""}${d ? " is-active" : ""}`,
      "aria-label": e,
      title: e,
      "aria-haspopup": void 0 === p ? void 0 : "dialog",
      "aria-expanded": p,
      disabled: r,
      onClick: a,
      children: [
        (0, i.jsx)(n.n, {
          icon: c ? s.Nzk2 : t,
          size: 16,
          strokeWidth: 1.8,
          className: c ? "animate-spin" : void 0,
          "aria-hidden": "true",
        }),
        !o && (0, i.jsx)("span", { children: e }),
      ],
    });
  }
  function p({
    title: e,
    subtitle: t,
    actionName: a,
    options: r,
    optionIcon: o = s.QThT,
    onManage: l,
    placement: c = "above",
    statuses: d,
    activeModelId: m,
    loading: u,
    error: h,
    downloadingModel: g,
    pendingDownload: f,
    onPendingDownloadChange: x,
    onRefresh: v,
    onSelect: y,
    onDownloadAndSelect: b,
  }) {
    let j = r.find((e) => e.id === f),
      w = null !== g;
    return (0, i.jsxs)("div", {
      className: `canvas-selection-action-bar__cutout-menu${"below" === c ? " is-below" : ""}`,
      role: "dialog",
      "aria-label": e,
      children: [
        (0, i.jsxs)("header", {
          children: [(0, i.jsx)("strong", { children: e }), (0, i.jsx)("span", { children: t })],
        }),
        (0, i.jsx)("div", {
          className: "canvas-selection-action-bar__cutout-options",
          children: r.map((e) => {
            let t = !0 === d[e.id],
              r = m === e.id,
              l = g === e.id;
            return (0, i.jsxs)(
              "button",
              {
                type: "button",
                className: f === e.id ? "is-pending" : r ? "is-active" : void 0,
                "aria-current": r ? "true" : void 0,
                disabled: u || w,
                onClick: () => {
                  t ? y(e.id) : x(e.id);
                },
                children: [
                  (0, i.jsx)("span", {
                    className: "canvas-selection-action-bar__cutout-option-icon",
                    children: (0, i.jsx)(n.n, {
                      icon: l ? s.Nzk2 : o,
                      size: 18,
                      strokeWidth: 1.7,
                      className: l ? "animate-spin" : void 0,
                    }),
                  }),
                  (0, i.jsxs)("span", {
                    className: "canvas-selection-action-bar__cutout-option-copy",
                    children: [
                      (0, i.jsxs)("strong", {
                        children: [e.name, (0, i.jsx)("em", { children: e.badge })],
                      }),
                      (0, i.jsx)("span", { children: e.pickerDescription }),
                      (0, i.jsx)("small", {
                        children: u
                          ? "正在检查模型..."
                          : l
                            ? "正在下载，完成后自动" + a
                            : t
                              ? r
                                ? "已下载 \xb7 当前默认 \xb7 点击使用"
                                : "已下载 \xb7 点击使用"
                              : `${e.size} \xb7 首次使用需下载`,
                      }),
                    ],
                  }),
                  (0, i.jsx)(n.n, {
                    icon: t ? s.XL2z : s.fQoL,
                    size: 17,
                    strokeWidth: 1.7,
                    className: "canvas-selection-action-bar__cutout-option-status",
                  }),
                ],
              },
              e.id,
            );
          }),
        }),
        h
          ? (0, i.jsxs)("div", {
              className: "canvas-selection-action-bar__cutout-error",
              children: [
                (0, i.jsx)("span", { children: h }),
                (0, i.jsx)("button", {
                  type: "button",
                  onClick: l ?? v,
                  children: l ? "模型设置" : "重试",
                }),
              ],
            })
          : null,
        j && !d[j.id]
          ? (0, i.jsxs)("div", {
              className: "canvas-selection-action-bar__cutout-confirm",
              children: [
                (0, i.jsxs)("p", {
                  children: [
                    "需要下载",
                    j.name,
                    "模型（",
                    j.size,
                    "）， 下载完成后会自动",
                    a,
                    "。",
                  ],
                }),
                (0, i.jsxs)("div", {
                  children: [
                    (0, i.jsx)("button", {
                      type: "button",
                      disabled: w,
                      onClick: () => x(null),
                      children: "暂不",
                    }),
                    (0, i.jsxs)("button", {
                      type: "button",
                      className: "is-primary",
                      disabled: w,
                      onClick: () => b(j.id),
                      children: [
                        g === j.id
                          ? (0, i.jsx)(n.n, { icon: s.Nzk2, size: 15, className: "animate-spin" })
                          : (0, i.jsx)(n.n, { icon: s.fQoL, size: 15 }),
                        g === j.id ? "正在下载" : `下载并${a}`,
                      ],
                    }),
                  ],
                }),
              ],
            })
          : null,
      ],
    });
  }
  function u(e) {
    return (0, i.jsx)(p, {
      ...e,
      title: "选择抠图模型",
      subtitle: "每次抠图可选择不同精度",
      actionName: "抠图",
      options: o.YA,
      onPendingDownloadChange: (t) => e.onPendingDownloadChange(t),
      onSelect: (t) => e.onSelect(t),
      onDownloadAndSelect: (t) => e.onDownloadAndSelect(t),
    });
  }
  function h(e) {
    return (0, i.jsx)(p, {
      ...e,
      title: "选择标记模型",
      subtitle: "使用本地模型识别并标记画面元素",
      actionName: "标记",
      options: o.TU,
      onPendingDownloadChange: (t) => e.onPendingDownloadChange(t),
      onSelect: (t) => e.onSelect(t),
      onDownloadAndSelect: (t) => e.onDownloadAndSelect(t),
    });
  }
  function g({ phase: e, onRun: t, onRetrySave: a, onManage: o }) {
    let d = (0, l.M)(),
      [p, u] = (0, r.useState)(!1),
      [h, f] = (0, r.useState)(!1),
      x = "running" === e || "saving" === e,
      v = d.status?.video?.available === !0,
      y = d.statuses[`${c.iV}-2k`],
      b = c.CK.map((e) => ({
        id: e.id,
        name: e.name,
        badge: e.badge,
        pickerDescription: e.description,
        size: e.size,
      })),
      j = d.loading
        ? "正在检查视频运行时…"
        : d.status
          ? d.status.video?.reason || "本机组件暂不支持视频超分，请先更新组件"
          : "本机组件未连接，请先在设置中启动";
    return (0, i.jsxs)("div", {
      className: "canvas-selection-action-bar__cutout-anchor",
      children: [
        (0, i.jsx)(m, {
          label:
            "save-failed" === e
              ? "重试保存"
              : "saving" === e
                ? "正在保存"
                : x
                  ? "正在超分"
                  : "视频超分",
          icon: s.ZAYI,
          busy: x || d.downloading,
          disabled: x || d.downloading,
          active: p,
          popupExpanded: p,
          onClick: () => {
            if ("save-failed" === e) return void a();
            let t = !p;
            (u(t), t || f(!1), t && d.refresh());
          },
        }),
        p
          ? (0, i.jsxs)("div", {
              className: "canvas-selection-action-bar__cutout-menu",
              role: "dialog",
              "aria-label": "选择视频超分档位",
              children: [
                (0, i.jsxs)("header", {
                  children: [
                    (0, i.jsx)("strong", { children: "选择视频超分" }),
                    (0, i.jsx)("span", { children: "本地模型高清放大，完成后生成新视频节点" }),
                  ],
                }),
                v
                  ? (0, i.jsx)("div", {
                      className: "canvas-selection-action-bar__cutout-options",
                      children: b.map((e) =>
                        (0, i.jsxs)(
                          "button",
                          {
                            type: "button",
                            onClick: () => {
                              (u(!1), t(c.CK.find((t) => t.id === e.id)));
                            },
                            children: [
                              (0, i.jsx)("span", {
                                className: "canvas-selection-action-bar__cutout-option-icon",
                                children: (0, i.jsx)(n.n, {
                                  icon: s.ZAYI,
                                  size: 18,
                                  strokeWidth: 1.7,
                                }),
                              }),
                              (0, i.jsxs)("span", {
                                className: "canvas-selection-action-bar__cutout-option-copy",
                                children: [
                                  (0, i.jsxs)("strong", {
                                    children: [e.name, (0, i.jsx)("em", { children: e.badge })],
                                  }),
                                  (0, i.jsx)("span", { children: e.pickerDescription }),
                                  (0, i.jsxs)("small", { children: [e.size, " \xb7 点击开始"] }),
                                ],
                              }),
                              (0, i.jsx)(n.n, {
                                icon: s.XL2z,
                                size: 17,
                                strokeWidth: 1.7,
                                className: "canvas-selection-action-bar__cutout-option-status",
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    })
                  : (0, i.jsxs)("div", {
                      className: "canvas-selection-action-bar__cutout-error",
                      children: [
                        (0, i.jsx)("span", { children: j }),
                        !d.status?.video ||
                        y ||
                        d.status.video.reason.includes("运行时") ||
                        d.status.video.reason.includes("ffmpeg")
                          ? (0, i.jsx)("button", {
                              type: "button",
                              onClick: () => {
                                (u(!1), o());
                              },
                              children: "模型设置",
                            })
                          : (0, i.jsx)("button", {
                              type: "button",
                              disabled: h || d.loading,
                              onClick: () => {
                                (f(!0),
                                  d
                                    .download(c.iV)
                                    .then(() => f(!1))
                                    .catch(() => f(!1)));
                              },
                              children: h ? "正在下载" : "下载模型",
                            }),
                      ],
                    }),
              ],
            })
          : null,
      ],
    });
  }
  function f({
    x: e,
    y: t,
    hasImage: a,
    cuttingOut: o,
    activeMattingModel: d = null,
    mattingModelStatuses: g,
    mattingModelsLoading: x,
    mattingModelsError: v,
    downloadingMattingModel: y,
    markingModelStatuses: b,
    markingModelsLoading: j,
    markingModelsError: w,
    downloadingMarkingModel: k,
    onAddToConversation: I,
    onSliceManual: N,
    onPreciseEdit: S,
    preciseEditActive: C = !1,
    onExitPreciseEdit: M,
    onCrop: _,
    onOutpaint: Y,
    onSuperResolution: P,
    superResolutionPhase: $ = "idle",
    onRetrySuperResolutionSave: A,
    onManageSuperResolution: E,
    onAdjust: T,
    onCreatePanorama: z,
    onPreviewPanorama: O,
    onRefreshMattingModels: D,
    onCutout: L,
    onDownloadAndCutout: R,
    onRefreshMarkingModels: W,
    onMarkModel: U,
    onDownloadAndMark: F,
    onOpenDirector: B,
    onDuplicate: H,
    onDownload: q,
    onDelete: J,
  }) {
    let K = (0, r.useRef)(null),
      [X, V] = (0, r.useState)(!1),
      [Z, G] = (0, r.useState)(null),
      Q = (0, l.M)(),
      ee = "running" === $ || "saving" === $,
      [et, ea] = (0, r.useState)(!1),
      [ei, en] = (0, r.useState)(!1),
      [er, es] = (0, r.useState)(!1),
      [eo, el] = (0, r.useState)(null),
      [ec, ed] = (0, r.useState)(null);
    return (
      (0, r.useLayoutEffect)(() => {
        let t = K.current;
        if (!t) return;
        let a = t.offsetParent,
          i = () => {
            let i = a?.clientWidth ?? window.innerWidth,
              n = (function (e, t, a, i = 16) {
                if (t >= Math.max(0, a - 2 * i)) return a / 2;
                let n = t / 2;
                return Math.min(a - i - n, Math.max(i + n, e));
              })(e, t.offsetWidth, i);
            t.style.left = `${n}px`;
          };
        (i(), window.addEventListener("resize", i));
        let n = "u" < typeof ResizeObserver ? null : new ResizeObserver(i);
        return (
          n?.observe(t),
          a && n?.observe(a),
          () => {
            (window.removeEventListener("resize", i), n?.disconnect());
          }
        );
      }, [e]),
      (0, r.useEffect)(() => {
        if (!et && !ei && !er && !X) return;
        let e = (e) => {
            K.current?.contains(e.target) || (V(!1), ea(!1), el(null), en(!1), ed(null), es(!1));
          },
          t = (e) => {
            "Escape" === e.key && (V(!1), ea(!1), el(null), en(!1), ed(null), es(!1));
          };
        return (
          document.addEventListener("pointerdown", e),
          document.addEventListener("keydown", t),
          () => {
            (document.removeEventListener("pointerdown", e),
              document.removeEventListener("keydown", t));
          }
        );
      }, [et, ei, er, X]),
      (0, i.jsxs)("div", {
        ref: K,
        className: "canvas-selection-action-bar",
        role: "toolbar",
        "aria-label": "选中画布操作",
        style: { left: e, top: t },
        onPointerDown: (e) => e.stopPropagation(),
        onClick: (e) => e.stopPropagation(),
        children: [
          (0, i.jsx)(m, {
            label: "添加到对话",
            icon: s.rNMm,
            disabled: !a,
            onClick: () => {
              (M(), I());
            },
          }),
          (0, i.jsx)("span", {
            className: "canvas-selection-action-bar__separator",
            "aria-hidden": "true",
          }),
          P &&
            (0, i.jsxs)("div", {
              className: "canvas-selection-action-bar__cutout-anchor",
              children: [
                (0, i.jsx)(m, {
                  label: Q.downloading
                    ? "正在下载模型"
                    : "saving" === $
                      ? "正在保存"
                      : "save-failed" === $
                        ? "重试保存"
                        : ee
                          ? "正在超分"
                          : "超分",
                  icon: s.ZAYI,
                  disabled: !a || ee || Q.downloading,
                  busy: ee || Q.downloading,
                  active: X,
                  popupExpanded: X,
                  onClick: () => {
                    if ("save-failed" === $) return void A?.();
                    (M(), ea(!1), en(!1), es(!1), G(null));
                    let e = !X;
                    (V(e), e && Q.refresh());
                  },
                }),
                X &&
                  (0, i.jsx)(p, {
                    title: "选择超分模型",
                    subtitle: "选择模型后自动提升图片清晰度",
                    actionName: "超分",
                    options: c.Cj,
                    optionIcon: s.ZAYI,
                    placement: t < 390 ? "below" : "above",
                    statuses: Q.statuses,
                    loading: Q.loading,
                    error: Q.error,
                    downloadingModel: Q.downloadingModel,
                    pendingDownload: Z,
                    onPendingDownloadChange: G,
                    onRefresh: () => void Q.refresh(),
                    onManage: () => {
                      (V(!1), E?.());
                    },
                    onSelect: (e) => {
                      (V(!1), P((0, c.vd)(e)));
                    },
                    onDownloadAndSelect: (e) => {
                      Q.download(e)
                        .then(() => {
                          (V(!1), G(null), P((0, c.vd)(e)));
                        })
                        .catch(() => void 0);
                    },
                  }),
              ],
            }),
          Q.downloading &&
            (0, i.jsx)(m, {
              label: "取消下载",
              icon: s.bJi8,
              onClick: () => Q.cancel(),
              iconOnly: !0,
            }),
          (0, i.jsx)(m, {
            label: "切图",
            icon: s.IKFN,
            disabled: !a,
            onClick: () => {
              (M(), V(!1), ea(!1), en(!1), es(!1), el(null), ed(null), N());
            },
          }),
          (0, i.jsx)(m, {
            label: "精修",
            icon: s.LjeE,
            disabled: !a,
            active: C,
            onClick: () => {
              C ? M() : (en(!1), es(!1), V(!1), ea(!1), ed(null), el(null), S());
            },
          }),
          (0, i.jsxs)("div", {
            className: "canvas-selection-action-bar__cutout-anchor",
            children: [
              (0, i.jsx)(m, {
                label: y ? "正在下载模型" : o ? "正在抠图" : "抠图",
                icon: s.QThT,
                disabled: !a || o || null !== y,
                busy: o || null !== y,
                active: et,
                popupExpanded: et,
                onClick: () => {
                  M();
                  let e = !et;
                  (V(!1), ea(e), es(!1), en(!1), el(null), e && D());
                },
              }),
              et
                ? (0, i.jsx)(u, {
                    placement: t < 390 ? "below" : "above",
                    statuses: g,
                    activeModelId: d,
                    loading: x,
                    error: v,
                    downloadingModel: y,
                    pendingDownload: eo,
                    onPendingDownloadChange: el,
                    onRefresh: D,
                    onSelect: (e) => {
                      (V(!1), ea(!1), el(null), M(), L(e));
                    },
                    onDownloadAndSelect: (e) => {
                      (V(!1), ea(!1), el(null), M(), R(e));
                    },
                  })
                : null,
            ],
          }),
          (0, i.jsx)("span", {
            className: "canvas-selection-action-bar__separator",
            "aria-hidden": "true",
          }),
          (0, i.jsxs)("div", {
            className: "canvas-selection-action-bar__cutout-anchor",
            children: [
              (0, i.jsx)(m, {
                label: "更多",
                icon: s.jNKz,
                iconOnly: !0,
                disabled: !a,
                active: er || ei,
                popupExpanded: er || ei,
                onClick: () => {
                  (V(!1), es(!er), en(!1), ea(!1), el(null), ed(null));
                },
              }),
              er
                ? (0, i.jsxs)("div", {
                    className: "canvas-selection-action-bar__more-menu",
                    role: "dialog",
                    "aria-label": "更多操作",
                    children: [
                      (0, i.jsxs)("button", {
                        type: "button",
                        onClick: () => {
                          (es(!1), en(!0), M(), W());
                        },
                        children: [
                          (0, i.jsx)(n.n, {
                            icon: s.vp5$,
                            size: 17,
                            strokeWidth: 1.8,
                            "aria-hidden": "true",
                          }),
                          (0, i.jsx)("span", { children: "标记" }),
                        ],
                      }),
                      (0, i.jsxs)("button", {
                        type: "button",
                        onClick: () => {
                          (es(!1), M(), Y());
                        },
                        children: [
                          (0, i.jsx)(n.n, {
                            icon: s.mSuC,
                            size: 17,
                            strokeWidth: 1.8,
                            "aria-hidden": "true",
                          }),
                          (0, i.jsx)("span", { children: "扩图" }),
                        ],
                      }),
                      T
                        ? (0, i.jsxs)("button", {
                            type: "button",
                            onClick: () => {
                              (es(!1), M(), T());
                            },
                            children: [
                              (0, i.jsx)(n.n, {
                                icon: s.oXl2,
                                size: 17,
                                strokeWidth: 1.8,
                                "aria-hidden": "true",
                              }),
                              (0, i.jsx)("span", { children: "调整" }),
                            ],
                          })
                        : null,
                      z
                        ? (0, i.jsxs)("button", {
                            type: "button",
                            onClick: () => {
                              (es(!1), M(), z());
                            },
                            children: [
                              (0, i.jsx)(n.n, {
                                icon: s.FuUV,
                                size: 17,
                                strokeWidth: 1.8,
                                "aria-hidden": "true",
                              }),
                              (0, i.jsx)("span", { children: "720\xb0全景图" }),
                            ],
                          })
                        : null,
                      O
                        ? (0, i.jsxs)("button", {
                            type: "button",
                            onClick: () => {
                              (es(!1), O());
                            },
                            children: [
                              (0, i.jsx)(n.n, {
                                icon: s.FuUV,
                                size: 17,
                                strokeWidth: 1.8,
                                "aria-hidden": "true",
                              }),
                              (0, i.jsx)("span", { children: "球面预览" }),
                            ],
                          })
                        : null,
                      (0, i.jsxs)("button", {
                        type: "button",
                        onClick: () => {
                          (es(!1), M(), _());
                        },
                        children: [
                          (0, i.jsx)(n.n, {
                            icon: s.DdFw,
                            size: 17,
                            strokeWidth: 1.8,
                            "aria-hidden": "true",
                          }),
                          (0, i.jsx)("span", { children: "裁剪" }),
                        ],
                      }),
                    ],
                  })
                : null,
              ei
                ? (0, i.jsx)(h, {
                    placement: "below",
                    statuses: b,
                    loading: j,
                    error: w,
                    downloadingModel: k,
                    pendingDownload: ec,
                    onPendingDownloadChange: (e) => ed(e),
                    onRefresh: W,
                    onSelect: (e) => {
                      (en(!1), ed(null), M(), U(e));
                    },
                    onDownloadAndSelect: (e) => {
                      (en(!1), ed(null), M(), F(e));
                    },
                  })
                : null,
            ],
          }),
          B && (0, i.jsx)(m, { label: "打开源导演台", icon: s.qedc, onClick: B, iconOnly: !0 }),
          (0, i.jsx)(m, {
            label: "复制",
            icon: s.efah,
            iconOnly: !0,
            onClick: () => {
              (M(), H());
            },
          }),
          (0, i.jsx)(m, {
            label: "下载",
            icon: s.GSEj,
            iconOnly: !0,
            disabled: !a,
            onClick: () => {
              (M(), q());
            },
          }),
          (0, i.jsx)("span", {
            className: "canvas-selection-action-bar__separator",
            "aria-hidden": "true",
          }),
          (0, i.jsx)(m, {
            label: "删除",
            icon: s.rvSs,
            iconOnly: !0,
            destructive: !0,
            onClick: () => {
              (M(), J());
            },
          }),
        ],
      })
    );
  }
};
export default factory;
