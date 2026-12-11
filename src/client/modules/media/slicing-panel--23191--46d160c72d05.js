// Webpack 23191 · Native, AI and model slicing controls
const factory = (e, t, a) => {
  a.d(t, { Q: () => m });
  var i = a(95155),
    n = a(12115),
    r = a(54747),
    s = a(90630);
  function o(e, t, a) {
    return Math.min(Math.max(e, t), a);
  }
  function l(e, t, a, i, n) {
    return {
      ...e,
      x: Math.round(o(e.x + t, 0, i - e.width)),
      y: Math.round(o(e.y + a, 0, n - e.height)),
    };
  }
  let c = ["nw", "ne", "sw", "se"];
  function d(e) {
    return { x: String(e.x), y: String(e.y), width: String(e.width), height: String(e.height) };
  }
  function m({
    bounds: e,
    sourceWidth: t,
    sourceHeight: a,
    phase: p,
    candidates: u,
    selectedIds: h,
    slicingMode: g,
    processingMode: f,
    nativeOptions: x,
    aiSlicingEnabled: v,
    showModelSlicing: y = !0,
    settingsSidebarOpen: b = !1,
    selectionBarStyle: j = !1,
    aiJob: w,
    onAutomatic: k,
    onManual: I,
    onSupplementManual: N,
    onAddManual: S,
    onUpdateCandidate: C,
    onDeleteCandidate: M,
    onToggleCandidate: _,
    onSetLayerType: Y,
    onSetTextMode: P,
    onSetProcessingMode: $,
    onSetNativeMattingEngine: A,
    onSetNativeOutputBackground: E,
    onSetNativeBackgroundMode: T,
    onRetryAiTask: z,
    onResolveAiFallback: O,
    onSelectAll: D,
    onClear: L,
    onOpenExportSettings: R,
    onCloseSidebar: W,
    onCloseExportSettings: U,
    onExport: F,
    onCancel: B,
    onCanvasZoom: H,
  }) {
    let q = (0, n.useRef)(null),
      [J, K] = (0, n.useState)(null),
      [X, V] = (0, n.useState)(null),
      [Z, G] = (0, n.useState)(!1),
      [Q, ee] = (0, n.useState)({ candidateId: null, draft: null }),
      et = (0, n.useRef)(null),
      ea = "reviewing" === p || "manual" === p,
      ei = u.find((e) => e.id === X),
      en = h.size > 0 && u.filter((e) => h.has(e.id)).every((e) => !!e.layerType),
      er = w ? [...w.tasks, w.backgroundTask] : [],
      es = er.filter((e) =>
        ["completed", "completed-via-model", "skipped"].includes(e.status),
      ).length,
      eo = er.find((e) => "awaiting-fallback" === e.status),
      el = ei && Q.candidateId === ei.id && Q.draft ? Q.draft : ei ? d(ei) : null;
    (0, n.useEffect)(() => {
      let e = q.current;
      if (!e) return;
      let t = (e) => {
        if (e.ctrlKey || e.metaKey) {
          var t;
          (e.preventDefault(), e.stopPropagation());
          let a = (t = e.deltaY) < 0 ? "in" : t > 0 ? "out" : null;
          a && H(a, { x: e.clientX, y: e.clientY });
        }
      };
      return (
        e.addEventListener("wheel", t, { passive: !1 }),
        () => e.removeEventListener("wheel", t)
      );
    }, [H]);
    let ec = (t) => ({
        x: Math.max(0, Math.min(e.w, t.clientX - e.x)),
        y: Math.max(0, Math.min(e.h, t.clientY - e.y)),
      }),
      ed = (e, t, a) => {
        ea &&
          0 === e.button &&
          (e.preventDefault(),
          e.stopPropagation(),
          e.currentTarget.setPointerCapture(e.pointerId),
          V(t.id),
          G(!0),
          (et.current = {
            candidateId: t.id,
            handle: a,
            initial: { x: t.x, y: t.y, width: t.width, height: t.height },
            pointerId: e.pointerId,
            startClientX: e.clientX,
            startClientY: e.clientY,
            selectedAtStart: h.has(t.id),
            selectedDuringDrag: !1,
          }),
          a && !h.has(t.id) && ((et.current.selectedDuringDrag = !0), _(t.id)));
      },
      em = (i) => {
        var n, r;
        let s,
          c,
          d,
          m,
          p,
          u,
          h,
          g = et.current;
        if (!g || g.pointerId !== i.pointerId) return !1;
        (i.preventDefault(), i.stopPropagation());
        let f = i.clientX - g.startClientX,
          x = i.clientY - g.startClientY,
          v = (f / e.w) * t,
          y = (x / e.h) * a;
        return (
          !g.selectedAtStart &&
            !g.selectedDuringDrag &&
            Math.hypot(f, x) >= 3 &&
            ((g.selectedDuringDrag = !0), _(g.candidateId)),
          C(
            g.candidateId,
            g.handle
              ? ((n = g.initial),
                (r = g.handle),
                (s = n.x),
                (c = n.y),
                (d = n.x + n.width),
                (m = n.y + n.height),
                (p = r.endsWith("w") ? o(s + v, 0, d - 8) : s),
                (u = r.endsWith("e") ? o(d + v, s + 8, t) : d),
                {
                  x: Math.round(p),
                  y: Math.round((h = r.startsWith("n") ? o(c + y, 0, m - 8) : c)),
                  width: Math.round(u - p),
                  height: Math.round((r.startsWith("s") ? o(m + y, c + 8, a) : m) - h),
                })
              : l(g.initial, v, y, t, a),
          ),
          !0
        );
      },
      ep = (e) => {
        let t = et.current;
        if (!t || t.pointerId !== e.pointerId) return !1;
        (e.preventDefault(), e.stopPropagation());
        let a = Math.hypot(e.clientX - t.startClientX, e.clientY - t.startClientY);
        return (!t.handle && a < 3 && _(t.candidateId), (et.current = null), !0);
      },
      eu = () => {
        ((et.current = null), K(null));
      },
      eh = "detecting" === p || "exporting" === p,
      eg = b && void 0 !== g,
      ef = "manual" === g ? "native" : f,
      ex = h.size,
      ev = u
        .filter((e) => h.has(e.id))
        .every((e) => "image" === e.layerType || "icon" === e.layerType),
      ey = "automatic" === g || ("native" === ef ? ex > 0 && ev : en),
      eb = "native" === ef ? "开始原生切图" : "ai-redraw" === ef ? "开始 AI 切图" : "开始模型切图";
    return (0, i.jsxs)("div", {
      className: `canvas-slicing-layer${b ? " is-sidebar-open" : ""}`,
      "aria-label": "切图模式",
      children: [
        (0, i.jsxs)("div", {
          ref: q,
          className: `canvas-slicing-image-overlay${"manual" === p ? " is-manual" : ""}`,
          style: { left: e.x, top: e.y, width: e.w, height: e.h },
          onPointerDown: (e) => {
            if (et.current || "manual" !== p || 0 !== e.button) return;
            (e.preventDefault(),
              e.stopPropagation(),
              e.currentTarget.setPointerCapture(e.pointerId));
            let t = ec(e);
            K({ startX: t.x, startY: t.y, x: t.x, y: t.y, width: 0, height: 0 });
          },
          onPointerMove: (t) => {
            if (em(t) || !J || "manual" !== p) return;
            (t.preventDefault(), t.stopPropagation());
            let a = ec(t);
            K((i) => {
              let n, r, s, o, l, c, d;
              if (!i) return null;
              let m = t.shiftKey
                ? ((n = a.x - i.startX),
                  (r = a.y - i.startY),
                  (s = n < 0 ? -1 : 1),
                  (o = r < 0 ? -1 : 1),
                  (l = Math.min(
                    Math.max(Math.abs(n), Math.abs(r)),
                    s > 0 ? e.w - i.startX : i.startX,
                    o > 0 ? e.h - i.startY : i.startY,
                  )),
                  (c = i.startX + s * l),
                  (d = i.startY + o * l),
                  {
                    x: Math.min(i.startX, c),
                    y: Math.min(i.startY, d),
                    width: Math.abs(c - i.startX),
                    height: Math.abs(d - i.startY),
                  })
                : {
                    x: Math.min(i.startX, a.x),
                    y: Math.min(i.startY, a.y),
                    width: Math.abs(a.x - i.startX),
                    height: Math.abs(a.y - i.startY),
                  };
              return { ...i, ...m };
            });
          },
          onPointerUp: (i) => {
            ep(i) ||
              (J &&
                "manual" === p &&
                (i.preventDefault(),
                i.stopPropagation(),
                J.width >= 6 &&
                  J.height >= 6 &&
                  S({
                    x: Math.round((J.x / e.w) * t),
                    y: Math.round((J.y / e.h) * a),
                    width: Math.max(1, Math.round((J.width / e.w) * t)),
                    height: Math.max(1, Math.round((J.height / e.h) * a)),
                  }),
                K(null)));
          },
          onPointerCancel: eu,
          children: [
            u.map((e, n) => {
              let o = h.has(e.id),
                d = X === e.id;
              return (0, i.jsxs)(
                "div",
                {
                  className: `canvas-slicing-candidate${o ? " is-selected" : ""}${d ? " is-active" : ""}${!e.recommended ? " is-skipped" : ""}`,
                  style: {
                    left: `${(e.x / t) * 100}%`,
                    top: `${(e.y / a) * 100}%`,
                    width: `${(e.width / t) * 100}%`,
                    height: `${(e.height / a) * 100}%`,
                  },
                  "aria-label": `${e.name}，可拖动并缩放`,
                  role: "button",
                  tabIndex: 0,
                  onPointerDown: (t) => ed(t, e),
                  onPointerMove: em,
                  onPointerUp: ep,
                  onPointerCancel: eu,
                  onKeyDown: (i) =>
                    ((e, i) => {
                      if ("Delete" === e.key || "Backspace" === e.key) {
                        (e.preventDefault(), M(i.id), V(null), G(!1));
                        return;
                      }
                      if ("Enter" === e.key || " " === e.key) {
                        (e.preventDefault(), _(i.id));
                        return;
                      }
                      let n = e.shiftKey ? 10 : 1,
                        r = {
                          ArrowLeft: { x: -n, y: 0 },
                          ArrowRight: { x: n, y: 0 },
                          ArrowUp: { x: 0, y: -n },
                          ArrowDown: { x: 0, y: n },
                        }[e.key];
                      r && (e.preventDefault(), C(i.id, l(i, r.x, r.y, t, a)));
                    })(i, e),
                  "data-source-rect": `${e.x},${e.y},${e.width},${e.height}`,
                  children: [
                    (0, i.jsx)("span", { children: n + 1 }),
                    (0, i.jsxs)("small", {
                      children: [e.recommended ? "建议切出" : "建议跳过", " \xb7 ", e.elementType],
                    }),
                    e.reason && (0, i.jsx)("em", { children: e.reason }),
                    d &&
                      ea &&
                      (0, i.jsxs)(i.Fragment, {
                        children: [
                          c.map((t) =>
                            (0, i.jsx)(
                              "i",
                              {
                                className: `canvas-slicing-candidate__handle is-${t}`,
                                "aria-hidden": "true",
                                onPointerDown: (a) => ed(a, e, t),
                              },
                              t,
                            ),
                          ),
                          (0, i.jsx)("button", {
                            type: "button",
                            className: "canvas-slicing-candidate__delete",
                            title: "删除切图框",
                            "aria-label": `删除 ${e.name}`,
                            onPointerDown: (e) => e.stopPropagation(),
                            onClick: (t) => {
                              (t.stopPropagation(), M(e.id), V(null), G(!1));
                            },
                            children: (0, i.jsx)(r.n, { icon: s.rvSs, size: 14, strokeWidth: 1.8 }),
                          }),
                        ],
                      }),
                  ],
                },
                e.id,
              );
            }),
            J &&
              (0, i.jsx)("div", {
                className: "canvas-slicing-draft",
                style: { left: J.x, top: J.y, width: J.width, height: J.height },
              }),
          ],
        }),
        ("export-settings" === p || b) &&
          (u.length > 0 || b) &&
          (0, i.jsxs)("section", {
            className: `canvas-slicing-review${b ? " is-sidebar" : ""}`,
            "aria-label": b ? "切图设置" : "切图导出设置",
            onPointerDown: (e) => e.stopPropagation(),
            children: [
              (0, i.jsxs)("header", {
                children: [
                  (0, i.jsxs)("div", {
                    className: "canvas-slicing-review__heading",
                    children: [
                      (0, i.jsx)("strong", {
                        children: b
                          ? "切图设置"
                          : "native" === ef
                            ? "确认原生切图"
                            : "选择拆分类型",
                      }),
                      (0, i.jsx)("span", {
                        children: b
                          ? eg
                            ? "manual" === g
                              ? "在画布上框选需要提取的区域"
                              : "从所选图片生成透明背景的高清 UI Kit"
                            : "先完成画布框选，再选择切图方式和输出配置"
                          : "native" === ef
                            ? "所有选区输出透明 PNG，原图背景保持不变"
                            : "原图保持不变，拆分结果会生成到新的画布",
                      }),
                    ],
                  }),
                  (0, i.jsxs)("div", {
                    className: "canvas-slicing-review__header-actions",
                    children: [
                      "automatic" !== g &&
                        (0, i.jsxs)("span", {
                          className: "canvas-slicing-review__selection-count",
                          children: [ex, "/", u.length],
                        }),
                      b &&
                        (0, i.jsx)("button", {
                          type: "button",
                          className: "canvas-slicing-review__close",
                          "aria-label": "关闭切图设置",
                          title: "关闭切图设置",
                          onClick: W,
                          children: (0, i.jsx)(r.n, { icon: s.bJi8, size: 18, strokeWidth: 1.7 }),
                        }),
                    ],
                  }),
                ],
              }),
              (0, i.jsxs)("div", {
                className: "canvas-slicing-review__processing-mode",
                children: [
                  eg
                    ? (0, i.jsxs)(i.Fragment, {
                        children: [
                          (0, i.jsx)("span", { children: "切图方式" }),
                          (0, i.jsxs)("div", {
                            className: "canvas-slicing-review__tabs",
                            role: "group",
                            "aria-label": "切图模式",
                            children: [
                              (0, i.jsxs)("button", {
                                type: "button",
                                "aria-pressed": "automatic" === g,
                                className: "automatic" === g ? "is-active" : "",
                                disabled: eh,
                                onClick: () => {
                                  "automatic" !== g && k();
                                },
                                children: [
                                  (0, i.jsxs)("span", {
                                    children: [
                                      (0, i.jsx)("strong", { children: "一键切图" }),
                                      "automatic" === g &&
                                        (0, i.jsx)(r.n, {
                                          icon: s.XL2z,
                                          size: 14,
                                          strokeWidth: 1.8,
                                        }),
                                    ],
                                  }),
                                  (0, i.jsx)("small", { children: "生成一张透明 UI Kit" }),
                                ],
                              }),
                              (0, i.jsxs)("button", {
                                type: "button",
                                "aria-pressed": "manual" === g,
                                className: "manual" === g ? "is-active" : "",
                                disabled: eh,
                                onClick: () => {
                                  "manual" !== g && I();
                                },
                                children: [
                                  (0, i.jsxs)("span", {
                                    children: [
                                      (0, i.jsx)("strong", { children: "手动切图" }),
                                      "manual" === g &&
                                        (0, i.jsx)(r.n, {
                                          icon: s.XL2z,
                                          size: 14,
                                          strokeWidth: 1.8,
                                        }),
                                    ],
                                  }),
                                  (0, i.jsx)("small", { children: "原图裁切并抠成透明素材" }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      })
                    : (0, i.jsxs)(i.Fragment, {
                        children: [
                          (0, i.jsx)("span", { children: "切图方式" }),
                          (0, i.jsxs)("div", {
                            role: "group",
                            "aria-label": "切图方式",
                            className: v && y ? "has-three-modes" : "",
                            children: [
                              y &&
                                (0, i.jsxs)("button", {
                                  type: "button",
                                  className: "model" === ef ? "is-active" : "",
                                  "aria-pressed": "model" === ef,
                                  onClick: () => $("model"),
                                  children: [
                                    (0, i.jsxs)("span", {
                                      children: [
                                        (0, i.jsx)("strong", { children: "模型切图" }),
                                        "model" === ef &&
                                          (0, i.jsx)(r.n, {
                                            icon: s.XL2z,
                                            size: 14,
                                            strokeWidth: 1.8,
                                          }),
                                      ],
                                    }),
                                    (0, i.jsx)("small", { children: "保持当前稳定切图链路" }),
                                  ],
                                }),
                              v &&
                                (0, i.jsxs)("button", {
                                  type: "button",
                                  className: "ai-redraw" === ef ? "is-active" : "",
                                  "aria-pressed": "ai-redraw" === ef,
                                  onClick: () => $("ai-redraw"),
                                  children: [
                                    (0, i.jsxs)("span", {
                                      children: [
                                        (0, i.jsx)("strong", { children: "AI 切图" }),
                                        "ai-redraw" === ef &&
                                          (0, i.jsx)(r.n, {
                                            icon: s.XL2z,
                                            size: 14,
                                            strokeWidth: 1.8,
                                          }),
                                      ],
                                    }),
                                    (0, i.jsx)("small", { children: "高保真重建透明素材" }),
                                  ],
                                }),
                              (0, i.jsxs)("button", {
                                type: "button",
                                className: "native" === ef ? "is-active" : "",
                                "aria-pressed": "native" === ef,
                                onClick: () => $("native"),
                                children: [
                                  (0, i.jsxs)("span", {
                                    children: [
                                      (0, i.jsx)("strong", { children: "原生切图" }),
                                      "native" === ef &&
                                        (0, i.jsx)(r.n, {
                                          icon: s.XL2z,
                                          size: 14,
                                          strokeWidth: 1.8,
                                        }),
                                    ],
                                  }),
                                  (0, i.jsx)("small", { children: "原图裁切并抠成透明素材" }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                  !eg &&
                    "native" !== ef &&
                    (0, i.jsx)("p", {
                      role: "status",
                      "aria-live": "polite",
                      className: "canvas-slicing-review__mode-status",
                      children:
                        "ai-redraw" === ef
                          ? "已选择 AI 切图。设置类型后，点击下方“开始 AI 切图”；系统将逐项高清生成并校验。"
                          : "已选择模型切图。设置类型后，点击下方“开始模型切图”。",
                    }),
                ],
              }),
              "automatic" !== g &&
                "native" === ef &&
                (0, i.jsxs)("div", {
                  className: "canvas-slicing-review__native-options",
                  children: [
                    (0, i.jsx)("span", { children: "输出背景" }),
                    (0, i.jsxs)("div", {
                      role: "group",
                      "aria-label": "手动切图输出背景",
                      className: "canvas-slicing-review__output-options",
                      children: [
                        (0, i.jsxs)("button", {
                          type: "button",
                          className: "transparent" === x.outputBackground ? "is-active" : "",
                          "aria-pressed": "transparent" === x.outputBackground,
                          onClick: () => E("transparent"),
                          children: [
                            (0, i.jsxs)("span", {
                              children: [
                                (0, i.jsx)("strong", { children: "透明背景" }),
                                "transparent" === x.outputBackground &&
                                  (0, i.jsx)(r.n, { icon: s.XL2z, size: 14, strokeWidth: 1.8 }),
                              ],
                            }),
                            (0, i.jsx)("small", { children: "识别主体并输出透明 PNG" }),
                          ],
                        }),
                        (0, i.jsxs)("button", {
                          type: "button",
                          className: "original" === x.outputBackground ? "is-active" : "",
                          "aria-pressed": "original" === x.outputBackground,
                          onClick: () => E("original"),
                          children: [
                            (0, i.jsxs)("span", {
                              children: [
                                (0, i.jsx)("strong", { children: "保留原背景" }),
                                "original" === x.outputBackground &&
                                  (0, i.jsx)(r.n, { icon: s.XL2z, size: 14, strokeWidth: 1.8 }),
                              ],
                            }),
                            (0, i.jsx)("small", { children: "按框选范围直接裁切" }),
                          ],
                        }),
                      ],
                    }),
                    "transparent" === x.outputBackground &&
                      (0, i.jsxs)(i.Fragment, {
                        children: [
                          (0, i.jsx)("span", { children: "透明提取" }),
                          (0, i.jsx)("p", {
                            children:
                              "选择不同引擎可调整速度与边缘精度；提取失败时不会生成伪透明素材。",
                          }),
                          (0, i.jsxs)("div", {
                            role: "group",
                            "aria-label": "原生切图透明提取引擎",
                            className: "canvas-slicing-review__engine-options",
                            children: [
                              (0, i.jsx)("button", {
                                type: "button",
                                className: "birefnet-hr" === x.mattingEngine ? "is-active" : "",
                                "aria-pressed": "birefnet-hr" === x.mattingEngine,
                                onClick: () => A("birefnet-hr"),
                                children: (0, i.jsxs)("span", {
                                  children: [
                                    (0, i.jsx)("strong", { children: "标准" }),
                                    "birefnet-hr" === x.mattingEngine &&
                                      (0, i.jsx)(r.n, { icon: s.XL2z, size: 14, strokeWidth: 1.8 }),
                                  ],
                                }),
                              }),
                              (0, i.jsx)("button", {
                                type: "button",
                                className: "layerd" === x.mattingEngine ? "is-active" : "",
                                "aria-pressed": "layerd" === x.mattingEngine,
                                onClick: () => A("layerd"),
                                children: (0, i.jsxs)("span", {
                                  children: [
                                    (0, i.jsx)("strong", { children: "LayerD 增强" }),
                                    "layerd" === x.mattingEngine &&
                                      (0, i.jsx)(r.n, { icon: s.XL2z, size: 14, strokeWidth: 1.8 }),
                                  ],
                                }),
                              }),
                              (0, i.jsx)("button", {
                                type: "button",
                                className: "matting-u2netp" === x.mattingEngine ? "is-active" : "",
                                "aria-pressed": "matting-u2netp" === x.mattingEngine,
                                onClick: () => A("matting-u2netp"),
                                children: (0, i.jsxs)("span", {
                                  children: [
                                    (0, i.jsx)("strong", { children: "轻量抠图" }),
                                    "matting-u2netp" === x.mattingEngine &&
                                      (0, i.jsx)(r.n, { icon: s.XL2z, size: 14, strokeWidth: 1.8 }),
                                  ],
                                }),
                              }),
                              (0, i.jsx)("button", {
                                type: "button",
                                className: "matting-silueta" === x.mattingEngine ? "is-active" : "",
                                "aria-pressed": "matting-silueta" === x.mattingEngine,
                                onClick: () => A("matting-silueta"),
                                children: (0, i.jsxs)("span", {
                                  children: [
                                    (0, i.jsx)("strong", { children: "均衡抠图" }),
                                    "matting-silueta" === x.mattingEngine &&
                                      (0, i.jsx)(r.n, { icon: s.XL2z, size: 14, strokeWidth: 1.8 }),
                                  ],
                                }),
                              }),
                              (0, i.jsx)("button", {
                                type: "button",
                                className:
                                  "matting-isnet-general" === x.mattingEngine ? "is-active" : "",
                                "aria-pressed": "matting-isnet-general" === x.mattingEngine,
                                onClick: () => A("matting-isnet-general"),
                                children: (0, i.jsxs)("span", {
                                  children: [
                                    (0, i.jsx)("strong", { children: "精细抠图" }),
                                    "matting-isnet-general" === x.mattingEngine &&
                                      (0, i.jsx)(r.n, { icon: s.XL2z, size: 14, strokeWidth: 1.8 }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                          "layerd" === x.mattingEngine &&
                            (0, i.jsxs)(i.Fragment, {
                              children: [
                                (0, i.jsx)("span", { children: "背景处理" }),
                                (0, i.jsxs)("div", {
                                  role: "group",
                                  "aria-label": "原生切图背景处理方式",
                                  children: [
                                    (0, i.jsxs)("button", {
                                      type: "button",
                                      className:
                                        "original-preserved" === x.backgroundMode
                                          ? "is-active"
                                          : "",
                                      "aria-pressed": "original-preserved" === x.backgroundMode,
                                      onClick: () => T("original-preserved"),
                                      children: [
                                        (0, i.jsxs)("span", {
                                          children: [
                                            (0, i.jsx)("strong", { children: "保留原图" }),
                                            "original-preserved" === x.backgroundMode &&
                                              (0, i.jsx)(r.n, {
                                                icon: s.XL2z,
                                                size: 14,
                                                strokeWidth: 1.8,
                                              }),
                                          ],
                                        }),
                                        (0, i.jsx)("small", { children: "背景不移除已切元素" }),
                                      ],
                                    }),
                                    (0, i.jsxs)("button", {
                                      type: "button",
                                      className:
                                        "layerd-repaired" === x.backgroundMode ? "is-active" : "",
                                      "aria-pressed": "layerd-repaired" === x.backgroundMode,
                                      onClick: () => T("layerd-repaired"),
                                      children: [
                                        (0, i.jsxs)("span", {
                                          children: [
                                            (0, i.jsx)("strong", { children: "修复背景" }),
                                            "layerd-repaired" === x.backgroundMode &&
                                              (0, i.jsx)(r.n, {
                                                icon: s.XL2z,
                                                size: 14,
                                                strokeWidth: 1.8,
                                              }),
                                          ],
                                        }),
                                        (0, i.jsx)("small", { children: "尝试移除已选元素" }),
                                      ],
                                    }),
                                  ],
                                }),
                                "layerd-repaired" === x.backgroundMode &&
                                  (0, i.jsx)("p", {
                                    role: "status",
                                    "aria-live": "polite",
                                    children: "将推算被遮挡区域，完整原图仍会作为可恢复图层保留。",
                                  }),
                              ],
                            }),
                        ],
                      }),
                  ],
                }),
              "automatic" !== g &&
                "ai-redraw" === ef &&
                w &&
                (0, i.jsxs)("div", {
                  className: "canvas-slicing-review__ai-progress",
                  "aria-live": "polite",
                  children: [
                    (0, i.jsxs)("div", {
                      children: [
                        (0, i.jsx)("span", { children: "AI 切图进度" }),
                        (0, i.jsxs)("strong", { children: [es, "/", er.length] }),
                      ],
                    }),
                    eo &&
                      (0, i.jsxs)("div", {
                        className: "canvas-slicing-review__fallback",
                        children: [
                          (0, i.jsxs)("strong", {
                            children: [
                              "「",
                              "name" in eo ? eo.name : "背景图",
                              "」",
                              eo.attempts >= 2
                                ? "连续 2 次未通过"
                                : eo.lastQuality?.summary.includes("质量复核")
                                  ? "质量复核中断，已安全暂停"
                                  : "在生成期间中断，已安全暂停",
                            ],
                          }),
                          (0, i.jsx)("p", {
                            children: eo.lastQuality?.summary ?? "生成结果未达到质量要求",
                          }),
                          (0, i.jsxs)("div", {
                            children: [
                              (0, i.jsx)("button", {
                                type: "button",
                                className: "is-primary",
                                onClick: () => z(eo.id),
                                children: "仅重新生成此项",
                              }),
                              y &&
                                (0, i.jsx)("button", {
                                  type: "button",
                                  className: "is-primary",
                                  onClick: () => O("model"),
                                  children: "切换模型切图",
                                }),
                              "name" in eo &&
                                (0, i.jsx)("button", {
                                  type: "button",
                                  onClick: () => O("skip"),
                                  children: "跳过此项",
                                }),
                              (0, i.jsx)("button", {
                                type: "button",
                                onClick: () => O("cancel"),
                                children: "取消任务",
                              }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
              "automatic" !== g &&
                (0, i.jsx)("div", {
                  className: "canvas-slicing-review__list",
                  children: u.map((e, t) => {
                    let a = h.has(e.id);
                    return (0, i.jsxs)(
                      "div",
                      {
                        className: `canvas-slicing-review__item${a ? " is-selected" : ""}`,
                        children: [
                          (0, i.jsxs)("button", {
                            type: "button",
                            className: "canvas-slicing-review__select",
                            "aria-pressed": a,
                            onClick: () => _(e.id),
                            children: [
                              (0, i.jsx)(r.n, { icon: s.ynXw, size: 17, strokeWidth: 1.7 }),
                              (0, i.jsxs)("span", {
                                children: [
                                  (0, i.jsxs)("strong", { children: [t + 1, ". ", e.name] }),
                                  (0, i.jsx)("small", { children: e.elementType ?? e.assetType }),
                                ],
                              }),
                            ],
                          }),
                          (0, i.jsxs)("div", {
                            className: `canvas-slicing-review__modes${"native" === ef ? " is-native" : " has-three-types"}`,
                            role: "group",
                            "aria-label": `${e.name} 输出类型`,
                            children: [
                              (0, i.jsx)("button", {
                                type: "button",
                                className: "image" === e.layerType ? "is-active" : "",
                                onClick: () => Y(e.id, "image"),
                                children: "图片",
                              }),
                              (0, i.jsx)("button", {
                                type: "button",
                                className: "icon" === e.layerType ? "is-active" : "",
                                onClick: () => Y(e.id, "icon"),
                                children: "Icon",
                              }),
                              "native" !== ef &&
                                (0, i.jsx)("button", {
                                  type: "button",
                                  className: "text" === e.layerType ? "is-active" : "",
                                  onClick: () => Y(e.id, "text"),
                                  children: "文字",
                                }),
                            ],
                          }),
                          "native" !== ef &&
                            "text" === e.layerType &&
                            (0, i.jsxs)("div", {
                              className: "canvas-slicing-review__modes",
                              role: "group",
                              "aria-label": `${e.name} 文字处理`,
                              children: [
                                (0, i.jsx)("button", {
                                  type: "button",
                                  className: "auto" === e.textMode ? "is-active" : "",
                                  onClick: () => P(e.id, "auto"),
                                  children: "自动判断",
                                }),
                                (0, i.jsx)("button", {
                                  type: "button",
                                  className: "editable" === e.textMode ? "is-active" : "",
                                  onClick: () => P(e.id, "editable"),
                                  children: "可编辑文字",
                                }),
                                (0, i.jsx)("button", {
                                  type: "button",
                                  className: "effect" === e.textMode ? "is-active" : "",
                                  onClick: () => P(e.id, "effect"),
                                  children: "效果字 PNG",
                                }),
                              ],
                            }),
                        ],
                      },
                      e.id,
                    );
                  }),
                }),
              b &&
                (0, i.jsxs)("footer", {
                  className: "canvas-slicing-review__footer",
                  children: [
                    (0, i.jsx)("button", { type: "button", onClick: W, children: "稍后设置" }),
                    (0, i.jsxs)("button", {
                      type: "button",
                      className: "is-primary",
                      disabled: !ey || eh,
                      onClick: F,
                      children: [
                        (0, i.jsx)(r.n, { icon: s.XL2z, size: 16, strokeWidth: 1.7 }),
                        eh ? "正在处理…" : "开始切图",
                      ],
                    }),
                  ],
                }),
            ],
          }),
        !(b && "automatic" === g && !eh) &&
          (0, i.jsxs)("div", {
            className: `canvas-slicing-controls${j ? " is-selection-style" : ""}`,
            style: { left: Math.max(16, e.x + e.w / 2), top: Math.max(16, e.y - 56) },
            onPointerDown: (e) => e.stopPropagation(),
            children: [
              "menu" === p &&
                (0, i.jsxs)(i.Fragment, {
                  children: [
                    (0, i.jsxs)("button", {
                      type: "button",
                      onClick: k,
                      children: [
                        (0, i.jsx)(r.n, { icon: s.MMJC, size: 16, strokeWidth: 1.7 }),
                        "一键切图",
                      ],
                    }),
                    (0, i.jsxs)("button", {
                      type: "button",
                      onClick: I,
                      children: [
                        (0, i.jsx)(r.n, { icon: s.oZSk, size: 16, strokeWidth: 1.7 }),
                        "手动切图",
                      ],
                    }),
                  ],
                }),
              eh &&
                (0, i.jsxs)("div", {
                  className: "canvas-slicing-controls__status",
                  role: "status",
                  children: [
                    (0, i.jsx)(r.n, {
                      icon: s.Nzk2,
                      size: 16,
                      strokeWidth: 1.7,
                      className: "animate-spin",
                    }),
                    "detecting" === p ? "正在识别可切素材" : "正在生成切图",
                  ],
                }),
              ("reviewing" === p || "manual" === p) &&
                "automatic" !== g &&
                (0, i.jsxs)(i.Fragment, {
                  children: [
                    (0, i.jsxs)("div", {
                      className: "canvas-slicing-controls__count",
                      children: ["已选 ", ex, " 项"],
                    }),
                    "reviewing" === p &&
                      (0, i.jsxs)("button", {
                        type: "button",
                        onClick: N,
                        children: [
                          (0, i.jsx)(r.n, { icon: s.oZSk, size: 16, strokeWidth: 1.7 }),
                          "补充框选",
                        ],
                      }),
                    (0, i.jsxs)("button", {
                      type: "button",
                      "aria-pressed": Z,
                      disabled: !ei,
                      title: ei ? "输入位置和尺寸" : "请先选择一个切图框",
                      onClick: () => G((e) => !e),
                      children: [
                        (0, i.jsx)(r.n, { icon: s.soGl, size: 16, strokeWidth: 1.7 }),
                        "尺寸",
                      ],
                    }),
                    (0, i.jsx)("button", {
                      type: "button",
                      className: "is-icon",
                      title: "全选",
                      "aria-label": "全选",
                      onClick: D,
                      children: (0, i.jsx)(r.n, { icon: s.sSgF, size: 16, strokeWidth: 1.7 }),
                    }),
                    (0, i.jsx)("button", {
                      type: "button",
                      className: "is-icon",
                      title: "清空",
                      "aria-label": "清空",
                      onClick: L,
                      children: (0, i.jsx)(r.n, { icon: s.rvSs, size: 16, strokeWidth: 1.7 }),
                    }),
                    (0, i.jsxs)("button", {
                      type: "button",
                      className: "is-primary",
                      disabled: 0 === ex,
                      onClick: R,
                      children: [
                        (0, i.jsx)(r.n, { icon: s.XL2z, size: 16, strokeWidth: 1.7 }),
                        "完成切图",
                      ],
                    }),
                  ],
                }),
              "export-settings" === p &&
                (0, i.jsxs)(i.Fragment, {
                  children: [
                    (0, i.jsxs)("div", {
                      className: "canvas-slicing-controls__count",
                      children: ["已选 ", ex, " 项"],
                    }),
                    (0, i.jsx)("button", {
                      type: "button",
                      className: "is-icon",
                      title: "返回选择",
                      "aria-label": "返回选择",
                      onClick: U,
                      children: (0, i.jsx)(r.n, { icon: s.oZSk, size: 16, strokeWidth: 1.7 }),
                    }),
                    (0, i.jsxs)("button", {
                      type: "button",
                      className: "is-primary",
                      disabled: !ey || ("ai-redraw" === ef && !v),
                      onClick: F,
                      title: ey
                        ? eb
                        : "native" === ef
                          ? "请为每个选中的框选择图片或 Icon"
                          : "请先为每个选中的框选择类型",
                      children: [(0, i.jsx)(r.n, { icon: s.XL2z, size: 16, strokeWidth: 1.7 }), eb],
                    }),
                  ],
                }),
              ("reviewing" === p || "manual" === p) &&
                "automatic" !== g &&
                (0, i.jsx)("button", {
                  type: "button",
                  className: "is-icon",
                  title: "导出设置",
                  "aria-label": "导出设置",
                  onClick: R,
                  children: (0, i.jsx)(r.n, { icon: s.AU2G, size: 16, strokeWidth: 1.7 }),
                }),
              !b &&
                (0, i.jsx)("button", {
                  type: "button",
                  className: "is-icon",
                  title: "退出切图",
                  "aria-label": "退出切图",
                  onClick: B,
                  children: (0, i.jsx)(r.n, { icon: s.bJi8, size: 16, strokeWidth: 1.7 }),
                }),
            ],
          }),
        ea &&
          ei &&
          Z &&
          (0, i.jsx)("div", {
            className: "canvas-slicing-geometry",
            style: { left: Math.max(16, e.x + e.w / 2), top: Math.max(60, e.y - 12) },
            onPointerDown: (e) => e.stopPropagation(),
            children: [
              ["x", "X"],
              ["y", "Y"],
              ["width", "W"],
              ["height", "H"],
            ].map(([e, n]) =>
              (0, i.jsxs)(
                "label",
                {
                  children: [
                    (0, i.jsx)("span", { children: n }),
                    (0, i.jsx)("input", {
                      type: "text",
                      inputMode: "numeric",
                      pattern: "[0-9]*",
                      value: el?.[e] ?? String(ei[e]),
                      "aria-label": `${ei.name} ${n}`,
                      onChange: (t) =>
                        ((e, t) => {
                          if (!ei || !/^\d*$/.test(t)) return;
                          let a = Q.candidateId === ei.id && Q.draft ? Q.draft : d(ei);
                          ee({ candidateId: ei.id, draft: { ...a, [e]: t } });
                        })(e, t.target.value),
                      onBlur: () =>
                        ((e) => {
                          var i;
                          let n;
                          if (!ei || !el) return;
                          let r = el[e].trim();
                          if (!r) return void ee({ candidateId: ei.id, draft: d(ei) });
                          let s =
                            ((i = Number(r)),
                            (n = Math.round(Number.isFinite(i) ? i : ei[e])),
                            "x" === e
                              ? { ...ei, x: o(n, 0, t - ei.width) }
                              : "y" === e
                                ? { ...ei, y: o(n, 0, a - ei.height) }
                                : "width" === e
                                  ? { ...ei, width: o(n, 8, t - ei.x) }
                                  : { ...ei, height: o(n, 8, a - ei.y) });
                          (ee({ candidateId: ei.id, draft: d({ ...ei, ...s }) }), C(ei.id, s));
                        })(e),
                      onKeyDown: (e) => {
                        ("Enter" === e.key && (e.preventDefault(), e.currentTarget.blur()),
                          "Escape" === e.key &&
                            (e.preventDefault(), ee({ candidateId: ei.id, draft: d(ei) })));
                      },
                    }),
                  ],
                },
                e,
              ),
            ),
          }),
      ],
    });
  }
};
export default factory;
