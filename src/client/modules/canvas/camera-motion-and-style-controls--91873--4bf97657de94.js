// Webpack 91873 · Camera motion library and style-application callbacks in the canvas panel
const factory = (e, t, a) => {
  const { applyStylePrompt, mergeStyleReferences } = a('@huaban/style-prompt');
  a.d(t, { Lm: () => eN, sA: () => eS });
  var i = a(95155),
    n = a(48624),
    r = a(12115),
    s = a(82741),
    o = a(32949),
    l = a(45477),
    c = a(29579),
    d = a(11975),
    m = a(52579),
    p = a(82208),
    u = a(34304),
    h = a(99447),
    g = a(91763),
    f = a(44118),
    x = a(5583),
    v = a(90630),
    y = a(54747),
    b = a(9005),
    j = a(12980),
    w = a(64577),
    k = a(70924),
    I = a(2125),
    N = a(78780),
    S = a(76721),
    C = a(86272),
    M = a(92571),
    _ = a(38158),
    Y = a(89239),
    P = a(40980);
  function $({ className: e, ...t }) {
    return (0, i.jsx)("textarea", {
      "data-slot": "textarea",
      className: (0, P.cn)(
        "flex field-sizing-content min-h-16 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
        e,
      ),
      ...t,
    });
  }
  var A = a(31799),
    E = a(65377),
    T = a(95697),
    z = a(18986),
    O = a(25879),
    D = a(56774),
    L = a(42128),
    R = a(38731);
  let W = "asui-camera-motion-library-v1",
    U = "asui-camera-motion-library-change",
    F = R.Ik({
      presetId: R.Yj().trim().min(1).max(128),
      label: R.Yj().trim().min(1).max(80),
      instruction: R.Yj().trim().min(1).max(600),
      category: R.eu("自定义"),
      aliases: R.YO(R.Yj()).default([]),
      preview: R.eu("custom"),
      custom: R.eu(!0),
    }),
    B = R.Ik({
      version: R.eu(1),
      favoritePresetIds: R.YO(R.Yj().trim().min(1).max(128)).max(200),
      customPresets: R.YO(F).max(100),
    }),
    H = { version: 1, favoritePresetIds: [], customPresets: [] };
  function q() {
    return window.localStorage;
  }
  function J(e = q()) {
    if (!e) return { ...H };
    try {
      let t = e.getItem(W);
      if (!t) return { ...H };
      let a = B.safeParse(JSON.parse(t));
      if (!a.success) return { ...H };
      return { ...a.data, favoritePresetIds: [...new Set(a.data.favoritePresetIds)] };
    } catch {
      return { ...H };
    }
  }
  function K(e, t) {
    let a = B.parse(t);
    return (
      e.setItem(W, JSON.stringify(a)),
      e === window.localStorage &&
        "function" == typeof window.dispatchEvent &&
        window.dispatchEvent(new Event(U)),
      a
    );
  }
  let X = { version: 1, favoritePresetIds: [], customPresets: [] };
  function V({ preset: e }) {
    var t;
    let a,
      [n, s] = (0, r.useState)(e.previewAsset ? "loading" : "failed"),
      [o, l] = (0, r.useState)(!1),
      c =
        ((t = e.previewAsset),
        (a = t?.match(/\/movement\/(\d+)\.webp(?:[?#].*)?$/i))
          ? `/camera-motion/placeholders/${a[1]}.webp`
          : void 0),
      d = !e.previewAsset || ("failed" === n && (!c || o)),
      m = d ? "fallback" : "loaded" === n ? "loaded" : c && !o ? "placeholder" : "loading",
      p = async (e) => {
        let t = e.currentSrc || e.src;
        try {
          await e.decode?.();
        } catch {}
        (e.currentSrc || e.src) === t && s("loaded");
      };
    return (0, i.jsxs)("span", {
      className: `camera-motion-card__preview is-${e.preview}`,
      "data-preview-state": m,
      "aria-hidden": "true",
      children: [
        "loading" === n && (0, i.jsx)("i", { className: "camera-motion-card__skeleton" }),
        e.previewAsset &&
          "failed" !== n &&
          (0, i.jsx)("img", {
            width: 960,
            height: 960,
            loading: "lazy",
            decoding: "async",
            referrerPolicy: "no-referrer",
            draggable: !1,
            alt: "",
            src: e.previewAsset,
            className: `camera-motion-card__image${"loaded" === n ? " is-loaded" : ""}`,
            onLoad: (e) => {
              p(e.currentTarget);
            },
            onError: () => s("failed"),
          }),
        c &&
          !o &&
          "loaded" !== n &&
          (0, i.jsx)("img", {
            width: 40,
            height: 40,
            loading: "eager",
            decoding: "async",
            draggable: !1,
            alt: "",
            "aria-hidden": "true",
            src: c,
            className: "camera-motion-card__placeholder",
            onError: () => l(!0),
          }),
        d &&
          (0, i.jsxs)("span", {
            className: "camera-motion-card__fallback",
            children: [
              (0, i.jsx)("i", { className: "camera-motion-card__frame" }),
              (0, i.jsx)("i", { className: "camera-motion-card__subject" }),
              (0, i.jsx)("i", { className: "camera-motion-card__path" }),
            ],
          }),
        (0, i.jsx)("span", { className: "camera-motion-card__shade" }),
        (0, i.jsx)("span", { className: "camera-motion-card__apply", children: "插入" }),
      ],
    });
  }
  function Z({ open: e, onOpenChange: t, onSelect: a }) {
    var n;
    let p,
      [u, h] = (0, r.useState)("library"),
      [g, f] = (0, r.useState)(""),
      [x, v] = (0, r.useState)("全部"),
      [y, j] = (0, r.useState)(X),
      [w, k] = (0, r.useState)(null),
      [N, S] = (0, r.useState)(""),
      [C, M] = (0, r.useState)(""),
      [_, Y] = (0, r.useState)("");
    (0, r.useEffect)(() => {
      if (!e) return;
      let t = () => j(J()),
        a = window.requestAnimationFrame(t);
      return (
        window.addEventListener(U, t),
        () => {
          (window.cancelAnimationFrame(a), window.removeEventListener(U, t));
        }
      );
    }, [e]);
    let P = (0, r.useMemo)(() => [...L.un, ...y.customPresets], [y.customPresets]),
      $ =
        ((n =
          "custom" === u
            ? y.customPresets
            : "favorites" === u
              ? P.filter((e) => y.favoritePresetIds.includes(e.presetId))
              : L.un),
        (p = g.trim().toLocaleLowerCase()),
        n.filter(
          (e) =>
            ("全部" === x || e.category === x) &&
            (!p ||
              `${e.label} ${e.tagLabel ?? ""} ${e.instruction} ${e.aliases.join(" ")}`
                .toLocaleLowerCase()
                .includes(p)),
        ));
    return (0, i.jsx)(s.D, {
      open: e,
      onOpenChange: t,
      children: (0, i.jsxs)(o.Z, {
        children: [
          (0, i.jsx)(l.X, { className: "camera-motion-dialog-backdrop" }),
          (0, i.jsxs)(c.h, {
            className: "camera-motion-dialog",
            children: [
              (0, i.jsxs)("header", {
                className: "camera-motion-dialog__header",
                children: [
                  (0, i.jsxs)("div", {
                    children: [
                      (0, i.jsx)(d.L, { children: "选择运镜" }),
                      (0, i.jsx)(A.r, {
                        children: "选择后插入编辑框并自动关闭；需要组合时可重新打开继续添加。",
                      }),
                    ],
                  }),
                  (0, i.jsx)(m.H, {
                    className: "camera-motion-dialog__close",
                    "aria-label": "关闭运镜库",
                    children: (0, i.jsx)(b.A, { "aria-hidden": "true" }),
                  }),
                ],
              }),
              (0, i.jsx)("div", {
                className: "camera-motion-dialog__tabs",
                role: "tablist",
                "aria-label": "运镜来源",
                children: [
                  ["library", "运镜库"],
                  ["favorites", "收藏"],
                  ["custom", "我的运镜"],
                ].map(([e, t]) =>
                  (0, i.jsx)(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": u === e,
                      className: u === e ? "is-active" : "",
                      onClick: () => {
                        (h(e), v("全部"), f(""));
                      },
                      children: t,
                    },
                    e,
                  ),
                ),
              }),
              (0, i.jsxs)("div", {
                className: "camera-motion-dialog__toolbar",
                children: [
                  (0, i.jsxs)("label", {
                    className: "camera-motion-dialog__search",
                    children: [
                      (0, i.jsx)(E.A, { "aria-hidden": "true" }),
                      (0, i.jsx)("input", {
                        type: "search",
                        "aria-label": "搜索运镜",
                        placeholder: "搜索运镜名称或效果",
                        value: g,
                        onChange: (e) => f(e.target.value),
                      }),
                    ],
                  }),
                  (0, i.jsx)("div", {
                    className: "camera-motion-dialog__categories",
                    "aria-label": "运镜分类",
                    children: ["全部", ...L._R].map((e) =>
                      (0, i.jsx)(
                        "button",
                        {
                          type: "button",
                          className: x === e ? "is-active" : "",
                          onClick: () => v(e),
                          children: e,
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
              "custom" === u &&
                (0, i.jsxs)("section", {
                  className: "camera-motion-dialog__custom-form",
                  "aria-label": "自定义运镜",
                  children: [
                    (0, i.jsxs)("div", {
                      children: [
                        (0, i.jsxs)("label", {
                          children: [
                            (0, i.jsx)("span", { children: "名称" }),
                            (0, i.jsx)("input", {
                              value: N,
                              maxLength: 80,
                              placeholder: "例如：旋转上升",
                              onChange: (e) => S(e.target.value),
                            }),
                          ],
                        }),
                        (0, i.jsxs)("label", {
                          children: [
                            (0, i.jsx)("span", { children: "模型指令" }),
                            (0, i.jsx)("input", {
                              value: C,
                              maxLength: 600,
                              placeholder: "例如：镜头顺时针旋转并缓慢上升",
                              onChange: (e) => M(e.target.value),
                            }),
                          ],
                        }),
                      ],
                    }),
                    _ && (0, i.jsx)("p", { role: "alert", children: _ }),
                    (0, i.jsxs)("button", {
                      type: "button",
                      onClick: () => {
                        try {
                          (!(function (e = q(), t) {
                            if (!e) throw Error("当前环境无法保存自定义运镜");
                            let a = t.label.trim(),
                              i = t.instruction.trim();
                            if (!a) throw Error("请输入运镜名称");
                            if (!i) throw Error("请输入运镜指令");
                            let n = {
                                presetId:
                                  t.presetId?.trim() ||
                                  ("u" > typeof crypto && "function" == typeof crypto.randomUUID
                                    ? `custom-${crypto.randomUUID()}`
                                    : `custom-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`),
                                label: a,
                                instruction: i,
                                category: "自定义",
                                aliases: [],
                                preview: "custom",
                                custom: !0,
                              },
                              r = J(e),
                              s = r.customPresets.findIndex((e) => e.presetId === n.presetId),
                              o = [...r.customPresets];
                            (s >= 0 ? (o[s] = n) : o.push(n), K(e, { ...r, customPresets: o }));
                          })(localStorage, { presetId: w?.presetId, label: N, instruction: C }),
                            k(null),
                            S(""),
                            M(""),
                            Y(""),
                            j(J()));
                        } catch (e) {
                          Y(e instanceof Error ? e.message : "自定义运镜保存失败");
                        }
                      },
                      children: [
                        (0, i.jsx)(I.A, { "aria-hidden": "true" }),
                        w ? "保存修改" : "新建运镜",
                      ],
                    }),
                  ],
                }),
              (0, i.jsxs)("div", {
                className: "camera-motion-dialog__grid",
                children: [
                  $.map((e) => {
                    let n = y.favoritePresetIds.includes(e.presetId);
                    return (0, i.jsxs)(
                      "article",
                      {
                        className: "camera-motion-card",
                        children: [
                          (0, i.jsxs)("button", {
                            type: "button",
                            "data-motion-preset": e.presetId,
                            className: "camera-motion-card__select",
                            onClick: () => {
                              let i = (0, D.vV)("camera-motion");
                              try {
                                (a((0, L.tq)(e)), i.success(), t(!1));
                              } catch (e) {
                                throw (i.failed(), e);
                              }
                            },
                            "aria-label": `插入运镜：${e.label}。${e.instruction}`,
                            title: e.instruction,
                            children: [
                              (0, i.jsx)(V, { preset: e }),
                              (0, i.jsx)("span", {
                                className: "camera-motion-card__copy",
                                children: (0, i.jsx)("strong", { children: e.label }),
                              }),
                            ],
                          }),
                          (0, i.jsxs)("div", {
                            className: "camera-motion-card__actions",
                            children: [
                              (0, i.jsx)("button", {
                                type: "button",
                                "aria-label": n ? `取消收藏${e.label}` : `收藏${e.label}`,
                                className: n ? "is-active" : "",
                                onClick: () => {
                                  (!(function (e = q(), t) {
                                    if (!e) return;
                                    let a = J(e),
                                      i = a.favoritePresetIds.includes(t)
                                        ? a.favoritePresetIds.filter((e) => e !== t)
                                        : [...a.favoritePresetIds, t];
                                    K(e, { ...a, favoritePresetIds: i });
                                  })(localStorage, e.presetId),
                                    j(J()));
                                },
                                children: (0, i.jsx)(T.A, { "aria-hidden": "true" }),
                              }),
                              e.custom &&
                                (0, i.jsxs)(i.Fragment, {
                                  children: [
                                    (0, i.jsx)("button", {
                                      type: "button",
                                      "aria-label": `编辑${e.label}`,
                                      onClick: () => {
                                        (k(e), S(e.label), M(e.instruction), Y(""));
                                      },
                                      children: (0, i.jsx)(z.A, { "aria-hidden": "true" }),
                                    }),
                                    (0, i.jsx)("button", {
                                      type: "button",
                                      "aria-label": `删除${e.label}`,
                                      onClick: () => {
                                        (!(function (e = q(), t) {
                                          if (!e) return;
                                          let a = J(e);
                                          K(e, {
                                            ...a,
                                            favoritePresetIds: a.favoritePresetIds.filter(
                                              (e) => e !== t,
                                            ),
                                            customPresets: a.customPresets.filter(
                                              (e) => e.presetId !== t,
                                            ),
                                          });
                                        })(localStorage, e.presetId),
                                          j(J()));
                                      },
                                      children: (0, i.jsx)(O.A, { "aria-hidden": "true" }),
                                    }),
                                  ],
                                }),
                            ],
                          }),
                        ],
                      },
                      e.presetId,
                    );
                  }),
                  0 === $.length &&
                    (0, i.jsx)("p", {
                      className: "camera-motion-dialog__empty",
                      children:
                        "favorites" === u
                          ? "还没有收藏运镜"
                          : "custom" === u
                            ? "还没有自定义运镜"
                            : "没有匹配的运镜",
                    }),
                ],
              }),
              (0, i.jsxs)("footer", {
                className: "camera-motion-dialog__footer",
                children: [
                  (0, i.jsx)("span", { children: "选择一项后会插入当前光标位置并自动关闭" }),
                  (0, i.jsx)(m.H, { children: "完成" }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  }
  var G = a(16932);
  let Q = "http://www.w3.org/2000/svg";
  function ee(e, t) {
    let a = document.createElementNS(Q, "svg");
    for (let [i, n] of (a.setAttribute("viewBox", "0 0 24 24"),
    a.setAttribute("fill", "none"),
    a.setAttribute("aria-hidden", "true"),
    a.setAttribute("focusable", "false"),
    a.setAttribute("class", t),
    e)) {
      let e = document.createElementNS(Q, i);
      for (let [t, a] of Object.entries(n))
        "key" !== t &&
          e.setAttribute(
            t.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`),
            String(a),
          );
      a.append(e);
    }
    return a;
  }
  function et(e, t) {
    return (0, G._W)({
      version: 1,
      segments: e.segments.filter((e) => "camera-motion" !== e.type || e.occurrenceId !== t),
    });
  }
  function ea(e, t) {
    let a = (0, G._W)(t),
      i = document.createDocumentFragment();
    (a.segments.forEach((e, t) => {
      let a = document.createElement("span");
      if (
        ((a.dataset.videoPromptSegment = "true"),
        (a.dataset.segmentIndex = String(t)),
        "text" === e.type)
      )
        a.textContent = e.text;
      else {
        ((a.dataset.cameraMotionId = e.occurrenceId),
          (a.dataset.cameraMotionChip = "true"),
          (a.contentEditable = "false"),
          (a.className = "video-prompt-motion-chip"),
          (a.title = e.instruction));
        let t = ee(v.eqTB, "video-prompt-motion-chip__icon"),
          i = document.createElement("span");
        ((i.className = "video-prompt-motion-chip__label"), (i.textContent = e.label));
        let n = document.createElement("button");
        ((n.type = "button"),
          (n.tabIndex = -1),
          (n.dataset.removeCameraMotion = e.occurrenceId),
          n.setAttribute("aria-label", `删除运镜：${e.label}`));
        let r = ee(v.bJi8, "video-prompt-motion-chip__remove-icon");
        (n.append(r), a.append(t, i, n));
      }
      i.append(a);
    }),
      e.replaceChildren(i));
  }
  function ei(e) {
    let t = window.getSelection();
    if (!t?.rangeCount || !t.isCollapsed) return null;
    let a = t.anchorNode;
    if (!a || !e.contains(a)) return null;
    if (a === e) return { segmentIndex: Math.min(t.anchorOffset, e.childNodes.length), offset: 0 };
    if (a.nodeType === Node.TEXT_NODE && a.parentElement === e)
      return {
        segmentIndex: Array.from(e.childNodes).findIndex((e) => e === a),
        offset: Math.max(0, Math.min(t.anchorOffset, a.textContent?.length ?? 0)),
      };
    let i = a instanceof HTMLElement ? a : a.parentElement,
      n = i?.closest("[data-video-prompt-segment]");
    if (!n) return null;
    let r = Number(n.dataset.segmentIndex);
    return Number.isFinite(r)
      ? n.dataset.cameraMotionId
        ? (document.createRange().selectNode(n), { segmentIndex: r, offset: +(t.anchorOffset > 0) })
        : {
            segmentIndex: r,
            offset: Math.max(0, Math.min(t.anchorOffset, n.textContent?.length ?? 0)),
          }
      : null;
  }
  function en(e, t) {
    let a = e.querySelector(`[data-segment-index="${t.segmentIndex}"]`),
      i = window.getSelection();
    if (!i) return;
    let n = document.createRange();
    if (a)
      if (a.dataset.cameraMotionId) n.setStartAfter(a);
      else {
        let e = a.firstChild ?? a;
        n.setStart(e, Math.min(t.offset, e.textContent?.length ?? 0));
      }
    else (n.selectNodeContents(e), n.collapse(!1));
    (n.collapse(!0), i.removeAllRanges(), i.addRange(n));
  }
  let er = (0, r.forwardRef)(function (
    {
      document: e,
      onChange: t,
      onSubmit: a,
      placeholder: n = "描述画面和运镜，Enter 发送",
      disabled: s = !1,
      id: o,
    },
    l,
  ) {
    let c = (0, r.useRef)(null),
      d = (0, r.useRef)(!1),
      m = (0, r.useRef)(null),
      p = (0, r.useRef)((0, G._W)(e));
    (0, r.useLayoutEffect)(() => {
      let t = c.current;
      if (!t) return;
      let a = (0, G._W)(e);
      if (
        JSON.stringify(p.current) === JSON.stringify(a) &&
        (0 === a.segments.length || t.childNodes.length > 0)
      )
        return;
      let i = document.activeElement === t,
        n = i ? (ei(t) ?? m.current) : null;
      (ea(t, a), (p.current = a), i && n && en(t, n));
    }, [e]);
    let u = (0, r.useCallback)(() => {
        let e = c.current;
        if (!e) return;
        let t = ei(e);
        t && (m.current = t);
      }, []),
      h = (0, r.useCallback)(() => {
        let e = c.current;
        if (!e || d.current) return;
        let a = ei(e);
        a && (m.current = a);
        let i = (function (e, t) {
          let a = new Map(
              t.segments.filter((e) => "camera-motion" === e.type).map((e) => [e.occurrenceId, e]),
            ),
            i = [];
          for (let t of e.childNodes) {
            if (t instanceof HTMLElement && t.dataset.cameraMotionId) {
              let e = a.get(t.dataset.cameraMotionId);
              e && i.push(e);
              continue;
            }
            let e = t.textContent ?? "";
            e && i.push({ type: "text", text: e });
          }
          return (0, G._W)({ version: 1, segments: i });
        })(e, p.current);
        ((p.current = i), t(i));
      }, [t]);
    ((0, r.useEffect)(() => {
      let e = () => u();
      return (
        document.addEventListener("selectionchange", e),
        () => document.removeEventListener("selectionchange", e)
      );
    }, [u]),
      (0, r.useImperativeHandle)(
        l,
        () => ({
          insertMotion(e, a) {
            var i, n;
            let r,
              s,
              o,
              l,
              d,
              u,
              h,
              g,
              f =
                ((i = p.current),
                (n = m.current),
                (r = (0, G._W)(i)),
                (s = (0, L.tq)(e)),
                (o = {
                  type: "camera-motion",
                  occurrenceId:
                    "u" > typeof crypto && "function" == typeof crypto.randomUUID
                      ? `motion-${crypto.randomUUID()}`
                      : `motion-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
                  presetId: s.presetId,
                  label: s.label,
                  instruction: s.instruction,
                }),
                (l = Math.max(
                  0,
                  Math.min(n?.segmentIndex ?? r.segments.length, r.segments.length),
                )),
                (d = r.segments[l]),
                (u = []),
                r.segments.forEach((e, t) => {
                  if (t !== l) return void u.push(e);
                  if ("text" === e.type) {
                    let t = Math.max(0, Math.min(n?.offset ?? e.text.length, e.text.length)),
                      a = e.text.slice(0, t),
                      i = e.text.slice(t);
                    (a && u.push({ type: "text", text: a }),
                      u.push(o),
                      i && u.push({ type: "text", text: i }));
                    return;
                  }
                  (n?.offset ?? 0) > 0 ? u.push(e, o) : u.push(o, e);
                }),
                d || u.push(o),
                (g = (h = (0, G._W)({ version: 1, segments: u })).segments.findIndex(
                  (e) => "camera-motion" === e.type && e.occurrenceId === o.occurrenceId,
                )),
                { document: h, caret: { segmentIndex: g + 1, offset: 0 } });
            m.current = f.caret;
            let x = c.current;
            (x && ea(x, f.document),
              (p.current = f.document),
              t(f.document),
              a?.focus !== !1 &&
                requestAnimationFrame(() => {
                  let e = c.current;
                  e && (e.focus(), en(e, f.caret));
                }));
          },
          focus() {
            c.current?.focus();
          },
        }),
        [t],
      ));
    let g = (0, r.useCallback)(
        (e) => {
          let a = c.current;
          (a && ea(a, e), (p.current = e), t(e));
        },
        [t],
      ),
      f = (0, G._W)(e);
    return (0, i.jsx)("div", {
      id: o,
      ref: c,
      role: "textbox",
      "aria-label": "视频提示词",
      "aria-multiline": "true",
      "aria-disabled": s,
      contentEditable: !s,
      suppressContentEditableWarning: !0,
      spellCheck: !1,
      "data-placeholder": n,
      "data-empty": 0 === f.segments.length ? "true" : "false",
      className: "video-prompt-composer generation-panel-prompt",
      onInput: h,
      onPaste: (e) => {
        e.preventDefault();
        let t = e.clipboardData.getData("text/plain"),
          a = window.getSelection();
        if (!a?.rangeCount) return;
        let i = a.getRangeAt(0);
        i.deleteContents();
        let n = document.createTextNode(t);
        (i.insertNode(n),
          i.setStartAfter(n),
          i.collapse(!0),
          a.removeAllRanges(),
          a.addRange(i),
          h());
      },
      onKeyDown: (e) => {
        if ("Enter" === e.key && !e.shiftKey && !d.current) {
          (e.preventDefault(), a?.());
          return;
        }
        let t = "Backspace" === e.key ? "backward" : "Delete" === e.key ? "forward" : null;
        if (!t) return;
        let i = c.current;
        if (!i) return;
        let n = (function (e, t) {
          let a = window.getSelection();
          if (!a?.rangeCount || !a.isCollapsed) return;
          let i = a.anchorNode;
          if (!i || !e.contains(i)) return;
          if (i === e) {
            let i = "backward" === t ? a.anchorOffset - 1 : a.anchorOffset,
              n = e.childNodes[i];
            return n instanceof HTMLElement ? n.dataset.cameraMotionId : void 0;
          }
          let n = i instanceof HTMLElement ? i : i.parentElement,
            r = n?.closest("[data-video-prompt-segment]");
          if (!r || r.dataset.cameraMotionId) return;
          let s = r.textContent?.length ?? 0;
          if (!("backward" === t ? 0 === a.anchorOffset : a.anchorOffset === s)) return;
          let o = "backward" === t ? r.previousElementSibling : r.nextElementSibling;
          return o instanceof HTMLElement ? o.dataset.cameraMotionId : void 0;
        })(i, t);
        n && (e.preventDefault(), g(et(p.current, n)));
      },
      onKeyUp: u,
      onMouseUp: u,
      onMouseDown: (e) => {
        (e.target instanceof Element ? e.target.closest("[data-remove-camera-motion]") : null) &&
          e.preventDefault();
      },
      onClick: (e) => {
        let t =
            e.target instanceof Element ? e.target.closest("[data-remove-camera-motion]") : null,
          a = t?.dataset.removeCameraMotion;
        a && g(et(p.current, a));
      },
      onFocus: u,
      onCompositionStart: () => {
        d.current = !0;
      },
      onCompositionEnd: () => {
        ((d.current = !1), h());
      },
    });
  });
  var es = a(69581),
    eo = a(78233),
    el = a(1171),
    ec = a(27545),
    ed = a(48015),
    em = a(58498),
    ep = a(52747),
    eu = a(66941),
    eh = a(39766),
    eg = a(10805);
  let ef = "generation-panel-frame-order-error",
    ex = {
      first: "generation-panel-first-frame-upload-error",
      last: "generation-panel-last-frame-upload-error",
    },
    ev = [
      { value: "auto", label: "自动" },
      { value: "standard", label: "标准" },
      { value: "hd", label: "高清" },
      { value: "ultra", label: "超清" },
    ],
    ey = [
      { value: "auto", label: "自动" },
      { value: "1:1", label: "1:1" },
      { value: "16:9", label: "16:9" },
      { value: "9:16", label: "9:16" },
      { value: "4:3", label: "4:3" },
      { value: "3:4", label: "3:4" },
      { value: "3:2", label: "3:2" },
      { value: "2:3", label: "2:3" },
      { value: "21:9", label: "21:9" },
    ],
    eb = [
      { value: "all", label: "全部" },
      { value: "media", label: "图片" },
      { value: "prompt", label: "提示词" },
    ],
    ej = (e) => {
      let t = Array.from(e);
      return t.length <= 8 ? e : `${t.slice(0, 7).join("")}…`;
    };
  function ew({
    slot: e,
    label: t,
    image: a,
    automatic: n = !1,
    sourceLabel: s,
    readOnly: o = !1,
    active: l,
    pending: c,
    error: d,
    onUpload: m,
    onRemove: p,
    onPick: u,
  }) {
    let h = (0, r.useRef)(null),
      g = "first" === e ? "首帧" : "尾帧";
    return (0, i.jsxs)("div", {
      className: `generation-panel-frame-slot${l ? " is-picking" : ""}`,
      "aria-busy": c,
      "aria-describedby": d ? ex[e] : void 0,
      children: [
        (0, i.jsx)("input", {
          ref: h,
          type: "file",
          accept: "image/*",
          className: "hidden",
          disabled: c,
          onChange: (e) => {
            let t = e.target.files?.[0];
            (t?.type.startsWith("image/") && m(t), (e.target.value = ""));
          },
        }),
        (0, i.jsx)("div", {
          className: "generation-panel-frame-preview",
          children: a
            ? (0, i.jsx)("img", { src: a.src, alt: `${g} ${a.name}` })
            : (0, i.jsx)("span", { children: "未添加" }),
        }),
        (0, i.jsxs)("div", {
          className: "generation-panel-frame-copy",
          children: [
            (0, i.jsxs)("div", {
              className: "generation-panel-frame-heading",
              children: [
                (0, i.jsx)("span", { children: t }),
                (n || s) &&
                  (0, i.jsx)("span", {
                    className: "generation-panel-frame-source",
                    children: s ?? "上游",
                  }),
              ],
            }),
            d
              ? (0, i.jsx)("span", {
                  id: ex[e],
                  className: "generation-panel-frame-upload-error",
                  role: "alert",
                  children: d,
                })
              : (0, i.jsx)("span", {
                  className: "generation-panel-frame-name",
                  title: a?.name,
                  children: c ? "正在读取" : (a?.name ?? "未设置"),
                }),
          ],
        }),
        (0, i.jsx)("div", {
          className: "generation-panel-frame-actions",
          children: o
            ? (0, i.jsx)("span", {
                className: "generation-panel-frame-auto",
                title: "根据提示词和参考图自动识别",
                children: "自动",
              })
            : (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsx)(Y.$, {
                    type: "button",
                    size: "icon-xs",
                    variant: "ghost",
                    disabled: c,
                    onClick: () => h.current?.click(),
                    title: c ? `正在读取${g}` : a ? `替换${g}` : `上传${g}`,
                    "aria-label": c ? `正在读取${g}` : a ? `替换${g}` : `上传${g}`,
                    children: (0, i.jsx)(y.n, {
                      icon: v.h03,
                      size: 15,
                      strokeWidth: 1.8,
                      "aria-hidden": "true",
                    }),
                  }),
                  (0, i.jsx)(Y.$, {
                    type: "button",
                    size: "icon-xs",
                    variant: "ghost",
                    className: l ? "is-active" : "",
                    disabled: c,
                    onClick: u,
                    title: l ? `取消从画布选取${g}` : `从画布选取${g}`,
                    "aria-label": l ? `取消从画布选取${g}` : `从画布选取${g}`,
                    "aria-pressed": l,
                    children: (0, i.jsx)(y.n, {
                      icon: v.YKq0,
                      size: 15,
                      strokeWidth: 1.8,
                      "aria-hidden": "true",
                    }),
                  }),
                  a
                    ? (0, i.jsx)(Y.$, {
                        type: "button",
                        size: "icon-xs",
                        variant: "ghost",
                        disabled: c,
                        onClick: p,
                        title: n ? `重置${g}` : `移除${g}`,
                        "aria-label": n ? `重置${g}` : `移除${g}`,
                        children: (0, i.jsx)(b.A, { className: "size-3.5" }),
                      })
                    : (0, i.jsx)("span", {
                        className: "generation-panel-frame-action-placeholder",
                        "aria-hidden": "true",
                      }),
                ],
              }),
        }),
      ],
    });
  }
  function ek(e) {
    (e.stopPropagation(),
      e.nativeEvent.stopImmediatePropagation(),
      (e.ctrlKey ||
        e.metaKey ||
        !(function (e, t, a) {
          if (!(e instanceof Element)) return !1;
          let i = e;
          for (; i && i !== t.parentElement; ) {
            if (i instanceof HTMLElement) {
              let e = window.getComputedStyle(i);
              if (
                ("auto" === e.overflowY || "scroll" === e.overflowY) &&
                i.scrollHeight > i.clientHeight
              ) {
                if (a < 0) return i.scrollTop > 0;
                if (a > 0) return i.scrollTop + i.clientHeight < i.scrollHeight - 1;
                return !0;
              }
            }
            i = i.parentElement;
          }
          return !1;
        })(e.target, e.currentTarget, e.deltaY)) &&
        e.preventDefault());
  }
  function eI({ message: e, mode: t, canRetry: a, onRetry: n }) {
    return (0, i.jsxs)("div", {
      className:
        "mt-2 flex items-start justify-between gap-3 rounded-xl border border-destructive/35 bg-destructive/10 px-3 py-2 text-xs text-destructive",
      role: "alert",
      children: [
        (0, i.jsx)("span", {
          className: "min-w-0 flex-1 break-words leading-relaxed",
          children: e || ("video" === t ? "视频生成失败" : "图片生成失败"),
        }),
        (0, i.jsx)(Y.$, {
          type: "button",
          size: "xs",
          variant: "destructive",
          className: "shrink-0",
          disabled: !a,
          onClick: n,
          children: "再次生成",
        }),
      ],
    });
  }
  function eN({
    selection: e,
    x: t,
    y: a,
    dockBottom: P = !1,
    dockCentered: A = !1,
    bottomOffset: E = 16,
    mode: T = "image",
    enableGenerationOptions: z = !1,
    generationOptions: O,
    prompt: D,
    videoPromptDocument: L,
    status: R,
    statusDetail: W,
    referenceImages: U,
    lockedReferenceImages: F = [],
    availableReferenceImages: B = [],
    videoDurationSeconds: H = 4,
    videoResolution: q = "720p",
    videoAspectRatio: J = "adaptive",
    firstFrame: K,
    lastFrame: X,
    automaticFirstFrame: V = !1,
    activeFramePick: Q = null,
    framePersistencePending: ee,
    framePersistenceError: et,
    onPromptChange: ea,
    onVideoPromptDocumentChange: ei,
    onReferenceImagesChange: en,
    onCreateAndReferenceAsset: eS,
    onVideoDurationChange: eC,
    onVideoResolutionChange: eM,
    onVideoAspectRatioChange: e_,
    onFirstFrameChange: eY,
    onLastFrameChange: eP,
    onFramePickChange: e$,
    onGenerationOptionsChange: eA,
    onAppliedStyleChange: eE,
    onFill: eT,
    onFillWithOptions: ez,
  }) {
    let eO = (0, r.useRef)(null),
      eD = (0, r.useRef)(null),
      [eL, eR] = (0, r.useState)("本地生图"),
      [eW, eU] = (0, r.useState)([]),
      [eF, eB] = (0, r.useState)(""),
      [eH, eq] = (0, r.useState)([]),
      [eJ, eK] = (0, r.useState)(""),
      [eX, eV] = (0, r.useState)("全部"),
      [eZ, eG] = (0, r.useState)("all"),
      [eQ, e0] = (0, r.useState)(!0),
      [e1, e2] = (0, r.useState)(!1),
      [e5, e8] = (0, r.useState)(() => (0, el.Nk)()),
      [e3, e4] = (0, r.useState)([]),
      [e6, e9] = (0, r.useState)(""),
      [e7, te] = (0, r.useState)("全部"),
      [tt, ta] = (0, r.useState)([...el.w2]),
      [ti, tn] = (0, r.useState)(!1),
      [tr, ts] = (0, r.useState)(""),
      [to, tl] = (0, r.useState)(72),
      tc = (0, r.useRef)(0),
      [td, tm] = (0, r.useState)(!1),
      [tp, tu] = (0, r.useState)(!1),
      [th, tg] = (0, r.useState)(null),
      [tf, tx] = (0, r.useState)(null),
      [tv, ty] = (0, r.useState)(null),
      [tb, tj] = (0, r.useState)(eo.r1.quality),
      [tw, tk] = (0, r.useState)(eo.r1.aspectRatio),
      [tI, tN] = (0, r.useState)(eo.r1.count),
      [tS, tC] = (0, r.useState)(eo.r1.background),
      tM = (0, r.useRef)({ first: 0, last: 0 }),
      t_ = (0, r.useRef)(!1),
      [tY, tP] = (0, r.useState)({ first: { pending: !1 }, last: { pending: !1 } }),
      t$ = e?.kind === "holder",
      tA = "video" === T,
      tE = (0, r.useMemo)(() => L ?? (0, G.ML)(D), [D, L]),
      tT = tA && !!W && "error" !== R,
      tz = tT ? W : ej(eL),
      tO = (0, r.useMemo)(() => [...F, ...U], [F, U]),
      tD = (0, r.useMemo)(() => (tA ? (0, ep.C)(D, tO) : void 0), [tA, D, tO]),
      tL = tD?.mode === "first-last-frame",
      tR = tL ? tD?.firstFrame : void 0,
      tW = tL ? tD?.lastFrame : void 0,
      tU = tR ?? K,
      tF = tW ?? X,
      tB = tA && !!(tL || K || X),
      tH = (0, r.useMemo)(
        () =>
          [...(0, eo.hs)(tA ? "video" : "image"), ...eH.map((e) => e.category)].filter(
            (e, t, a) => e && a.indexOf(e) === t && "不分类" !== e,
          ),
        [eH, tA],
      ),
      tq = (0, r.useMemo)(() => {
        let e = eJ.trim().toLocaleLowerCase();
        return [...eH]
          .filter((e) => "全部" === eX || e.category === eX)
          .filter((e) => "all" === eZ || e.kind === eZ)
          .filter((t) => !e || `${t.name} ${t.promptText ?? ""}`.toLocaleLowerCase().includes(e))
          .sort((e, t) => (eQ ? t.id.localeCompare(e.id) : e.id.localeCompare(t.id)));
      }, [eX, eJ, eQ, eZ, eH]),
      tJ = tt.filter((e, t, a) => a.indexOf(e) === t).filter((e) => !ec.r.includes(e)),
      tK = (0, r.useMemo)(() => {
        let e = e6.trim().toLocaleLowerCase();
        return (ec.r.includes(e7) ? e3.filter((e) => e.categories?.includes(e7)) : e5).filter(
          (t) =>
            ("全部" === e7 || t.categories?.includes(e7)) &&
            (!e ||
              `${t.name} ${t.promptPreview ?? t.prompt ?? ""} ${t.description ?? ""} ${(t.tags ?? []).join(" ")} ${t.source} ${t.author ?? ""}`
                .toLocaleLowerCase()
                .includes(e)),
        );
      }, [e3, e7, e6, e5]),
      tX = (0, r.useMemo)(() => tK.slice(0, to), [tK, to]),
      tV = th ? (0, el.pZ)(th) : [],
      tZ = tv ? Math.max(0, tV.indexOf(tv)) : 0,
      tG = tV[tZ],
      tQ = eW.find((e) => e.id === eF),
      t0 = !tA && (0, eo.CF)(tQ?.modelName ?? eL),
      t1 = ev.find((e) => e.value === tb)?.label ?? "自动",
      t2 = `${t1} \xb7 ${"auto" === tw ? "自动" : tw} \xb7 ${tI}张`,
      t5 = tA && !!tF && !tU,
      t8 = (0, eu.mt)({ first: tY.first.pending, last: tY.last.pending }, ee),
      t3 = t8.first || t8.last,
      t4 = {
        first: tY.first.error ?? (t8.first ? void 0 : et?.first),
        last: tY.last.error ?? (t8.last ? void 0 : et?.last),
      },
      t6 = !!(t4.first || t4.last),
      t9 =
        (tA &&
          [t5 ? ef : void 0, t4.first ? ex.first : void 0, t4.last ? ex.last : void 0]
            .filter(Boolean)
            .join(" ")) ||
        void 0,
      t7 = !!(
        (t$ || tA) &&
        ((tA ? (0, eh.V2)(tE) : !!D.trim()) || tf?.styleId) &&
        "generating" !== R &&
        "editing" !== R &&
        !t5 &&
        !t3 &&
        !t6
      ),
      ae = (0, r.useCallback)(
        (e) => {
          const prompt = applyStylePrompt(D, e);
          if (prompt !== D) ea(prompt);
          const refs = mergeStyleReferences(U, e.referenceImages, F.length);
          if (refs !== U) en(refs);
          (tx(e), eE?.(e));
        },
        [F.length, eE, ea, en, D, U],
      );
    (0, r.useEffect)(() => {
      let e = (e) => {
        let t = e.detail;
        t && "string" == typeof t.styleId && (ae(t), (0, el.tp)());
      };
      return (
        (() => {
          if (t_.current) return;
          t_.current = !0;
          let e = (0, el.QI)();
          e && (ae(e), (0, el.tp)());
        })(),
        window.addEventListener("asui-style-library-applied", e),
        () => window.removeEventListener("asui-style-library-applied", e)
      );
    }, [ae]);
    let at = { quality: tb, aspectRatio: tw, count: tI, background: tS },
      aa = (e) => {
        let t = { ...at, ...e };
        (tj(t.quality),
          tk(t.aspectRatio),
          tN(t.count),
          tC(t.background),
          eA?.({ modelId: eF || void 0, image: t }));
      },
      ai = async (e) => {
        let t = e.type.startsWith("video/") ? "video" : "image";
        if ("video" === t) {
          let a = new FormData();
          a.set("file", e, e.name);
          let i = await fetch("/api/canvas-assets", { method: "POST", body: a }),
            r = await i.json().catch(() => ({}));
          if (!i.ok || !r.asset?.src) throw Error(r.error ?? "参考视频上传失败");
          return {
            id: (0, n.i)(),
            name: r.asset.originalFileName || e.name,
            src: r.asset.src,
            mediaType: t,
            mimeType: r.asset.mimeType || e.type,
          };
        }
        return new Promise((a, i) => {
          let r = new FileReader();
          ((r.onload = () => {
            if ("string" != typeof r.result) return void i(Error("参考素材读取失败"));
            try {
              a({ id: (0, n.i)(), name: e.name, src: r.result, mediaType: t, mimeType: e.type });
            } catch (e) {
              i(e);
            }
          }),
            (r.onerror = () => i(r.error ?? Error("参考素材读取失败"))),
            (r.onabort = () => i(Error("参考素材读取已取消"))),
            r.readAsDataURL(e));
        });
      };
    ((0, r.useEffect)(() => {
      let e = () => {
        let e = (0, es.HU)(),
          t = tA ? "video" : "image";
        if (z) {
          let a = (0, eo.YQ)(t),
            i = (0, eo.JR)(t, a, e),
            n = O?.modelId;
          (eU(a), eB(a.some((e) => e.id === n) ? n : i), eq((0, eo.Kf)(t)));
        } else (eU([]), eB(""), eq([]));
        tA
          ? eR(e.videoBaseUrl.trim() && e.videoApiKey.trim() ? e.videoModel : "视频未配置")
          : eR(e.baseUrl.trim() && e.apiKey.trim() ? e.model : "本地生图");
      };
      return (e(), window.addEventListener(es.iF, e), () => window.removeEventListener(es.iF, e));
    }, [z, O?.modelId, tA, e?.shapeId]),
      (0, r.useEffect)(() => {
        if (!z) return;
        let e = O?.image ?? eo.r1;
        (tj(e.quality), tk(e.aspectRatio), tN(e.count), tC(e.background));
      }, [z, O?.image, e?.shapeId]),
      (0, r.useEffect)(() => {
        let e = !1;
        return (
          (0, el.hK)().then((t) => {
            e || e8(t);
          }),
          () => {
            e = !0;
          }
        );
      }, []),
      (0, r.useEffect)(() => {
        z && tQ && eR(tQ.modelName);
      }, [z, tQ]));
    let an = async (e) => {
        if (!e?.length) return;
        let t = Math.max(0, 20 - U.length - F.length);
        if (0 === t) return;
        let a = tA ? /^(image|video)\// : /^image\//,
          i = Array.from(e)
            .filter((e) => a.test(e.type))
            .slice(0, t);
        en([...U, ...(await Promise.all(i.map(ai)))].slice(0, 20));
      },
      ar = async (e, t) => {
        let a = tM.current[e] + 1;
        ((tM.current[e] = a), tP((t) => ({ ...t, [e]: { pending: !0 } })));
        try {
          let i = await ai(t);
          if (
            !(0, em.wu)({ requestId: a, latestRequestId: tM.current[e] }) ||
            ("first" === e ? await eY?.(i) : await eP?.(i),
            !(0, em.wu)({ requestId: a, latestRequestId: tM.current[e] }))
          )
            return;
          tP((t) => ({ ...t, [e]: { pending: !1 } }));
        } catch (t) {
          if (!(0, em.wu)({ requestId: a, latestRequestId: tM.current[e] })) return;
          tP((a) => ({
            ...a,
            [e]: {
              pending: !1,
              error: t instanceof Error ? t.message : `${"first" === e ? "首帧" : "尾帧"}读取失败`,
            },
          }));
        }
      },
      as = (e) => {
        tP((t) => ({ ...t, [e]: { ...t[e], error: void 0 } }));
      },
      ao = (e) => {
        ((tM.current[e] += 1),
          tP((t) => ({ ...t, [e]: { pending: !1 } })),
          "first" === e ? eY?.(void 0) : eP?.(void 0));
      },
      al = (e) => {
        en(U.filter((t) => t.id !== e));
      },
      ac = (e) => {
        tO.some((t) => t.id === e.id) ||
          20 - tO.length <= 0 ||
          en([...U, e].slice(0, Math.max(0, 20 - F.length)));
      },
      ad = (e) => {
        let t = ++tc.current;
        (te(e), tl(72), ts(""), ec.r.includes(e))
          ? (tn(!0),
            (0, ec.b)(e)
              .then((e) => {
                tc.current === t &&
                  e4((t) => [...t.filter((t) => !e.some((e) => e.id === t.id)), ...e]);
              })
              .catch(() => {
                tc.current === t && ts("本地图鉴资源库暂不可用，请检查资源是否已安装");
              })
              .finally(() => {
                tc.current === t && tn(!1);
              }))
          : tn(!1);
      },
      am = async (e, t) => {
        let a = e.prompt || "PoseWear" === e.source ? e : await (0, el.Zs)(e),
          i =
            t ??
            ("PoseWear" === e.source
              ? ((0, el.pZ)(a).find((e) => e.thumbnailSrc === a.thumbnailSrc) ?? (0, el.pZ)(a)[0])
              : void 0),
          n = i ? { ...a, thumbnailSrc: i.thumbnailSrc, samples: [i] } : a;
        (ae((0, el.n2)(n)), tg(null), tm(!1));
      },
      ap = (e) => {
        (tg(e),
          ty(null),
          "PoseWear" !== e.source &&
            (0, el.Zs)(e)
              .then((e) => {
                tg((t) => (t?.id === e.id ? e : t));
              })
              .catch(() => void 0));
      },
      au = (e) => {
        if (tV.length < 2) return;
        let t = (tZ + e + tV.length) % tV.length;
        ty(tV[t]);
      },
      ah = () => {
        let e = {
          modelId: eF || void 0,
          ...(!tA ? { image: { quality: tb, aspectRatio: tw, count: tI, background: tS } } : {}),
        };
        ez ? ez(e) : eT();
      },
      ag =
        P && A
          ? {
              position: "absolute",
              zIndex: 40,
              right: "var(--asui-agent-panel-width, 0px)",
              bottom: E,
              left: "var(--asui-layer-panel-width, 0px)",
              width:
                "calc(100% - var(--asui-layer-panel-width, 0px) - var(--asui-agent-panel-width, 0px) - 2rem)",
              maxWidth: 683,
              marginInline: "auto",
            }
          : "number" == typeof t && (P || "number" == typeof a)
            ? {
                position: "absolute",
                zIndex: 40,
                left: t,
                ...(P ? { bottom: E } : { top: a }),
                width: 683,
                maxWidth: "calc(100% - 2rem)",
              }
            : void 0;
    return ag
      ? (0, i.jsx)("aside", {
          className: `generation-panel-floating${P ? " generation-panel-floating--bottom" : ""}`,
          style: ag,
          onPointerDown: (e) => e.stopPropagation(),
          onWheelCapture: ek,
          children: (0, i.jsx)(x.Ab, {
            size: "md",
            colorVariant: "colorful",
            strength: 0.67,
            borderRadius: 30,
            className: "generation-panel-composer-beam",
            children: (0, i.jsxs)("div", {
              className: "generation-panel-composer generation-panel-composer--floating",
              children: [
                (0, i.jsx)("input", {
                  ref: eO,
                  type: "file",
                  accept: tA ? "image/*,video/*" : "image/*",
                  multiple: !0,
                  className: "hidden",
                  onChange: (e) => {
                    (an(e.target.files), (e.target.value = ""));
                  },
                }),
                (0, i.jsxs)("div", {
                  className: "generation-panel-prompt-wrap",
                  children: [
                    tA && ei
                      ? (0, i.jsx)(er, {
                          ref: eD,
                          id: "generation-prompt-floating",
                          document: tE,
                          onChange: ei,
                          onSubmit: () => {
                            t7 && ah();
                          },
                          placeholder: "描述画面，可在任意位置插入运镜，Enter 发送",
                        })
                      : (0, i.jsx)($, {
                          id: "generation-prompt-floating",
                          value: D,
                          onChange: (e) => ea(e.target.value),
                          onKeyDown: (e) => {
                            "Enter" !== e.key ||
                              e.shiftKey ||
                              e.nativeEvent.isComposing ||
                              (e.preventDefault(), t7 && ah());
                          },
                          placeholder: tA
                            ? "描述图片要如何运动，Enter 发送"
                            : "输入生成或修改指令，Enter 发送",
                          className: "generation-panel-prompt field-sizing-fixed",
                        }),
                    !t$ &&
                      !tA &&
                      (0, i.jsx)("p", {
                        className: "mt-2 text-xs leading-relaxed text-muted-foreground",
                        children: "先点击“新建生图节点”，并保持该节点处于选中状态。",
                      }),
                    W &&
                      "error" !== R &&
                      !tA &&
                      (0, i.jsx)("p", {
                        className: "generation-panel-status-message bg-muted text-muted-foreground",
                        children: W,
                      }),
                    "error" === R &&
                      (0, i.jsx)(eI, {
                        message: W,
                        mode: tA ? "video" : "image",
                        canRetry: t7,
                        onRetry: ah,
                      }),
                  ],
                }),
                tO.length > 0 &&
                  (0, i.jsx)("div", {
                    className: "generation-panel-reference-strip",
                    "aria-label": "参考图",
                    children: tO.map((e, t) =>
                      (0, i.jsxs)(
                        "div",
                        {
                          className: `generation-panel-reference-thumb${"depth-reference" === e.role ? " is-depth-reference" : ""}`,
                          title: "depth-reference" === e.role ? `${e.name} \xb7 白模参考` : e.name,
                          children: [
                            "video" === e.mediaType
                              ? (0, i.jsxs)(i.Fragment, {
                                  children: [
                                    (0, i.jsx)("video", {
                                      src: e.src,
                                      muted: !0,
                                      playsInline: !0,
                                      preload: "metadata",
                                    }),
                                    (0, i.jsx)("span", {
                                      className: "generation-panel-reference-type",
                                      children: (0, i.jsx)(j.A, { className: "size-3" }),
                                    }),
                                  ],
                                })
                              : (0, i.jsx)("img", { src: e.src, alt: `参考图 ${t + 1}` }),
                            (0, i.jsx)("span", {
                              className: "generation-panel-reference-badge",
                              children: t + 1,
                            }),
                            "depth-reference" === e.role
                              ? (0, i.jsx)("span", {
                                  className: "generation-panel-reference-role",
                                  children: "深度",
                                })
                              : null,
                            !F.some((t) => t.id === e.id) &&
                              (0, i.jsx)(Y.$, {
                                type: "button",
                                size: "icon-xs",
                                variant: "ghost",
                                className: "generation-panel-reference-remove",
                                "aria-label": `移除参考图 ${t + 1}`,
                                title: `移除参考图 ${t + 1}`,
                                onClick: () => al(e.id),
                                children: (0, i.jsx)(b.A, { className: "size-3" }),
                              }),
                          ],
                        },
                        e.id,
                      ),
                    ),
                  }),
                tA &&
                  (0, i.jsxs)(i.Fragment, {
                    children: [
                      tB &&
                        (0, i.jsxs)("div", {
                          className: "generation-panel-frame-row",
                          "aria-label": "视频帧",
                          children: [
                            (0, i.jsx)(ew, {
                              slot: "first",
                              label: "首帧",
                              image: tU,
                              automatic: V || tL,
                              sourceLabel: tL ? "提示词" : void 0,
                              readOnly: tL,
                              active: !tL && "first" === Q,
                              pending: t8.first,
                              error: t4.first,
                              onUpload: (e) => void ar("first", e),
                              onRemove: () => {
                                (as("first"), ao("first"));
                              },
                              onPick: () => {
                                (as("first"), e$?.((0, em.vw)(Q, "first")));
                              },
                            }),
                            (0, i.jsx)(ew, {
                              slot: "last",
                              label: "尾帧",
                              image: tF,
                              sourceLabel: tL ? "提示词" : void 0,
                              readOnly: tL,
                              active: !tL && "last" === Q,
                              pending: t8.last,
                              error: t4.last,
                              onUpload: (e) => void ar("last", e),
                              onRemove: () => {
                                (as("last"), ao("last"));
                              },
                              onPick: () => {
                                (as("last"), e$?.((0, em.vw)(Q, "last")));
                              },
                            }),
                          ],
                        }),
                      t5 &&
                        (0, i.jsx)("p", {
                          id: ef,
                          className: "generation-panel-frame-error",
                          role: "alert",
                          children: "请先添加首帧",
                        }),
                      !z &&
                        (0, i.jsxs)(i.Fragment, {
                          children: [
                            (0, i.jsxs)("div", {
                              className: "generation-panel-video-options",
                              "aria-label": "视频生成参数",
                              children: [
                                (0, i.jsxs)("label", {
                                  className: "generation-panel-video-duration",
                                  children: [
                                    (0, i.jsx)("span", { children: "时长" }),
                                    (0, i.jsx)("input", {
                                      type: "number",
                                      min: 4,
                                      max: 15,
                                      value: H,
                                      onChange: (e) => {
                                        let t = Number(e.target.value);
                                        Number.isFinite(t) &&
                                          eC?.(Math.min(15, Math.max(4, Math.round(t))));
                                      },
                                    }),
                                    (0, i.jsx)("span", { children: "秒" }),
                                  ],
                                }),
                                (0, i.jsx)("div", {
                                  className: "generation-panel-video-resolution",
                                  role: "group",
                                  "aria-label": "清晰度",
                                  children: eg.E.map((e) =>
                                    (0, i.jsx)(
                                      Y.$,
                                      {
                                        type: "button",
                                        size: "xs",
                                        variant: "ghost",
                                        className: e === q ? "is-active" : "",
                                        "aria-pressed": e === q,
                                        onClick: () => eM?.(e),
                                        children: e,
                                      },
                                      e,
                                    ),
                                  ),
                                }),
                              ],
                            }),
                            (0, i.jsxs)("div", {
                              className: "generation-panel-video-ratio",
                              role: "group",
                              "aria-label": "视频画幅比例",
                              children: [
                                (0, i.jsx)("span", { children: "画幅" }),
                                eg.U.map((e) =>
                                  (0, i.jsx)(
                                    Y.$,
                                    {
                                      type: "button",
                                      size: "xs",
                                      variant: "ghost",
                                      className: e === J ? "is-active" : "",
                                      "aria-pressed": e === J,
                                      onClick: () => e_?.(e),
                                      title:
                                        "adaptive" === e ? "根据参考帧或内容自动适配" : `${e} 画幅`,
                                      children: "adaptive" === e ? "自动" : e,
                                    },
                                    e,
                                  ),
                                ),
                              ],
                            }),
                          ],
                        }),
                    ],
                  }),
                (0, i.jsxs)("div", {
                  className: "generation-panel-footer",
                  children: [
                    z
                      ? (0, i.jsxs)(i.Fragment, {
                          children: [
                            (0, i.jsxs)(p.y, {
                              children: [
                                (0, i.jsx)(u.W, {
                                  className:
                                    "generation-panel-add-button generation-panel-reference-trigger",
                                  "aria-label": "引用素材",
                                  title: "引用素材",
                                  children: (0, i.jsx)(y.n, {
                                    icon: v.XxRh,
                                    size: 16,
                                    strokeWidth: 1.8,
                                    "aria-hidden": "true",
                                  }),
                                }),
                                (0, i.jsx)(h.i, {
                                  children: (0, i.jsx)(g.U, {
                                    side: "top",
                                    align: "start",
                                    sideOffset: 8,
                                    className: "generation-panel-popover-positioner",
                                    children: (0, i.jsxs)(f.i, {
                                      className:
                                        "generation-panel-popover generation-panel-asset-popover",
                                      onPointerDown: (e) => e.stopPropagation(),
                                      children: [
                                        (0, i.jsxs)("div", {
                                          className: "generation-panel-popover-heading",
                                          children: [
                                            (0, i.jsx)("strong", { children: "引用素材" }),
                                            (0, i.jsxs)("span", { children: ["最多 ", 20, " 项"] }),
                                          ],
                                        }),
                                        (0, i.jsxs)("button", {
                                          type: "button",
                                          className: "generation-panel-reference-upload",
                                          onClick: () => eO.current?.click(),
                                          children: [
                                            (0, i.jsx)(y.n, {
                                              icon: v.h03,
                                              size: 15,
                                              strokeWidth: 1.8,
                                              "aria-hidden": "true",
                                            }),
                                            "上传本地素材",
                                          ],
                                        }),
                                        B.length > 0
                                          ? (0, i.jsx)("div", {
                                              className:
                                                "generation-panel-option-list generation-panel-reference-list",
                                              children: B.map((e) => {
                                                let t = tO.some((t) => t.id === e.id);
                                                return (0, i.jsxs)(
                                                  "button",
                                                  {
                                                    type: "button",
                                                    className: t ? "is-selected" : "",
                                                    onClick: () => (t ? al(e.id) : ac(e)),
                                                    children: [
                                                      (0, i.jsx)("span", {
                                                        className:
                                                          "generation-panel-reference-list-preview",
                                                        children:
                                                          "video" === e.mediaType
                                                            ? (0, i.jsx)("video", {
                                                                src: e.src,
                                                                muted: !0,
                                                                playsInline: !0,
                                                                preload: "metadata",
                                                              })
                                                            : (0, i.jsx)("img", {
                                                                src: e.src,
                                                                alt: "",
                                                              }),
                                                      }),
                                                      (0, i.jsxs)("span", {
                                                        children: [
                                                          (0, i.jsx)("strong", {
                                                            children: e.name,
                                                          }),
                                                          (0, i.jsx)("small", {
                                                            children:
                                                              "depth-reference" === e.role
                                                                ? "白模视频"
                                                                : "video" === e.mediaType
                                                                  ? "画布视频"
                                                                  : "画布图片",
                                                          }),
                                                        ],
                                                      }),
                                                      t &&
                                                        (0, i.jsx)(w.A, { className: "size-3.5" }),
                                                    ],
                                                  },
                                                  e.id,
                                                );
                                              }),
                                            })
                                          : (0, i.jsx)("p", {
                                              className: "generation-panel-popover-empty",
                                              children: "画布中还没有其他可引用素材",
                                            }),
                                      ],
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            (0, i.jsxs)(p.y, {
                              open: e1,
                              onOpenChange: e2,
                              children: [
                                (0, i.jsx)(u.W, {
                                  className: "generation-panel-asset-button",
                                  "aria-label": "资产库",
                                  title: "资产库",
                                  onClick: () => {
                                    (eq((0, eo.Kf)(tA ? "video" : "image")),
                                      eK(""),
                                      eV("全部"),
                                      eG("all"));
                                  },
                                  children: (0, i.jsx)(y.n, {
                                    icon: v.L5rS,
                                    size: 16,
                                    strokeWidth: 1.8,
                                    "aria-hidden": "true",
                                  }),
                                }),
                                (0, i.jsx)(h.i, {
                                  children: (0, i.jsx)(g.U, {
                                    side: "top",
                                    align: "start",
                                    sideOffset: 8,
                                    className: "generation-panel-popover-positioner",
                                    children: (0, i.jsxs)(f.i, {
                                      className:
                                        "generation-panel-popover generation-panel-asset-popover generation-panel-library-popover",
                                      onPointerDown: (e) => e.stopPropagation(),
                                      children: [
                                        (0, i.jsxs)("div", {
                                          className: "generation-panel-popover-heading",
                                          children: [
                                            (0, i.jsx)("strong", { children: "资产库" }),
                                            (0, i.jsx)("span", {
                                              children: eS
                                                ? "创建节点并引用到当前生成节点"
                                                : "搜索并引用到当前生成节点",
                                            }),
                                          ],
                                        }),
                                        (0, i.jsxs)("label", {
                                          className: "generation-panel-asset-search",
                                          children: [
                                            (0, i.jsx)(y.n, {
                                              icon: v.Bbl1,
                                              size: 15,
                                              strokeWidth: 1.7,
                                              "aria-hidden": "true",
                                            }),
                                            (0, i.jsx)("span", {
                                              className: "sr-only",
                                              children: "搜索资产",
                                            }),
                                            (0, i.jsx)("input", {
                                              type: "search",
                                              value: eJ,
                                              placeholder: "搜索资产或提示词...",
                                              "aria-label": "搜索资产或提示词",
                                              onChange: (e) => eK(e.target.value),
                                            }),
                                          ],
                                        }),
                                        (0, i.jsxs)("div", {
                                          className: "generation-panel-asset-toolbar",
                                          children: [
                                            (0, i.jsx)("div", {
                                              className: "generation-panel-asset-categories",
                                              role: "tablist",
                                              "aria-label": "资产分类",
                                              children: tH.map((e) =>
                                                (0, i.jsx)(
                                                  "button",
                                                  {
                                                    type: "button",
                                                    role: "tab",
                                                    "aria-selected": eX === e,
                                                    className: eX === e ? "is-selected" : "",
                                                    onClick: () => eV(e),
                                                    children: e,
                                                  },
                                                  e,
                                                ),
                                              ),
                                            }),
                                            (0, i.jsxs)("span", {
                                              className: "generation-panel-asset-count",
                                              children: [tq.length, " 项"],
                                            }),
                                            (0, i.jsx)("button", {
                                              type: "button",
                                              className: "generation-panel-asset-tool",
                                              "aria-label": "筛选资产类型",
                                              title: "筛选资产类型",
                                              onClick: () =>
                                                eG((e) =>
                                                  "all" === e
                                                    ? "media"
                                                    : "media" === e
                                                      ? "prompt"
                                                      : "all",
                                                ),
                                              children: (0, i.jsx)(y.n, {
                                                icon: v.YGHd,
                                                size: 14,
                                                strokeWidth: 1.7,
                                              }),
                                            }),
                                            (0, i.jsx)("button", {
                                              type: "button",
                                              className: "generation-panel-asset-tool",
                                              "aria-label": "切换资产排序",
                                              title: "切换资产排序",
                                              onClick: () => e0((e) => !e),
                                              children: (0, i.jsx)(y.n, {
                                                icon: v.RqXA,
                                                size: 14,
                                                strokeWidth: 1.7,
                                              }),
                                            }),
                                          ],
                                        }),
                                        (0, i.jsx)("div", {
                                          className: "generation-panel-asset-type-filter",
                                          role: "group",
                                          "aria-label": "资产类型",
                                          children: eb.map((e) =>
                                            (0, i.jsx)(
                                              "button",
                                              {
                                                type: "button",
                                                className: eZ === e.value ? "is-selected" : "",
                                                "aria-pressed": eZ === e.value,
                                                onClick: () => eG(e.value),
                                                children:
                                                  "media" === e.value
                                                    ? tA
                                                      ? "素材"
                                                      : "图片"
                                                    : e.label,
                                              },
                                              e.value,
                                            ),
                                          ),
                                        }),
                                        tq.length > 0
                                          ? (0, i.jsx)("div", {
                                              className: "generation-panel-asset-grid",
                                              children: tq.map((e) => {
                                                let t =
                                                    !eS &&
                                                    "media" === e.kind &&
                                                    tO.some((t) => t.id === e.id),
                                                  a = eS ? "创建并引用" : t ? "取消引用" : "引用";
                                                return (0, i.jsxs)(
                                                  "button",
                                                  {
                                                    type: "button",
                                                    className: `${t ? "is-selected " : ""}${"prompt" === e.kind ? "is-prompt" : ""}`,
                                                    "aria-pressed": "media" === e.kind ? t : void 0,
                                                    "aria-label":
                                                      "prompt" === e.kind
                                                        ? `填入提示词${e.name}`
                                                        : `${a}${e.name}`,
                                                    title:
                                                      "prompt" === e.kind
                                                        ? "点击填入文本"
                                                        : eS
                                                          ? "点击创建节点并引用"
                                                          : e.name,
                                                    onClick: () =>
                                                      ((e) => {
                                                        if ("prompt" === e.kind) {
                                                          (((e) => {
                                                            let t = e.promptText?.trim();
                                                            if (!t) return;
                                                            tA && ei
                                                              ? ei(
                                                                  (0, G._W)({
                                                                    version: 1,
                                                                    segments: [
                                                                      ...tE.segments,
                                                                      {
                                                                        type: "text",
                                                                        text: D.trim()
                                                                          ? `

${t}`
                                                                          : t,
                                                                      },
                                                                    ],
                                                                  }),
                                                                )
                                                              : ea(
                                                                  D.trim()
                                                                    ? `${D.trim()}

${t}`
                                                                    : t,
                                                                );
                                                            let a = (e.attachedUrls ?? [])
                                                              .filter(
                                                                (e) => !tO.some((t) => t.src === e),
                                                              )
                                                              .map((t, a) => ({
                                                                id: `${e.id}-attached-${a}`,
                                                                name: `${e.name} \xb7 附图 ${a + 1}`,
                                                                src: t,
                                                                mediaType: "image",
                                                                mimeType: "image/*",
                                                              }));
                                                            0 !== a.length &&
                                                              en(
                                                                [...U, ...a].slice(
                                                                  0,
                                                                  Math.max(0, 20 - F.length),
                                                                ),
                                                              );
                                                          })(e),
                                                            e2(!1));
                                                          return;
                                                        }
                                                        if (e.src) {
                                                          if (eS) {
                                                            (eS(e), e2(!1));
                                                            return;
                                                          }
                                                          if (tO.some((t) => t.id === e.id)) {
                                                            (al(e.id), e2(!1));
                                                            return;
                                                          }
                                                          (ac({
                                                            id: e.id,
                                                            name: e.name,
                                                            src: e.src,
                                                            mediaType: e.mediaType,
                                                            mimeType: e.mimeType,
                                                          }),
                                                            e2(!1));
                                                        }
                                                      })(e),
                                                    children: [
                                                      (0, i.jsx)("span", {
                                                        className: "generation-panel-asset-preview",
                                                        children: e.src
                                                          ? "video" === e.mediaType
                                                            ? (0, i.jsx)("video", {
                                                                src: e.src,
                                                                muted: !0,
                                                                playsInline: !0,
                                                                preload: "metadata",
                                                              })
                                                            : (0, i.jsx)("img", {
                                                                src: e.src,
                                                                alt: "",
                                                              })
                                                          : (0, i.jsxs)("span", {
                                                              className:
                                                                "generation-panel-asset-prompt-preview",
                                                              children: [
                                                                (0, i.jsx)(y.n, {
                                                                  icon: v.NuNS,
                                                                  size: 17,
                                                                  strokeWidth: 1.6,
                                                                }),
                                                                (0, i.jsx)("span", {
                                                                  children: e.promptText,
                                                                }),
                                                              ],
                                                            }),
                                                      }),
                                                      (0, i.jsxs)("span", {
                                                        className: "generation-panel-asset-copy",
                                                        children: [
                                                          (0, i.jsx)("strong", {
                                                            children: e.name,
                                                          }),
                                                          (0, i.jsx)("small", {
                                                            children:
                                                              "prompt" === e.kind
                                                                ? "提示词"
                                                                : "video" === e.mediaType
                                                                  ? "视频"
                                                                  : "图片",
                                                          }),
                                                        ],
                                                      }),
                                                      t &&
                                                        (0, i.jsx)(w.A, { className: "size-3.5" }),
                                                    ],
                                                  },
                                                  e.id,
                                                );
                                              }),
                                            })
                                          : (0, i.jsx)("p", {
                                              className: "generation-panel-popover-empty",
                                              children:
                                                eH.length > 0
                                                  ? "没有匹配的资产"
                                                  : "资产库中还没有可用素材",
                                            }),
                                        tq.length > 0 &&
                                          (0, i.jsx)("p", {
                                            className: "generation-panel-asset-hint",
                                            children: eS
                                              ? "点击图片创建并引用，点击提示词填入输入框"
                                              : "点击图片引用，点击提示词填入输入框",
                                          }),
                                      ],
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            tA &&
                              (0, i.jsxs)("button", {
                                type: "button",
                                className: "generation-panel-motion-button",
                                "aria-label": "打开运镜库",
                                title: "运镜",
                                onPointerDown: (e) => e.stopPropagation(),
                                onClick: (e) => {
                                  (e.stopPropagation(), tu(!0));
                                },
                                children: [
                                  (0, i.jsx)(k.A, { "aria-hidden": "true" }),
                                  (0, i.jsx)("span", { children: "运镜" }),
                                ],
                              }),
                            !tA &&
                              (0, i.jsxs)(i.Fragment, {
                                children: [
                                  (0, i.jsxs)(p.y, {
                                    open: td,
                                    onOpenChange: tm,
                                    children: [
                                      (0, i.jsx)(u.W, {
                                        className:
                                          "generation-panel-asset-button generation-panel-style-button",
                                        "aria-label": "风格库",
                                        title: "风格库",
                                        onClick: () => {
                                          (e8((0, el.Nk)()),
                                            e9(""),
                                            te("全部"),
                                            (tc.current += 1),
                                            tn(!1),
                                            ts(""),
                                            (0, el.hK)().then(e8),
                                            (0, el._E)()
                                              .then(ta)
                                              .catch(() => void 0));
                                        },
                                        children: (0, i.jsx)(y.n, {
                                          icon: v.Ql31,
                                          size: 16,
                                          strokeWidth: 1.8,
                                          "aria-hidden": "true",
                                        }),
                                      }),
                                      (0, i.jsx)(h.i, {
                                        children: (0, i.jsx)(g.U, {
                                          side: "top",
                                          align: "start",
                                          sideOffset: 8,
                                          className: "generation-panel-popover-positioner",
                                          children: (0, i.jsxs)(f.i, {
                                            className:
                                              "generation-panel-popover generation-panel-style-popover",
                                            onPointerDown: (e) => e.stopPropagation(),
                                            children: [
                                              (0, i.jsxs)("label", {
                                                className:
                                                  "generation-panel-asset-search generation-panel-style-search",
                                                children: [
                                                  (0, i.jsx)(y.n, {
                                                    icon: v.Bbl1,
                                                    size: 15,
                                                    strokeWidth: 1.7,
                                                    "aria-hidden": "true",
                                                  }),
                                                  (0, i.jsx)("span", {
                                                    className: "sr-only",
                                                    children: "搜索风格",
                                                  }),
                                                  (0, i.jsx)("input", {
                                                    type: "search",
                                                    value: e6,
                                                    placeholder: "搜索风格、场景、姿势或衣装...",
                                                    "aria-label": "搜索风格、场景、姿势或衣装",
                                                    onChange: (e) => {
                                                      (e9(e.target.value), tl(72));
                                                    },
                                                  }),
                                                ],
                                              }),
                                              (0, i.jsxs)("div", {
                                                className:
                                                  "generation-panel-style-category-toolbar",
                                                children: [
                                                  (0, i.jsx)("span", {
                                                    className:
                                                      "generation-panel-style-category-label",
                                                    children: "分类",
                                                  }),
                                                  (0, i.jsxs)("div", {
                                                    className:
                                                      "generation-panel-style-category-sources",
                                                    role: "tablist",
                                                    "aria-label": "风格分类",
                                                    children: [
                                                      (0, i.jsx)("button", {
                                                        type: "button",
                                                        role: "tab",
                                                        "aria-selected": "全部" === e7,
                                                        className:
                                                          "全部" === e7 ? "is-selected" : "",
                                                        onClick: () => ad("全部"),
                                                        children: "全部",
                                                      }),
                                                      tJ.map((e) =>
                                                        (0, i.jsx)(
                                                          "button",
                                                          {
                                                            type: "button",
                                                            role: "tab",
                                                            "aria-selected": e7 === e,
                                                            className:
                                                              e7 === e ? "is-selected" : "",
                                                            onClick: () => ad(e),
                                                            children: e,
                                                          },
                                                          e,
                                                        ),
                                                      ),
                                                    ],
                                                  }),
                                                  (0, i.jsx)("span", {
                                                    className: "generation-panel-style-count",
                                                    children:
                                                      ec.r.includes(e7) && ti
                                                        ? "加载中…"
                                                        : `${tK.length} 项`,
                                                  }),
                                                ],
                                              }),
                                              (0, i.jsxs)("div", {
                                                className:
                                                  "generation-panel-style-category-toolbar generation-panel-style-atlas-toolbar",
                                                children: [
                                                  (0, i.jsx)("span", {
                                                    className:
                                                      "generation-panel-style-category-label",
                                                    children: "图鉴",
                                                  }),
                                                  (0, i.jsx)("div", {
                                                    className:
                                                      "generation-panel-style-category-sources generation-panel-style-atlas-categories",
                                                    role: "tablist",
                                                    "aria-label": "姿势与衣装图鉴分类",
                                                    children: ec.r.map((e) =>
                                                      (0, i.jsx)(
                                                        "button",
                                                        {
                                                          type: "button",
                                                          role: "tab",
                                                          "aria-selected": e7 === e,
                                                          className: e7 === e ? "is-selected" : "",
                                                          onClick: () => ad(e),
                                                          children: e,
                                                        },
                                                        e,
                                                      ),
                                                    ),
                                                  }),
                                                ],
                                              }),
                                              tX.length > 0
                                                ? (0, i.jsxs)("div", {
                                                    className: "generation-panel-style-grid",
                                                    children: [
                                                      tX.map((e) =>
                                                        (0, i.jsxs)(
                                                          "article",
                                                          {
                                                            className:
                                                              "generation-panel-style-card",
                                                            draggable: !0,
                                                            role: "button",
                                                            tabIndex: 0,
                                                            "aria-label": `查看风格${e.name}`,
                                                            title: `查看「${e.name}」详情，可拖拽到画布`,
                                                            onClick: () => ap(e),
                                                            onKeyDown: (t) => {
                                                              ("Enter" === t.key ||
                                                                " " === t.key) &&
                                                                (t.preventDefault(), ap(e));
                                                            },
                                                            onDragStart: (t) => {
                                                              ((t.dataTransfer.effectAllowed =
                                                                "copy"),
                                                                t.dataTransfer.setData(
                                                                  "application/x-asui-style",
                                                                  JSON.stringify((0, el.n2)(e)),
                                                                ),
                                                                t.dataTransfer.setData(
                                                                  "text/plain",
                                                                  e.name,
                                                                ));
                                                            },
                                                            children: [
                                                              (0, i.jsx)("span", {
                                                                className:
                                                                  "generation-panel-style-preview",
                                                                children: (0, i.jsx)("img", {
                                                                  src: (0, ed.N)(e.thumbnailSrc),
                                                                  alt: "",
                                                                  loading: "lazy",
                                                                  decoding: "async",
                                                                  onError: (t) => {
                                                                    e.thumbnailUrl &&
                                                                      t.currentTarget.src !==
                                                                        e.thumbnailUrl &&
                                                                      (t.currentTarget.src =
                                                                        e.thumbnailUrl);
                                                                  },
                                                                }),
                                                              }),
                                                              (0, i.jsxs)("span", {
                                                                className:
                                                                  "generation-panel-style-copy",
                                                                children: [
                                                                  (0, i.jsx)("span", {
                                                                    className:
                                                                      "generation-panel-style-name",
                                                                    title: e.name,
                                                                    children: e.name,
                                                                  }),
                                                                  (0, i.jsxs)("span", {
                                                                    className:
                                                                      "generation-panel-style-meta",
                                                                    children: [
                                                                      (0, i.jsx)("span", {
                                                                        children:
                                                                          e.category ??
                                                                          e.categories?.[0] ??
                                                                          "其他",
                                                                      }),
                                                                      (0, i.jsxs)("span", {
                                                                        children: [
                                                                          (0, el.DP)(e),
                                                                          " 张示例",
                                                                        ],
                                                                      }),
                                                                    ],
                                                                  }),
                                                                ],
                                                              }),
                                                              (0, i.jsx)("button", {
                                                                type: "button",
                                                                className:
                                                                  "generation-panel-style-apply",
                                                                "aria-label": `应用${e.name}`,
                                                                title: `应用「${e.name}」`,
                                                                onClick: (t) => {
                                                                  (t.stopPropagation(), am(e));
                                                                },
                                                                children: (0, i.jsx)(I.A, {
                                                                  className: "size-3",
                                                                  "aria-hidden": "true",
                                                                }),
                                                              }),
                                                            ],
                                                          },
                                                          e.id,
                                                        ),
                                                      ),
                                                      tK.length > tX.length &&
                                                        (0, i.jsxs)("button", {
                                                          type: "button",
                                                          className:
                                                            "generation-panel-style-load-more",
                                                          onClick: () => tl((e) => e + 72),
                                                          children: [
                                                            "加载更多 \xb7 ",
                                                            tK.length - tX.length,
                                                          ],
                                                        }),
                                                    ],
                                                  })
                                                : ti
                                                  ? (0, i.jsx)("p", {
                                                      className: "generation-panel-popover-empty",
                                                      children: "正在从本地图鉴资源库加载…",
                                                    })
                                                  : tr
                                                    ? (0, i.jsxs)("button", {
                                                        type: "button",
                                                        className:
                                                          "generation-panel-popover-empty generation-panel-style-retry",
                                                        onClick: () => ad(e7),
                                                        children: [tr, " \xb7 点击重试"],
                                                      })
                                                    : (0, i.jsx)("p", {
                                                        className: "generation-panel-popover-empty",
                                                        children: "没有匹配的风格",
                                                      }),
                                              (0, i.jsx)("p", {
                                                className: "generation-panel-style-hint",
                                                children:
                                                  "点击查看详情 \xb7 点击加号加入生图参考图 \xb7 拖拽风格到画布创建风格节点",
                                              }),
                                            ],
                                          }),
                                        }),
                                      }),
                                    ],
                                  }),
                                  (0, i.jsx)(s.D, {
                                    open: !!th,
                                    onOpenChange: (e) => {
                                      e || (tg(null), ty(null));
                                    },
                                    children: (0, i.jsxs)(o.Z, {
                                      children: [
                                        (0, i.jsx)(l.X, {
                                          className: "generation-panel-style-dialog-backdrop",
                                        }),
                                        (0, i.jsx)(c.h, {
                                          className: "generation-panel-style-dialog",
                                          children: th
                                            ? (0, i.jsxs)(i.Fragment, {
                                                children: [
                                                  (0, i.jsxs)("div", {
                                                    className:
                                                      "generation-panel-style-dialog-header",
                                                    children: [
                                                      (0, i.jsxs)("div", {
                                                        children: [
                                                          (0, i.jsx)(d.L, { children: th.name }),
                                                          (0, i.jsxs)("p", {
                                                            children: [
                                                              th.category ??
                                                                th.categories?.[0] ??
                                                                "其他",
                                                              th.styleIndex
                                                                ? ` \xb7 风格 #${th.styleIndex}`
                                                                : "",
                                                              (0, el.DP)(th)
                                                                ? ` \xb7 ${(0, el.DP)(th)} 张示例`
                                                                : "",
                                                            ],
                                                          }),
                                                        ],
                                                      }),
                                                      (0, i.jsx)(m.H, {
                                                        className:
                                                          "generation-panel-style-dialog-close",
                                                        "aria-label": "关闭详情",
                                                        children: (0, i.jsx)(b.A, {
                                                          className: "size-4",
                                                          "aria-hidden": "true",
                                                        }),
                                                      }),
                                                    ],
                                                  }),
                                                  (0, i.jsxs)("div", {
                                                    className: "generation-panel-style-dialog-body",
                                                    children: [
                                                      (0, i.jsxs)("div", {
                                                        className:
                                                          "generation-panel-style-detail-main",
                                                        children: [
                                                          tV.length > 1 &&
                                                            (0, i.jsxs)(i.Fragment, {
                                                              children: [
                                                                (0, i.jsx)("button", {
                                                                  type: "button",
                                                                  className:
                                                                    "generation-panel-style-detail-nav generation-panel-style-detail-nav--previous",
                                                                  "aria-label": "上一个实例",
                                                                  title: "上一个实例",
                                                                  onClick: () => au(-1),
                                                                  children: (0, i.jsx)(N.A, {
                                                                    className: "size-4",
                                                                    "aria-hidden": "true",
                                                                  }),
                                                                }),
                                                                (0, i.jsx)("button", {
                                                                  type: "button",
                                                                  className:
                                                                    "generation-panel-style-detail-nav generation-panel-style-detail-nav--next",
                                                                  "aria-label": "下一个实例",
                                                                  title: "下一个实例",
                                                                  onClick: () => au(1),
                                                                  children: (0, i.jsx)(S.A, {
                                                                    className: "size-4",
                                                                    "aria-hidden": "true",
                                                                  }),
                                                                }),
                                                              ],
                                                            }),
                                                          (0, i.jsx)("img", {
                                                            src: (0, ed.N)(
                                                              tG?.thumbnailSrc ?? th.thumbnailSrc,
                                                            ),
                                                            alt: tG?.title ?? th.name,
                                                            loading: "eager",
                                                            decoding: "async",
                                                            onError: (e) => {
                                                              let t =
                                                                tG?.thumbnailUrl ?? th.thumbnailUrl;
                                                              t &&
                                                                e.currentTarget.src !== t &&
                                                                (e.currentTarget.src = t);
                                                            },
                                                          }),
                                                          tV.length > 1 &&
                                                            (0, i.jsx)("div", {
                                                              className:
                                                                "generation-panel-style-detail-indicators",
                                                              "aria-label": "实例图切换",
                                                              children: tV.map((e, t) =>
                                                                (0, i.jsx)(
                                                                  "button",
                                                                  {
                                                                    type: "button",
                                                                    className:
                                                                      t === tZ ? "is-selected" : "",
                                                                    "aria-label": `查看第 ${t + 1} 张实例图`,
                                                                    "aria-pressed": t === tZ,
                                                                    onClick: () => ty(e),
                                                                  },
                                                                  `${e.thumbnailSrc}-indicator-${t}`,
                                                                ),
                                                              ),
                                                            }),
                                                        ],
                                                      }),
                                                      (0, i.jsxs)("div", {
                                                        className:
                                                          "generation-panel-style-detail-prompt",
                                                        children: [
                                                          (0, i.jsx)("div", {
                                                            className:
                                                              "generation-panel-style-detail-heading",
                                                            children:
                                                              "PoseWear" === th.source
                                                                ? "素材信息"
                                                                : "提示词预览",
                                                          }),
                                                          (0, i.jsx)("pre", {
                                                            children:
                                                              "PoseWear" === th.source
                                                                ? `${th.description ?? (th.tags ?? []).join(" \xb7 ")}

图鉴图片由本地资源库提供，选择后将作为生图参考图。图鉴资源与程序发布包分开存储。`
                                                                : (th.promptPreview ??
                                                                  th.prompt ??
                                                                  "完整提示词会在服务端应用"),
                                                          }),
                                                          "PoseWear" === th.source &&
                                                            th.sourceUrl &&
                                                            (0, i.jsx)("a", {
                                                              className:
                                                                "generation-panel-style-source-link",
                                                              href: th.sourceUrl,
                                                              target: "_blank",
                                                              rel: "noreferrer",
                                                              children: "查看原站条目",
                                                            }),
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                  (0, i.jsxs)("div", {
                                                    className:
                                                      "generation-panel-style-dialog-actions",
                                                    children: [
                                                      (0, i.jsx)("button", {
                                                        type: "button",
                                                        onClick: () =>
                                                          void navigator.clipboard?.writeText(
                                                            th.promptPreview ?? th.prompt ?? "",
                                                          ),
                                                        children: "复制预览",
                                                      }),
                                                      (0, i.jsx)("button", {
                                                        type: "button",
                                                        className: "is-primary",
                                                        onClick: () => void am(th, tG),
                                                        children: "应用",
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              })
                                            : null,
                                        }),
                                      ],
                                    }),
                                  }),
                                ],
                              }),
                            (0, i.jsxs)(p.y, {
                              children: [
                                (0, i.jsxs)(u.W, {
                                  className:
                                    "generation-panel-bottom-item generation-panel-model-item font-medium",
                                  title: tT ? W : eL,
                                  children: [
                                    (0, i.jsx)(y.n, {
                                      icon: v.BZII,
                                      size: 14,
                                      strokeWidth: 1.8,
                                      "aria-hidden": "true",
                                    }),
                                    (0, i.jsx)("span", { children: tz }),
                                  ],
                                }),
                                (0, i.jsx)(h.i, {
                                  children: (0, i.jsx)(g.U, {
                                    side: "top",
                                    align: "start",
                                    sideOffset: 8,
                                    className: "generation-panel-popover-positioner",
                                    children: (0, i.jsxs)(f.i, {
                                      className:
                                        "generation-panel-popover generation-panel-model-popover",
                                      onPointerDown: (e) => e.stopPropagation(),
                                      children: [
                                        (0, i.jsxs)("div", {
                                          className: "generation-panel-popover-heading",
                                          children: [
                                            (0, i.jsx)("strong", {
                                              children: tA ? "生视频模型" : "生图模型",
                                            }),
                                            (0, i.jsx)("span", { children: "模型来自设置页面" }),
                                          ],
                                        }),
                                        (0, i.jsx)("div", {
                                          className: "generation-panel-option-list",
                                          role: "radiogroup",
                                          children:
                                            eW.length > 0
                                              ? eW.map((e) =>
                                                  (0, i.jsxs)(
                                                    "button",
                                                    {
                                                      type: "button",
                                                      role: "radio",
                                                      "aria-checked": e.id === eF,
                                                      className: e.id === eF ? "is-selected" : "",
                                                      onClick: () => {
                                                        var t;
                                                        let a, i;
                                                        return (
                                                          eB((t = e.id)),
                                                          (a = eW.find((e) => e.id === t)),
                                                          (i =
                                                            tA ||
                                                            "transparent" !== at.background ||
                                                            (0, eo.CF)(a?.modelName ?? "")
                                                              ? at
                                                              : { ...at, background: "auto" }),
                                                          void (!tA && i !== at && tC("auto"),
                                                          eA?.({
                                                            modelId: t,
                                                            ...(!tA ? { image: i } : {}),
                                                          }))
                                                        );
                                                      },
                                                      children: [
                                                        (0, i.jsxs)("span", {
                                                          children: [
                                                            (0, i.jsx)("strong", {
                                                              children: e.modelName,
                                                            }),
                                                            (0, i.jsx)("small", {
                                                              children: e.channelName,
                                                            }),
                                                          ],
                                                        }),
                                                        e.id === eF &&
                                                          (0, i.jsx)(w.A, {
                                                            className: "size-3.5",
                                                          }),
                                                      ],
                                                    },
                                                    e.id,
                                                  ),
                                                )
                                              : (0, i.jsxs)("p", {
                                                  className: "generation-panel-popover-empty",
                                                  children: [
                                                    "请先在设置中配置",
                                                    tA ? "视频" : "图片",
                                                    "模型",
                                                  ],
                                                }),
                                        }),
                                      ],
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            !tA &&
                              (0, i.jsxs)(p.y, {
                                children: [
                                  (0, i.jsxs)(u.W, {
                                    className:
                                      "generation-panel-bottom-item generation-panel-settings-trigger",
                                    "aria-label": `图像设置：${t2}`,
                                    title: "图像设置",
                                    children: [
                                      (0, i.jsx)(y.n, {
                                        icon: v.ryWk,
                                        size: 14,
                                        strokeWidth: 1.8,
                                        "aria-hidden": "true",
                                      }),
                                      (0, i.jsx)("span", { children: t2 }),
                                    ],
                                  }),
                                  (0, i.jsx)(h.i, {
                                    children: (0, i.jsx)(g.U, {
                                      side: "top",
                                      align: "start",
                                      sideOffset: 8,
                                      className: "generation-panel-popover-positioner",
                                      children: (0, i.jsxs)(f.i, {
                                        className:
                                          "generation-panel-popover generation-panel-settings-popover",
                                        onPointerDown: (e) => e.stopPropagation(),
                                        children: [
                                          (0, i.jsx)("div", {
                                            className: "generation-panel-popover-heading",
                                            children: (0, i.jsx)("strong", {
                                              children: "图像设置",
                                            }),
                                          }),
                                          (0, i.jsxs)("fieldset", {
                                            className: "generation-panel-setting-group",
                                            children: [
                                              (0, i.jsx)("legend", { children: "质量" }),
                                              (0, i.jsx)("div", {
                                                className: "generation-panel-segments",
                                                children: ev.map((e) =>
                                                  (0, i.jsx)(
                                                    "button",
                                                    {
                                                      type: "button",
                                                      className:
                                                        tb === e.value ? "is-selected" : "",
                                                      onClick: () => aa({ quality: e.value }),
                                                      children: e.label,
                                                    },
                                                    e.value,
                                                  ),
                                                ),
                                              }),
                                            ],
                                          }),
                                          (0, i.jsxs)("fieldset", {
                                            className: "generation-panel-setting-group",
                                            children: [
                                              (0, i.jsx)("legend", { children: "尺寸" }),
                                              (0, i.jsx)("div", {
                                                className: "generation-panel-ratio-grid",
                                                children: ey.map((e) =>
                                                  (0, i.jsx)(
                                                    "button",
                                                    {
                                                      type: "button",
                                                      className:
                                                        tw === e.value ? "is-selected" : "",
                                                      onClick: () => aa({ aspectRatio: e.value }),
                                                      children: e.label,
                                                    },
                                                    e.value,
                                                  ),
                                                ),
                                              }),
                                            ],
                                          }),
                                          (0, i.jsxs)("div", {
                                            className: "generation-panel-setting-row",
                                            children: [
                                              (0, i.jsxs)("span", {
                                                children: [
                                                  (0, i.jsx)("strong", { children: "生成张数" }),
                                                  (0, i.jsx)("small", { children: "最多 10 张" }),
                                                ],
                                              }),
                                              (0, i.jsxs)("div", {
                                                className: "generation-panel-stepper",
                                                children: [
                                                  (0, i.jsx)("button", {
                                                    type: "button",
                                                    onClick: () =>
                                                      aa({ count: Math.max(1, tI - 1) }),
                                                    disabled: tI <= 1,
                                                    children: "−",
                                                  }),
                                                  (0, i.jsx)("output", { children: tI }),
                                                  (0, i.jsx)("button", {
                                                    type: "button",
                                                    onClick: () =>
                                                      aa({ count: Math.min(10, tI + 1) }),
                                                    disabled: tI >= 10,
                                                    children: "+",
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          (0, i.jsxs)("button", {
                                            type: "button",
                                            role: "switch",
                                            "aria-checked": "transparent" === tS,
                                            className: "generation-panel-transparent-row",
                                            disabled: !t0,
                                            onClick: () =>
                                              aa({
                                                background:
                                                  "transparent" === tS ? "auto" : "transparent",
                                              }),
                                            children: [
                                              (0, i.jsxs)("span", {
                                                children: [
                                                  (0, i.jsx)("strong", { children: "透明背景" }),
                                                  (0, i.jsx)("small", {
                                                    children: t0
                                                      ? "输出带 Alpha 通道的 PNG"
                                                      : "仅 Image 2 / 2.5 模型支持",
                                                  }),
                                                ],
                                              }),
                                              (0, i.jsx)("i", {
                                                "aria-hidden": "true",
                                                children: (0, i.jsx)("b", {}),
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                            tA &&
                              (0, i.jsxs)(p.y, {
                                children: [
                                  (0, i.jsxs)(u.W, {
                                    className:
                                      "generation-panel-bottom-item generation-panel-settings-trigger",
                                    "aria-label": `视频设置：${H}秒 \xb7 ${q} \xb7 ${"adaptive" === J ? "自动" : J}`,
                                    title: "视频设置",
                                    children: [
                                      (0, i.jsx)(y.n, {
                                        icon: v.ryWk,
                                        size: 14,
                                        strokeWidth: 1.8,
                                        "aria-hidden": "true",
                                      }),
                                      (0, i.jsxs)("span", {
                                        children: [
                                          H,
                                          "秒 \xb7 ",
                                          q,
                                          " \xb7 ",
                                          "adaptive" === J ? "自动" : J,
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, i.jsx)(h.i, {
                                    children: (0, i.jsx)(g.U, {
                                      side: "top",
                                      align: "start",
                                      sideOffset: 8,
                                      className: "generation-panel-popover-positioner",
                                      children: (0, i.jsxs)(f.i, {
                                        className:
                                          "generation-panel-popover generation-panel-settings-popover",
                                        onPointerDown: (e) => e.stopPropagation(),
                                        children: [
                                          (0, i.jsx)("div", {
                                            className: "generation-panel-popover-heading",
                                            children: (0, i.jsx)("strong", {
                                              children: "视频设置",
                                            }),
                                          }),
                                          (0, i.jsxs)("div", {
                                            className: "generation-panel-setting-row",
                                            children: [
                                              (0, i.jsxs)("span", {
                                                children: [
                                                  (0, i.jsx)("strong", { children: "时长" }),
                                                  (0, i.jsx)("small", { children: "4 到 15 秒" }),
                                                ],
                                              }),
                                              (0, i.jsxs)("div", {
                                                className: "generation-panel-stepper",
                                                children: [
                                                  (0, i.jsx)("button", {
                                                    type: "button",
                                                    onClick: () => eC?.(Math.max(4, H - 1)),
                                                    disabled: H <= 4,
                                                    children: "−",
                                                  }),
                                                  (0, i.jsx)("output", { children: H }),
                                                  (0, i.jsx)("button", {
                                                    type: "button",
                                                    onClick: () => eC?.(Math.min(15, H + 1)),
                                                    disabled: H >= 15,
                                                    children: "+",
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                          (0, i.jsxs)("fieldset", {
                                            className: "generation-panel-setting-group",
                                            children: [
                                              (0, i.jsx)("legend", { children: "分辨率" }),
                                              (0, i.jsx)("div", {
                                                className:
                                                  "generation-panel-segments generation-panel-segments--three",
                                                children: eg.E.map((e) =>
                                                  (0, i.jsx)(
                                                    "button",
                                                    {
                                                      type: "button",
                                                      className: e === q ? "is-selected" : "",
                                                      onClick: () => eM?.(e),
                                                      children: e,
                                                    },
                                                    e,
                                                  ),
                                                ),
                                              }),
                                            ],
                                          }),
                                          (0, i.jsxs)("fieldset", {
                                            className: "generation-panel-setting-group",
                                            children: [
                                              (0, i.jsx)("legend", { children: "画幅" }),
                                              (0, i.jsx)("div", {
                                                className: "generation-panel-ratio-grid",
                                                children: eg.U.map((e) =>
                                                  (0, i.jsx)(
                                                    "button",
                                                    {
                                                      type: "button",
                                                      className: e === J ? "is-selected" : "",
                                                      onClick: () => e_?.(e),
                                                      children: "adaptive" === e ? "自动" : e,
                                                    },
                                                    e,
                                                  ),
                                                ),
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                          ],
                        })
                      : (0, i.jsxs)(i.Fragment, {
                          children: [
                            (0, i.jsx)(Y.$, {
                              type: "button",
                              variant: "ghost",
                              size: "icon-sm",
                              className: "generation-panel-add-button",
                              onClick: () => eO.current?.click(),
                              "aria-label": "添加参考素材",
                              title: "添加参考素材",
                              children: (0, i.jsx)(I.A, { className: "size-4" }),
                            }),
                            tA &&
                              (0, i.jsxs)("button", {
                                type: "button",
                                className: "generation-panel-motion-button",
                                "aria-label": "打开运镜库",
                                title: "运镜",
                                onPointerDown: (e) => e.stopPropagation(),
                                onClick: (e) => {
                                  (e.stopPropagation(), tu(!0));
                                },
                                children: [
                                  (0, i.jsx)(k.A, { "aria-hidden": "true" }),
                                  (0, i.jsx)("span", { children: "运镜" }),
                                ],
                              }),
                            (0, i.jsxs)("div", {
                              className:
                                "generation-panel-bottom-item generation-panel-model-item font-medium",
                              title: tT ? W : eL,
                              children: [
                                (0, i.jsx)(C.A, { className: "size-3.5" }),
                                (0, i.jsx)("span", { children: tz }),
                              ],
                            }),
                          ],
                        }),
                    (0, i.jsx)(Y.$, {
                      type: "button",
                      size: "icon",
                      className: "generation-panel-send-button",
                      onClick: ah,
                      disabled: !t7,
                      "aria-label": tA ? "生成视频" : "生成图片",
                      "aria-describedby": t9,
                      title: tA ? "生成视频" : "生成图片",
                      children:
                        "generating" === R
                          ? (0, i.jsx)(M.A, { className: "size-4 animate-spin" })
                          : (0, i.jsx)(_.A, { className: "size-4" }),
                    }),
                  ],
                }),
                tA &&
                  ei &&
                  (0, i.jsx)(Z, {
                    open: tp,
                    onOpenChange: tu,
                    onSelect: (e) => eD.current?.insertMotion(e, { focus: !1 }),
                  }),
              ],
            }),
          }),
        })
      : null;
  }
  function eS({ source: e, prompt: t, modelLabel: a, onPromptChange: n, onClose: r, onSubmit: s }) {
    return (0, i.jsx)("aside", {
      className: "generation-panel-floating generation-panel-floating--bottom",
      style: {
        position: "absolute",
        zIndex: 1100,
        right: "var(--asui-agent-panel-width, 0px)",
        bottom: 10,
        left: "var(--asui-layer-panel-width, 0px)",
        width:
          "calc(100% - var(--asui-layer-panel-width, 0px) - var(--asui-agent-panel-width, 0px) - 2rem)",
        maxWidth: 683,
        marginInline: "auto",
      },
      onPointerDown: (e) => e.stopPropagation(),
      onWheelCapture: ek,
      children: (0, i.jsx)(x.Ab, {
        size: "md",
        colorVariant: "colorful",
        strength: 0.67,
        borderRadius: 30,
        className: "generation-panel-composer-beam",
        children: (0, i.jsxs)("div", {
          className: "generation-panel-composer generation-panel-composer--floating",
          children: [
            (0, i.jsxs)("div", {
              className: "generation-panel-prompt-wrap",
              children: [
                (0, i.jsx)("div", {
                  className: "panorama-prompt-chip-row",
                  children: (0, i.jsxs)("span", {
                    className: "video-prompt-motion-chip",
                    children: [
                      (0, i.jsx)(y.n, {
                        icon: v.FuUV,
                        size: 20,
                        strokeWidth: 1.8,
                        className: "video-prompt-motion-chip__icon",
                        "aria-hidden": "true",
                      }),
                      (0, i.jsx)("span", {
                        className: "video-prompt-motion-chip__label",
                        children: "720\xb0全景图",
                      }),
                      (0, i.jsx)("button", {
                        type: "button",
                        className: "panorama-prompt-chip-remove",
                        onClick: r,
                        "aria-label": "移除720\xb0全景图",
                        children: (0, i.jsx)(b.A, {
                          className: "video-prompt-motion-chip__remove-icon",
                        }),
                      }),
                    ],
                  }),
                }),
                (0, i.jsx)($, {
                  id: "panorama-prompt",
                  value: t,
                  onChange: (e) => n(e.target.value),
                  onKeyDown: (e) => {
                    "Enter" !== e.key ||
                      e.shiftKey ||
                      e.nativeEvent.isComposing ||
                      (e.preventDefault(), s());
                  },
                  placeholder: "描述需要扩展的场景；也可以留空直接生成",
                  className: "generation-panel-prompt field-sizing-fixed",
                  "aria-label": "720\xb0全景图场景描述",
                }),
              ],
            }),
            (0, i.jsx)("div", {
              className: "generation-panel-reference-strip",
              "aria-label": "全景图参考图片",
              children: (0, i.jsx)("div", {
                className: "generation-panel-reference-thumb",
                title: e.name,
                children: (0, i.jsx)("img", { src: e.src, alt: e.name }),
              }),
            }),
            (0, i.jsxs)("div", {
              className: "generation-panel-footer",
              children: [
                (0, i.jsxs)("div", {
                  className: "generation-panel-bottom-item generation-panel-model-item font-medium",
                  title: a,
                  children: [
                    (0, i.jsx)(C.A, { className: "size-3.5" }),
                    (0, i.jsx)("span", { children: ej(a) }),
                  ],
                }),
                (0, i.jsx)("span", {
                  className: "generation-panel-bottom-item text-muted-foreground",
                  children: "2:1 \xb7 2K \xb7 1张",
                }),
                (0, i.jsx)(Y.$, {
                  type: "button",
                  size: "icon",
                  className: "generation-panel-send-button",
                  onClick: s,
                  "aria-label": "生成720\xb0全景图",
                  title: "生成720\xb0全景图",
                  children: (0, i.jsx)(_.A, { className: "size-4" }),
                }),
              ],
            }),
          ],
        }),
      }),
    });
  }
};
export default factory;
