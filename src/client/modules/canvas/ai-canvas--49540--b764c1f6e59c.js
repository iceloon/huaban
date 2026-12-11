// Webpack 49540 · AiCanvas and exportAgentCanvasContextSnapshot: canvas state and agent handoff
const factory = (e, t, a) => {
  "use strict";
  const { VIDEO_POLL_INTERVAL_MS } = a('@huaban/video-tasks');
  (a.r(t), a.d(t, { AiCanvas: () => a8, exportAgentCanvasContextSnapshot: () => a3 }));
  var r = a(95155),
    i = a(56774),
    n = a(48624),
    s = a(37206),
    o = a(12115),
    d = a(54747),
    l = a(90630),
    c = a(35614),
    u = a(2125),
    h = a(14929),
    p = a(86210),
    g = a(12980),
    m = a(92571),
    f = a(86272),
    y = a(55420),
    x = a(89239),
    v = a(44500);
  function w({ bounds: e, label: t, state: a = "working", effect: i = "orb" }) {
    let n = e.w < 220 || e.h < 160,
      [s, d] = (0, o.useState)(!1);
    return (
      (0, o.useEffect)(() => {
        let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
          t = () => d(e.matches);
        return (t(), e.addEventListener("change", t), () => e.removeEventListener("change", t));
      }, []),
      (0, r.jsxs)("div", {
        className: `canvas-generation-status-overlay ${"scan-light" === i ? "is-scan-light" : "is-orb"}`,
        style: { left: e.x, top: e.y, width: e.w, height: e.h },
        "aria-live": "polite",
        "aria-label": t,
        children: [
          "scan-light" === i &&
            (0, r.jsx)("div", {
              className: `canvas-generation-status-scan-light ${s ? "is-paused" : ""}`,
              "aria-hidden": "true",
            }),
          "orb" === i &&
            (0, r.jsxs)("div", {
              className: `canvas-generation-status-overlay__content ${n ? "is-compact" : ""}`,
              children: [
                (0, r.jsx)(v.KV, {
                  state: a,
                  size: n ? 20 : 64,
                  speed: 0.4,
                  theme: "dark",
                  paused: s,
                  "aria-label": t,
                }),
                (0, r.jsx)("span", { children: t }),
              ],
            }),
        ],
      })
    );
  }
  function I(e) {
    let t = e.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
    return t
      ? { r: Number.parseInt(t[1], 16), g: Number.parseInt(t[2], 16), b: Number.parseInt(t[3], 16) }
      : { r: 63, g: 65, b: 71 };
  }
  function S({
    baseColor: e = "#3f4147",
    activeColor: t = "#a3fe44",
    dotSize: a = 4,
    gap: i = 18,
    proximity: n = 96,
  }) {
    let s = (0, o.useRef)(null),
      d = (0, o.useRef)(null),
      l = (0, o.useRef)([]),
      c = (0, o.useRef)(null),
      u = (0, o.useRef)(0),
      h = (0, o.useRef)({ x: -1e4, y: -1e4, inside: !1, lastX: 0, lastY: 0, lastTime: 0 }),
      p = (0, o.useMemo)(() => I(e), [e]),
      g = (0, o.useMemo)(() => I(t), [t]),
      m = (0, o.useCallback)(() => {
        let e = s.current,
          t = d.current;
        if (!e || !t) return;
        let r = Math.max(1, e.clientWidth),
          n = Math.max(1, e.clientHeight),
          o = Math.min(window.devicePixelRatio || 1, 2);
        ((t.width = Math.round(r * o)), (t.height = Math.round(n * o)));
        let c = Math.max(a + i, Math.sqrt((r * n) / 1600)),
          u = Math.max(1, Math.floor((r + i) / c)),
          h = Math.max(1, Math.floor((n + i) / c)),
          p = (r - (u * c - i)) / 2 + a / 2,
          g = (n - (h * c - i)) / 2 + a / 2;
        l.current = Array.from({ length: h * u }, (e, t) => ({
          cx: p + (t % u) * c,
          cy: g + Math.floor(t / u) * c,
          offsetX: 0,
          offsetY: 0,
          velocityX: 0,
          velocityY: 0,
        }));
      }, [a, i]);
    return (
      (0, o.useEffect)(() => {
        let e = d.current,
          t = s.current;
        if (!e || !t) return;
        let r = (e, a) => {
            let r = t.getBoundingClientRect(),
              i = Math.max(1, t.clientWidth),
              n = Math.max(1, t.clientHeight);
            return {
              x: ((e - r.left) / Math.max(1, r.width)) * i,
              y: ((a - r.top) / Math.max(1, r.height)) * n,
              inside: e >= r.left && e <= r.right && a >= r.top && a <= r.bottom,
            };
          },
          i = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          o = () => {
            null === c.current && (c.current = window.requestAnimationFrame(x));
          },
          f = (e) => {
            let t = r(e.clientX, e.clientY),
              a = h.current,
              s = performance.now(),
              d = Math.max(16, s - (a.lastTime || s - 16)),
              c = ((t.x - a.lastX) / d) * 1e3,
              p = ((t.y - a.lastY) / d) * 1e3,
              g = Math.hypot(c, p);
            if (
              ((a.x = t.inside ? t.x : -1e4),
              (a.y = t.inside ? t.y : -1e4),
              (a.inside = t.inside),
              (a.lastX = t.x),
              (a.lastY = t.y),
              (a.lastTime = s),
              o(),
              !i && t.inside && !(g < 420) && !(s - u.current < 42))
            ) {
              for (let e of ((u.current = s), l.current)) {
                let a = e.cx - t.x,
                  r = e.cy - t.y,
                  i = Math.hypot(a, r);
                if (i >= n) continue;
                let s = 1 - i / n;
                ((e.velocityX += (a / Math.max(i, 1)) * 3.2 * s + 0.0018 * c * s),
                  (e.velocityY += (r / Math.max(i, 1)) * 3.2 * s + 0.0018 * p * s));
              }
              o();
            }
          },
          y = (e) => {
            if (i) return;
            let t = r(e.clientX, e.clientY);
            if (!t.inside) return;
            let a = 1.55 * n;
            for (let e of l.current) {
              let r = e.cx - t.x,
                i = e.cy - t.y,
                n = Math.hypot(r, i);
              if (n >= a) continue;
              let s = 8 * (1 - n / a);
              ((e.velocityX += (r / Math.max(n, 1)) * s),
                (e.velocityY += (i / Math.max(n, 1)) * s));
            }
            o();
          },
          x = () => {
            c.current = null;
            let r = e.getContext("2d");
            if (!r) return;
            let s = Math.max(1, t.clientWidth),
              d = Math.max(1, t.clientHeight),
              u = Math.min(window.devicePixelRatio || 1, 2);
            (r.setTransform(u, 0, 0, u, 0, 0), r.clearRect(0, 0, s, d));
            let m = h.current,
              f = !1;
            for (let e of l.current) {
              i ||
                ((e.velocityX += -(0.075 * e.offsetX)),
                (e.velocityY += -(0.075 * e.offsetY)),
                (e.velocityX *= 0.84),
                (e.velocityY *= 0.84),
                (e.offsetX += e.velocityX),
                (e.offsetY += e.velocityY),
                (f ||= Math.abs(e.offsetX) > 0.04 || Math.abs(e.offsetY) > 0.04));
              let t = Math.max(0, 1 - (m.inside ? Math.hypot(e.cx - m.x, e.cy - m.y) : n) / n),
                s = Math.round(p.r + (g.r - p.r) * t),
                o = Math.round(p.g + (g.g - p.g) * t),
                d = Math.round(p.b + (g.b - p.b) * t);
              (r.beginPath(),
                r.arc(e.cx + e.offsetX, e.cy + e.offsetY, a / 2, 0, 2 * Math.PI),
                (r.fillStyle = `rgb(${s} ${o} ${d})`),
                r.fill());
            }
            !i && f && o();
          },
          v = () => {
            (m(), o());
          };
        v();
        let w = new ResizeObserver(v);
        return (
          w.observe(t),
          window.addEventListener("pointermove", f, { passive: !0 }),
          window.addEventListener("click", y),
          () => {
            ((i = !0),
              w.disconnect(),
              window.removeEventListener("pointermove", f),
              window.removeEventListener("click", y),
              null !== c.current && window.cancelAnimationFrame(c.current),
              (c.current = null));
          }
        );
      }, [g, p, m, a, n]),
      (0, r.jsx)("div", {
        ref: s,
        className: "canvas-idle-dot-grid",
        "aria-hidden": "true",
        children: (0, r.jsx)("canvas", { ref: d, className: "canvas-idle-dot-grid__canvas" }),
      })
    );
  }
  var b = a(81750),
    k = a(6793),
    C = a(33979),
    M = a(89357),
    N = a.n(M);
  function j({ data: e, selected: t }) {
    let a = "video" === e.kind,
      i = "image" === e.kind || "video" === e.kind || "frame" === e.kind,
      n = `${N().node}${t ? ` ${N().nodeSelected}` : ""}`,
      s = "text" !== e.kind,
      o = !!e.src && ("image" === e.kind || "video" === e.kind),
      c = e.label ?? (a ? "视频画布" : "图片画布"),
      u = a ? l.AWL8 : l.ExNZ;
    return (0, r.jsxs)("div", {
      className: n,
      "data-flow-node-kind": e.kind,
      children: [
        (0, r.jsx)(b.PN, { color: "#79c51e", isVisible: t, minWidth: 72, minHeight: 48 }),
        s
          ? (0, r.jsxs)(r.Fragment, {
              children: [
                (0, r.jsx)(b.h7, {
                  className: `${N().handle} ${N().handleTarget}`,
                  type: "target",
                  position: k.yX.Left,
                }),
                (0, r.jsx)(b.h7, {
                  className: `${N().handle} ${N().handleSource}`,
                  type: "source",
                  position: k.yX.Right,
                }),
              ],
            })
          : null,
        i
          ? (0, r.jsxs)("div", {
              className: N().nodeHeader,
              children: [
                (0, r.jsx)("span", {
                  className: N().nodeHeaderIcon,
                  "aria-hidden": "true",
                  children: (0, r.jsx)(d.n, { icon: u, size: 16, strokeWidth: 1.65 }),
                }),
                (0, r.jsx)("span", { children: c }),
              ],
            })
          : null,
        (0, r.jsxs)("div", {
          className: i ? N().nodeBody : void 0,
          children: [
            "image" === e.kind && e.src
              ? (0, r.jsx)("img", {
                  className: N().media,
                  src: e.src,
                  alt: e.label ?? "画布图片",
                  draggable: !1,
                })
              : null,
            "video" === e.kind && e.src
              ? (0, r.jsx)("video", {
                  className: `${N().media} ${N().video}`,
                  src: e.src,
                  controls: !0,
                  muted: !0,
                  playsInline: !0,
                  preload: "metadata",
                })
              : null,
            i && !o
              ? (0, r.jsxs)("div", {
                  className: N().placeholder,
                  children: [
                    (0, r.jsx)(d.n, {
                      icon: u,
                      size: 22,
                      strokeWidth: 1.45,
                      "aria-hidden": "true",
                    }),
                    (0, r.jsxs)("span", {
                      children: ["在底部面板输入 Prompt 生成", a ? "视频" : "图片"],
                    }),
                  ],
                })
              : null,
            "text" === e.kind
              ? (0, r.jsx)("div", { className: N().text, children: e.label ?? "文本节点" })
              : null,
            i || e.src || "text" === e.kind
              ? null
              : (0, r.jsx)("div", {
                  className: N().placeholder,
                  children: e.label ?? `${e.kind} 节点`,
                }),
          ],
        }),
      ],
    });
  }
  let P = {
    image: (0, o.memo)(j),
    video: (0, o.memo)(j),
    text: (0, o.memo)(j),
    frame: (0, o.memo)(j),
    annotation: (0, o.memo)(j),
    "agent-prompt": (0, o.memo)(j),
    "model-annotation": (0, o.memo)(j),
    "three-d": (0, o.memo)(j),
    unknown: (0, o.memo)(j),
  };
  function $(e) {
    let t =
        "text" === e.type
          ? { width: 240, height: 72 }
          : "video" === e.type
            ? { width: 480, height: 270 }
            : "image" === e.type || "frame" === e.type
              ? { width: 480, height: 320 }
              : { width: 240, height: 160 },
      a = e.width ?? t.width,
      r = e.height ?? t.height;
    return {
      ...e,
      width: a,
      height: r,
      style: { width: a, height: r },
      ...(e.parentId ? { extent: "parent" } : {}),
    };
  }
  function T({
    initialDocument: e,
    selectedNodeIds: t = [],
    onSelectionChange: a,
    onNodeChanges: i,
    onConnect: n,
    onEdgesChange: s,
    onViewportChange: d,
  }) {
    let l = (0, o.useMemo)(() => (0, C.K)(e), [e]),
      c = (0, o.useMemo)(() => l.nodes.map($), [l.nodes]),
      u = (0, o.useMemo)(
        () =>
          JSON.stringify({
            nodes: c.map((e) => ({
              id: e.id,
              type: e.type,
              width: e.width,
              height: e.height,
              parentId: e.parentId,
              data: {
                kind: e.data.kind,
                label: e.data.label,
                src: e.data.src,
                mediaType: e.data.mediaType,
              },
            })),
            edges: l.edges,
            viewport: l.viewport,
          }),
        [l.edges, l.viewport, c],
      ),
      h = (0, o.useRef)(null),
      p = (0, o.useRef)(0),
      [g, m, f] = (0, b.ck)(c),
      [y, x, v] = (0, b.fM)(l.edges),
      [w, I] = (0, o.useState)(l.viewport);
    return (
      (0, o.useEffect)(() => {
        h.current !== u && ((h.current = u), m(c), x(l.edges), I(l.viewport));
      }, [l.edges, l.viewport, c, x, m, u]),
      (0, o.useEffect)(() => {
        let e = new Map(c.map((e) => [e.id, e]));
        m((t) => {
          let a = !1,
            r = t.map((t) => {
              let r = e.get(t.id);
              if (!r) return t;
              let i = t.position.x !== r.position.x || t.position.y !== r.position.y,
                n = t.width !== r.width || t.height !== r.height,
                s = t.style !== r.style,
                o = t.data !== r.data;
              return i || n || s || o
                ? ((a = !0),
                  {
                    ...t,
                    position: r.position,
                    width: r.width,
                    height: r.height,
                    style: r.style,
                    data: r.data,
                  })
                : t;
            });
          return a ? r : t;
        });
      }, [c, m]),
      (0, o.useEffect)(() => {
        let e = new Set(t);
        m((t) => {
          let a = !1,
            r = t.map((t) => {
              let r = e.has(t.id);
              return t.selected === r ? t : ((a = !0), { ...t, selected: r });
            });
          return a ? r : t;
        });
      }, [t, m]),
      (0, r.jsx)("div", {
        className: N().shell,
        "data-canvas-engine": "xyflow",
        children: (0, r.jsxs)(b.Gc, {
          className: N().flow,
          proOptions: { hideAttribution: !0 },
          nodes: g,
          edges: y,
          nodeTypes: P,
          onNodesChange: (e) => {
            (f(e), i?.(e));
          },
          onEdgesChange: (e) => {
            (s?.(e, y), v(e));
          },
          onConnect: (e) => {
            (x((t) => (0, b.rN)(e, t)), n?.(e));
          },
          onSelectionChange: ({ nodes: e }) =>
            Date.now() < p.current ? void 0 : a?.(e.map((e) => e.id)),
          onPaneClick: () => {
            ((p.current = Date.now() + 100),
              m((e) => {
                let t = !1,
                  a = e.map((e) => (e.selected ? ((t = !0), { ...e, selected: !1 }) : e));
                return t ? a : e;
              }),
              a?.([]));
          },
          viewport: w,
          defaultEdgeOptions: {
            type: "default",
            animated: !0,
            className: N().edge,
            style: { stroke: "#a78bfa", strokeWidth: 1.75, strokeDasharray: "7 7" },
            interactionWidth: 18,
          },
          connectionLineStyle: { stroke: "#a78bfa", strokeWidth: 1.75, strokeDasharray: "7 7" },
          onViewportChange: (e) => {
            (I(e), d?.(e));
          },
          fitView: 0 === g.length,
          minZoom: 0.1,
          maxZoom: 4,
          nodesConnectable: !0,
          nodesDraggable: !0,
          elementsSelectable: !0,
          selectionOnDrag: !0,
          selectionKeyCode: null,
          colorMode: "dark",
          children: [
            (0, r.jsx)(b.VS, { variant: b._5.Dots, gap: 24, size: 1 }),
            (0, r.jsx)(b.H2, { position: "bottom-center", orientation: "horizontal" }),
            (0, r.jsx)(b.of, {
              position: "bottom-right",
              pannable: !0,
              zoomable: !0,
              nodeColor: (e) => ("video" === e.type ? "#8fb9ff" : "#b7ea75"),
            }),
          ],
        }),
      })
    );
  }
  let A = "asui-canvas:snap-mode",
    E = (0, o.createContext)(null);
  function R({ active: e, label: t, onClick: a, icon: i, disabled: n }) {
    return (0, r.jsx)("button", {
      type: "button",
      className: `canvas-main-toolbar__button${e ? " is-active" : ""}`,
      "aria-label": t,
      "aria-pressed": void 0 === e ? void 0 : e,
      title: t,
      onClick: a,
      disabled: n,
      children: (0, r.jsx)(d.n, { icon: i, size: 16, strokeWidth: 1.7, "aria-hidden": "true" }),
    });
  }
  var B = a(18310),
    _ = a(62806),
    z = a(80642),
    H = a(60529);
  let F = (e) => Math.min(Math.max(Math.round(e), 1), 4096),
    V = (e) => ({ width: F(e.width), height: F(e.height) });
  function O(e, t) {
    let a = Number.parseInt(e.width, 10),
      r = Number.parseInt(e.height, 10);
    return V({
      width: Number.isFinite(a) ? a : t.width,
      height: Number.isFinite(r) ? r : t.height,
    });
  }
  let W = [
    { id: "custom", label: "自定义", group: "custom" },
    { id: "1:1", label: "1:1", group: "ratio", width: 1, height: 1 },
    { id: "2:3", label: "2:3", group: "ratio", width: 2, height: 3 },
    { id: "3:4", label: "3:4", group: "ratio", width: 3, height: 4 },
    { id: "9:16", label: "9:16", group: "ratio", width: 9, height: 16 },
    { id: "3:2", label: "3:2", group: "ratio", width: 3, height: 2 },
    { id: "16:9", label: "16:9", group: "ratio", width: 16, height: 9 },
    { id: "a4", label: "A4", group: "document", width: 1024, height: 1754 },
    { id: "web", label: "网页", group: "web", width: 1366, height: 768 },
  ];
  function D(e) {
    return W.find((t) => t.id === e) ?? W[0];
  }
  function K(e, t) {
    let a = D(e);
    if ("custom" === a.id || !a.width || !a.height) return V(t);
    if ("ratio" !== a.group) return V({ width: a.width, height: a.height });
    let r = Math.max(t.width, t.height) / a.width;
    return V({ width: a.width * r, height: a.height * r });
  }
  var L = a(40980);
  function U({
    x: e,
    y: t,
    size: a,
    presetId: i,
    onPresetChange: n,
    onSizeChange: s,
    showCutout: c = !1,
    isCuttingOut: u = !1,
    onCutout: h,
    showStoryboard: p = !1,
    onStoryboard: g,
  }) {
    let m = (0, B.I)(),
      f = (0, o.useRef)(null),
      [y, v] = (0, o.useState)(!1),
      [w, I] = (0, o.useState)(!1),
      [S, b] = (0, o.useState)({ width: String(a.width), height: String(a.height) }),
      k = D(i);
    (0, o.useEffect)(
      () => () => {
        f.current && clearTimeout(f.current);
      },
      [],
    );
    let C = () => {
        (f.current && (clearTimeout(f.current), (f.current = null)), v(!0));
      },
      M = () => {
        w || (f.current && clearTimeout(f.current), (f.current = setTimeout(() => v(!1), 120)));
      },
      N = () => {
        s(O(S, a));
      },
      j = (e) => {
        (b(e), e.width && e.height && s(O(e, a)));
      };
    return (0, r.jsxs)(_.P.div, {
      layout: "size",
      "data-canvas-size-bar": !0,
      className: (0, L.cn)("canvas-size-floating-bar", y && "is-expanded"),
      style: { left: e, top: t },
      transition: m ? { duration: 0 } : { type: "spring", stiffness: 460, damping: 34, mass: 0.62 },
      onMouseEnter: C,
      onMouseLeave: M,
      onFocusCapture: C,
      onBlurCapture: (e) => {
        e.currentTarget.contains(e.relatedTarget) || M();
      },
      onPointerDown: (e) => e.stopPropagation(),
      children: [
        (0, r.jsxs)("div", {
          className: "relative flex h-9 items-center",
          children: [
            (0, r.jsxs)(x.$, {
              type: "button",
              variant: "ghost",
              className: (0, L.cn)(
                "canvas-size-floating-bar__preset h-8 min-w-8 gap-1.5 rounded-[10px] px-2 text-xs",
                y && "is-active",
              ),
              "aria-expanded": w,
              "aria-label": y ? `选择画布尺寸，当前为${k.label}` : "展开画布尺寸",
              title: y ? "选择尺寸预设" : `${S.width} \xd7 ${S.height}`,
              onClick: () => {
                y ? I((e) => !e) : C();
              },
              children: [
                (0, r.jsx)(d.n, { icon: l.BakQ, size: 15, strokeWidth: 1.8 }),
                (0, r.jsx)(z.N, {
                  initial: !1,
                  mode: "popLayout",
                  children: (0, r.jsx)(
                    _.P.span,
                    {
                      initial: !m && { opacity: 0, y: -8, filter: "blur(3px)" },
                      animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                      exit: m ? void 0 : { opacity: 0, y: 8, filter: "blur(3px)" },
                      transition: { duration: 0.18 * !m },
                      className: "whitespace-nowrap",
                      children: y ? k.label : `${S.width} \xd7 ${S.height}`,
                    },
                    y ? "preset" : "size",
                  ),
                }),
                y &&
                  (0, r.jsx)(d.n, {
                    icon: l.eWiX,
                    size: 13,
                    strokeWidth: 1.8,
                    className: (0, L.cn)("transition-transform", w && "rotate-180"),
                  }),
              ],
            }),
            w &&
              (0, r.jsx)("div", {
                className:
                  "absolute left-0 top-10 z-40 w-[176px] rounded-[14px] border bg-popover p-[5px] text-popover-foreground shadow-xl",
                onMouseEnter: C,
                children: W.filter((e) => "custom" !== e.id).map((e) =>
                  (0, r.jsxs)(
                    x.$,
                    {
                      type: "button",
                      variant: "ghost",
                      className: (0, L.cn)(
                        "flex h-8 w-full items-center justify-start gap-2 rounded-[8px] px-2 text-left text-[13px] leading-5 text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                        e.id === i &&
                          "bg-primary text-primary-foreground hover:bg-primary/85 hover:text-primary-foreground",
                      ),
                      onClick: () => {
                        let t = K(e.id, a);
                        (b({ width: String(t.width), height: String(t.height) }), n(e.id), I(!1));
                      },
                      children: [
                        (0, r.jsx)(d.n, { icon: l.BakQ, size: 15, strokeWidth: 1.8 }),
                        (0, r.jsx)("span", { className: "font-normal", children: e.label }),
                        e.width && e.height && "ratio" !== e.group
                          ? (0, r.jsxs)("span", {
                              className: "text-[13px] font-normal leading-5 opacity-45",
                              children: [e.width, "*", e.height],
                            })
                          : null,
                      ],
                    },
                    e.id,
                  ),
                ),
              }),
          ],
        }),
        (0, r.jsx)(z.N, {
          initial: !1,
          children:
            y &&
            (0, r.jsxs)(_.P.div, {
              initial: !m && { opacity: 0, x: -6, scaleX: 0.96 },
              animate: { opacity: 1, x: 0, scaleX: 1 },
              exit: m ? void 0 : { opacity: 0, x: -6, scaleX: 0.96 },
              transition: { duration: 0.2 * !m, ease: "easeOut" },
              style: { transformOrigin: "left center" },
              className: "flex h-9 items-center overflow-hidden",
              children: [
                (0, r.jsxs)("form", {
                  className:
                    "canvas-size-floating-bar__dimensions flex h-9 items-center gap-1.5 border-l px-2",
                  onSubmit: (e) => {
                    (e.preventDefault(), N());
                  },
                  children: [
                    (0, r.jsxs)("label", {
                      className: "flex items-center gap-1 text-[11px] text-muted-foreground",
                      children: [
                        "W",
                        (0, r.jsx)(H.p, {
                          "aria-label": "画布宽度",
                          inputMode: "numeric",
                          pattern: "[0-9]*",
                          value: S.width,
                          onChange: (e) => j({ ...S, width: e.target.value.replace(/\D/g, "") }),
                          onBlur: N,
                          className:
                            "h-7 w-[52px] rounded-[9px] border-0 bg-background/55 px-2 text-xs font-medium shadow-none focus-visible:ring-1 focus-visible:ring-primary/65",
                        }),
                      ],
                    }),
                    (0, r.jsxs)("label", {
                      className: "flex items-center gap-1 text-[11px] text-muted-foreground",
                      children: [
                        "H",
                        (0, r.jsx)(H.p, {
                          "aria-label": "画布高度",
                          inputMode: "numeric",
                          pattern: "[0-9]*",
                          value: S.height,
                          onChange: (e) => j({ ...S, height: e.target.value.replace(/\D/g, "") }),
                          onBlur: N,
                          className:
                            "h-7 w-[52px] rounded-[9px] border-0 bg-background/55 px-2 text-xs font-medium shadow-none focus-visible:ring-1 focus-visible:ring-primary/65",
                        }),
                      ],
                    }),
                  ],
                }),
                (c || p) &&
                  (0, r.jsxs)("div", {
                    className:
                      "canvas-size-floating-bar__action flex h-9 items-center border-l pl-1",
                    children: [
                      c &&
                        (0, r.jsxs)(x.$, {
                          type: "button",
                          variant: "ghost",
                          className:
                            "h-8 gap-1.5 rounded-[10px] px-2.5 text-xs text-[#b8b8c0] hover:bg-white/[0.07] hover:text-[#f2f2f4] disabled:text-[#73737c] disabled:opacity-100",
                          disabled: u || !h,
                          "aria-label": u ? "正在抠图" : h ? "抠图" : "抠图，请先生成或放入图片",
                          title: h ? "抠图" : "请先生成或放入图片",
                          onClick: h,
                          children: [
                            (0, r.jsx)(d.n, {
                              icon: u ? l.Nzk2 : l.Wjlc,
                              size: 15,
                              strokeWidth: 1.8,
                              className: (0, L.cn)(u && "animate-spin"),
                            }),
                            (0, r.jsx)("span", { children: u ? "抠图中" : "抠图" }),
                          ],
                        }),
                      p &&
                        (0, r.jsxs)(x.$, {
                          type: "button",
                          variant: "ghost",
                          className:
                            "h-8 gap-1.5 rounded-[10px] px-2.5 text-xs text-[#b8b8c0] hover:bg-white/[0.07] hover:text-[#f2f2f4] disabled:text-[#73737c] disabled:opacity-100",
                          disabled: !g,
                          "aria-label": g ? "创建分镜" : "创建分镜，请先生成或放入图片",
                          title: g ? "创建分镜" : "请先生成或放入图片",
                          onClick: g,
                          children: [
                            (0, r.jsx)(d.n, { icon: l.SuhM, size: 15, strokeWidth: 1.8 }),
                            (0, r.jsx)("span", { children: "分镜" }),
                          ],
                        }),
                    ],
                  }),
              ],
            }),
        }),
      ],
    });
  }
  var Y = a(85945),
    q = a(16387),
    J = a(78179);
  function X({
    editor: e,
    canvases: t,
    activeCanvasName: a,
    layers: i,
    selectedShapeIds: n,
    collapsed: s,
    onCollapsedChange: c,
    onRefresh: u,
    onConvertTextLayer: h,
    convertingTextLayerId: p,
    onConvertIconToSvg: g,
    onRestorePngLayer: m,
    convertingSvgLayerId: f,
    projectNavigation: y,
    projectMenu: x,
  }) {
    let v = (0, o.useRef)(null),
      w = (0, o.useRef)(null),
      [I, S] = (0, o.useState)(220),
      [b, k] = (0, o.useState)(!1);
    if (!e) return null;
    let C = (t) => {
        (e.select(t), u());
      },
      M = () => Math.max(96, Math.floor((v.current?.getBoundingClientRect().height ?? 0) - 180)),
      N = (e, t = M()) => {
        S(Math.min(Math.max(e, 96), t));
      },
      j = (e) => {
        (e.currentTarget.hasPointerCapture(e.pointerId) &&
          e.currentTarget.releasePointerCapture(e.pointerId),
          (w.current = null),
          k(!1));
      };
    return (0, r.jsxs)("aside", {
      ref: v,
      className: `canvas-layer-panel${s ? " is-collapsed" : ""}${y || x ? " has-project-navigation" : ""}`,
      "aria-label": "画布和图层",
      children: [
        y ?? (x ? (0, r.jsx)(J.v, { ...x, onCollapse: () => c(!0) }) : null),
        (0, r.jsxs)("header", {
          className: "canvas-layer-panel__header",
          children: [
            (0, r.jsx)("div", {
              className: "canvas-layer-panel__title",
              children: (0, r.jsx)("strong", { children: "画布图层" }),
            }),
            (0, r.jsxs)("div", {
              className: "canvas-layer-panel__header-actions",
              children: [
                (0, r.jsx)("span", { children: t.length }),
                (0, r.jsx)("button", {
                  type: "button",
                  className: "canvas-layer-panel__icon-button",
                  "aria-label": "收起图层侧栏",
                  title: "收起侧栏",
                  onClick: () => c(!0),
                  children: (0, r.jsx)(d.n, { icon: l.CmS9, size: 17, strokeWidth: 1.7 }),
                }),
              ],
            }),
          ],
        }),
        (0, r.jsx)("button", {
          type: "button",
          className: "canvas-layer-panel__collapsed-button",
          "aria-label": "展开图层侧栏",
          title: "展开图层侧栏",
          onClick: () => c(!1),
          children: (0, r.jsx)(d.n, { icon: l.nnY1, size: 18, strokeWidth: 1.7 }),
        }),
        (0, r.jsx)("div", {
          className: "canvas-layer-panel__canvas-list",
          style: { height: `${I}px` },
          children:
            0 === t.length
              ? (0, r.jsx)("p", { className: "canvas-layer-panel__empty", children: "暂无画板" })
              : t.map((t, a) =>
                  (0, r.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: `canvas-layer-panel__canvas${t.selected ? " is-selected" : ""}`,
                      onClick: () => {
                        var a;
                        return ((a = t.id), void (e.select(a), u()));
                      },
                      children: [
                        (0, r.jsx)(d.n, {
                          icon: t.name.includes("视频") ? l.AWL8 : l.dIWY,
                          size: 15,
                          strokeWidth: 1.7,
                        }),
                        (0, r.jsx)("span", {
                          children: (0, r.jsx)("strong", { children: t.name || `画布 ${a + 1}` }),
                        }),
                      ],
                    },
                    t.id,
                  ),
                ),
        }),
        (0, r.jsx)("div", {
          className: `canvas-layer-panel__resize-handle${b ? " is-resizing" : ""}`,
          role: "separator",
          "aria-label": "调整画布和图层区域高度",
          "aria-orientation": "horizontal",
          "aria-valuemin": 96,
          "aria-valuemax": 520,
          "aria-valuenow": I,
          tabIndex: s ? -1 : 0,
          onDoubleClick: () => N(220),
          onKeyDown: (e) => {
            if ("ArrowUp" === e.key || "ArrowDown" === e.key) {
              (e.preventDefault(), N(I + ("ArrowDown" === e.key ? 24 : -24)));
              return;
            }
            if ("Home" === e.key) {
              (e.preventDefault(), N(96));
              return;
            }
            "End" === e.key && (e.preventDefault(), N(M()));
          },
          onPointerDown: (e) => {
            ("mouse" !== e.pointerType || 0 === e.button) &&
              (e.currentTarget.setPointerCapture(e.pointerId),
              (w.current = { pointerY: e.clientY, height: I, maxHeight: M() }),
              k(!0));
          },
          onPointerMove: (e) => {
            let t = w.current;
            t &&
              e.currentTarget.hasPointerCapture(e.pointerId) &&
              N(t.height + e.clientY - t.pointerY, t.maxHeight);
          },
          onPointerUp: j,
          onPointerCancel: j,
        }),
        (0, r.jsxs)("div", {
          className: "canvas-layer-panel__section-heading",
          children: [
            (0, r.jsx)("span", { children: a }),
            (0, r.jsx)("span", { children: i.length }),
          ],
        }),
        (0, r.jsx)("div", {
          className: "canvas-layer-panel__layer-list",
          children:
            0 === i.length
              ? (0, r.jsx)("p", {
                  className: "canvas-layer-panel__empty",
                  children: "当前画布暂无可管理图层",
                })
              : i.map((t) => {
                  var a;
                  return (0, r.jsxs)(
                    "div",
                    {
                      className: `canvas-layer-panel__layer${n.includes(t.id) ? " is-selected" : ""}${"failed" === t.status ? " is-failed" : ""}`,
                      role: "button",
                      tabIndex: 0,
                      onClick: () => C(t.id),
                      onKeyDown: (e) => {
                        ("Enter" === e.key || " " === e.key) && (e.preventDefault(), C(t.id));
                      },
                      children: [
                        t.previewSrc
                          ? (0, r.jsx)("span", {
                              className: "canvas-layer-panel__preview",
                              "aria-hidden": "true",
                              children: (0, r.jsx)("span", {
                                className: "canvas-layer-panel__preview-image",
                                style: { backgroundImage: `url(${JSON.stringify(t.previewSrc)})` },
                              }),
                            })
                          : (0, r.jsx)(d.n, {
                              icon:
                                "text" === (a = t.kind) || "effect-text" === a
                                  ? l.mfkZ
                                  : "svg-icon" === a
                                    ? l.Hm4M
                                    : "background" === a
                                      ? l._mRq
                                      : "icon" === a
                                        ? l.F2E
                                        : l.ExNZ,
                              size: 14,
                              strokeWidth: 1.7,
                            }),
                        (0, r.jsx)("span", {
                          className: "canvas-layer-panel__layer-name",
                          children: t.name,
                        }),
                        t.nativeSliceStatus &&
                          (0, r.jsx)("small", {
                            className: `canvas-layer-panel__native-status is-${t.nativeSliceStatus}`,
                            children:
                              "transparent" === t.nativeSliceStatus
                                ? "透明"
                                : "original" === t.nativeSliceStatus
                                  ? "原背景"
                                  : "矩形回退",
                          }),
                        !t.nativeSliceStatus &&
                          "needs_review" === t.status &&
                          (0, r.jsx)("small", { children: "待复核" }),
                        !t.nativeSliceStatus &&
                          "failed" === t.status &&
                          (0, r.jsx)("small", { children: "失败" }),
                        "effect-text" === t.kind &&
                          n.includes(t.id) &&
                          (0, r.jsx)("button", {
                            type: "button",
                            className: "canvas-layer-panel__visibility",
                            "aria-label": `将 ${t.name} 转换为可编辑文字`,
                            title: "转换为可编辑文字",
                            disabled: p === t.id,
                            onClick: (e) => {
                              (e.stopPropagation(), h(t.id));
                            },
                            children: (0, r.jsx)(d.n, { icon: l.mfkZ, size: 14, strokeWidth: 1.7 }),
                          }),
                        "icon" === t.kind &&
                          n.includes(t.id) &&
                          (0, r.jsx)("button", {
                            type: "button",
                            className: "canvas-layer-panel__visibility",
                            "aria-label": `将 ${t.name} 转换为 SVG`,
                            title: "转换为 SVG",
                            disabled: f === t.id,
                            onClick: (e) => {
                              (e.stopPropagation(), g(t.id));
                            },
                            children: (0, r.jsx)(d.n, { icon: l.Hm4M, size: 14, strokeWidth: 1.7 }),
                          }),
                        "svg-icon" === t.kind &&
                          n.includes(t.id) &&
                          (0, r.jsx)("button", {
                            type: "button",
                            className: "canvas-layer-panel__visibility",
                            "aria-label": `恢复 ${t.name} 的 PNG 图层`,
                            title: "恢复 PNG",
                            onClick: (e) => {
                              (e.stopPropagation(), m(t.id));
                            },
                            children: (0, r.jsx)(d.n, { icon: l.ExNZ, size: 14, strokeWidth: 1.7 }),
                          }),
                        (0, r.jsx)("button", {
                          type: "button",
                          className: "canvas-layer-panel__visibility",
                          "aria-label": t.visible ? `隐藏 ${t.name}` : `显示 ${t.name}`,
                          title: t.visible ? "隐藏图层" : "显示图层",
                          onClick: (a) => {
                            let r;
                            return (
                              a.stopPropagation(),
                              void (
                                (r = e.getShape(t.id)) &&
                                (e.updateShape({
                                  id: r.id,
                                  type: r.type,
                                  opacity: +(0 === r.opacity),
                                }),
                                u())
                              )
                            );
                          },
                          children: (0, r.jsx)(d.n, {
                            icon: t.visible ? l.tCQW : l.Oi_t,
                            size: 14,
                            strokeWidth: 1.7,
                          }),
                        }),
                      ],
                    },
                    t.id,
                  );
                }),
        }),
      ],
    });
  }
  var G = a(23191);
  function Z({ className: e, ...t }) {
    return (0, r.jsx)("label", {
      "data-slot": "label",
      className: (0, L.cn)(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        e,
      ),
      ...t,
    });
  }
  var Q = a(29991),
    ee = a(30030);
  function et({ className: e, orientation: t = "horizontal", ...a }) {
    return (0, r.jsx)(ee.w, {
      "data-slot": "separator",
      orientation: t,
      className: (0, L.cn)(
        "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        e,
      ),
      ...a,
    });
  }
  var ea = a(69581),
    er = a(64388),
    ei = a(5220),
    en = a(75272),
    es = a(70193);
  let eo = {
      relay: "中转平台",
      "official-overseas": "海外平台",
      "official-domestic": "国内平台",
      custom: "自定义",
    },
    ed = ["relay", "official-overseas", "official-domestic", "custom"],
    el = (0, ei.F)(),
    ec = {
      text: {
        title: "Agent 推理",
        baseUrlKey: "textBaseUrl",
        apiKeyKey: "textApiKey",
        modelKey: "textModel",
        baseUrlPlaceholder: "https://openrouter.ai/api/v1",
        modelPlaceholder: "gpt-4.1-mini",
      },
      image: {
        title: "图片生成",
        baseUrlKey: "baseUrl",
        apiKeyKey: "apiKey",
        modelKey: "model",
        baseUrlPlaceholder: "https://openrouter.ai/api/v1",
        modelPlaceholder: "gpt-image-1",
      },
      video: {
        title: "视频生成",
        baseUrlKey: "videoBaseUrl",
        apiKeyKey: "videoApiKey",
        modelKey: "videoModel",
        baseUrlPlaceholder: "https://api.video-provider.com/v1",
        modelPlaceholder: "kling-v2.1",
      },
    };
  function eu() {
    let [e, t] = (0, o.useState)(!1),
      [a, i] = (0, o.useState)(el ? "text" : "image"),
      [n, s] = (0, o.useState)(""),
      [c, u] = (0, o.useState)("error"),
      [h, p] = (0, o.useState)(!1),
      [g, m] = (0, o.useState)(!1),
      [f, y] = (0, o.useState)(es.gP),
      [v, w] = (0, o.useState)({
        dashscopeApiKey: "",
        accessKeyId: "",
        accessKeySecret: "",
        ossBucket: "",
        alibabaRegionId: "cn-shanghai",
        ossRegion: "oss-cn-beijing",
      }),
      [I, S] = (0, o.useState)(() => (0, ea.HU)()),
      [b, k] = (0, o.useState)(() => (0, ea.HU)()),
      C = (e, t) => {
        (s(""), k((a) => ({ ...a, [e]: t })));
      },
      M = async () => {
        let e = await (0, es.sB)();
        return (
          y(e),
          w({
            dashscopeApiKey: "",
            accessKeyId: "",
            accessKeySecret: "",
            ossBucket: e.ossBucket,
            alibabaRegionId: e.alibabaRegionId,
            ossRegion: e.ossRegion,
          }),
          e
        );
      };
    (0, o.useEffect)(() => {
      let e = (e) => {
        let a = e.detail?.section;
        (k((0, ea.HU)()),
          s(""),
          a && i(a),
          t(!0),
          "layering" === a &&
            M().catch((e) => {
              (u("error"), s(e instanceof Error ? e.message : "模型切图配置读取失败"));
            }));
      };
      return (window.addEventListener(ea.su, e), () => window.removeEventListener(ea.su, e));
    }, []);
    let N = async () => {
        if ("layering" === a) {
          (m(!0), s(""));
          try {
            let e = await (0, es.vL)(v);
            (y(e),
              w((t) => ({
                ...t,
                dashscopeApiKey: "",
                accessKeyId: "",
                accessKeySecret: "",
                ossBucket: e.ossBucket,
                alibabaRegionId: e.alibabaRegionId,
                ossRegion: e.ossRegion,
              })),
              u("success"),
              s("模型切图配置已安全保存在本机，使用模型切图时会自动读取。"));
          } catch (e) {
            (u("error"), s(e instanceof Error ? e.message : "模型切图配置保存失败"));
          } finally {
            m(!1);
          }
          return;
        }
        let e = ec[a],
          r = b[e.baseUrlKey].trim();
        if (r && !/^https?:\/\//.test(r)) {
          (u("error"),
            s(
              "Base URL 要填接口地址，例如 https://openrouter.ai/api/v1，API Key 请填到下面一栏。",
            ));
          return;
        }
        if ("image" === a || "video" === a) {
          let t = "image" === a ? b.imageProvider : b.videoProvider,
            i = "image" === a ? b.apiKey : b.videoApiKey,
            n = "image" === a ? b.imageApiSecret : b.videoApiSecret,
            o = "image" === a ? b.model : b.videoModel;
          if (r && (!i.trim() || !o.trim())) {
            (u("error"), s(`请填写${e.title} API Key 和模型名。`));
            return;
          }
          if ((0, en.Lm)(t, a) && r && !n.trim()) {
            (u("error"), s(`${(0, en.ik)(t, a).label} 需要同时填写 Access Key 和 Secret Key。`));
            return;
          }
        }
        if ("video" === a) {
          if ("ark" === b.videoProvider) return void (await j(!0));
          let e = { ...b };
          return ((0, ea.XL)(e), S(e), k(e), s(""), void t(!1));
        }
        let i =
          "image" === a
            ? {
                ...b,
                model: (0, ea.gL)(
                  "custom" === b.imageProvider
                    ? (0, en.dr)("image", b.baseUrl, b.model)
                    : b.imageProvider,
                  b.model,
                ),
              }
            : b;
        ((0, ea.XL)(i), S(i), k(i), s(""), t(!1));
      },
      j = async (e = !1) => {
        let a = b.videoBaseUrl.trim(),
          r = b.videoApiKey.trim(),
          i = b.videoModel.trim();
        if (!a || !r || !i) {
          (u("error"), s("请先填写视频生成 Base URL、API Key 和模型名。"));
          return;
        }
        if (!/^https?:\/\//.test(a)) {
          (u("error"), s("视频生成 Base URL 不是有效的接口地址。"));
          return;
        }
        (p(!0), s(""));
        try {
          let n = await fetch("/api/videos/generate", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({
                action: "validate",
                provider: b.videoProvider,
                videoBaseUrl: a,
                videoApiKey: r,
                videoApiSecret: b.videoApiSecret,
                videoModel: i,
              }),
            }),
            o = await n.json().catch(() => ({}));
          if (!n.ok) throw Error(o.error || `连接测试失败（HTTP ${n.status}）`);
          let d = { ...b, videoBaseUrl: a, videoApiKey: r, videoModel: i };
          ((0, ea.XL)(d), S(d), k(d), u("success"), s("连接正常，视频配置已保存。"), e && t(!1));
        } catch (e) {
          (u("error"), s(e instanceof Error ? e.message : "视频连接测试失败"));
        } finally {
          p(!1);
        }
      },
      P = !!(
        I.baseUrl.trim() &&
        I.apiKey.trim() &&
        (!(0, en.Lm)(I.imageProvider, "image") || I.imageApiSecret.trim())
      ),
      $ = !!(
        I.videoBaseUrl.trim() &&
        I.videoApiKey.trim() &&
        (!(0, en.Lm)(I.videoProvider, "video") || I.videoApiSecret.trim())
      ),
      T = !!(I.textBaseUrl.trim() && I.textApiKey.trim()),
      A = "layering" === a ? f.configured : "text" === a ? T : "image" === a ? P : $,
      E = "layering" === a ? null : ec[a],
      R = E ? I[E.apiKeyKey] : "",
      B = "image" === a || "video" === a ? a : null,
      _ =
        "text" === a
          ? b.textProvider
          : "image" === B
            ? b.imageProvider
            : "video" === B
              ? b.videoProvider
              : null,
      z = !!B && (0, en.Lm)(_ ?? "custom", B),
      F =
        "text" === a
          ? ed
              .map((e) => ({
                category: e,
                providers: (0, er.PE)().filter((t) => t.category === e),
              }))
              .filter(({ providers: e }) => e.length > 0)
          : B
            ? ed
                .map((e) => ({
                  category: e,
                  providers: (0, en.ew)(B).filter((t) => t.category === e),
                }))
                .filter(({ providers: e }) => e.length > 0)
            : [];
    return (0, r.jsx)(r.Fragment, {
      children:
        e &&
        (0, r.jsx)("div", {
          className:
            "fixed inset-0 z-[2000] flex items-center justify-center bg-background/45 p-4 backdrop-blur-sm",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "api-config-title",
          onPointerDown: () => t(!1),
          children: (0, r.jsxs)("form", {
            className:
              "canvas-modal-surface flex h-[min(550px,calc(100vh-2rem))] w-full max-w-md flex-col overflow-hidden rounded-2xl",
            onPointerDown: (e) => e.stopPropagation(),
            onSubmit: (e) => {
              (e.preventDefault(), N());
            },
            children: [
              (0, r.jsxs)("div", {
                className: "shrink-0 px-5 pt-5",
                children: [
                  (0, r.jsxs)("div", {
                    className: "flex items-start justify-between gap-4",
                    children: [
                      (0, r.jsx)("div", {
                        children: (0, r.jsxs)("div", {
                          className: "flex items-center gap-2",
                          children: [
                            (0, r.jsx)("div", {
                              className:
                                "flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground",
                              children: (0, r.jsx)(d.n, {
                                icon: l.s8iW,
                                size: 16,
                                strokeWidth: 1.7,
                              }),
                            }),
                            (0, r.jsxs)("div", {
                              children: [
                                (0, r.jsx)("h2", {
                                  id: "api-config-title",
                                  className: "text-base font-semibold leading-none",
                                  children: "API 配置",
                                }),
                                (0, r.jsx)("p", {
                                  className: "mt-1 text-xs text-muted-foreground",
                                  children: "Agent、图片、视频和模型切图分别配置",
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      (0, r.jsx)(x.$, {
                        type: "button",
                        size: "icon-sm",
                        variant: "ghost",
                        "aria-label": "关闭 API 配置",
                        onClick: () => t(!1),
                        children: (0, r.jsx)(d.n, { icon: l.bJi8, size: 16, strokeWidth: 1.7 }),
                      }),
                    ],
                  }),
                  (0, r.jsx)(et, { className: "my-5" }),
                ],
              }),
              (0, r.jsxs)("div", {
                className: "min-h-0 flex-1 overflow-y-auto px-5 pb-4",
                children: [
                  (0, r.jsxs)("div", {
                    className: `api-config-mode-tabs mb-5 ${el ? "is-agent-enabled" : ""}`,
                    role: "tablist",
                    "aria-label": "生成类型",
                    children: [
                      (0, r.jsx)("span", {
                        className: `api-config-mode-tabs__indicator api-config-mode-tabs__indicator--${a}`,
                        "aria-hidden": "true",
                      }),
                      el
                        ? (0, r.jsx)("button", {
                            type: "button",
                            role: "tab",
                            "aria-selected": "text" === a,
                            className: `api-config-mode-tabs__tab ${"text" === a ? "api-config-mode-tabs__tab--active" : ""}`,
                            onClick: () => {
                              (i("text"), s(""));
                            },
                            children: (0, r.jsx)("span", { children: "Agent 推理" }),
                          })
                        : null,
                      (0, r.jsx)("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": "image" === a,
                        className: `api-config-mode-tabs__tab ${"image" === a ? "api-config-mode-tabs__tab--active" : ""}`,
                        onClick: () => {
                          (i("image"), s(""));
                        },
                        children: (0, r.jsx)("span", { children: "图片生成" }),
                      }),
                      (0, r.jsx)("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": "video" === a,
                        className: `api-config-mode-tabs__tab ${"video" === a ? "api-config-mode-tabs__tab--active" : ""}`,
                        onClick: () => {
                          (i("video"), s(""));
                        },
                        children: (0, r.jsx)("span", { children: "视频生成" }),
                      }),
                      (0, r.jsx)("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": "layering" === a,
                        className: `api-config-mode-tabs__tab ${"layering" === a ? "api-config-mode-tabs__tab--active" : ""}`,
                        onClick: () => {
                          (i("layering"),
                            s(""),
                            M().catch((e) => {
                              (u("error"),
                                s(e instanceof Error ? e.message : "模型切图配置读取失败"));
                            }));
                        },
                        children: (0, r.jsx)("span", { children: "模型切图" }),
                      }),
                    ],
                  }),
                  "layering" === a
                    ? (0, r.jsxs)("div", {
                        className: "space-y-4",
                        children: [
                          (0, r.jsx)("div", {
                            className: `rounded-xl border px-3 py-2 text-xs ${f.configured ? "border-primary/30 bg-primary/10 text-primary" : "border-border bg-muted/35 text-muted-foreground"}`,
                            children: f.configured
                              ? "本机已配置模型切图"
                              : "尚未配置，不影响 AI 切图和其他功能",
                          }),
                          [
                            ["dashscopeApiKey", "百炼 API Key", "请输入百炼 API Key"],
                            ["accessKeyId", "RAM AccessKey ID", "请输入 RAM AccessKey ID"],
                            [
                              "accessKeySecret",
                              "RAM AccessKey Secret",
                              "请输入 RAM AccessKey Secret",
                            ],
                          ].map(([e, t, a]) =>
                            (0, r.jsxs)(
                              "div",
                              {
                                className: "space-y-1.5",
                                children: [
                                  (0, r.jsx)(Z, { htmlFor: `layering-${e}`, children: t }),
                                  (0, r.jsx)(H.p, {
                                    id: `layering-${e}`,
                                    type: "password",
                                    autoComplete: "off",
                                    value: v[e],
                                    onChange: (t) => {
                                      (s(""), w((a) => ({ ...a, [e]: t.target.value })));
                                    },
                                    placeholder: f.fields[e] ? "已配置，留空则保持不变" : a,
                                    className: "rounded-xl",
                                  }),
                                ],
                              },
                              e,
                            ),
                          ),
                          (0, r.jsxs)("div", {
                            className: "space-y-1.5",
                            children: [
                              (0, r.jsx)(Z, {
                                htmlFor: "layering-oss-bucket",
                                children: "OSS Bucket",
                              }),
                              (0, r.jsx)(H.p, {
                                id: "layering-oss-bucket",
                                value: v.ossBucket,
                                onChange: (e) => {
                                  (s(""), w((t) => ({ ...t, ossBucket: e.target.value })));
                                },
                                placeholder: "请输入私有 OSS Bucket 名称",
                                className: "rounded-xl",
                              }),
                            ],
                          }),
                          (0, r.jsxs)("div", {
                            className: "grid grid-cols-2 gap-3",
                            children: [
                              (0, r.jsxs)("div", {
                                className: "space-y-1.5",
                                children: [
                                  (0, r.jsx)(Z, {
                                    htmlFor: "layering-region",
                                    children: "VIAPI 地域",
                                  }),
                                  (0, r.jsx)(H.p, {
                                    id: "layering-region",
                                    value: v.alibabaRegionId,
                                    onChange: (e) =>
                                      w((t) => ({ ...t, alibabaRegionId: e.target.value })),
                                    className: "rounded-xl",
                                  }),
                                ],
                              }),
                              (0, r.jsxs)("div", {
                                className: "space-y-1.5",
                                children: [
                                  (0, r.jsx)(Z, {
                                    htmlFor: "layering-oss-region",
                                    children: "OSS 地域",
                                  }),
                                  (0, r.jsx)(H.p, {
                                    id: "layering-oss-region",
                                    value: v.ossRegion,
                                    onChange: (e) =>
                                      w((t) => ({ ...t, ossRegion: e.target.value })),
                                    className: "rounded-xl",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      })
                    : E
                      ? (0, r.jsxs)("div", {
                          className: "space-y-4",
                          children: [
                            _
                              ? (0, r.jsxs)("div", {
                                  className: "space-y-1.5",
                                  children: [
                                    (0, r.jsxs)(Z, {
                                      htmlFor: "api-provider",
                                      children: [E.title, "平台"],
                                    }),
                                    (0, r.jsxs)(Q.l6, {
                                      value: _ ?? "custom",
                                      onValueChange: (e) => {
                                        e &&
                                          ((e) => {
                                            if ("text" === a) {
                                              let t = (0, er.oF)(e);
                                              (s(""),
                                                k((a) => ({
                                                  ...a,
                                                  textProvider: e,
                                                  textBaseUrl: t.baseUrl,
                                                  textModel: t.model,
                                                  textApiKey: "",
                                                })));
                                              return;
                                            }
                                            if (!B) return;
                                            let t = (0, en.ih)(e, B);
                                            (s(""),
                                              k((a) =>
                                                "image" === B
                                                  ? {
                                                      ...a,
                                                      imageProvider: e,
                                                      baseUrl: t.baseUrl,
                                                      model: t.model,
                                                      apiKey: "",
                                                      imageApiSecret: "",
                                                    }
                                                  : {
                                                      ...a,
                                                      videoProvider: e,
                                                      videoBaseUrl: t.baseUrl,
                                                      videoModel: t.model,
                                                      videoApiKey: "",
                                                      videoApiSecret: "",
                                                    },
                                              ));
                                          })(String(e));
                                      },
                                      children: [
                                        (0, r.jsx)(Q.bq, {
                                          id: "api-provider",
                                          "aria-label": `${E.title}平台`,
                                          children: (0, r.jsx)(Q.yv, {
                                            children: (e) =>
                                              "text" === a
                                                ? (0, er.YE)(String(e)).label
                                                : B
                                                  ? (0, en.ik)(String(e), B).label
                                                  : "选择平台",
                                          }),
                                        }),
                                        (0, r.jsx)(Q.gC, {
                                          children: F.map(({ category: e, providers: t }) =>
                                            (0, r.jsxs)(
                                              Q.s3,
                                              {
                                                children: [
                                                  (0, r.jsx)(Q.M, { children: eo[e] }),
                                                  t.map((e) =>
                                                    (0, r.jsx)(
                                                      Q.eb,
                                                      { value: e.id, children: e.label },
                                                      e.id,
                                                    ),
                                                  ),
                                                ],
                                              },
                                              e,
                                            ),
                                          ),
                                        }),
                                      ],
                                    }),
                                  ],
                                })
                              : null,
                            (0, r.jsxs)("div", {
                              className: "space-y-1.5",
                              children: [
                                (0, r.jsxs)(Z, {
                                  htmlFor: "api-base-url",
                                  children: [E.title, " Base URL"],
                                }),
                                (0, r.jsx)(H.p, {
                                  id: "api-base-url",
                                  value: b[E.baseUrlKey],
                                  onChange: (e) => C(E.baseUrlKey, e.target.value),
                                  placeholder: E.baseUrlPlaceholder,
                                  className: "rounded-xl",
                                }),
                                (0, r.jsx)("p", {
                                  className: "text-[11px] text-muted-foreground",
                                  children:
                                    "text" === a || B
                                      ? "官方平台已预填；中转站请填写控制台提供的 API 地址。"
                                      : "这里填接口地址，不填 sk- 开头的 Key。",
                                }),
                              ],
                            }),
                            (0, r.jsxs)("div", {
                              className: "space-y-1.5",
                              children: [
                                (0, r.jsx)(Z, {
                                  htmlFor: "api-key",
                                  children: z ? `${E.title} Access Key` : `${E.title} API Key`,
                                }),
                                (0, r.jsx)(H.p, {
                                  id: "api-key",
                                  type: "password",
                                  value: b[E.apiKeyKey],
                                  onChange: (e) => C(E.apiKeyKey, e.target.value),
                                  placeholder: z ? "Access Key" : "API Key",
                                  className: "rounded-xl",
                                }),
                                (0, r.jsxs)("p", {
                                  className: "text-[11px] text-muted-foreground",
                                  children: [
                                    "当前 Key：",
                                    (0, ea.oO)(R),
                                    "。仅保存在当前浏览器标签会话中。",
                                  ],
                                }),
                              ],
                            }),
                            z && B
                              ? (0, r.jsxs)("div", {
                                  className: "space-y-1.5",
                                  children: [
                                    (0, r.jsxs)(Z, {
                                      htmlFor: "api-secret",
                                      children: [E.title, " Secret Key"],
                                    }),
                                    (0, r.jsx)(H.p, {
                                      id: "api-secret",
                                      type: "password",
                                      autoComplete: "off",
                                      value: "image" === B ? b.imageApiSecret : b.videoApiSecret,
                                      onChange: (e) =>
                                        C(
                                          "image" === B ? "imageApiSecret" : "videoApiSecret",
                                          e.target.value,
                                        ),
                                      placeholder: "Secret Key",
                                      className: "rounded-xl",
                                    }),
                                  ],
                                })
                              : null,
                            (0, r.jsxs)("div", {
                              className: "space-y-1.5",
                              children: [
                                (0, r.jsxs)(Z, {
                                  htmlFor: "api-model",
                                  children: [E.title, "模型名"],
                                }),
                                (0, r.jsx)(H.p, {
                                  id: "api-model",
                                  value: b[E.modelKey],
                                  onChange: (e) => C(E.modelKey, e.target.value),
                                  onFocus: (e) => e.currentTarget.select(),
                                  placeholder: E.modelPlaceholder,
                                  className: "rounded-xl",
                                }),
                              ],
                            }),
                          ],
                        })
                      : null,
                  (0, r.jsxs)("div", {
                    className:
                      "mt-5 rounded-2xl border border-dashed bg-muted/40 p-3 text-[11px] leading-relaxed text-muted-foreground",
                    children: [
                      "layering" === a
                        ? "说明：只有选择模型切图时才会读取这组阿里云配置。配置只保存在当前电脑，不会上传到 GitHub，也不会进入浏览器存储；AI 切图不会读取或检查这里。"
                        : "text" === a
                          ? "说明：这里配置的是 Agent 推理模型，负责理解需求、识别并调用正确的 Skill、真正优化提示词、处理参考图信息并决定下一步；图片和视频由对应生成模型负责。它可以是支持推理和结构化输出的文字模型，不需要再单独配置一个推理入口。未配置或失败时自动使用本地规则。"
                          : "image" === a
                            ? "说明：图片节点和批注生成会读取图片生成配置；未配置时使用本地演示生成器。"
                            : "说明：视频节点会读取视频生成配置；未配置时先停留在本地占位流程，后续接入真实图生视频接口。",
                      "layering" === a ? "" : "关闭标签页后 Key 自动失效，不会写入 localStorage。",
                    ],
                  }),
                  n
                    ? (0, r.jsx)("div", {
                        className: `mt-3 rounded-2xl border p-3 text-xs ${"success" === c ? "border-primary/30 bg-primary/10 text-primary" : "border-destructive/30 bg-destructive/10 text-destructive"}`,
                        children: n,
                      })
                    : null,
                ],
              }),
              (0, r.jsxs)("div", {
                className: "flex shrink-0 justify-end gap-2 border-t px-5 py-4",
                children: [
                  A
                    ? (0, r.jsx)(x.$, {
                        type: "button",
                        variant: "ghost",
                        className: "mr-auto rounded-xl",
                        onClick: () => {
                          if ("layering" === a) {
                            (m(!0),
                              (0, es.v6)()
                                .then((e) => {
                                  (y(e),
                                    w({
                                      dashscopeApiKey: "",
                                      accessKeyId: "",
                                      accessKeySecret: "",
                                      ossBucket: "",
                                      alibabaRegionId: "cn-shanghai",
                                      ossRegion: "oss-cn-beijing",
                                    }),
                                    u("success"),
                                    s("本机模型切图配置已清除。"));
                                })
                                .catch((e) => {
                                  (u("error"),
                                    s(e instanceof Error ? e.message : "模型切图配置清除失败"));
                                })
                                .finally(() => m(!1)));
                            return;
                          }
                          let e = ec[a].apiKeyKey,
                            t = {
                              ...I,
                              [e]: "",
                              ...("image" === a ? { imageApiSecret: "" } : {}),
                              ...("video" === a ? { videoApiSecret: "" } : {}),
                            };
                          ((0, ea.XL)(t), S(t), k(t), s(""));
                        },
                        children: "layering" === a ? "清除模型切图配置" : "清除 API Key",
                      })
                    : null,
                  (0, r.jsx)(x.$, {
                    type: "button",
                    variant: "outline",
                    className: "rounded-xl",
                    onClick: () => t(!1),
                    children: "取消",
                  }),
                  "video" === a && "ark" === b.videoProvider
                    ? (0, r.jsx)(x.$, {
                        type: "button",
                        variant: "outline",
                        className: "rounded-xl",
                        disabled: h,
                        onClick: () => void j(!1),
                        children: h ? "测试中…" : "测试并保存",
                      })
                    : null,
                  (0, r.jsx)(x.$, {
                    type: "submit",
                    className: "rounded-xl",
                    disabled: g,
                    children: g ? "保存中…" : "保存配置",
                  }),
                ],
              }),
            ],
          }),
        }),
    });
  }
  var eh = a(90710),
    ep = a(9005),
    eg = a(64577),
    em = a(99314);
  function ef({
    selectedShapeIds: e,
    annotationIds: t,
    prompt: a,
    width: i,
    height: n,
    resolveCanvasContext: s,
    onInsertResult: d,
    onTaskQueued: l,
    onClose: c,
  }) {
    let [u, h] = (0, o.useState)("idle"),
      [p, g] = (0, o.useState)(""),
      [f, y] = (0, o.useState)(""),
      [v, w] = (0, o.useState)(""),
      [I, S] = (0, o.useState)(""),
      [b, k] = (0, o.useState)(null),
      [C, M] = (0, o.useState)(!1),
      N = (0, o.useRef)(""),
      j = b?.annotationIds ?? t,
      P = b?.width ?? i,
      $ = b?.height ?? n,
      T = b?.prompt ?? a,
      A =
        j.length > 1
          ? "根据当前画布选区和多个标注，统一生成一版修改结果。"
          : 1 === j.length
            ? "根据当前画布选区和标注，生成一版修改结果。"
            : "根据当前画布选区、尺寸和提示词生成图片。",
      E = [
        I ? `请读取本地画布任务 ${I}，只处理生图/改图，不执行代码修改。` : "来自 ASUI 画布的任务：",
        A,
        "",
        `当前上下文：${e.length} 个选中节点，${j.length} 个标注，尺寸 ${P} \xd7 ${$}${T.trim() ? "，包含当前提示词" : ""}。`,
        T.trim() ? `提示词：${T.trim()}` : "",
        e.length ? `选中节点：${e.join(", ")}` : "",
        j.length ? `标注节点：${j.join(", ")}` : "",
        "",
        "请只作为生图/改图任务处理：围绕当前画布选区和标注生成结果，不执行代码修改。",
      ]
        .filter(Boolean)
        .join("\n"),
      R = async () => {
        try {
          (await navigator.clipboard.writeText(E),
            h("success"),
            g("已复制到剪贴板，作为 Codex Bridge 失败时的备用方案。"));
        } catch {
          (h("error"), g("浏览器没有剪贴板权限，请手动复制下面的任务文案。"));
        }
      },
      B = (0, o.useCallback)(
        async () =>
          await Promise.race([s(), new Promise((e) => window.setTimeout(() => e({}), 3e3))]),
        [s],
      ),
      _ = (0, o.useCallback)(
        async (e) => {
          for (let t = 0; t < 120; t += 1) {
            await new Promise((e) => setTimeout(e, 1200));
            let t = await fetch(`/api/codex-tasks?taskId=${encodeURIComponent(e)}`);
            if (!t.ok) continue;
            let a = await t.json();
            if (a.task?.status === "received") {
              (h("waiting"),
                y(""),
                g(
                  `本地 Codex 接收器已读取任务：${a.file?.relativePath ?? e}${a.task.receiver ? `，接收器 ${a.task.receiver}` : ""}。任务不会出现在 Codex 输入框里，结果完成后会自动写回画布。`,
                ));
              continue;
            }
            if (a.task?.status === "processing") {
              (h("waiting"), y(""), g("本地 Codex 接收器正在生成图片，完成后会自动插回画布。"));
              continue;
            }
            if (a.task?.status === "done") {
              if (a.task.result?.version)
                try {
                  (await d(a.task.result.version),
                    y(""),
                    h("success"),
                    g(a.task.result.message ?? "Codex 图片任务已完成，结果已插回无限画布。"));
                } catch (e) {
                  (y(""),
                    h("error"),
                    g(
                      e instanceof Error
                        ? `Codex 已生成结果，但插入画布失败：${e.message}`
                        : "Codex 已生成结果，但插入画布失败。",
                    ));
                }
              else (y(""), h("error"), g("Codex 图片任务已完成，但没有返回可插入的图片结果。"));
              return;
            }
            if (a.task?.status === "failed") {
              (y(""), h("error"), g(a.task.error ?? "Codex 图片任务处理失败。"));
              return;
            }
          }
          (h("waiting"),
            g(
              "任务仍在本地队列中；请确认 codex:image-runner 正在运行，页面保持打开即可继续等待结果。",
            ));
        },
        [d],
      );
    ((0, o.useEffect)(() => {
      let e = !0;
      return (
        Promise.resolve()
          .then(() => (e ? (M(!0), B()) : null))
          .then((t) => {
            e && t && k(t);
          })
          .catch(() => {
            e && k(null);
          })
          .finally(() => {
            e && M(!1);
          }),
        () => {
          e = !1;
        }
      );
    }, [B]),
      (0, o.useEffect)(() => {
        !l &&
          I &&
          "waiting" === u &&
          N.current !== I &&
          ((N.current = I),
          _(I).finally(() => {
            N.current === I && (N.current = "");
          }));
      }, [l, u, I, _]));
    let z = async () => {
      (h("sending"), g(""), y(""), w(""), S(""));
      try {
        let r = b ?? (await B()),
          s = await fetch("/api/codex-bridge", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              type: "image-generation",
              instruction: A,
              canvasContext: {
                selectedShapeIds: e,
                annotationIds: t,
                prompt: a || void 0,
                width: i,
                height: n,
                ...r,
              },
            }),
          }),
          o = await s.json().catch(() => ({}));
        if (!s.ok) {
          let e = o.file?.relativePath ? `；任务已备份到 ${o.file.relativePath}` : "";
          throw Error(`${o.error ?? "Codex Bridge 发送失败"}${e}`);
        }
        (w(o.codex?.threadId ?? ""),
          S(o.task?.id ?? ""),
          o.task?.id && l?.(o.task.id, r),
          o.codex?.threadId
            ? (h("success"),
              g(
                `已创建 Codex 会话 ${o.codex.threadId}，并提交画布任务 ${o.task?.id ?? ""}${o.file?.relativePath ? `；任务备份在 ${o.file.relativePath}` : ""}。`,
              ))
            : o.codex?.mode === "queue"
              ? (h("waiting"),
                g(
                  "任务已进入本地 Codex 队列；不会出现在 Codex 输入框里，接收器会在后台读取并写回结果。",
                ),
                y(
                  [
                    o.codex.bridgeError,
                    o.task?.id ? `taskId: ${o.task.id}` : o.file?.relativePath,
                    "当前桌面桥接未提供把网页任务直接塞进 Codex 当前输入框的通道；这里走本地队列和接收器闭环。",
                  ]
                    .filter(Boolean)
                    .join("\n"),
                ))
              : (h("waiting"),
                g(
                  o.file?.relativePath
                    ? `任务已写入本地队列 ${o.file.relativePath}，等待本地 Codex 接收器处理。`
                    : "画布任务已创建，等待本地 Codex 接收器处理。",
                )),
          o.task?.id && !o.codex?.threadId && h("waiting"));
      } catch (e) {
        (h("error"), g(e instanceof Error ? e.message : "Codex Bridge 发送失败"), y(""));
      }
    };
    return (0, r.jsx)("div", {
      className:
        "fixed inset-0 z-[2000] flex items-start justify-center bg-background/45 px-4 py-10 backdrop-blur-sm",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "codex-task-title",
      onPointerDown: c,
      children: (0, r.jsxs)("form", {
        className:
          "canvas-modal-surface flex max-h-[min(720px,calc(100vh-5rem))] w-full max-w-lg flex-col overflow-hidden rounded-2xl",
        onPointerDown: (e) => e.stopPropagation(),
        onSubmit: (e) => {
          (e.preventDefault(), z());
        },
        children: [
          (0, r.jsxs)("div", {
            className: "flex shrink-0 items-start justify-between gap-4 p-5 pb-0",
            children: [
              (0, r.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [
                  (0, r.jsx)("div", {
                    className:
                      "flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground",
                    children: (0, r.jsx)(eh.A, { className: "size-4" }),
                  }),
                  (0, r.jsxs)("div", {
                    children: [
                      (0, r.jsx)("h2", {
                        id: "codex-task-title",
                        className: "text-base font-semibold leading-none",
                        children: "交给 Codex",
                      }),
                      (0, r.jsx)("p", {
                        className: "mt-1 text-xs text-muted-foreground",
                        children: "写入本地任务队列，由 Codex 接收器生成并回写",
                      }),
                    ],
                  }),
                ],
              }),
              (0, r.jsx)(x.$, {
                type: "button",
                size: "icon-sm",
                variant: "ghost",
                "aria-label": "关闭 Codex 任务",
                onClick: c,
                children: (0, r.jsx)(ep.A, { className: "size-4" }),
              }),
            ],
          }),
          (0, r.jsx)(et, { className: "mx-5 my-5 shrink-0" }),
          (0, r.jsxs)("div", {
            className: "min-h-0 flex-1 overflow-y-auto px-5 pb-4",
            children: [
              (0, r.jsxs)("div", {
                className: "rounded-2xl border bg-muted/35 p-3",
                children: [
                  (0, r.jsxs)("div", {
                    className: "flex items-center justify-between gap-3 text-sm",
                    children: [
                      (0, r.jsx)("span", {
                        className: "text-muted-foreground",
                        children: "自动识别为",
                      }),
                      (0, r.jsx)("span", { className: "font-semibold", children: "生图/改图任务" }),
                    ],
                  }),
                  (0, r.jsx)("p", {
                    className: "mt-2 text-xs leading-relaxed text-muted-foreground",
                    children: A,
                  }),
                ],
              }),
              (0, r.jsxs)("div", {
                className: "mt-4 rounded-2xl border bg-muted/35 p-3 text-xs text-muted-foreground",
                children: [
                  "当前上下文：",
                  e.length,
                  " 个选中节点，",
                  j.length,
                  " 个标注，尺寸",
                  " ",
                  P,
                  " \xd7 ",
                  $,
                  T.trim() ? "，包含当前提示词" : "",
                  C ? "，正在识别画布标注" : "",
                ],
              }),
              (0, r.jsxs)("div", {
                className: "mt-4 rounded-2xl border border-dashed bg-background p-3",
                children: [
                  (0, r.jsxs)("div", {
                    className: "flex items-center gap-2 text-xs font-semibold",
                    children: [(0, r.jsx)(eh.A, { className: "size-3.5" }), "本地 Codex 任务"],
                  }),
                  (0, r.jsx)("p", {
                    className: "mt-2 text-xs leading-relaxed text-muted-foreground",
                    children:
                      "点击确认后，任务会进入本地队列，由 codex:image-runner 读取处理；当前不会在 Codex 输入框里显示消息。",
                  }),
                  I
                    ? (0, r.jsxs)("p", {
                        className: "mt-2 break-all text-[11px] text-muted-foreground",
                        children: ["task: ", I],
                      })
                    : null,
                  v
                    ? (0, r.jsxs)("p", {
                        className: "mt-2 break-all text-[11px] text-muted-foreground",
                        children: ["thread: ", v],
                      })
                    : null,
                ],
              }),
              (0, r.jsxs)("div", {
                className: "mt-4 rounded-2xl border bg-background",
                children: [
                  (0, r.jsxs)("div", {
                    className: "flex items-center justify-between gap-3 border-b px-3 py-2",
                    children: [
                      (0, r.jsx)("span", {
                        className: "text-xs font-semibold",
                        children: "任务内容预览",
                      }),
                      (0, r.jsxs)(x.$, {
                        type: "button",
                        size: "sm",
                        variant: "ghost",
                        className: "h-8 gap-1.5 rounded-lg",
                        onClick: R,
                        children: [
                          "success" === u && p.includes("剪贴板")
                            ? (0, r.jsx)(eg.A, { className: "size-3.5" })
                            : (0, r.jsx)(em.A, { className: "size-3.5" }),
                          "备用复制",
                        ],
                      }),
                    ],
                  }),
                  (0, r.jsx)("textarea", {
                    readOnly: !0,
                    value: E,
                    className:
                      "h-32 w-full resize-none bg-transparent p-3 text-xs leading-relaxed outline-none",
                  }),
                ],
              }),
              p
                ? (0, r.jsxs)("div", {
                    className:
                      "error" === u
                        ? "mt-3 rounded-2xl border border-destructive/20 bg-destructive/10 p-3 text-xs leading-relaxed text-destructive"
                        : "mt-3 rounded-2xl border bg-muted/35 p-3 text-xs leading-relaxed text-muted-foreground",
                    children: [
                      (0, r.jsx)("p", { children: p }),
                      f
                        ? (0, r.jsx)("pre", {
                            className:
                              "mt-2 max-h-20 overflow-y-auto whitespace-pre-wrap break-words text-[11px] opacity-80",
                            children: f,
                          })
                        : null,
                    ],
                  })
                : null,
            ],
          }),
          (0, r.jsxs)("div", {
            className: "flex shrink-0 justify-end gap-2 border-t bg-card p-5",
            children: [
              (0, r.jsx)(x.$, {
                type: "button",
                variant: "outline",
                className: "rounded-xl",
                onClick: c,
                children: "取消",
              }),
              (0, r.jsxs)(x.$, {
                type: "submit",
                className: "gap-2 rounded-xl",
                disabled: "sending" === u || "waiting" === u,
                children: [
                  "sending" === u || "waiting" === u
                    ? (0, r.jsx)(m.A, { className: "size-4 animate-spin" })
                    : (0, r.jsx)(eh.A, { className: "size-4" }),
                  "发送到 Codex",
                ],
              }),
            ],
          }),
        ],
      }),
    });
  }
  var ey = a(91873),
    ex = a(1823),
    ev = a(37617),
    ew = a(62792),
    eI = a(96670),
    eS = a(38731);
  let eb = eS
      .Yj()
      .trim()
      .min(1)
      .max(160)
      .regex(/^shape:[A-Za-z0-9_-]+$/),
    ek = eS
      .Ik({
        version: eS.eu(1),
        mode: eS.eu("multiview-proxy"),
        title: eS.Yj().trim().min(1).max(120),
        referenceShapeIds: eS
          .YO(eb)
          .min(2)
          .max(4)
          .refine((e) => new Set(e).size === e.length, "3D preview references must be unique"),
      })
      .strict();
  var eC = a(82817),
    eM = a(37710),
    eN = a(58498),
    ej = a(96395),
    eP = a(82696);
  function e$(e) {
    return Math.min(30, Math.max(4, Math.min(Math.max(0, e.w), Math.max(0, e.h)) / 12));
  }
  function eT(e) {
    return Math.max(0, e$(e) - 6);
  }
  function eA(e, t = 6) {
    let a = Math.min(t, Math.max(0, (e.w - 1) / 2)),
      r = Math.min(t, Math.max(0, (e.h - 1) / 2));
    return { x: e.x + a, y: e.y + r, w: Math.max(1, e.w - 2 * a), h: Math.max(1, e.h - 2 * r) };
  }
  function eE(e, t) {
    return {
      x: e.x + t[0] * e.w,
      y: e.y + t[1] * e.h,
      w: Math.max(1, t[2] * e.w),
      h: Math.max(1, t[3] * e.h),
    };
  }
  var eR = a(80998),
    eB = a(53053);
  let e_ = "asui-ai-image-canvas-v1";
  var ez = a(24134),
    eH = a(16381),
    eF = a(96349),
    eV = a(19608),
    eO = a(21780);
  let eW = eS
      .Ik({
        mode: eS.eu("native"),
        mattingEngine: eO.NE.optional(),
        outputBackground: eO.Ep.optional(),
        backgroundPolicy: eO.kQ.optional(),
        originalBackgroundSrc: eS.Yj().trim().min(1).nullable().optional(),
        repairedBackgroundSrc: eS.Yj().trim().min(1).nullable().optional(),
        ocr: eS.eu(!1).optional(),
        slices: eS.YO(
          eS
            .Ik({
              candidateId: eS.Yj().trim().min(1),
              status: eS.k5(["transparent", "original", "rectangle-fallback"]),
              engine: eO.NE.optional(),
              originalCropSrc: eS.Yj().trim().min(1).nullable().optional(),
              transparentSrc: eS.Yj().trim().min(1).nullable().optional(),
              warning: eS.Yj().nullable().optional(),
            })
            .passthrough(),
        ),
      })
      .passthrough(),
    eD = new Set(["avatar", "banner", "illustration", "logo"]);
  function eK(e) {
    return e.startsWith("/canvas-assets/") || /^https?:\/\//i.test(e) ? e : null;
  }
  var eL = a(36961),
    eU = a(45782),
    eY = a(33788),
    eq = a(24515),
    eJ = a(402);
  let eX = new Set(["skipped", "cancelled"]);
  async function eG(e, t) {
    let a = new Map();
    for (let r of e) {
      if ("text" !== r.type || "editable" !== r.textMode || (r.status && eX.has(r.status)))
        continue;
      let e = await t(r);
      if (0 === e.length) throw Error(`“${r.name}”未识别到可编辑文字，请重新框紧文字区域后再试`);
      a.set(r.id, e);
    }
    return a;
  }
  var eZ = a(34220);
  let eQ =
    /^imported-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?:-\d+)?(?:\.[a-z0-9]{2,5})?$/i;
  function e0(e) {
    let t = e?.trim().match(/^导入图片[：:]\s*(.+)$/);
    return t?.[1]?.trim() || void 0;
  }
  function e1(e, t) {
    for (let t of e) {
      let e = t
        ?.trim()
        .replace(/^@+/, "")
        .replace(/[\u0000-\u001f\u007f]+/g, " ")
        .replace(/[\\/]+/g, "-")
        .trim();
      if (e && !eQ.test(e)) return e;
    }
    return t;
  }
  var e2 = a(93457),
    e3 = a(92635),
    e4 = a(16536),
    e5 = a(41097);
  let e6 = "/canvas-assets/",
    e9 = /^[A-Za-z0-9_][A-Za-z0-9._-]*$/;
  function e8(e) {
    if (!e.startsWith(e6)) throw Error("画布资产路径无效");
    let t = e.slice(e6.length),
      a = "";
    try {
      a = decodeURIComponent(t);
    } catch {
      throw Error("画布资产路径无效");
    }
    if (
      !t ||
      "." === t ||
      ".." === t ||
      "." === a ||
      ".." === a ||
      t.includes("/") ||
      t.includes("\\") ||
      a.includes("/") ||
      a.includes("\\") ||
      !e9.test(t)
    )
      throw Error("画布资产路径无效");
    return t;
  }
  async function e7(
    e,
    {
      persistFetch: t = fetch,
      createId: a = () => `video-frame-${(0, n.i)()}`,
      now: r = () => new Date().toISOString(),
      ...i
    } = {},
  ) {
    if (e.startsWith("/canvas-assets/")) return (e8(e), e);
    if (
      /^https?:\/\//.test(e) ||
      (function (e) {
        try {
          return (e8(e), !0);
        } catch {
          return !1;
        }
      })(e)
    )
      return e;
    let s = await (0, e5.z)(e, { ...i, forceDataUrl: !0 });
    if (!/^data:/i.test(s)) throw Error("视频帧图片无法转换为可保存格式");
    let o = { versionId: a(), prompt: "视频帧", src: s, width: 1, height: 1, createdAt: r() },
      d = await t("/api/canvas-assets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ version: o }),
      }),
      l = await d.json().catch(() => ({}));
    if (!d.ok || !l.version?.src || !l.version.src.startsWith("/canvas-assets/"))
      throw Error(l.error ?? "视频帧图片保存失败");
    return (e8(l.version.src), l.version.src);
  }
  function te(e, t = {}) {
    return new Promise((a, r) => {
      let i = (t.createImage ?? (() => new Image()))(),
        n = !1,
        s = (e) => {
          if (!n) {
            ((n = !0), (i.onload = null), (i.onerror = null), clearTimeout(o));
            try {
              i.src = "";
            } catch {}
            "error" in e ? r(e.error) : a(e.dimensions);
          }
        };
      ((i.onload = () => {
        i.naturalWidth <= 0 || i.naturalHeight <= 0
          ? s({ error: Error("无法识别图片尺寸") })
          : s({ dimensions: { width: i.naturalWidth, height: i.naturalHeight } });
      }),
        (i.onerror = () => s({ error: Error("无法识别图片尺寸") })));
      let o = setTimeout(() => s({ error: Error("图片尺寸读取超时") }), t.timeoutMs ?? 12e3);
      try {
        i.src = e;
      } catch {
        s({ error: Error("无法识别图片尺寸") });
      }
    });
  }
  var tt = a(52747),
    ta = a(16932),
    tr = a(39766),
    ti = a(66941),
    tn = a(99341),
    ts = a(94431);
  function to(e, t) {
    return e.replace(/[^A-Za-z0-9\u4e00-\u9fff_-]+/g, "-").replace(/^-+|-+$/g, "") || t;
  }
  var td = a(26769),
    tl = a(28835),
    tc = a(14569),
    tu = a(41463);
  let th = (0, s.default)(
      () =>
        Promise.all([a.e(1831), a.e(9367), a.e(9066), a.e(8255), a.e(5072)])
          .then(a.bind(a, 95072))
          .then((e) => e.CanvasAgentShell),
      { loadableGenerated: { webpack: () => [95072] }, ssr: !1 },
    ),
    tp = (0, s.default)(
      () =>
        a
          .e(7588)
          .then(a.bind(a, 57588))
          .then((e) => e.Canvas3dPreview),
      { loadableGenerated: { webpack: () => [57588] }, ssr: !1 },
    ),
    tg = (0, s.default)(
      () =>
        Promise.all([a.e(1831), a.e(9367), a.e(3534), a.e(596)])
          .then(a.bind(a, 596))
          .then((e) => e.Canvas3dModel),
      { loadableGenerated: { webpack: () => [596] }, ssr: !1 },
    ),
    tm = (0, ei.F)(),
    tf = !["0", "false", "no", "off"].includes(
      (tu.env.NEXT_PUBLIC_ASUI_AI_SLICING_ENABLED ?? "true").trim().toLowerCase(),
    ),
    ty = ["1", "true", "yes", "on"].includes(
      (tu.env.NEXT_PUBLIC_ASUI_AI_SLICING_VERIFY_ENABLED ?? "").trim().toLowerCase(),
    ),
    tx = { width: 360, height: 480 },
    tv = new Set(["arrow", "draw", "text", "highlight", "geo"]),
    tw = "/fonts/PingFangQiaoMuTi.ttf",
    tI = "图片画布",
    tS = "视频画布",
    tb = new Set([
      "queued",
      "understanding",
      "reading-skill",
      "reading-canvas",
      "compiling-prompt",
      "planning",
      "executing",
      "writing-canvas",
    ]),
    tk = {
      fonts: {
        tldraw_draw: tw,
        tldraw_draw_bold: tw,
        tldraw_draw_italic: tw,
        tldraw_draw_italic_bold: tw,
      },
    },
    tC = (e) => e?.meta ?? {},
    tM = (e) => JSON.parse(JSON.stringify(e)),
    tN = (e) => {
      let t = tC(e);
      return "image-holder" === t.kind || "image-holder" === t.asuiNode;
    },
    tj = (e) => {
      if (!e || "frame" !== e.type) return !1;
      let t = tC(e);
      return (
        "layering-result" === t.kind ||
        "layering-result" === t.asuiNode ||
        !0 === t.layeringResult ||
        !0 === t.aiSlicingResult ||
        !!t.layeringResultManifest ||
        !!t.aiSlicingManifest
      );
    },
    tP = (e) => {
      let t = tC(e);
      return !!(t.sourceSliceHolderId || t.sliceMetadata);
    },
    t$ = (e) => {
      let t = tC(e);
      return "video-node" === t.kind || "video-node" === t.asuiNode;
    },
    tT = (e) => "agent-prompt" === tC(e).kind,
    tA = (e) => {
      let t = tC(e);
      return "3d-preview" === t.kind || "3d-preview" === t.asuiNode;
    },
    tE = (e) => {
      let t = tC(e);
      return "3d-model" === t.kind || "3d-model" === t.asuiNode;
    };
  class tR extends c.JB4 {
    hideResizeHandles(e) {
      return tN(e) || tj(e) || t$(e) || tT(e) || tA(e) || tE(e);
    }
    hideRotateHandle(e) {
      return tN(e) || tj(e) || t$(e) || tT(e) || tA(e) || tE(e);
    }
    hideSelectionBoundsFg(e) {
      return tN(e) || tj(e) || t$(e) || tT(e) || tA(e) || tE(e);
    }
    getGeometry(e) {
      if (!tN(e) && !tj(e) && !t$(e) && !tT(e) && !tA(e) && !tE(e)) return super.getGeometry(e);
      let t = super.getGeometry(e);
      return t instanceof c.IQE
        ? new c.IQE({
            children: [
              new c.krb({ width: e.props.w, height: e.props.h, isFilled: !0 }),
              ...t.children.slice(1),
            ],
          })
        : t;
    }
    component(e) {
      let t = super.component(e);
      if (tE(e)) {
        let a = (0, eC.A2)(tC(e).agent3dModel);
        return a.success
          ? (0, r.jsxs)("div", {
              className: "asui-3d-model-frame",
              children: [
                t,
                (0, r.jsx)(c.hDc, {
                  className: "asui-3d-model-container",
                  style: { width: e.props.w, height: e.props.h },
                  children: (0, r.jsx)(tg, {
                    spec: a.data,
                    onActivate: () => this.editor.select(e.id),
                  }),
                }),
              ],
            })
          : t;
      }
      if (tA(e)) {
        var a;
        let i = ((a = tC(e).agent3dPreview), ek.safeParse(a)),
          n = i.success ? i.data.referenceShapeIds : [],
          s = (0, c.hau)(
            `3D preview sources for ${e.id}`,
            () =>
              n.flatMap((e) => {
                let t = this.editor.getShape(e);
                if (!t || !tN(t)) return [];
                let a = ay(this.editor, t.id),
                  r = a ? aW(this.editor, a) : null;
                return r ? [{ shapeId: t.id, src: r }] : [];
              }),
            [n.join("|"), e.id],
          ),
          o = i.success ? i.data.title : "3D 多视角代理";
        return (0, r.jsxs)("div", {
          className: "asui-3d-preview-frame",
          children: [
            t,
            (0, r.jsx)(c.hDc, {
              className: "asui-3d-preview-container",
              style: { width: e.props.w, height: e.props.h },
              children: (0, r.jsx)(tp, {
                title: o,
                sources: s,
                onActivate: () => this.editor.select(e.id),
              }),
            }),
          ],
        });
      }
      if (tT(e)) {
        let a = String(tC(e).agentPromptContent ?? "");
        return (0, r.jsxs)("div", {
          className: "asui-agent-prompt-frame",
          children: [
            t,
            (0, r.jsx)(c.hDc, {
              className: "asui-agent-prompt-content",
              style: { width: e.props.w, height: e.props.h },
              children: (0, r.jsx)("div", {
                className: "asui-agent-prompt-document",
                children: a.split("\n").map((e, t) => {
                  let a = e.match(/^(#{1,3})\s+(.+)$/);
                  if (a) {
                    let i = 1 === a[1].length ? "h2" : 2 === a[1].length ? "h3" : "h4";
                    return (0, r.jsx)(i, { children: a[2] }, `${t}-${e}`);
                  }
                  return e.startsWith("- ")
                    ? (0, r.jsx)(
                        "p",
                        { className: "is-list-item", children: e.slice(2) },
                        `${t}-${e}`,
                      )
                    : e
                      ? (0, r.jsx)("p", { children: e }, `${t}-${e}`)
                      : (0, r.jsx)(
                          "span",
                          { className: "asui-agent-prompt-spacer", "aria-hidden": "true" },
                          `spacer-${t}`,
                        );
                }),
              }),
            }),
          ],
        });
      }
      let i = tN(e) || tj(e) || t$(e),
        n = t$(e) ? "video" : "image",
        s = e$(e.props),
        o = eT(e.props),
        u = (0, c.hau)(
          `is ${n} canvas empty`,
          () =>
            i &&
            !this.editor
              .getSortedChildIdsForParent(e.id)
              .some((e) => ["image", "video"].includes(this.editor.getShape(e)?.type ?? "")),
          [i, e.id],
        );
      return i
        ? (0, r.jsxs)("div", {
            className: `asui-node-frame asui-node-frame--${n}${tP(e) && !tj(e) ? " asui-node-frame--slice" : ""}${tj(e) ? " asui-node-frame--layering" : ""}`,
            style: { "--asui-frame-radius": `${s}px`, "--asui-media-radius": `${o}px` },
            children: [
              t,
              u &&
                (0, r.jsxs)(c.hDc, {
                  className: "canvas-idle-dot-grid-container",
                  style: { width: e.props.w, height: e.props.h },
                  children: [
                    (0, r.jsx)(S, {}),
                    (0, r.jsxs)("div", {
                      className: "canvas-idle-prompt",
                      "aria-hidden": "true",
                      children: [
                        (0, r.jsx)(d.n, {
                          icon: "video" === n ? l.AWL8 : l.ExNZ,
                          size: 20,
                          strokeWidth: 1.6,
                        }),
                        (0, r.jsxs)("span", {
                          children: ["在底部面板输入 Prompt 生成", "video" === n ? "视频" : "图片"],
                        }),
                      ],
                    }),
                  ],
                }),
            ],
          })
        : t;
    }
    getIndicatorPath(e) {
      if (tT(e)) {
        let t = new Path2D();
        return (t.roundRect(0, 0, e.props.w, e.props.h, 18), t);
      }
      if (!tN(e) && !tj(e) && !t$(e) && !tA(e) && !tE(e)) return super.getIndicatorPath(e);
      let t = new Path2D();
      return (
        t.roundRect(0, 0, e.props.w, e.props.h, tj(e) ? e$(e.props) : tP(e) ? 8 : e$(e.props)),
        t
      );
    }
  }
  let tB = {
    ImageToolbar: null,
    MenuPanel: null,
    NavigationPanel: function () {
      return (0, r.jsx)("div", {
        className: "asui-canvas-control-dock",
        children: (0, r.jsx)(c.Cxt, {}),
      });
    },
    QuickActions: function () {
      let e = (0, c.hGv)(),
        t = (0, c.hau)("canvas snap mode", () => e.user.getIsSnapMode(), [e]);
      return (0, r.jsxs)(c.ium, {
        children: [
          (0, r.jsx)(c.jbX, {}),
          (0, r.jsx)("button", {
            type: "button",
            className: `canvas-snap-toggle${t ? " is-active" : ""}`,
            "aria-label": t ? "关闭对齐吸附" : "开启对齐吸附",
            "aria-pressed": t,
            title: t ? "对齐吸附：已开启" : "对齐吸附：已关闭",
            onClick: () => {
              let a = !t;
              e.user.updateUserPreferences({ isSnapMode: a });
              try {
                window.localStorage.setItem(A, String(a));
              } catch {}
            },
            children: (0, r.jsx)(d.n, {
              icon: l.VAzT,
              size: 16,
              strokeWidth: 1.7,
              "aria-hidden": "true",
            }),
          }),
        ],
      });
    },
    SharePanel: null,
    StylePanel: null,
    Toolbar: function () {
      let e = (0, c.hGv)(),
        t = (0, o.useContext)(E),
        a = (0, o.useRef)(null),
        [i, n] = (0, o.useState)(!1),
        s = (0, c.hau)("current canvas tool", () => e.getCurrentToolId(), [e]);
      if (
        ((0, o.useEffect)(() => {
          if (!i) return;
          let e = (e) => {
              a.current?.contains(e.target) || n(!1);
            },
            t = (e) => {
              "Escape" === e.key && n(!1);
            };
          return (
            document.addEventListener("pointerdown", e),
            document.addEventListener("keydown", t),
            () => {
              (document.removeEventListener("pointerdown", e),
                document.removeEventListener("keydown", t));
            }
          );
        }, [i]),
        !t)
      )
        return null;
      let u = (a) => {
          (n(!1), t?.onToolModeChange(!["select", "hand"].includes(a)), e.setCurrentTool(a));
        },
        h = (e) => {
          (n(!1), e());
        },
        p = "agent" === t.assistantMode ? "画布 Agent" : "Codex";
      return (0, r.jsxs)("div", {
        ref: a,
        className: "canvas-main-toolbar-shell",
        onPointerDown: (e) => e.stopPropagation(),
        onClick: (e) => e.stopPropagation(),
        children: [
          (0, r.jsxs)("div", {
            className: "canvas-main-toolbar",
            role: "toolbar",
            "aria-label": "画布工具",
            children: [
              (0, r.jsx)(R, {
                icon: l.u_B_,
                label: "选择",
                active: "select" === s,
                onClick: () => u("select"),
              }),
              (0, r.jsx)(R, {
                icon: l.jNfF,
                label: "移动画布",
                active: "hand" === s,
                onClick: () => u("hand"),
              }),
              (0, r.jsx)("span", {
                className: "canvas-main-toolbar__separator",
                "aria-hidden": "true",
              }),
              (0, r.jsx)(R, {
                icon: l.v_Qk,
                label: "新建图片节点",
                onClick: () => h(t.onCreateImageNode),
              }),
              (0, r.jsx)(R, {
                icon: l.AWL8,
                label: "新建视频节点",
                onClick: () => h(t.onCreateVideoNode),
              }),
              (0, r.jsx)("span", {
                className: "canvas-main-toolbar__separator",
                "aria-hidden": "true",
              }),
              (0, r.jsx)(R, {
                icon: l.mfkZ,
                label: "文字",
                active: "text" === s,
                onClick: () => u("text"),
              }),
              (0, r.jsx)(R, {
                icon: l.yvQR,
                label: "画笔",
                active: "draw" === s,
                onClick: () => u("draw"),
              }),
              (0, r.jsx)(R, {
                icon: l.orG$,
                label: "颜色与粗细",
                active: i,
                onClick: () => n((e) => !e),
              }),
              "codex" === t.assistantMode &&
                (0, r.jsxs)(r.Fragment, {
                  children: [
                    (0, r.jsx)("span", {
                      className: "canvas-main-toolbar__separator",
                      "aria-hidden": "true",
                    }),
                    (0, r.jsx)(R, {
                      icon: l.AU2G,
                      label: "API 设置",
                      onClick: () => h(t.onOpenApiConfig),
                    }),
                    (0, r.jsx)("button", {
                      type: "button",
                      className: `canvas-main-toolbar__button${t.assistantOpen ? " is-active" : ""}`,
                      "aria-label": t.assistantOpen ? `收起${p}` : `打开${p}`,
                      "aria-pressed": t.assistantOpen,
                      title: t.assistantOpen ? `收起${p}` : `打开${p}`,
                      onClick: () => h(t.onToggleAssistant),
                      children: (0, r.jsx)(d.n, {
                        icon: t.assistantBusy ? l.Nzk2 : l.bCvB,
                        size: 16,
                        strokeWidth: 1.7,
                        className: t.assistantBusy ? "animate-spin" : void 0,
                        "aria-hidden": "true",
                      }),
                    }),
                  ],
                }),
            ],
          }),
          i &&
            (0, r.jsx)("div", {
              className: "canvas-main-toolbar__style-panel is-open",
              onPointerUp: (e) => {
                let t = e.target;
                t instanceof Element && t.closest('[data-testid^="style.color."]') && n(!1);
              },
              children: (0, r.jsx)(c.Hif, {}),
            }),
        ],
      });
    },
  };
  class t_ extends c.Uyx {
    render(e, t) {
      let a = this.editor.getZoomLevel();
      (e.save(),
        e.setLineDash([6 / a, 5 / a]),
        (e.lineCap = "round"),
        super.render(e, t),
        e.restore());
    }
  }
  class tz extends c.YRT {
    constructor(...e) {
      (super(...e), (this.options = { zIndex: 100, lineWidth: 4 }));
    }
  }
  let tH = [tz, t_];
  class tF extends c.TsF {
    getGeometry(e) {
      return !(function ({ nativeSlicing: e }) {
        return !0 === e;
      })({ nativeSlicing: tC(e).nativeSlicing })
        ? super.getGeometry(e)
        : new c.krb({ width: e.props.w, height: e.props.h, isFilled: !0 });
    }
    getIndicatorPath(e) {
      let t = tC(e),
        a = this.editor.getShape(e.parentId),
        r = tj(a) ? "layering-result" : tN(a) ? "image-holder" : null;
      if (
        !(function ({ imageKind: e, parentKind: t }) {
          return "generated-image" === e || "image-holder" === t;
        })({
          imageKind:
            "string" == typeof t.kind ? t.kind : "string" == typeof t.asuiNode ? t.asuiNode : null,
          parentKind: r,
        })
      )
        return super.getIndicatorPath(e);
    }
    component(e) {
      let t = super.component(e),
        a = tC(e),
        i = this.editor.getShape(e.parentId),
        n = tj(i) ? "layering-result" : tN(i) ? "image-holder" : null;
      return !(function ({ imageKind: e, parentKind: t }) {
        return "layering-background" === e && "layering-result" === t;
      })({
        imageKind:
          "string" == typeof a.kind ? a.kind : "string" == typeof a.asuiNode ? a.asuiNode : null,
        parentKind: n,
      }) &&
        "generated-image" !== a.kind &&
        "generated-image" !== a.asuiNode
        ? t
        : (0, r.jsx)("div", {
            className: "asui-generated-media",
            style: {
              width: e.props.w,
              height: e.props.h,
              "--asui-media-radius": `${eT(e.props)}px`,
            },
            children: t,
          });
    }
  }
  class tV extends c.Xj2 {
    getIndicatorPath(e) {
      let t = tC(e);
      return "generated-video" === t.kind || "generated-video" === t.asuiNode
        ? new Path2D()
        : super.getIndicatorPath(e);
    }
    component(e) {
      let t = super.component(e),
        a = tC(e);
      return "generated-video" !== a.kind && "generated-video" !== a.asuiNode
        ? t
        : (0, r.jsx)("div", {
            className: "asui-generated-media",
            style: {
              width: e.props.w,
              height: e.props.h,
              "--asui-media-radius": `${eT(e.props)}px`,
            },
            children: t,
          });
    }
  }
  class tO extends c.zwG {
    constructor(...e) {
      (super(...e),
        (this.options = {
          extraArrowHorizontalPadding: 10,
          showTextOutline: !1,
          getDefaultDisplayValues: (e, t, a, r) => {
            let i = tC(t),
              n = a.colors[r],
              s = { s: 1.125, m: 1.5, l: 2.25, xl: 2.75 }[t.props.size],
              o = a.fonts[t.props.font]?.fontFamily ?? "sans-serif",
              d =
                "number" == typeof i.renderFontSizePx && Number.isFinite(i.renderFontSizePx)
                  ? i.renderFontSizePx
                  : a.fontSize * s,
              l =
                "number" == typeof i.renderLineHeightPx && Number.isFinite(i.renderLineHeightPx)
                  ? i.renderLineHeightPx
                  : d * a.lineHeight,
              c =
                "string" == typeof i.extractedColor && /^#[0-9a-f]{6}$/i.test(i.extractedColor)
                  ? i.extractedColor
                  : void 0,
              u =
                "string" == typeof i.extractedFontFamily && i.extractedFontFamily.trim()
                  ? `${i.extractedFontFamily}, ${o}`
                  : o;
            return {
              color: c ?? n.solid,
              fontFamily: u,
              fontSize: d,
              lineHeight: l / Math.max(1, d),
              fontWeight:
                "number" == typeof i.extractedFontWeight && Number.isFinite(i.extractedFontWeight)
                  ? String(i.extractedFontWeight)
                  : "normal",
              fontStyle: "normal",
              fontVariant: "normal",
            };
          },
          getCustomDisplayValues: () => ({}),
        }));
    }
  }
  let tW = [tR, tF, tO, tV],
    tD = (e) => `external:${e}`,
    tK = (e) => (e && !e?.startsWith("external:") ? e : void 0),
    tL = (e) => {
      let t = tC(e);
      return "string" == typeof t.versionId ? t.versionId : tD(e.id);
    },
    tU = (e) =>
      "string" == typeof e &&
      ["custom", "1:1", "2:3", "3:4", "9:16", "3:2", "16:9", "a4", "web"].includes(e),
    tY = (e, t) => {
      let a = e instanceof Error ? e.message.trim() : "";
      return /^(?:fetch failed|failed to fetch|networkerror)$/i.test(a)
        ? "请求连接中断，请确认 2.2 项目仍在运行并检查网络后重试"
        : a || t;
    },
    tq = {
      starting: "正在启动抠图服务",
      processing: "正在识别主体并移除背景",
      stopping: "正在关闭抠图服务",
    },
    tJ = {
      starting: "正在准备 LayerD 分层环境",
      processing: "正在分析选区并提取图层（首次使用会下载模型）",
      stopping: "正在关闭 LayerD 分层服务",
    },
    tX = (e) => ({ x: e.x, y: e.y, w: e.w, h: e.h });
  async function tG(e, t) {
    let a = await fetch("/api/slices/crop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sourceImageSrc: e, candidates: [t] }),
      }),
      r = await a.json().catch(() => ({})),
      i = r.slices?.[0];
    if (!a.ok || !i?.src) throw Error(r.error || "原始框选区域裁剪失败");
    return i;
  }
  async function tZ(e, t, a) {
    let r = await fetch("/api/slices/crop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sourceImageSrc: e, candidates: t, coordinateSpace: a }),
      }),
      i = await r.json().catch(() => ({}));
    if (!r.ok || !i.slices) throw Error(i.error || "原生切图裁切失败");
    return (0, eL.Ke)(t, i.slices);
  }
  async function tQ(e) {
    let t = await fetch("/api/images/ocr-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ src: e, includeLowConfidence: !0 }),
      }),
      a = await t.json().catch(() => ({}));
    if (!t.ok || !a.blocks) throw Error(a.error || "文字识别失败");
    return a.blocks.filter((e) => e.text.trim().length > 0);
  }
  function t0(e, t) {
    let a = e.getShapePageBounds(t);
    if (!a) return null;
    let r = e.pageToViewport({ x: a.x, y: a.y }),
      i = e.pageToViewport({ x: a.x + a.w, y: a.y + a.h });
    return { x: r.x, y: r.y, w: Math.max(1, i.x - r.x), h: Math.max(1, i.y - r.y) };
  }
  function t1(e) {
    let t =
      "u" < typeof document
        ? 1024
        : (document.querySelector(".canvas-app-shell")?.getBoundingClientRect().width ??
          window.innerWidth);
    return {
      x: Math.min(Math.max(16, e.x + e.w / 2 - 341.5), Math.max(16, t - 683 - 16)),
      y: Math.max(16, e.y + e.h + 14),
    };
  }
  function t2(e, t, a = 0.25) {
    return e && t ? Math.abs(e.x - t.x) < a && Math.abs(e.y - t.y) < a : e === t;
  }
  function t3(e, t, a = 0.25) {
    return Math.abs(e.width - t.width) < a && Math.abs(e.height - t.height) < a;
  }
  function t4(e, t, a = 0.25) {
    return e && t
      ? Math.abs(e.x - t.x) < a &&
          Math.abs(e.y - t.y) < a &&
          Math.abs(e.w - t.w) < a &&
          Math.abs(e.h - t.h) < a
      : e === t;
  }
  function t5(e, t) {
    return e.length === t.length && e.every((e, a) => e === t[a]);
  }
  function t6(e, t) {
    return (
      e.length === t.length &&
      e.every((e, a) => {
        let r = t[a];
        return !!(
          r &&
          e.id === r.id &&
          e.source.x === r.source.x &&
          e.source.y === r.source.y &&
          e.target.x === r.target.x &&
          e.target.y === r.target.y
        );
      })
    );
  }
  function t9(e) {
    return !!(e && "frame" === e.type && (tN(e) || tj(e) || t$(e) || tT(e)));
  }
  function t8(e, t) {
    if (!t) return null;
    if (t9(t)) return t.id;
    let a = t.parentId,
      r = null;
    for (; String(a).startsWith("shape:"); ) {
      let t = e.getShape(a);
      if (!t) break;
      (t9(t) && (r = t.id), (a = t.parentId));
    }
    return r;
  }
  function t7(e) {
    let t = tC(e);
    return "layering-background" === t.kind || "layering-background" === t.asuiNode
      ? "background"
      : "layering-icon" === t.kind || "layering-icon" === t.asuiNode
        ? "icon"
        : "layering-svg-icon" === t.kind || "layering-svg-icon" === t.asuiNode
          ? "svg-icon"
          : "layering-image" === t.kind || "layering-image" === t.asuiNode
            ? "image"
            : "layering-editable-text" === t.kind || "layering-editable-text" === t.asuiNode
              ? "text"
              : "layering-effect-text" === t.kind || "layering-effect-text" === t.asuiNode
                ? "effect-text"
                : "layering-failed" === t.kind || "layering-failed" === t.asuiNode
                  ? "failed"
                  : "text" === e.type
                    ? "text"
                    : "image" === e.type
                      ? "image"
                      : null;
  }
  function ae(e, t) {
    let a = e.getViewportPageBounds(),
      r = e.pageToViewport({ x: a.x, y: a.y }),
      i = e.pageToViewport({ x: a.x + a.w, y: a.y + a.h }),
      n = Math.max(1, i.x - r.x),
      s = Math.max(1, i.y - r.y);
    return { x: a.x + ((t.x - r.x) / n) * a.w, y: a.y + ((t.y - r.y) / s) * a.h };
  }
  function at(e, t) {
    if (!t) return null;
    if (t9(t)) return t.id;
    if ("image" !== t.type && "video" !== t.type) return null;
    let a = t8(e, t);
    if (!a) return null;
    let r = e.getShape(a),
      i = tj(r) ? "layering-result" : t$(r) ? "video-node" : "image-holder",
      n = tC(t),
      s = "string" == typeof n.kind ? n.kind : "string" == typeof n.asuiNode ? n.asuiNode : null;
    return !(function ({ childKind: e, childType: t, parentKind: a }) {
      return (
        ("image" === t || "video" === t) &&
        ("layering-result" === a ? "layering-background" === e : "layering-result" !== a)
      );
    })({ childType: t.type, childKind: s, parentKind: i })
      ? null
      : a;
  }
  function aa(e, t) {
    return { x: "left" === t ? e.x : e.x + e.w, y: e.y + e.h / 2 };
  }
  function ar(e) {
    return e
      .getCurrentPageShapes()
      .map((t) => {
        let a = tC(t);
        if (
          ("video-node" !== a.kind && "video-node" !== a.asuiNode) ||
          "string" != typeof a.sourceShapeId
        )
          return null;
        let r = t0(e, a.sourceShapeId),
          i = t0(e, t.id);
        if (!r || !i) return null;
        let n = r.x + r.w / 2 < i.x + i.w / 2;
        return {
          id: `${a.sourceShapeId}-${t.id}`,
          source: aa(r, n ? "right" : "left"),
          target: aa(i, n ? "left" : "right"),
        };
      })
      .filter((e) => !!e);
  }
  function ai(e) {
    return e
      .getCurrentPageShapes()
      .map((t) => {
        let a = tC(t);
        if (
          ("generated-image" !== a.kind && "generated-image" !== a.asuiNode) ||
          "string" != typeof a.sourceShapeId
        )
          return null;
        let r = t0(e, a.sourceShapeId),
          i = t0(e, t.id);
        if (!r || !i) return null;
        let n = r.x + r.w / 2 < i.x + i.w / 2;
        return {
          id: `version-${a.sourceShapeId}-${t.id}`,
          source: aa(r, n ? "right" : "left"),
          target: aa(i, n ? "left" : "right"),
        };
      })
      .filter((e) => !!e);
  }
  function an(e) {
    return new Promise((t, a) => {
      let r = new Image();
      ((r.crossOrigin = "anonymous"),
        (r.onload = () => t(r)),
        (r.onerror = () => a(Error("圈选区域图片读取失败"))),
        (r.src = e));
    });
  }
  async function as(e, t = 0x1200000) {
    if (e.size <= t)
      return new Promise((t, a) => {
        let r = new FileReader();
        ((r.onload = () => {
          "string" == typeof r.result ? t(r.result) : a(Error("图片导出失败"));
        }),
          (r.onerror = () => a(r.error ?? Error("图片导出失败"))),
          r.readAsDataURL(e));
      });
    let a = await an(URL.createObjectURL(e));
    try {
      let e = Math.min(1, 1800 / Math.max(a.naturalWidth, a.naturalHeight)),
        r = document.createElement("canvas");
      ((r.width = Math.max(1, Math.round(a.naturalWidth * e))),
        (r.height = Math.max(1, Math.round(a.naturalHeight * e))));
      let i = r.getContext("2d");
      if (!i) throw Error("参考图压缩失败");
      let n = e;
      for (; n >= 0.2 * e; ) {
        for (let e of ((r.width = Math.max(1, Math.round(a.naturalWidth * n))),
        (r.height = Math.max(1, Math.round(a.naturalHeight * n))),
        (i.fillStyle = "#ffffff"),
        i.fillRect(0, 0, r.width, r.height),
        i.drawImage(a, 0, 0, r.width, r.height),
        [0.82, 0.72, 0.62, 0.52])) {
          let a = r.toDataURL("image/jpeg", e);
          if (Math.ceil((3 * a.length) / 4) <= t) return a;
        }
        n *= 0.8;
      }
      let s = r.toDataURL("image/jpeg", 0.4);
      if (Math.ceil((3 * s.length) / 4) <= t) return s;
      throw Error("参考图片压缩后仍超过上传限制，请更换尺寸较小的图片");
    } finally {
      URL.revokeObjectURL(a.src);
    }
  }
  async function ao(e, t, a) {
    let r = await an(e),
      i = (0, eP.RY)(t, a),
      n = Math.max(0, Math.round(i.x * r.naturalWidth)),
      s = Math.max(0, Math.round(i.y * r.naturalHeight)),
      o = Math.max(1, Math.round(i.w * r.naturalWidth)),
      d = Math.max(1, Math.round(i.h * r.naturalHeight)),
      l = document.createElement("canvas");
    ((l.width = o), (l.height = d));
    let c = l.getContext("2d");
    if (!c) throw Error("圈选区域图片裁剪失败");
    return (
      c.drawImage(r, n, s, o, d, 0, 0, o, d),
      { src: l.toDataURL("image/png"), width: o, height: d }
    );
  }
  async function ad(e, t, a) {
    let r = [t, ...a],
      { blob: i } = await e.toImage(r, {
        format: "png",
        background: !0,
        padding: 0,
        pixelRatio: 1.5,
      });
    return as(i);
  }
  function al(e) {
    if (!e[0]) return null;
    let t = Math.min(...e.map((e) => e.x)),
      a = Math.min(...e.map((e) => e.y));
    return {
      x: t,
      y: a,
      w: Math.max(...e.map((e) => e.x + e.w)) - t,
      h: Math.max(...e.map((e) => e.y + e.h)) - a,
    };
  }
  function ac(e, t, a) {
    let r = al(
        a
          .map((t) => e.getShapePageBounds(t))
          .filter((e) => !!e)
          .map(tX),
      ),
      i = r ? (0, eP.IN)(r, 80) : null,
      n = new Set(a);
    if (!i) return Array.from(n);
    for (let a of e.getCurrentPageShapes()) {
      if (!tv.has(a.type)) continue;
      let r = ax(e, a.id);
      if (!r || r.imageId !== t) continue;
      let s = e.getShapePageBounds(a.id);
      s && (0, eP.HY)(i, tX(s)) && n.add(a.id);
    }
    return Array.from(n);
  }
  function au(e, t, a) {
    let r = av(e, t);
    return (
      r ||
      (a
        .filter((e) => e !== t)
        .map((t) => av(e, t))
        .filter(Boolean)[0] ??
        (av(e, t) || "根据画布标注区域优化图片"))
    );
  }
  function ah(e, t, a) {
    let r = e.getShapePageBounds(t);
    if (!r)
      return a
        .map((e, t) => ({
          label: e.label?.trim() || `标注 ${t + 1}`,
          text: e.text.trim(),
          bounds: e.bounds,
        }))
        .filter((e) => e.text);
    let i = tX(r);
    return a
      .map((a, r) => {
        var n;
        let s = ac(e, t, [a.annotationId])
            .filter((t) => t !== a.annotationId && !av(e, t))
            .map((t) => e.getShapePageBounds(t))
            .filter((e) => !!e)
            .map(tX),
          o = al(s) ?? e.getShapePageBounds(a.annotationId),
          d = o ? (0, eP.RY)(i, tX(o)) : a.bounds,
          l = o ? aw(tX(o), i) : a.label?.trim() || `标注 ${r + 1}`,
          c =
            ((n = a.text),
            /颜色|色彩|色调|红色|蓝色|绿色|黄色|黑色|白色|紫色|橙色|改红|变红|换色|上色/.test(n)
              ? "color edit"
              : /文字|标题|文案|字体|改字|替换文字|改成.*字|改为.*字/.test(n)
                ? "text replacement"
                : /改为|修改为|替换为|换成|变成/.test(n)
                  ? "object replacement"
                  : "localized edit"),
          u = s.length > 0;
        return {
          label: l,
          text: a.text.trim(),
          bounds: d,
          taskType: c,
          targetHint: u
            ? "目标区域来自用户画出的圈/框/画笔区域，旁边手写文字只是修改指令"
            : "目标区域来自该文字标注所在位置",
        };
      })
      .filter((e) => e.text);
  }
  function ap(e, t) {
    let a = e?.width ?? t.w,
      r = e?.height ?? t.h,
      i = Math.max(a, r);
    if (i >= 1024) return { width: a, height: r };
    let n = 1024 / i;
    return { width: Math.round(a * n), height: Math.round(r * n) };
  }
  function ag(e) {
    return t$(e)
      ? { shapeId: e.id, kind: "video" }
      : tN(e)
        ? { shapeId: e.id, kind: "holder" }
        : "image" === e.type
          ? { shapeId: e.id, versionId: tL(e), kind: "image" }
          : { shapeId: e.id, kind: "other" };
  }
  function am(e) {
    let t = e.getOnlySelectedShape();
    return t ? ag(t) : null;
  }
  function af(e) {
    return e.getSelectedShapeIds().flatMap((t) => {
      let a = e.getShape(t);
      return a ? [ag(a)] : [];
    });
  }
  function ay(e, t) {
    let a = tC(e.getShape(t)),
      r = "string" == typeof a.latestImageShapeId ? a.latestImageShapeId : null;
    if (r) {
      let t = e.getShape(r);
      if (t?.type === "image") return r;
    }
    let i = e
      .getCurrentPageShapes()
      .filter((e) => "image" === e.type && e.parentId === t)
      .map((e) => e.id);
    return i[i.length - 1] ?? null;
  }
  function ax(e, t) {
    let a = tC(e.getShape(t)),
      r = "string" == typeof a.sourceShapeId ? a.sourceShapeId : null;
    if (r) {
      let a = e.getShape(r),
        i = tC(a),
        n = e.getShapePageBounds(t);
      if (a?.type === "image" && n && aW(e, a.id))
        return {
          imageId: a.id,
          versionId: "string" == typeof i.versionId ? i.versionId : tD(a.id),
          annotationBounds: tX(n),
        };
    }
    let i = e.getShapePageBounds(t);
    if (!i) return null;
    let n = (0, eP.IN)(tX(i), 120),
      s = e
        .getCurrentPageShapes()
        .map((t) => {
          var a;
          let r, s, o, d;
          if ("image" !== t.type || !aW(e, t.id)) return null;
          let l = e.getShapePageBounds(t.id);
          if (!l) return null;
          let c = tX(l);
          return (0, eP.HY)(n, c)
            ? {
                shape: t,
                bounds: c,
                overlap:
                  ((r = Math.max(n.x, c.x)),
                  (s = Math.max(n.y, c.y)),
                  Math.max(0, Math.min(n.x + n.w, c.x + c.w) - r) *
                    Math.max(0, Math.min(n.y + n.h, c.y + c.h) - s)),
                distance:
                  ((a = tX(i)),
                  (o = a.x + a.w / 2),
                  (d = a.y + a.h / 2),
                  Math.hypot(o - (c.x + c.w / 2), d - (c.y + c.h / 2))),
              }
            : null;
        })
        .filter((e) => !!e)
        .sort((e, t) => {
          let a = t.overlap - e.overlap;
          return Math.abs(a) > 1 ? a : e.distance - t.distance;
        }),
      o = s[0]?.shape;
    if (!o) return null;
    let d = tC(o),
      l = "string" == typeof d.versionId ? d.versionId : tD(o.id);
    return { imageId: o.id, versionId: l, annotationBounds: tX(i) };
  }
  function av(e, t) {
    let a = e.getShape(t);
    return (a && e.getShapeUtil(a).getText(a)?.trim()) || "";
  }
  function aw(e, t) {
    let a = e.x + e.w / 2,
      r = e.y + e.h / 2,
      i = a < t.x + t.w / 3 ? "左" : a > t.x + (2 * t.w) / 3 ? "右" : "中",
      n = r < t.y + t.h / 3 ? "上" : r > t.y + (2 * t.h) / 3 ? "下" : "中";
    return "中" === i && "中" === n
      ? "中间区域"
      : "中" === i
        ? `${n}方区域`
        : "中" === n
          ? `${i}侧区域`
          : `${n}${i}区域`;
  }
  function aI(e, t) {
    let a = ax(e, t);
    if (!a) return null;
    let r = e.getShapePageBounds(a.imageId);
    return r
      ? {
          annotationId: t,
          imageId: a.imageId,
          versionId: a.versionId,
          text: av(e, t),
          label: aw(a.annotationBounds, tX(r)),
          bounds: (0, eP.RY)(tX(r), a.annotationBounds),
        }
      : null;
  }
  function aS(e, t) {
    return e
      .getCurrentPageShapes()
      .filter((e) => tv.has(e.type))
      .map((t) => aI(e, t.id))
      .filter((e) => null !== e && e.imageId === t && e.text.trim().length > 0);
  }
  let ab = (e) =>
      e.startsWith("data:image/svg+xml") || e.endsWith(".svg")
        ? "svg"
        : e.startsWith("data:image/webp") || e.endsWith(".webp")
          ? "webp"
          : e.startsWith("data:image/jpeg") || e.endsWith(".jpg") || e.endsWith(".jpeg")
            ? "jpg"
            : "png",
    ak = (e) =>
      e.startsWith("data:image/svg+xml") || e.endsWith(".svg")
        ? "image/svg+xml"
        : e.startsWith("data:image/webp") || e.endsWith(".webp")
          ? "image/webp"
          : e.startsWith("data:image/jpeg") || e.endsWith(".jpg") || e.endsWith(".jpeg")
            ? "image/jpeg"
            : "image/png";
  function aC(e, t, a, r = {}) {
    let i = r.parentId ? eA(a, r.mediaInset) : a,
      n = c.Kx3.createId(),
      s = (0, c.n6Y)(),
      o = ab(t.src),
      d = r.meta ? tM(r.meta) : {};
    return (
      e.createAssets([
        {
          id: n,
          typeName: "asset",
          type: "image",
          props: {
            w: t.pixelWidth ?? t.width,
            h: t.pixelHeight ?? t.height,
            name: t.originalFileName ?? `${t.versionId}.${o}`,
            isAnimated: !1,
            mimeType: ak(t.src),
            src: t.src,
          },
          meta: {
            asuiNode: "image-asset",
            asuiMetaVersion: 1,
            versionId: t.versionId,
            logicalWidth: t.width,
            logicalHeight: t.height,
            pixelWidth: t.pixelWidth ?? t.width,
            pixelHeight: t.pixelHeight ?? t.height,
            originalFileName: t.originalFileName ?? null,
          },
        },
      ]),
      e.createShape({
        id: s,
        type: "image",
        x: i.x,
        y: i.y,
        parentId: r.parentId,
        props: {
          w: i.w,
          h: i.h,
          playing: !1,
          url: "",
          assetId: n,
          crop: null,
          flipX: !1,
          flipY: !1,
          altText: t.prompt,
        },
        meta: {
          kind: "generated-image",
          asuiNode: "generated-image",
          asuiMetaVersion: 1,
          versionId: t.versionId,
          parentVersionId: t.parentVersionId ?? null,
          originalFileName: t.originalFileName ?? null,
          ...d,
        },
      }),
      s
    );
  }
  function aM(e, t, a, r) {
    let i = e.getShape(t);
    i &&
      e.updateShape({
        id: t,
        type: i.type,
        meta: { ...i.meta, sourceShapeId: a, sourceAnnotationIds: r ?? [] },
      });
  }
  function aN(e, t, a, r = {}) {
    let i = (0, c.n6Y)();
    e.createShape({
      id: i,
      type: "frame",
      x: a.x,
      y: a.y,
      props: { w: a.w, h: a.h, name: tI, color: "blue" },
      meta: {
        kind: "image-holder",
        asuiNode: "image-holder",
        asuiMetaVersion: 1,
        size: { width: Math.round(a.w), height: Math.round(a.h) },
        sizePreset: "custom",
        layoutMode: "manual",
        latestVersionId: t.versionId,
        originalFileName: t.originalFileName ?? null,
      },
    });
    let n = aC(e, t, { x: 0, y: 0, w: a.w, h: a.h }, { parentId: i, mediaInset: r.mediaInset }),
      s = e.getShape(i);
    return (
      s && e.updateShape({ id: i, type: s.type, meta: { ...s.meta, latestImageShapeId: n } }),
      { holderId: i, imageId: n }
    );
  }
  function aj(e, t, a = {}) {
    let r = a.id ?? (0, c.n6Y)();
    return (
      e.createShape({
        id: r,
        type: "frame",
        x: t.x,
        y: t.y,
        props: { w: t.w, h: t.h, name: a.name ?? tI, color: "blue" },
        meta: {
          kind: "image-holder",
          asuiNode: "image-holder",
          asuiMetaVersion: 1,
          size: { width: Math.round(t.w), height: Math.round(t.h) },
          sizePreset: "custom",
          layoutMode: "manual",
          ...(a.meta ?? {}),
        },
      }),
      r
    );
  }
  function aP(e, { src: t, prompt: a, bounds: r, parentId: i, taskId: n, workspaceTarget: s }) {
    let o = i ? eA(r) : r,
      d = c.Kx3.createId(),
      l = (0, c.n6Y)();
    return (
      e.createAssets([
        {
          id: d,
          typeName: "asset",
          type: "video",
          props: {
            w: Math.round(r.w),
            h: Math.round(r.h),
            name: `${n ?? l}.mp4`,
            isAnimated: !0,
            mimeType: "video/mp4",
            src: t,
          },
          meta: { asuiNode: "video-asset", asuiMetaVersion: 1, taskId: n ?? null },
        },
      ]),
      e.createShape({
        id: l,
        type: "video",
        x: o.x,
        y: o.y,
        parentId: i,
        props: {
          w: o.w,
          h: o.h,
          time: 0,
          playing: !0,
          autoplay: !0,
          url: "",
          assetId: d,
          altText: a,
        },
        meta: {
          kind: "generated-video",
          asuiNode: "generated-video",
          asuiMetaVersion: 1,
          taskId: n ?? null,
        },
      }),
      (0, eH.A1)(t, n ?? l, s).catch(() => void 0),
      l
    );
  }
  function a$(e, t, a) {
    let r = eA({ x: 0, y: 0, w: a.width, h: a.height });
    for (let a of e.getSortedChildIdsForParent(t)) {
      let t = e.getShape(a),
        i = tC(t),
        n =
          t?.type === "image" && ("generated-image" === i.kind || "generated-image" === i.asuiNode),
        s =
          t?.type === "video" && ("generated-video" === i.kind || "generated-video" === i.asuiNode);
      t &&
        (n || s) &&
        e.updateShape({ id: t.id, type: t.type, x: r.x, y: r.y, props: { w: r.w, h: r.h } });
    }
  }
  async function aT(e, t) {
    let a = await fetch("/api/canvas-assets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ version: e }),
      }),
      r = await a.json().catch(() => ({}));
    if (!a.ok || !r.version) throw Error(r.error ?? "图片资产保存失败");
    return ((0, eH.OB)(r.version, t).catch(() => void 0), r.version);
  }
  function aA(e) {
    return new Promise((t, a) => {
      let r = new FileReader();
      ((r.onerror = () => a(Error(`无法读取图片：${e.name}`))),
        (r.onload = () => {
          "string" != typeof r.result ? a(Error(`无法读取图片：${e.name}`)) : t(r.result);
        }),
        r.readAsDataURL(e));
    });
  }
  function aE(e) {
    return new Promise((t, a) => {
      let r = new Image();
      ((r.onload = () => {
        t({ width: Math.max(1, r.naturalWidth), height: Math.max(1, r.naturalHeight) });
      }),
        (r.onerror = () => a(Error("无法识别图片尺寸"))),
        (r.src = e));
    });
  }
  async function aR(e, t) {
    let a = await aA(e),
      r = await aE(a),
      i = {
        versionId: `imported-${(0, n.i)()}`,
        originalFileName: e.name || void 0,
        prompt: e.name ? `导入图片：${e.name}` : "导入图片",
        src: a,
        width: r.width,
        height: r.height,
        createdAt: new Date().toISOString(),
      };
    try {
      return await aT(i, t);
    } catch {
      return i;
    }
  }
  function aB(e) {
    return e.getCurrentPageShapes().flatMap((t) => {
      if (String(t.parentId).startsWith("shape:")) return [];
      let a = e.getShapePageBounds(t.id);
      return a ? [tX(a)] : [];
    });
  }
  async function a_(e, t, a, r) {
    let i = a ?? e.getViewportPageBounds().center,
      n = aB(e),
      s = [],
      o = [];
    for (let [a, d] of t.entries()) {
      let t = await aR(d, r),
        l = (function (e, t = 560) {
          let a = Math.max(1, e.width),
            r = Math.max(1, e.height),
            i = Math.max(1, t) / Math.max(a, r);
          return { width: Math.max(1, Math.round(a * i)), height: Math.max(1, Math.round(r * i)) };
        })({ width: t.width, height: t.height }),
        c = {
          x: i.x - l.width / 2 + 28 * a,
          y: i.y - l.height / 2 + 28 * a,
          w: l.width,
          h: l.height,
        },
        u = n.some((e) => (0, eP.HY)((0, eP.IN)(c, 20), e))
          ? (0, eP.eF)({ anchor: c, width: c.w, height: c.h, obstacles: n, margin: 40 })
          : c,
        { holderId: h } = aN(e, t, u);
      (s.push(h), o.push(t), n.push(u));
    }
    return (s.length > 0 && e.select(...s), { versions: o, holderIds: s });
  }
  async function az(e, t, a) {
    let r = t.props.assetId;
    if (!r) return;
    let i = e.getAsset(r);
    if (i?.type !== "image") return;
    let n = i.props.src;
    if (!n || /^https?:\/\//.test(n) || n.startsWith("/canvas-assets/")) return;
    let s = await e.resolveAssetUrl(r, { shouldResolveToOriginal: !0 });
    if (!s) return;
    let o = await fetch(s);
    if (!o.ok) return;
    let d = await o.blob(),
      l = await aA(
        new File([d], i.props.name || "imported-image", {
          type: d.type || i.props.mimeType || void 0,
        }),
      ),
      c = {
        versionId: tL(t),
        originalFileName: aX(tC(t), "originalFileName") ?? e0(t.props.altText) ?? i.props.name,
        prompt: t.props.altText || i.props.name || "导入图片",
        src: l,
        width: i.props.w,
        height: i.props.h,
        createdAt: new Date().toISOString(),
      },
      u = c;
    try {
      u = await aT(c, a);
    } catch {}
    e.updateAssets([
      {
        ...i,
        props: { ...i.props, src: u.src },
        meta: { ...i.meta, asuiNode: "image-asset", asuiMetaVersion: 1, versionId: u.versionId },
      },
    ]);
  }
  async function aH({
    prompt: e,
    feedback: t,
    feedbackItems: a,
    parentVersionId: r,
    bounds: n,
    requestSize: s,
    qualityPreset: o = "hd",
    sourceImageSrc: d,
    sourceImageMode: l,
    referenceImageSrcs: c,
  }) {
    let u = (0, ea.HU)();
    if (!u.baseUrl.trim() || !u.apiKey.trim()) {
      let i = a?.length ? a.map((e, t) => `${t + 1}. ${e.label}: ${e.text}`).join("\n") : t;
      return (0, eF.p)({ prompt: e, feedback: i, parentVersionId: r });
    }
    let h = await (0, i.H7)("/api/images/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...u,
          prompt: e,
          qualityPreset: o,
          feedback: t,
          feedbackItems: a,
          parentVersionId: r,
          sourceImageSrc: d,
          sourceImageMode: l,
          referenceImageSrcs: c,
          width: s?.width ?? n.w,
          height: s?.height ?? n.h,
        }),
      }),
      p = await h.json().catch(() => ({}));
    if (!h.ok || !p.version) {
      let e = p.debug
        ? [
            `模型：${p.debug.model ?? "未知"}`,
            `参考图：${p.debug.hasSourceImage ? "已发送" : "未发送"}`,
            p.debug.feedbackPreview ? `标注摘要：${p.debug.feedbackPreview}` : "",
          ]
            .filter(Boolean)
            .join("；")
        : "";
      throw Error(
        `${p.error ?? "图片生成失败"}${
          e
            ? `
诊断：${e}`
            : ""
        }`,
      );
    }
    return ((0, i.lJ)(h, p.version.src), p.version);
  }
  async function aF({
    prompt: e,
    videoPromptDocument: t,
    firstFrameSrc: a,
    lastFrameSrc: r,
    referenceAssets: n,
    durationSeconds: s,
    resolution: o,
    aspectRatio: d,
  }) {
    let l = (0, ea.HU)(),
      c = (0, i.vV)("video");
    try {
      let i = await fetch("/api/videos/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...l,
            provider: l.videoProvider,
            action: "create",
            prompt: e,
            videoPromptDocument: t,
            firstFrameSrc: a,
            lastFrameSrc: r,
            referenceAssets: n,
            durationSeconds: s,
            resolution: o,
            aspectRatio: d,
          }),
        }),
        u = await i.json().catch(() => ({}));
      if (!i.ok || !u.task?.taskId) throw Error(u.error ?? "视频任务创建失败");
      return {
        taskId: u.task.taskId,
        poll: async () => {
          try {
            let i = await aV({
              taskId: u.task.taskId,
              prompt: e,
              videoPromptDocument: t,
              durationSeconds: s,
              resolution: o,
              aspectRatio: d,
              firstFrameSrc: a,
              lastFrameSrc: r,
              referenceAssets: n,
            });
            return (i.video && c.success(), i);
          } catch (e) {
            throw (c.failed(), e);
          }
        },
      };
    } catch (e) {
      throw (c.failed(), e);
    }
  }
  async function aV({
    taskId: e,
    prompt: t,
    videoPromptDocument: a,
    durationSeconds: r,
    resolution: i,
    aspectRatio: n,
    firstFrameSrc: s,
    lastFrameSrc: o,
    referenceAssets: d,
  }) {
    let l,
      c = (0, ea.HU)();
    try {
      l = await fetch("/api/videos/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...c,
          provider: c.videoProvider,
          action: "poll",
          taskId: e,
          prompt: t,
          videoPromptDocument: a,
          durationSeconds: r,
          resolution: i,
          aspectRatio: n,
          firstFrameSrc: s,
          lastFrameSrc: o,
          referenceAssets: d,
        }),
      });
    } catch {
      return { video: null, status: "network-retry", statusText: "连接重试中" };
    }
    let u = await l.json().catch(() => ({}));
    if (!l.ok) throw Error(u.error ?? "视频任务查询失败");
    return u.video?.src
      ? { video: u.video, status: u.video.status ?? "succeeded", statusText: "视频已生成" }
      : {
          video: null,
          status: u.task?.status ?? "running",
          statusText: u.task?.statusText ?? `任务状态：${u.task?.status ?? "running"}`,
        };
  }
  async function aO({ imageSrc: e, width: t, height: a, nativeUiSurface: r = !1, engine: i }) {
    let n = await fetch("/api/cutout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageSrc: e,
          width: t,
          height: a,
          nativeUiSurface: r,
          ...(i ? { engine: i } : {}),
        }),
      }),
      s = await n.json().catch(() => ({}));
    if (!n.ok || !s.version) throw Error(s.error ?? "抠图失败");
    return s.version;
  }
  function aW(e, t) {
    let a = e.getShape(t);
    if (!a || "image" !== a.type) return null;
    let r = a.props.assetId;
    if (!r) return null;
    let i = e.getAsset(r);
    return i?.type === "image" ? i.props.src : null;
  }
  function aD(e) {
    let t = e.getOnlySelectedShape();
    if (!t) return null;
    let a = tN(t) ? t : "image" === t.type ? e.getShape(t.parentId) : null;
    if (!a || !tN(a)) return null;
    let r = (function ({ selectedShapeId: e, selectedShapeType: t, latestImageShapeId: a }) {
      return "image" === t ? e : a;
    })({ selectedShapeId: t.id, selectedShapeType: t.type, latestImageShapeId: ay(e, a.id) });
    if (!r) return null;
    let i = e.getShape(r),
      n = aW(e, r);
    if (!i || !n || !i.props.assetId) return null;
    let s = e.getAsset(i.props.assetId);
    return s && "image" === s.type
      ? {
          sourceHolderId: a.id,
          sourceImageId: r,
          sourceVersionId: tL(i),
          sourceImageSrc: n,
          sourceWidth: Math.max(1, Math.round(s.props.w)),
          sourceHeight: Math.max(1, Math.round(s.props.h)),
        }
      : null;
  }
  function aK(e) {
    let t,
      a = e.getOnlySelectedShape();
    if (!a) return null;
    let r = "image" === a.type ? a : tN(a) && (t = ay(e, a.id)) ? (e.getShape(t) ?? null) : null;
    if (!r || "image" !== r.type) return null;
    let i = aW(e, r.id);
    if (!i || !r.props.assetId) return null;
    let n = e.getAsset(r.props.assetId);
    if (!n || "image" !== n.type) return null;
    let s = e.getShapePageBounds(r.id);
    if (!s) return null;
    let o = "image" === a.type ? e.getShape(a.parentId) : null;
    return {
      sourceHolderId: "image" === a.type && o && tN(o) ? o.id : r.id,
      sourceImageId: r.id,
      sourceVersionId: tL(r),
      sourceImageSrc: i,
      sourceWidth: Math.max(1, Math.round(n.props.w)),
      sourceHeight: Math.max(1, Math.round(n.props.h)),
      sourceImageBounds: s,
    };
  }
  function aL(e) {
    return e
      .replace(/\u00a0/g, " ")
      .replace(/[ \t]+/g, " ")
      .replace(/\s+\n/g, "\n")
      .replace(/\n\s+/g, "\n")
      .trim();
  }
  function aU(e, t, a, r, i, n, s, o) {
    let d = eA({ x: 0, y: 0, w: a.w, h: a.h }),
      l = d.w / r.width,
      u = d.h / r.height,
      h = [],
      p = o.sourceBox[0] * r.width,
      g = o.sourceBox[1] * r.height;
    for (let [a, r] of s.entries()) {
      let m = (0, c.n6Y)(),
        f = aL(r.text);
      (e.createShape({
        id: m,
        type: "text",
        x: d.x + (p + r.bounds.x) * l,
        y: d.y + (g + r.bounds.y) * u,
        parentId: t,
        props: {
          richText: (0, c.TP3)(f),
          color: "black",
          size: r.bounds.h * u >= 34 ? "l" : r.bounds.h * u >= 22 ? "m" : "s",
          font: "sans",
          textAlign: "start",
          w: Math.max(16, r.bounds.w * l),
          scale: 1,
          autoSize: !1,
        },
        meta: {
          kind: "layering-editable-text",
          asuiNode: "layering-editable-text",
          asuiMetaVersion: 1,
          sourceHolderId: o.sourceHolderId,
          sourceImageId: o.sourceImageId,
          sourceBox: o.sourceBox,
          status: "needs_review",
          fontMatchStatus: "needs_review",
          sourceConfidence: Math.round(r.confidence),
          fallbackFromLocalOcr: !0,
          layerName: s.length > 1 ? `#${n}.${a + 1} ${f || i.name}` : `#${n} ${i.name} 可编辑文字`,
        },
      }),
        h.push(m));
    }
    return h;
  }
  function aY(e, t) {
    return e
      .getCurrentPageShapes()
      .filter((e) => "frame" === e.type && tN(e) && tC(e).sourceSliceHolderId === t);
  }
  function aq(e, t) {
    let a = URL.createObjectURL(e),
      r = document.createElement("a");
    ((r.href = a),
      (r.download = t),
      r.click(),
      window.setTimeout(() => URL.revokeObjectURL(a), 1e3));
  }
  function aJ(e, t) {
    let a = e.getShape(t);
    if (!a || "video" !== a.type) return null;
    let r = a.props.assetId;
    if (!r) return null;
    let i = e.getAsset(r);
    return i?.type === "video" ? i.props.src : null;
  }
  function aX(e, t) {
    let a = e[t];
    return "string" == typeof a && a.trim() ? a : void 0;
  }
  function aG(e, t) {
    let a = e[t];
    return Array.isArray(a) ? a.filter((e) => "string" == typeof e && e.trim().length > 0) : [];
  }
  function aZ(e) {
    return Array.from(new Set([...aG(e, "referenceIds"), ...aG(e, "referenceShapeIds")]));
  }
  function aQ(e) {
    return tv.has(e.type)
      ? "annotation"
      : tN(e)
        ? "holder"
        : t$(e) || "video" === e.type
          ? "video"
          : "image" === e.type
            ? "image"
            : "other";
  }
  function a0(e, t, a) {
    let r = tC(t);
    if ("image" === t.type) {
      let r = aW(e, t.id);
      if (!r) return;
      return {
        mediaType: "image",
        src: r,
        mimeType: ak(r),
        width: Math.max(1, Math.round(a.w)),
        height: Math.max(1, Math.round(a.h)),
      };
    }
    if ("video" === t.type) {
      let r = aJ(e, t.id);
      if (!r) return;
      return {
        mediaType: "video",
        src: r,
        mimeType: "video/mp4",
        width: Math.max(1, Math.round(a.w)),
        height: Math.max(1, Math.round(a.h)),
      };
    }
    if (t$(t)) {
      let t = aX(r, "latestVideoShapeId"),
        i = aX(r, "videoSrc") ?? (t ? aJ(e, t) : null);
      if (!i) return;
      return {
        mediaType: "video",
        src: i,
        mimeType: "video/mp4",
        width: Math.max(1, Math.round(a.w)),
        height: Math.max(1, Math.round(a.h)),
      };
    }
  }
  function a1(e, t) {
    let a = e.getShape(t.shapeId);
    if (a) return tv.has(a.type) ? ax(e, a.id)?.imageId : tN(a) ? (ay(e, a.id) ?? a.id) : a.id;
  }
  function a2(e, t) {
    let a = new Set(t),
      r = new Set(
        t.flatMap((t) => {
          let a = e.getShape(t);
          if (!a) return [];
          let r = String(a.parentId);
          return r.startsWith("shape:") ? [r] : [];
        }),
      ),
      i = e
        .getCurrentPageShapes()
        .flatMap((t) => {
          if ("image" !== t.type) return [];
          let a = e.getShapePageBounds(t.id);
          if (!a) return [];
          let r = tX(a),
            i = a0(e, t, r);
          if (i?.mediaType !== "image" || !i.src.trim() || (0, ej.lC)(i.src)) return [];
          let n = t.props.assetId ? e.getAsset(t.props.assetId) : void 0,
            s = tC(t),
            o = n?.meta ?? {},
            d = String(t.parentId),
            l = d.startsWith("shape:") ? d : void 0,
            c = {
              id: String(t.id),
              kind: "image",
              bounds: r,
              versionId: tL(t),
              sourceNodeId: aX(s, "sourceShapeId"),
              parentNodeId: l,
              media: { ...i, referenceType: "url", src: i.src.trim() },
              referenceIds: aZ(s),
            };
          return [
            {
              shape: t,
              bounds: r,
              asset: n,
              assetMeta: o,
              sourceMeta: s,
              parentFrameId: l,
              contextNode: c,
            },
          ];
        })
        .sort(
          (e, t) =>
            e.bounds.y - t.bounds.y ||
            e.bounds.x - t.bounds.x ||
            String(e.shape.id).localeCompare(String(t.shape.id)),
        ),
      n = new Set();
    return i
      .map((e, t) => {
        let r = e0(e.shape.props.altText),
          i = e1(
            [
              aX(e.sourceMeta, "originalFileName"),
              aX(e.assetMeta, "originalFileName"),
              r,
              e.asset && "name" in e.asset.props ? String(e.asset.props.name || "") : void 0,
            ],
            `${tI}${t + 1}`,
          ),
          s = n.has(i) ? `${i}-${t + 1}` : i;
        return (
          n.add(s),
          {
            selectionId: String(e.shape.id),
            nodeId: String(e.shape.id),
            label: s,
            mediaType: "image",
            src: e.contextNode.media?.referenceType === "url" ? e.contextNode.media.src : void 0,
            contextNode: e.contextNode,
            parentFrameId: e.parentFrameId,
            isSelected: a.has(String(e.shape.id)),
            bounds: e.bounds,
          }
        );
      })
      .sort(
        (e, t) =>
          (e.isSelected ? 0 : e.parentFrameId && r.has(e.parentFrameId) ? 1 : 2) -
            (t.isSelected ? 0 : t.parentFrameId && r.has(t.parentFrameId) ? 1 : 2) ||
          e.bounds.y - t.bounds.y ||
          e.bounds.x - t.bounds.x ||
          e.nodeId.localeCompare(t.nodeId),
      )
      .map((e) => ({
        selectionId: e.selectionId,
        nodeId: e.nodeId,
        label: e.label,
        mediaType: e.mediaType,
        src: e.src,
        contextNode: e.contextNode,
        parentFrameId: e.parentFrameId,
        isSelected: e.isSelected,
      }));
  }
  function a3(e, t = {}) {
    let a = void 0 === t.selection ? am(e) : t.selection,
      r = Array.from(
        new Set(
          (t.selections ?? (a ? [a] : [])).flatMap((t) => {
            let a = a1(e, t);
            return a ? [a] : [];
          }),
        ),
      ),
      i = r[0],
      n = new Map((t.resolvedVideoFrameRefs ?? []).map((e) => [e.videoNodeId, e])),
      s = [],
      o = e.getCurrentPageShapes().flatMap((t) => {
        let a = e.getShapePageBounds(t.id);
        if (!a) return [];
        let r = tX(a),
          i = tC(t),
          o = tv.has(t.type),
          d = o ? ax(e, t.id) : null,
          l = String(t.parentId),
          c = n.get(String(t.id)),
          u = c
            ? (function ({
                videoNodeId: e,
                bounds: t,
                existingReferenceIds: a = [],
                firstFrame: r,
                lastFrame: i,
                resolveMimeType: n,
              }) {
                let s = [];
                for (let [a, o] of [
                  ["first-frame", r],
                  ["last-frame", i],
                ])
                  o &&
                    s.push({
                      id: `agent-video-frame:${e}:${a}`,
                      kind: "image",
                      bounds: t,
                      sourceNodeId: e,
                      media: {
                        mediaType: "image",
                        src: o.src,
                        mimeType: o.mimeType ?? n?.(o.src),
                        width: Math.max(1, Math.round(t.w)),
                        height: Math.max(1, Math.round(t.h)),
                        videoFrameRole: a,
                      },
                      referenceIds: [],
                    });
                return {
                  referenceIds: Array.from(new Set([...a, ...s.map((e) => e.id)])),
                  nodes: s,
                };
              })({
                videoNodeId: String(t.id),
                bounds: r,
                existingReferenceIds: aZ(i),
                firstFrame: c.firstFrame,
                lastFrame: c.lastFrame,
                resolveMimeType: ak,
              })
            : void 0;
        return (
          u && s.push(...u.nodes),
          [
            {
              id: t.id,
              kind: aQ(t),
              bounds: r,
              text: o ? av(e, t.id) : void 0,
              versionId: "image" === t.type ? tL(t) : aX(i, "versionId"),
              sourceNodeId: d?.imageId ?? aX(i, "sourceShapeId"),
              parentNodeId: l.startsWith("shape:") ? l : void 0,
              media: a0(e, t, r),
              videoPromptDocument:
                "video" === aQ(t) &&
                (void 0 !== i.videoPromptDocument || "string" == typeof i.prompt)
                  ? (0, tr.Qn)(i)
                  : void 0,
              referenceIds: u?.referenceIds ?? aZ(i),
            },
          ]
        );
      });
    return (
      o.push(...s),
      (0, eM.o)(
        { scope: t.scope ?? "selection", selectedNodeId: i, selectedNodeIds: r, nodes: o },
        { snapshotId: t.snapshotId, createdAt: t.createdAt },
      )
    );
  }
  function a4(e, t) {
    let a = (function (e, t) {
      let a = tC(e.getShape(t)).sourceShapeId;
      if ("string" != typeof a) return null;
      let r = e.getShape(a),
        i = tC(r);
      return r?.type === "image"
        ? r.id
        : "string" == typeof i.latestImageShapeId
          ? i.latestImageShapeId
          : null;
    })(e, t);
    if (!a) return;
    let r = aW(e, a);
    if (!r) return;
    let i = e.getShape(a),
      n = i?.type === "image" && i.props.assetId ? e.getAsset(i.props.assetId) : null;
    return {
      id: `video-reference-${a}`,
      name: (n?.type === "image" && n.props.name) || "上游图片",
      src: r,
      mediaType: "image",
      mimeType: n?.type === "image" ? (n.props.mimeType ?? void 0) : void 0,
    };
  }
  function a5(e, t) {
    return t?.id === e.id ? "upstream" : e.id.startsWith("canvas-frame-") ? "canvas" : "upload";
  }
  function a6(e) {
    let t = e && "object" == typeof e && !Array.isArray(e) ? e : {},
      a = {};
    for (let e of ["first", "last"]) {
      let r = t[e];
      !r ||
        "object" != typeof r ||
        Array.isArray(r) ||
        (("upstream" === r.sourceKind || "upload" === r.sourceKind || "canvas" === r.sourceKind) &&
          "string" == typeof r.name &&
          "string" == typeof r.sourceHash &&
          (a[e] = { sourceKind: r.sourceKind, name: r.name, sourceHash: r.sourceHash }));
    }
    return a;
  }
  function a9(e) {
    return new Set(
      e
        .getCurrentPageShapes()
        .filter((e) => "frame" === e.type && t$(e))
        .map((e) => String(e.id)),
    );
  }
  function a8({
    engine: e,
    documentContext: t,
    initialImportFiles: a,
    projectNavigation: s,
    projectMenu: d,
    onDocumentLoadError: l,
  } = {}) {
    let v,
      I = "xyflow" === e || (void 0 === e && "xyflow" === (0, ev.U)()),
      S = (0, o.useMemo)(
        () => (t && !t.legacyRoot ? { projectId: t.projectId } : void 0),
        [t?.legacyRoot, t?.projectId],
      ),
      b = (0, o.useCallback)((e) => aT(e, S), [S]),
      k = (0, o.useMemo)(() => (t ? (0, ez.O)(t.workspaceId) : null), [t?.workspaceId]),
      C = (0, o.useRef)(null),
      M = (0, o.useRef)(null),
      N = (0, o.useRef)(null),
      j = (0, o.useRef)(null),
      P = (0, o.useRef)(null),
      $ = (0, o.useRef)(Promise.resolve()),
      R = (0, o.useRef)(async () => void 0),
      B = (0, o.useRef)(!1),
      _ = (0, o.useRef)(""),
      z = (0, o.useRef)(null),
      H = (0, o.useRef)(null),
      F = (0, o.useRef)((0, eN.jk)()),
      O = (0, o.useRef)(null),
      W = (0, o.useRef)({}),
      D = (0, o.useRef)(void 0),
      L = (0, o.useRef)(null),
      J = (0, o.useRef)(!1),
      [Z, Q] = (0, o.useState)(null),
      [ee, et] = (0, o.useState)(null),
      [er, ei] = (0, o.useState)(null),
      [en, eo] = (0, o.useState)(!1),
      [ed, el] = (0, o.useState)(null),
      [ec, eh] = (0, o.useState)(null),
      [ep, eg] = (0, o.useState)(null),
      [em, eS] = (0, o.useState)(null),
      [eb, eC] = (0, o.useState)(null),
      [eM, ej] = (0, o.useState)(null),
      [e$, eT] = (0, o.useState)(!1),
      [eF, eX] = (0, o.useState)(null),
      [eQ, e6] = (0, o.useState)(null),
      [e9, e8] = (0, o.useState)([]),
      [tu, tp] = (0, o.useState)([]),
      [tg, tw] = (0, o.useState)(tx),
      [tP, tA] = (0, o.useState)(tx),
      [tE, tR] = (0, o.useState)([]),
      [t_, tz] = (0, o.useState)(""),
      [tF, tV] = (0, o.useState)([]),
      [tO, tD] = (0, o.useState)(!1),
      [an, ag] = (0, o.useState)(!1),
      aw = (0, o.useCallback)(() => {
        (ag(!1), C.current?.setCurrentTool("select.idle"));
      }, []),
      [ak, aA] = (0, o.useState)(null),
      [aR, aJ] = (0, o.useState)(null),
      [aG, aZ] = (0, o.useState)(0),
      [aQ, a7] = (0, o.useState)(!1),
      [re, rt] = (0, o.useState)(!1),
      [ra, rr] = (0, o.useState)(null),
      [ri, rn] = (0, o.useState)({
        canvases: [],
        activeCanvasId: null,
        activeCanvasName: "未选择画布",
        layers: [],
      }),
      [rs, ro] = (0, o.useState)(!1),
      [rd, rl] = (0, o.useState)({}),
      [rc, ru] = (0, o.useState)(!1),
      [rh, rp] = (0, o.useState)(""),
      [rg, rm] = (0, o.useState)(null),
      [rf, ry] = (0, o.useState)({}),
      [rx, rv] = (0, o.useState)(!1),
      [rw, rI] = (0, o.useState)(""),
      [rS, rb] = (0, o.useState)(null),
      [rk, rC] = (0, o.useState)(),
      [rM, rN] = (0, o.useState)(),
      [rj, rP] = (0, o.useState)(!1),
      [r$, rT] = (0, o.useState)(!1),
      [rA, rE] = (0, o.useState)("idle"),
      [rR, rB] = (0, o.useState)(0),
      [r_, rz] = (0, o.useState)(0),
      [rH, rF] = (0, o.useState)(!1),
      [rV, rO] = (0, o.useState)(),
      [rW, rD] = (0, o.useState)(""),
      [rK, rL] = (0, o.useState)(""),
      [rU, rY] = (0, o.useState)(() => (0, ta.ML)("")),
      rq = (0, o.useMemo)(() => (0, ta.wI)(rU), [rU]),
      [rJ, rX] = (0, o.useState)(4),
      [rG, rZ] = (0, o.useState)("720p"),
      [rQ, r0] = (0, o.useState)("adaptive"),
      [r1, r2] = (0, o.useState)([]),
      [r3, r4] = (0, o.useState)([]),
      [r5, r6] = (0, o.useState)({}),
      [r9, r8] = (0, o.useState)({}),
      [r7, ie] = (0, o.useState)({}),
      [it, ia] = (0, o.useState)(null),
      [ir, ii] = (0, o.useState)("idle"),
      [is, io] = (0, o.useState)(""),
      [id, il] = (0, o.useState)(""),
      [ic, iu] = (0, o.useState)([]),
      [ih, ip] = (0, o.useState)(null),
      ig = (0, o.useRef)(""),
      im = (0, o.useRef)(null),
      iy = (0, o.useRef)(""),
      ix = (0, o.useRef)({}),
      iv = (0, o.useRef)(new Map()),
      iw = (0, o.useRef)({}),
      iI = (0, o.useRef)(new Map()),
      iS = (0, o.useCallback)((e) => {
        let t = e(ix.current);
        ((ix.current = t), r8(t));
      }, []),
      ib = (0, o.useCallback)((e) => {
        let t = e(iw.current);
        ((iw.current = t), ie(t));
      }, []),
      ik = (0, o.useCallback)(() => {
        let e = C.current;
        if (!e) throw Error("画布尚未准备完成");
        let t = af(e),
          a = t.flatMap((t) => {
            if ("video" !== t.kind) return [];
            let a = a1(e, t);
            if (!a) return [];
            let r = a4(e, a),
              i = !!r5[a]?.first,
              n = r ? (0, ti.dc)(r) : void 0,
              s = (0, ti.Kg)({
                manual: iw.current,
                automatic: ix.current,
                videoNodeId: a,
                automaticSource: n,
                hasManualFirstFrame: i,
              });
            if (s.first || s.last) throw Error("视频帧正在准备，请稍后再试");
            let o = (0, ti.KT)({
              automatic: ix.current,
              videoNodeId: a,
              automaticSource: n,
              hasManualFirstFrame: i,
            });
            if (o) throw Error(o);
            let d = ix.current[a];
            return [
              {
                videoNodeId: a,
                automaticFirstFrame: d?.status === "ready" && d.source === n ? d.frame : void 0,
              },
            ];
          }),
          r = a3(e, {
            selections: t,
            resolvedVideoFrameRefs: a.map(({ videoNodeId: e, automaticFirstFrame: t }) => {
              let a = (0, eN.KE)(r5, e, t);
              return { videoNodeId: e, firstFrame: a.firstFrame, lastFrame: a.lastFrame };
            }),
          }),
          i = tX(e.getViewportPageBounds()),
          n = e.getCurrentPageShapes().flatMap((t) => {
            if (
              String(t.parentId).startsWith("shape:") ||
              ("frame" !== t.type && "image" !== t.type && "video" !== t.type)
            )
              return [];
            let a = e.getShapePageBounds(t.id);
            return a ? [{ ...tX(a), taskId: aX(tC(t), "agentTaskId") }] : [];
          }),
          s = r.selectedNodeIds ?? [],
          o = new Map();
        for (let a of t) {
          let t = a1(e, a);
          t && !o.has(t) && o.set(t, a);
        }
        let d = a2(e, s),
          l = new Map(d.map((e) => [e.nodeId, e])),
          c = 0,
          u = 0,
          h = new Set(d.map((e) => e.label)),
          p = s.flatMap((t) => {
            let a = e.getShape(t),
              r = a ? e.getShapePageBounds(a.id) : null;
            if (!a || !r) return [];
            let i = a0(e, a, tX(r)),
              n = l.get(t);
            if (i?.mediaType === "image" && n)
              return [{ ...n, selectionId: o.get(t)?.shapeId ?? t }];
            let s = i?.mediaType === "video" || t$(a),
              d = s ? ++u : ++c,
              p =
                ("image" === a.type || "video" === a.type) && a.props.assetId
                  ? e.getAsset(a.props.assetId)
                  : void 0,
              g = tC(a),
              m = p?.meta ?? {},
              f = "image" === a.type ? e0(a.props.altText) : void 0,
              y = `${s ? tS : tI}${Math.max(1, d)}`,
              x = e1(
                [
                  aX(g, "originalFileName"),
                  aX(m, "originalFileName"),
                  f,
                  p && "name" in p.props ? String(p.props.name || "") : void 0,
                ],
                y,
              ),
              v = h.has(x) ? `${x}-${d}` : x;
            return (
              h.add(v),
              [
                {
                  selectionId: o.get(t)?.shapeId ?? t,
                  nodeId: t,
                  label: v,
                  mediaType: i?.mediaType,
                  src: i?.src,
                },
              ]
            );
          });
        return {
          snapshot: r,
          sourceBounds: r.sourceNode?.bounds,
          viewportBounds: i,
          occupiedBounds: n,
          selectionPreviews: p,
          canvasImagePreviews: d,
        };
      }, [r5]);
    ((0, o.useEffect)(
      () => () => {
        (M.current?.(),
          null !== N.current && window.cancelAnimationFrame(N.current),
          null !== P.current && window.clearTimeout(P.current),
          null !== j.current && window.clearTimeout(j.current),
          B.current || R.current().catch(() => void 0));
      },
      [],
    ),
      (0, o.useEffect)(() => {
        O.current = ak;
      }, [ak]),
      (0, o.useEffect)(() => {
        let e = C.current;
        if (!e || !ak) return;
        let t = e.getSelectedShapeIds();
        (1 !== t.length || t[0] !== ak.sourceHolderId) && e.select(ak.sourceHolderId);
      }, [tE, ak]),
      (0, o.useEffect)(() => {
        if (!id) return;
        let e = window.setTimeout(() => il(""), 5200);
        return () => window.clearTimeout(e);
      }, [id]),
      (0, o.useEffect)(() => {
        if (!an) return;
        let e = (e) => {
          "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), aw());
        };
        return (
          window.addEventListener("keydown", e, { capture: !0 }),
          () => window.removeEventListener("keydown", e, { capture: !0 })
        );
      }, [aw, an]),
      (0, o.useEffect)(() => {
        if (!an) return;
        let e = (e) => {
          let t = e.target;
          if (!(t instanceof Element)) return void aw();
          if (t.closest(".canvas-selection-action-bar, .generation-panel-floating")) return;
          let a = C.current,
            r = !!t.closest(".tl-canvas"),
            i = a ? aK(a) : null;
          (r && a && i?.sourceImageBounds.containsPoint(ae(a, { x: e.clientX, y: e.clientY }))) ||
            (r && (e.preventDefault(), e.stopPropagation()), aw());
        };
        return (
          window.addEventListener("pointerdown", e, { capture: !0 }),
          () => window.removeEventListener("pointerdown", e, { capture: !0 })
        );
      }, [aw, an]),
      (0, o.useEffect)(() => {
        let e = (e) => {
          let t = e.target;
          if (t instanceof Element && t.closest("[data-canvas-size-bar]")) return;
          let a = C.current;
          if (a) {
            var r;
            if (
              ((r = ae(a, { x: e.clientX, y: e.clientY })),
              a
                .getCurrentPageShapes()
                .map((e) => {
                  let t = tC(e);
                  if (
                    ("image-holder" !== t.kind && "image-holder" !== t.asuiNode) ||
                    ("frame" !== e.type && "geo" !== e.type)
                  )
                    return null;
                  let i = a.getShapePageBounds(e.id);
                  if (!i) return null;
                  let n = tX(i);
                  return r.x >= n.x && r.x <= n.x + n.w && r.y >= n.y && r.y <= n.y + n.h
                    ? { id: e.id, area: n.w * n.h }
                    : null;
                })
                .filter((e) => !!e)
                .sort((e, t) => e.area - t.area)[0]?.id)
            )
              return;
          }
          eg(null);
        };
        return (
          window.addEventListener("pointerdown", e, { capture: !0 }),
          () => window.removeEventListener("pointerdown", e, { capture: !0 })
        );
      }, []),
      (0, o.useEffect)(() => {
        window.localStorage.removeItem("asui-ai-canvas:versions");
      }, []));
    let iC = (0, o.useCallback)((e) => {
      let t,
        a,
        r,
        i,
        n,
        s,
        o,
        d,
        l,
        c,
        u,
        h,
        p,
        g = am(e),
        m = e.getSelectedShapeIds(),
        f = ar(e),
        y = ai(e),
        x =
          ((t = e.getOnlySelectedShape()),
          (a = t8(e, t)),
          (r = e.getCurrentPageShapes().filter((e) => !!("frame" === e.type && t9(e)))),
          (i = r.find((e) => tj(e))?.id),
          (n = r[0]?.id),
          (s = a ?? i ?? n ?? null),
          (o = r.map((t, a) => {
            let r = e.getSortedChildIdsForParent(t.id).filter((t) => {
              let a = e.getShape(t);
              return !!(a && t7(a));
            }).length;
            return {
              id: t.id,
              name: String(t.props.name || `画布 ${a + 1}`),
              selected: t.id === s,
              layerCount: r,
            };
          })),
          (d = s ? e.getShape(s) : null),
          (l = []),
          d &&
            (e.getSortedChildIdsForParent(d.id).forEach((t, a) => {
              let r = e.getShape(t);
              if (!r) return;
              let i = t7(r);
              if (!i) return;
              let n = tC(r),
                s =
                  "transparent" === n.nativeSliceStatus ||
                  "original" === n.nativeSliceStatus ||
                  "rectangle-fallback" === n.nativeSliceStatus
                    ? n.nativeSliceStatus
                    : void 0;
              l.push({
                id: r.id,
                name: (function (e, t) {
                  let a = tC(e);
                  if ("string" == typeof a.layerName && a.layerName.trim()) return a.layerName;
                  if ("string" == typeof a.ocrContent && a.ocrContent.trim())
                    return a.ocrContent.trim();
                  if ("text" === e.type) return "文字图层";
                  let r = t7(e);
                  return "background" === r
                    ? "背景图层"
                    : "icon" === r
                      ? `Icon ${t + 1}`
                      : "effect-text" === r
                        ? `效果字 ${t + 1}`
                        : "failed" === r
                          ? `失败图层 ${t + 1}`
                          : `图片图层 ${t + 1}`;
                })(r, a),
                kind: i,
                visible: 0 !== r.opacity,
                ...("string" == typeof n.status ? { status: n.status } : {}),
                sourceBox: n.sourceBox,
                ...(s ? { nativeSliceStatus: s, previewSrc: aW(e, r.id) ?? void 0 } : {}),
              });
            }),
            l.reverse()),
          {
            canvases: o,
            activeCanvasId: s ?? null,
            activeCanvasName: d ? String(d.props.name || "画布") : "未选择画布",
            layers: l,
          }),
        v = m.filter((t) => {
          let a = e.getShape(t);
          return !!(a && tv.has(a.type));
        });
      (ag(!1),
        e8((e) => (t6(e, f) ? e : f)),
        tp((e) => (t6(e, y) ? e : y)),
        tR((e) => (t5(e, m) ? e : m)),
        rn((e) =>
          e.activeCanvasId === x.activeCanvasId &&
          e.activeCanvasName === x.activeCanvasName &&
          e.canvases.length === x.canvases.length &&
          e.layers.length === x.layers.length &&
          e.canvases.every((e, t) => {
            let a = x.canvases[t];
            return !!(
              a &&
              e.id === a.id &&
              e.name === a.name &&
              e.selected === a.selected &&
              e.layerCount === a.layerCount
            );
          }) &&
          e.layers.every((e, t) => {
            let a = x.layers[t];
            return !!(
              a &&
              e.id === a.id &&
              e.name === a.name &&
              e.kind === a.kind &&
              e.visible === a.visible &&
              e.status === a.status &&
              e.sourceBox === a.sourceBox &&
              e.nativeSliceStatus === a.nativeSliceStatus &&
              e.previewSrc === a.previewSrc
            );
          })
            ? e
            : x,
        ),
        tz(
          ((u = (c = af(e)).flatMap((t) => {
            let a = a1(e, t);
            return a ? [a] : [];
          })),
          (h = c
            .map((t) => {
              let a = a1(e, t);
              if (!a) return t.shapeId;
              let r = e.getShape(a),
                i = r ? e.getShapePageBounds(r.id) : null,
                n = r && i ? a0(e, r, tX(i)) : void 0,
                s = "video" === t.kind ? a4(e, a) : void 0,
                o = s ? (0, ti.dc)(s) : "";
              return `${t.shapeId}:${a}:${n?.src ?? ""}:${o}`;
            })
            .join("|")),
          (p = a2(e, u)
            .map((e) => `${e.nodeId}:${e.src}:${e.label}`)
            .join("|")),
          `${h}::images:${p}`),
        ),
        tV((e) => (t5(e, v) ? e : v)),
        Q((e) =>
          e?.shapeId === g?.shapeId && e?.versionId === g?.versionId && e?.kind === g?.kind ? e : g,
        ),
        tD(g?.kind === "holder" && !!ay(e, g.shapeId)),
        a7(!!(g && tj(e.getShape(g.shapeId)))));
      let w = aD(e);
      if ((aZ(w ? aY(e, w.sourceHolderId).length : 0), g?.kind === "holder")) {
        let t = e.getShapePageBounds(g.shapeId);
        if (t) {
          let a = V({ width: t.w, height: t.h }),
            r = tC(e.getShape(g.shapeId)),
            i = e.pageToViewport({ x: t.x, y: t.y }),
            n = t0(e, g.shapeId),
            s = {
              x: Math.max(16, i.x),
              y: Math.max(16, i.y - 64),
              presetId: tU(r.sizePreset) ? r.sizePreset : "custom",
            },
            o = n ? t1(n) : null;
          (tw((e) => (t3(e, a) ? e : a)),
            tA((e) => (t3(e, a) ? e : a)),
            eg((e) => (e && e.x === s.x && e.y === s.y && e.presetId === s.presetId ? e : s)),
            eS((e) => (t2(e, o) ? e : o)),
            eC((e) => (t4(e, n) ? e : n)));
        }
      } else if (g?.kind === "image") {
        (eS(null), eg(null));
        let t = t0(e, g.shapeId);
        eC((e) => (t4(e, t) ? e : t));
      } else if (g?.kind === "video") {
        let t = e.getShapePageBounds(g.shapeId),
          a = t0(e, g.shapeId);
        if (t) {
          let a = V({ width: t.w, height: t.h }),
            r = tC(e.getShape(g.shapeId)),
            i = e.pageToViewport({ x: t.x, y: t.y }),
            n = {
              x: Math.max(16, i.x),
              y: Math.max(16, i.y - 64),
              presetId: tU(r.sizePreset) ? r.sizePreset : "custom",
            };
          (tA((e) => (t3(e, a) ? e : a)),
            eg((e) => (e && e.x === n.x && e.y === n.y && e.presetId === n.presetId ? e : n)));
        }
        let r = a ? t1(a) : null;
        (eS((e) => (t2(e, r) ? e : r)), eC(null));
      } else (eS(null), eC(null), eX(null));
      let I = e.getOnlySelectedShape(),
        S = tC(I);
      if (I && tv.has(I.type) && "image-holder" !== S.kind && "version-link" !== S.kind) {
        let t = ax(e, I.id);
        if (t) {
          let a = e.pageToViewport({
            x: t.annotationBounds.x + t.annotationBounds.w,
            y: t.annotationBounds.y,
          });
          (el({
            annotationId: I.id,
            imageId: t.imageId,
            versionId: t.versionId,
            x: a.x + 8,
            y: a.y - 4,
          }),
            eh(null));
          return;
        }
      }
      if (
        (el(null),
        I?.type === "image" &&
          ("generated-image" === S.kind || "generated-image" === S.asuiNode) &&
          "string" == typeof S.versionId)
      ) {
        let t = aS(e, I.id),
          a = e.getShapePageBounds(I.id);
        if (t.length >= 2 && a) {
          let r = e.pageToViewport({ x: a.x + a.w, y: a.y });
          eh({ imageId: I.id, versionId: S.versionId, annotations: t, x: r.x + 8, y: r.y + 36 });
          return;
        }
      }
      if (m.length >= 2) {
        let t,
          a = m.map((t) => aI(e, t)).filter((e) => !!e && e.text.trim().length > 0),
          r =
            (t = a[0]) && a.every((e) => e.imageId === t.imageId && e.versionId === t.versionId)
              ? { imageId: t.imageId, versionId: t.versionId }
              : null;
        if (r && a.length >= 2) {
          let t = e.getShapePageBounds(a[0].annotationId),
            i = t ? e.pageToViewport({ x: t.x + t.w, y: t.y }) : { x: 120, y: 120 };
          eh({
            imageId: r.imageId,
            versionId: r.versionId,
            annotations: a,
            x: i.x + 8,
            y: i.y + 36,
          });
          return;
        }
      }
      eh(null);
    }, []);
    (0, o.useEffect)(() => {
      let e = C.current;
      if (e)
        for (let { videoNodeId: t, candidate: a } of af(e).flatMap((t) => {
          if ("video" !== t.kind) return [];
          let a = a1(e, t);
          return a ? [{ videoNodeId: a, candidate: a4(e, a) }] : [];
        })) {
          let r = ix.current[t];
          if (!a) {
            r && iS((e) => (0, ti.VV)(e, t, r.source));
            continue;
          }
          let i = (0, ti.dc)(a);
          if (!(0, ti.tp)(ix.current, t, i)) continue;
          let n = a.src;
          (iS((e) => (0, ti.Pc)(e, t, i)),
            (0, ti.tg)(iv.current, n, () =>
              (0, ti.E7)(() =>
                e7(n, {
                  resolveLocalAsset: (t) => e.resolveAssetUrl(t, { shouldResolveToOriginal: !0 }),
                  toDataUrl: as,
                }),
              ),
            )
              .then((e) => {
                iS((r) => (0, ti.Z5)(r, t, i, { ...a, src: e }));
              })
              .catch((e) => {
                ix.current[t]?.source === i &&
                  (iS((a) => (0, ti.Qu)(a, t, i, e instanceof ti.Cp ? e.attemptCount : 1)),
                  il(ti.hk));
              }));
        }
    }, [t_, iS]);
    let iM = (0, o.useCallback)((e) => {
        ((H.current = e), ia(e));
      }, []),
      iN = (0, o.useCallback)((e, t) => {
        let a = (0, eN.Jw)(F.current, e, t);
        return ((F.current = a.ledger), a.token);
      }, []),
      ij = (0, o.useCallback)(
        (e, t, a, r) => {
          let i = C.current,
            n = i?.getShape(e);
          if (
            !i ||
            !n ||
            "frame" !== n.type ||
            !t$(n) ||
            (void 0 !== r && !(0, eN.jx)(F.current, e, t, r))
          )
            return !1;
          (void 0 === r && iN(e, t), r6((r) => (0, eN.H4)(r, e, t, a)));
          let s = tC(n),
            o = a6(s.videoFrameSources);
          return (
            a
              ? (o[t] = (0, eN.bX)({ sourceKind: a5(a), name: a.name, source: a.src }))
              : delete o[t],
            i.updateShape({
              id: n.id,
              type: "frame",
              meta: { ...s, videoFrameSources: Object.keys(o).length > 0 ? tM(o) : null },
            }),
            !0
          );
        },
        [iN],
      ),
      iP = (0, o.useCallback)(
        async (e, t, a) => {
          if (!a) {
            (ij(e, t, void 0), ib((a) => (0, ti.SR)(a, e, t)));
            return;
          }
          let r = C.current;
          if (!r) throw Error("画布尚未准备完成");
          let i = iN(e, t);
          ib((a) => (0, ti.N)(a, e, t, i));
          try {
            let n = await e7(a.src, {
              resolveLocalAsset: (e) => r.resolveAssetUrl(e, { shouldResolveToOriginal: !0 }),
              toDataUrl: as,
            });
            ij(e, t, { ...a, src: n }, i);
          } finally {
            ib((a) => (0, ti.ly)(a, e, t, i));
          }
        },
        [iN, ib, ij],
      ),
      i$ = (0, o.useCallback)(
        (e) => {
          let t = a9(e);
          (r6((e) => (0, eN.JY)(e, t)),
            (F.current = (0, eN.RG)(F.current, t)),
            iS((e) => (0, ti.ZE)(e, t)),
            ib((e) => (0, ti.Cf)(e, t)));
          let a = H.current;
          a && !(0, eN.oR)(t, a.targetVideoShapeId) && iM(null);
        },
        [iM, iS, ib],
      ),
      iT = (0, o.useCallback)(
        async (e, t, a, r) => {
          if ((0, eN.jx)(F.current, a.targetVideoShapeId, a.slot, r)) {
            ib((e) => (0, ti.N)(e, a.targetVideoShapeId, a.slot, r));
            try {
              let i = t.props.assetId,
                n = i ? e.getAsset(i) : null;
              if (!i || !n || "image" !== n.type) throw Error("画布图片读取失败");
              let s = (await e.resolveAssetUrl(i, { shouldResolveToOriginal: !0 })) ?? n.props.src;
              if (!s) throw Error("画布图片读取失败");
              let o = await e7(s, {
                  resolveLocalAsset: (t) => e.resolveAssetUrl(t, { shouldResolveToOriginal: !0 }),
                  toDataUrl: as,
                }),
                d = {
                  id: `canvas-frame-${t.id}`,
                  name: n.props.name || "画布图片",
                  src: o,
                  mediaType: "image",
                  mimeType: n.props.mimeType ?? void 0,
                };
              if (!ij(a.targetVideoShapeId, a.slot, d, r)) return;
              e.getShape(a.targetVideoShapeId) && (e.select(a.targetVideoShapeId), iC(e));
            } catch (i) {
              let t = a9(e);
              if (
                !(0, eN.jx)(F.current, a.targetVideoShapeId, a.slot, r) ||
                !(0, eN.oR)(t, a.targetVideoShapeId)
              )
                return;
              (il(tY(i, "画布图片读取失败")),
                e.getShape(a.targetVideoShapeId) && (e.select(a.targetVideoShapeId), iC(e)));
            } finally {
              ib((e) => (0, ti.ly)(e, a.targetVideoShapeId, a.slot, r));
            }
          }
        },
        [iC, ib, ij],
      );
    (0, o.useEffect)(() => {
      if (!it) return;
      let e = (e) => {
        if ("Escape" !== e.key) return;
        let t = H.current;
        if (!t) return;
        (e.preventDefault(), e.stopPropagation(), iM(null));
        let a = C.current,
          r = t.targetVideoShapeId;
        a?.getShape(r) && (a.select(r), iC(a));
      };
      return (
        window.addEventListener("keydown", e, { capture: !0 }),
        () => window.removeEventListener("keydown", e, { capture: !0 })
      );
    }, [it, iC, iM]);
    let iA = (0, o.useCallback)((e) => {
        let t = am(e);
        if (t?.kind === "holder" || t?.kind === "video") {
          let a = t.shapeId,
            r = e.getShapePageBounds(a),
            i = t0(e, a),
            n = i ? t1(i) : null;
          if ((eS((e) => (t2(e, n) ? e : n)), r)) {
            let t = e.pageToViewport({ x: r.x, y: r.y });
            eg((e) => {
              if (!e) return e;
              let a = Math.max(16, t.x),
                r = Math.max(16, t.y - 64);
              return 0.25 > Math.abs(e.x - a) && 0.25 > Math.abs(e.y - r)
                ? e
                : { ...e, x: a, y: r };
            });
          }
          "holder" === t.kind ? eC((e) => (t4(e, i) ? e : i)) : eC((e) => (null === e ? e : null));
        } else if (t?.kind === "image") {
          let a = t0(e, t.shapeId);
          (eS((e) => (null === e ? e : null)), eC((e) => (t4(e, a) ? e : a)));
        } else (eS((e) => (null === e ? e : null)), eC((e) => (null === e ? e : null)));
        (e8(ar(e)),
          tp(ai(e)),
          ip((t) => {
            if (!t) return t;
            let a = t0(e, t.shapeId);
            return a ? (t4(t.bounds, a) ? t : { ...t, bounds: a }) : null;
          }));
        let a = O.current;
        aJ((t) => {
          if (!a) return null === t ? t : null;
          let r = t0(e, a.sourceImageId);
          return t4(t, r) ? t : r;
        });
      }, []),
      iE = (0, o.useCallback)(
        (e) => {
          null === N.current &&
            (N.current = window.requestAnimationFrame(() => {
              ((N.current = null), iA(e));
            }));
        },
        [iA],
      ),
      iR = (0, o.useCallback)((e, t, a = "working", r = "orb") => {
        let i = C.current;
        if (!i) return;
        let n = t0(i, e);
        n && ip({ shapeId: e, bounds: n, label: t, state: a, effect: r, owner: "direct" });
      }, []),
      iB = (0, o.useCallback)(() => {
        ip(null);
      }, []);
    (0, o.useEffect)(() => {
      let e = C.current,
        t = rV?.selectedCanvasId;
      if (!e || !t) return;
      let a = t0(e, t);
      if (!a) return;
      let r = rV.compiledPrompt?.outputs[0]?.mediaType,
        i = {
          queued: { label: "等待 Agent 执行", state: "listening" },
          understanding: { label: "Agent 正在理解需求", state: "listening" },
          "reading-skill": { label: "Agent 正在读取 Skill", state: "searching" },
          "reading-canvas": { label: "Agent 正在读取画布", state: "searching" },
          "compiling-prompt": { label: "Agent 正在整理提示词", state: "composing" },
          planning: { label: "Agent 正在规划步骤", state: "solving" },
          executing: {
            label: `Agent 正在生成${"video" === r ? "视频" : "图片"}`,
            state: "working",
          },
          "writing-canvas": { label: "Agent 正在写回画布", state: "shaping" },
        }[rV.status];
      i &&
        ip((e) =>
          e?.owner === "direct" ||
          (e?.shapeId === t &&
            e.label === i.label &&
            e.state === i.state &&
            "scan-light" === e.effect &&
            t4(e.bounds, a))
            ? e
            : {
                shapeId: t,
                bounds: a,
                label: i.label,
                state: i.state,
                effect: "scan-light",
                owner: "agent",
              },
        );
    }, [rV]);
    let i_ = (0, o.useCallback)(
      async (e) => {
        let t = C.current;
        if (!t)
          return {
            batchId: e.id,
            taskId: e.taskId,
            status: "rejected",
            resultNodeIds: [],
            artifactNodeIds: {},
            errors: [{ message: "画布尚未准备好" }],
          };
        let a = new Map(),
          r = [],
          i = {},
          n = [],
          s = [];
        for (let [o, d] of e.commands.entries())
          try {
            if ("create-prompt-node" === d.type) {
              let i = t.getCurrentPageShapes().find((t) => {
                  if ("frame" !== t.type || !tT(t)) return !1;
                  let a = tC(t);
                  return (
                    a.agentTaskId === e.taskId &&
                    (a.agentPromptNodeRef === d.nodeRef ||
                      (!a.agentPromptNodeRef && "professional-prompt" === d.nodeRef))
                  );
                }),
                n = i?.id ?? (0, c.n6Y)();
              (i
                ? t.updateShape({
                    id: i.id,
                    type: "frame",
                    x: d.bounds.x,
                    y: d.bounds.y,
                    props: { w: d.bounds.w, h: d.bounds.h, name: d.title },
                    meta: {
                      ...i.meta,
                      agentPromptNodeRef: d.nodeRef,
                      agentPromptContent: d.content,
                      agentPromptTitle: d.title,
                    },
                  })
                : t.createShape({
                    id: n,
                    type: "frame",
                    x: d.bounds.x,
                    y: d.bounds.y,
                    props: { w: d.bounds.w, h: d.bounds.h, name: d.title, color: "grey" },
                    meta: {
                      kind: "agent-prompt",
                      asuiNode: "agent-prompt",
                      asuiMetaVersion: 1,
                      agentTaskId: e.taskId,
                      agentPromptNodeRef: d.nodeRef,
                      agentPromptTitle: d.title,
                      agentPromptContent: d.content,
                    },
                  }),
                a.set(d.nodeRef, { logicalId: n, connectionId: n, artifactId: d.nodeRef }),
                r.push(n),
                (0, eH.Qk)(e.taskId, d.title, d.content, S).catch(() => void 0));
              continue;
            }
            if ("create-image-node" === d.type) {
              let n = {
                versionId: d.artifact.versionId,
                parentVersionId: d.artifact.parentVersionId,
                prompt: d.artifact.prompt,
                src: d.artifact.src,
                width: d.artifact.width,
                height: d.artifact.height,
                pixelWidth: d.artifact.pixelWidth,
                pixelHeight: d.artifact.pixelHeight,
                createdAt: d.artifact.createdAt,
              };
              try {
                n = await b(n);
              } catch {}
              let { holderId: o, imageId: l } = aN(t, n, d.bounds),
                c = t.getShape(o),
                u = t.getShape(l);
              (c &&
                t.updateShape({
                  id: o,
                  type: c.type,
                  meta: { ...c.meta, agentTaskId: e.taskId, agentArtifactId: d.artifact.id },
                }),
                u &&
                  t.updateShape({
                    id: l,
                    type: u.type,
                    meta: { ...u.meta, agentTaskId: e.taskId, agentArtifactId: d.artifact.id },
                  }),
                a.set(d.nodeRef, { logicalId: o, connectionId: l, artifactId: d.artifact.id }),
                r.push(o),
                (i[d.artifact.id] = o),
                s.push(n));
              continue;
            }
            if ("create-video-node" === d.type) {
              let n = (0, c.n6Y)();
              t.createShape({
                id: n,
                type: "frame",
                x: d.bounds.x,
                y: d.bounds.y,
                props: {
                  w: d.bounds.w,
                  h: d.bounds.h,
                  name: `AI Video Holder${d.artifact.durationSeconds ? ` \xb7 ${d.artifact.durationSeconds}s` : ""}${d.artifact.resolution ? ` \xb7 ${d.artifact.resolution}` : ""}`,
                  color: "blue",
                },
                meta: {
                  kind: "video-node",
                  asuiNode: "video-node",
                  asuiMetaVersion: 1,
                  status: "completed",
                  agentTaskId: e.taskId,
                  agentArtifactId: d.artifact.id,
                },
              });
              let s = aP(t, {
                  src: d.artifact.src,
                  prompt: d.prompt,
                  bounds: { x: 0, y: 0, w: d.bounds.w, h: d.bounds.h },
                  parentId: n,
                  taskId: d.artifact.taskId ?? e.taskId,
                  workspaceTarget: S,
                }),
                o = t.getShape(n);
              (o &&
                t.updateShape({ id: n, type: o.type, meta: { ...o.meta, latestVideoShapeId: s } }),
                a.set(d.nodeRef, { logicalId: n, connectionId: n, artifactId: d.artifact.id }),
                r.push(n),
                (i[d.artifact.id] = n));
              continue;
            }
            if ("create-3d-preview-node" === d.type) {
              let i = d.referenceNodeRefs.map((e) => {
                  let r = a.get(e),
                    i = r ? t.getShape(r.logicalId) : null;
                  if (!r || !tN(i)) throw Error("3D 预览缺少有效的图片参考节点");
                  return r.logicalId;
                }),
                n = ek.parse({
                  version: 1,
                  mode: "multiview-proxy",
                  title: d.title,
                  referenceShapeIds: i,
                }),
                s = (0, c.n6Y)();
              (t.createShape({
                id: s,
                type: "frame",
                x: d.bounds.x,
                y: d.bounds.y,
                props: { w: d.bounds.w, h: d.bounds.h, name: d.title, color: "grey" },
                meta: {
                  kind: "3d-preview",
                  asuiNode: "3d-preview",
                  asuiMetaVersion: 1,
                  status: "completed",
                  agentTaskId: e.taskId,
                  agent3dPreview: n,
                },
              }),
                a.set(d.nodeRef, { logicalId: s, connectionId: s, artifactId: d.nodeRef }),
                r.push(s));
              continue;
            }
            if ("create-3d-model-node" === d.type) {
              let n = (0, c.n6Y)();
              (t.createShape({
                id: n,
                type: "frame",
                x: d.bounds.x,
                y: d.bounds.y,
                props: { w: d.bounds.w, h: d.bounds.h, name: d.artifact.spec.title, color: "grey" },
                meta: {
                  kind: "3d-model",
                  asuiNode: "3d-model",
                  asuiMetaVersion: 1,
                  status: "completed",
                  agentTaskId: e.taskId,
                  agentArtifactId: d.artifact.id,
                  agent3dModel: d.artifact.spec,
                },
              }),
                a.set(d.nodeRef, { logicalId: n, connectionId: n, artifactId: d.artifact.id }),
                r.push(n),
                (i[d.artifact.id] = n));
              continue;
            }
            if ("connect-nodes" === d.type) {
              let r = a.get(d.targetNodeRef),
                i = d.sourceNodeRef ? a.get(d.sourceNodeRef) : void 0,
                n = i?.connectionId ?? d.sourceNodeId,
                s = n ? t.getShape(n) : null,
                o = r ? t.getShape(r.connectionId) : null;
              if (!r || !s || !o) throw Error("无法连接生成结果与来源画布");
              t.updateShape({
                id: r.connectionId,
                type: o.type,
                meta: { ...o.meta, sourceShapeId: s.id, agentTaskId: e.taskId },
              });
              continue;
            }
            if ("set-recommended-result" === d.type) {
              let e = a.get(d.nodeRef),
                r = e ? t.getShape(e.logicalId) : null;
              if (!e || !r) throw Error("找不到需要推荐的生成结果");
              t.updateShape({
                id: e.logicalId,
                type: r.type,
                meta: { ...r.meta, recommendedResult: !0 },
              });
              continue;
            }
            let n = d.nodeRefs.map((e) => a.get(e)?.logicalId).filter((e) => !!e);
            if (0 === n.length) throw Error("找不到需要聚焦的生成结果");
            t.select(...n);
            let o = t.getSelectionPageBounds();
            o
              ? t.zoomToBounds(o, { inset: 64, animation: { duration: 240 } })
              : t.zoomToSelection({ animation: { duration: 240 } });
          } catch (e) {
            n.push({ commandIndex: o, message: tY(e, "画布命令执行失败") });
          }
        (s.length > 0 &&
          iu((e) => {
            let t = new Set(s.map((e) => e.versionId));
            return [...e.filter((e) => !t.has(e.versionId)), ...s];
          }),
          e8(ar(t)),
          tp(ai(t)));
        let o = 0 === r.length ? "rejected" : n.length > 0 ? "partial" : "applied";
        return {
          batchId: e.id,
          taskId: e.taskId,
          status: o,
          resultNodeIds: r,
          artifactNodeIds: i,
          errors: n,
        };
      },
      [b, S],
    );
    (0, o.useEffect)(() => ex.z.subscribe(i_), [i_]);
    let iz = (0, o.useCallback)(() => {
        if (t && k)
          try {
            k.markDraftChanged(t.projectId, t.canvasId);
          } catch {}
      }, [t, k]),
      iH = (0, o.useCallback)(
        (e) => {
          if (!t) return;
          let a = tY(e, "画布保存失败");
          (rr(a), il(`项目画布未保存：${a}`));
        },
        [t],
      ),
      iF = (0, o.useCallback)(
        (e) => {
          let a = t && k ? (k.read(t.projectId, t.canvasId)?.draftChangedAt ?? null) : null,
            r = $.current.then(async () => {
              let r = I ? await (0, eI.E)(e) : await (0, c.PXz)(e);
              if (t) await t.saveDocument(r);
              else if (!(await (0, eH.Ke)(r))) throw Error("画布文件保存失败");
              t && k && (k.markFileSaved(t.projectId, t.canvasId, a), rr(null));
            });
          return (
            ($.current = r.then(
              () => void 0,
              () => void 0,
            )),
            r
          );
        },
        [I, t, k],
      ),
      iV = (0, o.useCallback)(async () => {
        null !== P.current && (window.clearTimeout(P.current), (P.current = null));
        let e = C.current;
        if (e)
          try {
            await iF(e);
          } catch (e) {
            throw (iH(e), e);
          }
      }, [iH, iF]);
    (0, o.useEffect)(() => {
      R.current = iV;
    }, [t, iV]);
    let iO = (0, o.useCallback)(
        (e, t = !1) => {
          (iz(),
            null !== P.current && window.clearTimeout(P.current),
            (P.current = window.setTimeout(() => {
              ((P.current = null), iF(e).catch(iH));
            }, 700 * !t)));
        },
        [iz, iH, iF],
      ),
      iW = (0, o.useCallback)(
        (e) => {
          I &&
            (null !== j.current && window.clearTimeout(j.current),
            (j.current = window.setTimeout(() => {
              ((j.current = null),
                (0, eI.E)(e)
                  .then((e) => {
                    ei((t) => (t === e ? t : e));
                  })
                  .catch(() => void 0));
            }, 0)));
        },
        [I],
      );
    (0, o.useEffect)(() => {
      let e = () => {
        let e = C.current;
        e && iO(e, !0);
      };
      return (window.addEventListener(eH.BR, e), () => window.removeEventListener(eH.BR, e));
    }, [iO]);
    let iD = (0, o.useCallback)(
        (e) => {
          let r;
          if (((C.current = e), et(e), (B.current = !1), t)) {
            let a = k?.read(t.projectId, t.canvasId),
              r = (0, eB.Ci)(e, t.initialDocument, { preserveBrowserDraft: (0, eB.l_)(a) });
            if (!r.ok) {
              ((B.current = !0), l?.(r.error));
              return;
            }
          }
          ((r = e.getCurrentTheme()),
            e.updateTheme({
              ...r,
              colors: {
                light: {
                  ...r.colors.light,
                  selectionStroke: "#A3FE44",
                  selectionFill: "rgb(163 254 68 / 18%)",
                  snap: "#A3FE44",
                },
                dark: {
                  ...r.colors.dark,
                  selectionStroke: "#A3FE44",
                  selectionFill: "rgb(163 254 68 / 18%)",
                  snap: "#A3FE44",
                },
              },
            }),
            eo(!["select", "hand"].includes(e.getCurrentToolId())),
            e.user.updateUserPreferences({
              colorScheme: "dark",
              isSnapMode: (function () {
                try {
                  return "false" !== window.localStorage.getItem(A);
                } catch {
                  return !0;
                }
              })(),
            }));
          let i = [];
          for (let t of e.getCurrentPageShapes()) {
            let a = tC(t);
            if (
              "arrow" !== t.type ||
              ("version-link" !== a.kind && "version-link" !== a.asuiNode) ||
              "string" != typeof a.sourceShapeId ||
              "string" != typeof a.targetShapeId
            )
              continue;
            let r = e.getShape(a.targetShapeId);
            (r &&
              e.updateShape({
                id: r.id,
                type: r.type,
                meta: {
                  ...r.meta,
                  sourceShapeId: a.sourceShapeId,
                  sourceAnnotationIds: Array.isArray(a.sourceAnnotationIds)
                    ? a.sourceAnnotationIds
                    : [],
                },
              }),
              i.push(t.id));
          }
          i.length > 0 && e.deleteShapes(i);
          for (let t of e.getCurrentPageShapes())
            "frame" === t.type &&
              (tN(t) || t$(t)) &&
              a$(e, t.id, { width: t.props.w, height: t.props.h });
          !(function (e) {
            for (let t of e.getCurrentPageShapes()) {
              if ("frame" !== t.type || !tj(t)) continue;
              let a = tC(t);
              if (2 === a.layeringMediaLayoutVersion) continue;
              let r = "string" == typeof a.sourceHolderId ? a.sourceHolderId : null,
                i = r ? e.getShape(r) : null,
                n =
                  i?.type === "frame"
                    ? { width: i.props.w, height: i.props.h }
                    : { width: t.props.w, height: t.props.h },
                s = { x: 0, y: 0, w: t.props.w, h: t.props.h },
                o = eA({ x: 0, y: 0, w: n.width, h: n.height }),
                d = Math.min(o.w / Math.max(1, s.w), o.h / Math.max(1, s.h));
              for (let a of (e.updateShape({
                id: t.id,
                type: "frame",
                props: { w: n.width, h: n.height },
                meta: {
                  ...t.meta,
                  size: { width: Math.round(n.width), height: Math.round(n.height) },
                  layeringMediaLayoutVersion: 2,
                },
              }),
              e.getSortedChildIdsForParent(t.id))) {
                let t = e.getShape(a);
                if (!t) continue;
                let r = tC(t);
                if (
                  "image" === t.type &&
                  ("layering-background" === r.kind || "layering-background" === r.asuiNode)
                ) {
                  e.updateShape({
                    id: t.id,
                    type: "image",
                    x: o.x,
                    y: o.y,
                    props: { w: o.w, h: o.h },
                  });
                  continue;
                }
                let i = (function (e, t, a) {
                  let r = a.w / Math.max(1, t.w),
                    i = a.h / Math.max(1, t.h);
                  return {
                    x: a.x + (e.x - t.x) * r,
                    y: a.y + (e.y - t.y) * i,
                    w: Math.max(1, e.w * r),
                    h: Math.max(1, e.h * i),
                  };
                })(
                  {
                    x: t.x,
                    y: t.y,
                    w: "image" === t.type || "text" === t.type ? t.props.w : 1,
                    h: "image" === t.type ? t.props.h : 1,
                  },
                  s,
                  o,
                );
                "image" === t.type
                  ? e.updateShape({
                      id: t.id,
                      type: "image",
                      x: i.x,
                      y: i.y,
                      props: { w: i.w, h: i.h },
                    })
                  : "text" === t.type &&
                    e.updateShape({
                      id: t.id,
                      type: "text",
                      x: i.x,
                      y: i.y,
                      props: { w: i.w, scale: Math.max(0.01, t.props.scale * d) },
                    });
              }
            }
          })(e);
          for (let t of e.getCurrentPageShapes().filter((e) => {
            if ("image" !== e.type || String(e.parentId).startsWith("shape:")) return !1;
            let t = tC(e);
            return "generated-image" !== t.kind && "generated-image" !== t.asuiNode;
          }))
            (!(function (e, t) {
              let a = e.getShapePageBounds(t.id);
              if (!a) return;
              let r = tX(a),
                i = (0, c.n6Y)();
              (e.createShape({
                id: i,
                type: "frame",
                x: r.x,
                y: r.y,
                props: { w: r.w, h: r.h, name: tI, color: "blue" },
                meta: {
                  kind: "image-holder",
                  asuiNode: "image-holder",
                  asuiMetaVersion: 1,
                  size: { width: Math.round(r.w), height: Math.round(r.h) },
                  sizePreset: "custom",
                  layoutMode: "manual",
                  latestVersionId: tL(t),
                  latestImageShapeId: t.id,
                },
              }),
                e.reparentShapes([t.id], i));
              let n = eA({ x: 0, y: 0, w: r.w, h: r.h });
              e.updateShape({
                id: t.id,
                type: "image",
                x: n.x,
                y: n.y,
                props: { w: n.w, h: n.h },
                meta: {
                  ...t.meta,
                  kind: "generated-image",
                  asuiNode: "generated-image",
                  asuiMetaVersion: 1,
                  versionId: tL(t),
                },
              });
            })(e, t),
              az(e, t, S));
          (!(function (e) {
            for (let t of e.getCurrentPageShapes()) {
              if ("frame" !== t.type || !tN(t)) continue;
              let a = tC(t);
              if (2 === a.sliceDisplayLayoutVersion) continue;
              let r = eq.dN.safeParse(a.sliceMetadata);
              if (!r.success) continue;
              let i = r.data,
                n = e.getShape(i.sourceImageId),
                s = ay(e, t.id),
                o = s ? e.getShape(s) : null;
              if (n?.type !== "image" || o?.type !== "image") continue;
              let d = (function (e, t, a) {
                let r = a ? t.w / Math.max(1, a.width) : 1,
                  i = a ? t.h / Math.max(1, a.height) : 1;
                return {
                  width: Math.max(1, Math.round(e.width * r)),
                  height: Math.max(1, Math.round(e.height * i)),
                };
              })(i.sourceRect, { w: n.props.w, h: n.props.h }, i.sourceImageSize);
              (e.updateShape({
                id: t.id,
                type: "frame",
                props: { w: d.width, h: d.height },
                meta: {
                  ...t.meta,
                  size: { width: d.width, height: d.height },
                  sliceDisplayLayoutVersion: 2,
                },
              }),
                e.updateShape({
                  id: o.id,
                  type: "image",
                  x: 0,
                  y: 0,
                  props: { w: d.width, h: d.height },
                }));
            }
          })(e),
            e.registerExternalContentHandler("files", async (t) => {
              let a = t.files.filter((e) => e.type.toLowerCase().startsWith("image/")),
                r = t.files.filter((e) => !e.type.toLowerCase().startsWith("image/"));
              if (a.length > 0) {
                e.markHistoryStoppingPoint("import-images");
                try {
                  let r = await a_(e, a, t.point, S);
                  iu((e) => [...e, ...r.versions]);
                } catch (e) {
                  il(tY(e, "图片导入失败"));
                }
              }
              if (r.length > 0) {
                let a = (
                    await Promise.all(
                      r.map((t) => e.getAssetForExternalContent({ type: "file", file: t })),
                    )
                  ).filter((e) => !!e),
                  i = t.point ?? e.getViewportPageBounds().center;
                await (0, c.ltV)(e, a, i);
              }
            }),
            a &&
              a.length > 0 &&
              a_(e, a, void 0, S)
                .then(({ versions: e }) => iu((t) => [...t, ...e]))
                .catch((e) => il(tY(e, "图片导入失败"))));
          let n = e
            .getCurrentPageShapes()
            .filter((e) => "frame" === e.type && (tN(e) || t$(e)))
            .map((e) => ({ id: e.id, type: "frame", props: { name: t$(e) ? tS : tI } }));
          n.length > 0 && e.updateShapes(n);
          let s = e
            .getCurrentPageShapes()
            .filter((e) => {
              let t = tC(e);
              return (
                "arrow" === e.type &&
                ("video-link" === t.kind ||
                  "video-link" === t.asuiNode ||
                  "version-link" === t.kind ||
                  "version-link" === t.asuiNode)
              );
            })
            .map((e) => e.id);
          (s.length > 0 && e.deleteShapes(s),
            i$(e),
            iC(e),
            iA(e),
            iW(e),
            iO(e),
            (_.current = e.getSelectedShapeIds().join("|")),
            M.current?.());
          let o = e.store.listen(
              () => {
                (i$(e), iC(e), iE(e), iW(e), iO(e));
              },
              { source: "all", scope: "document" },
            ),
            d = e.store.listen(
              () => {
                let t = e.getSelectedShapeIds().join("|");
                if (t !== _.current) {
                  ((_.current = t), iC(e));
                  let a = e.getOnlySelectedShape(),
                    r = at(e, a);
                  a &&
                    r &&
                    a.id !== r &&
                    !e.isIn("select.crop") &&
                    !e.getCroppingShapeId() &&
                    queueMicrotask(() => {
                      let t = e.getOnlySelectedShape();
                      t?.id !== a.id ||
                        e.isIn("select.crop") ||
                        e.getCroppingShapeId() ||
                        e.select(r);
                    });
                }
                (eo(!["select", "hand"].includes(e.getCurrentToolId())), iE(e));
              },
              { source: "all", scope: "session" },
            );
          M.current = () => {
            (o(), d());
          };
        },
        [t, a, l, S, i$, iW, iE, iO, iC, iA],
      ),
      iK = (0, o.useCallback)(
        (e) => {
          var t;
          let a;
          if (((z.current = null), 0 !== e.button)) return;
          let r = e.target;
          if (
            !(r instanceof Element) ||
            !r.closest(".tl-canvas") ||
            r.closest(".canvas-main-toolbar-shell")
          )
            return;
          let i = C.current;
          if (!i) return;
          i.focus();
          let n = ae(i, { x: e.clientX, y: e.clientY });
          if (an) {
            let t = aK(i);
            if (!t?.sourceImageBounds.containsPoint(n)) {
              (e.preventDefault(), e.stopPropagation(), aw());
              return;
            }
          }
          let s = i.getShapeAtPoint(n, {
              hitInside: !0,
              hitFrameInside: !0,
              margin: 0,
              renderingOnly: !0,
            }),
            o = H.current;
          o && !(0, eN.oR)(a9(i), o.targetVideoShapeId) && i$(i);
          let d = (0, eN.i8)(H.current, s?.type === "image");
          if (d.shouldConsumePointer) {
            if ((e.preventDefault(), e.stopPropagation(), d.consumedPick && s?.type === "image")) {
              (iM(d.activePick), iT(i, s, d.consumedPick, d.consumedPick.mutationToken));
              return;
            }
            let t = d.activePick?.targetVideoShapeId;
            t && i.getShape(t) && (i.select(t), iC(i));
            return;
          }
          if (
            "select" !== i.getCurrentToolId() ||
            i.isIn("select.crop") ||
            ((t = { x: e.clientX, y: e.clientY }),
            (a = i.getSelectionScreenBounds()) &&
              [
                { x: a.x, y: a.y },
                { x: a.x + a.w, y: a.y },
                { x: a.x, y: a.y + a.h },
                { x: a.x + a.w, y: a.y + a.h },
              ].some((e) => 20 >= Math.hypot(t.x - e.x, t.y - e.y)))
          )
            return;
          let l = at(i, s);
          l && ((z.current = l), i.getOnlySelectedShapeId() !== l && (i.select(l), iC(i)));
        },
        [iT, aw, i$, an, iC, iM],
      ),
      iL = (0, o.useCallback)(
        (e) => {
          if (0 !== e.button) return;
          let t = e.target;
          if (!(t instanceof Element) || !t.closest(".tl-canvas")) return;
          let a = C.current;
          if (!a || "select" !== a.getCurrentToolId()) return;
          let r = ae(a, { x: e.clientX, y: e.clientY }),
            i = t.closest("[data-shape-id]")?.dataset.shapeId,
            n = i ? a.getShape(i) : void 0,
            s = a.getOnlySelectedShape(),
            o = s?.type === "text" && a.getShapePageBounds(s.id)?.containsPoint(r) ? s : void 0,
            d = a
              .getShapesAtPoint(r, { hitInside: !0, margin: a.getHitTestMargin() })
              .find((e) => "text" === e.type),
            l = n?.type === "text" ? n : (o ?? d);
          l &&
            a.canEditShape(l) &&
            (e.preventDefault(),
            e.stopPropagation(),
            a.markHistoryStoppingPoint("edit canvas text"),
            a.select(l.id),
            (0, c.tlf)(a, l, { selectAll: !0 }),
            iC(a));
        },
        [iC],
      ),
      iU = (0, o.useCallback)((e) => {
        let t = e.target;
        t instanceof Element && t.closest(".tl-canvas") && C.current?.focus();
      }, []),
      iY = (0, o.useCallback)(() => {
        let e = z.current;
        ((z.current = null),
          e &&
            queueMicrotask(() => {
              let t = C.current;
              !(!t || t.isIn("select.crop")) && t.getShape(e) && (t.select(e), iC(t));
            }));
      }, [iC]),
      iq = (0, o.useCallback)(() => {
        z.current = null;
      }, []),
      iJ = (0, o.useCallback)(({ sourceShapeId: e, side: t, viewportPoint: a, pagePoint: r }) => {
        eX({ x: a.x, y: a.y, sourceShapeId: e, side: t, pagePoint: r });
      }, []),
      iX = (0, o.useCallback)(
        (e) => {
          let t = C.current;
          if (!t || !eF) return;
          let a = t.getShapePageBounds(eF.sourceShapeId);
          if (!a) return;
          let r = "text" === e,
            i = r ? 260 : 360,
            n = r ? 96 : "video" === e ? 220 : 300,
            s = tX(a),
            o =
              eF.pagePoint ??
              ("right" === eF.side
                ? { x: s.x + s.w + 260, y: s.y + s.h / 2 }
                : { x: s.x - 260, y: s.y + s.h / 2 }),
            d = (0, c.n6Y)(),
            l = o.x - i / 2,
            u = o.y - n / 2;
          if (r)
            t.createShape({
              id: d,
              type: "text",
              x: l,
              y: u,
              props: {
                richText: (0, c.TP3)("生成文本"),
                color: "white",
                size: "m",
                font: "sans",
                textAlign: "start",
                w: i,
                scale: 1,
                autoSize: !1,
              },
              meta: {
                kind: "generated-text",
                asuiNode: "generated-text",
                asuiMetaVersion: 1,
                sourceShapeId: eF.sourceShapeId,
                status: "draft",
              },
            });
          else {
            let a = "video" === e;
            t.createShape({
              id: d,
              type: "frame",
              x: l,
              y: u,
              props: { w: i, h: n, name: a ? tS : tI },
              meta: {
                kind: a ? "video-node" : "image-holder",
                asuiNode: a ? "video-node" : "image-holder",
                asuiMetaVersion: 1,
                sourceShapeId: eF.sourceShapeId,
                status: "draft",
              },
            });
          }
          (t.select(d), e8(ar(t)), window.requestAnimationFrame(() => e8(ar(t))), eX(null));
        },
        [eF],
      ),
      iG = (0, o.useCallback)(() => iX("video"), [iX]),
      iZ = (0, o.useCallback)(
        (e, t) => {
          (Z?.kind === "holder" || Z?.kind === "image") &&
            (e.preventDefault(),
            e.stopPropagation(),
            e.currentTarget.setPointerCapture(e.pointerId),
            eX(null),
            e6({
              sourceShapeId: Z.shapeId,
              side: t,
              start: { x: e.clientX, y: e.clientY },
              current: { x: e.clientX, y: e.clientY },
              active: !1,
            }));
        },
        [Z],
      ),
      iQ = (0, o.useCallback)((e) => {
        e6((t) => {
          if (!t) return t;
          let a = { x: e.clientX, y: e.clientY },
            r = Math.hypot(a.x - t.start.x, a.y - t.start.y);
          return { ...t, current: a, active: t.active || r > 8 };
        });
      }, []),
      i0 = (0, o.useCallback)(
        (e) => {
          if ((e.preventDefault(), e.stopPropagation(), !eQ)) return;
          let t = C.current,
            a = eQ.active ? { x: e.clientX, y: e.clientY } : eQ.start,
            r = t ? ae(t, a) : void 0;
          (iJ({
            sourceShapeId: eQ.sourceShapeId,
            side: eQ.side,
            viewportPoint: a,
            pagePoint: eQ.active ? r : void 0,
          }),
            e6(null));
        },
        [eQ, iJ],
      ),
      i1 = (0, o.useCallback)(
        (e, t = "custom") => {
          let a = V(e);
          (tw(a), tA(a));
          let r = C.current;
          if (!r || Z?.kind !== "holder") return;
          let i = Z.shapeId,
            n = r.getShape(i);
          if (!n || ("frame" !== n.type && "geo" !== n.type)) return;
          let s = r.getShapePageBounds(i);
          if (!s) return;
          let o = s.x + s.w / 2 - a.width / 2,
            d = s.y + s.h / 2 - a.height / 2;
          if ("frame" === n.type) {
            (r.updateShape({
              id: i,
              type: "frame",
              x: o,
              y: d,
              props: { w: a.width, h: a.height, name: tI },
              meta: {
                ...n.meta,
                kind: "image-holder",
                asuiNode: "image-holder",
                asuiMetaVersion: 1,
                size: a,
                sizePreset: t,
                layoutMode: "manual",
              },
            }),
              a$(r, i, a));
            return;
          }
          r.updateShape({
            id: i,
            type: "geo",
            x: o,
            y: d,
            props: { w: a.width, h: a.height },
            meta: {
              ...n.meta,
              kind: "image-holder",
              asuiNode: "image-holder",
              asuiMetaVersion: 1,
              size: a,
              sizePreset: t,
              layoutMode: "manual",
            },
          });
        },
        [Z],
      ),
      i2 = (0, o.useCallback)(
        (e, t = "custom") => {
          let a = V(e);
          tA(a);
          let r = C.current;
          if (!r || Z?.kind !== "video") return;
          let i = Z.shapeId,
            n = r.getShape(i);
          if (!n || "frame" !== n.type) return;
          let s = r.getShapePageBounds(i);
          if (!s) return;
          let o = s.x + s.w / 2 - a.width / 2,
            d = s.y + s.h / 2 - a.height / 2;
          (r.updateShape({
            id: i,
            type: "frame",
            x: o,
            y: d,
            props: { w: a.width, h: a.height, name: tS },
            meta: {
              ...n.meta,
              kind: "video-node",
              asuiNode: "video-node",
              asuiMetaVersion: 1,
              size: a,
              sizePreset: t,
            },
          }),
            a$(r, i, a),
            e8(ar(r)));
        },
        [Z],
      ),
      i3 = (0, o.useCallback)(
        (e, t = "custom") => {
          Z?.kind === "video" ? i2(e, t) : i1(e, t);
        },
        [Z?.kind, i1, i2],
      ),
      i4 = (0, o.useCallback)(
        (e) => {
          i3(K(e, tP), e);
        },
        [tP, i3],
      ),
      i5 = (0, o.useCallback)(() => {
        let e = C.current;
        if (!e) return;
        iB();
        let t = e.getViewportPageBounds().center,
          a = (0, c.n6Y)();
        (e.createShape({
          id: a,
          type: "frame",
          x: t.x - tg.width / 2,
          y: t.y - tg.height / 2,
          props: { w: tg.width, h: tg.height, name: tI, color: "blue" },
          meta: {
            kind: "image-holder",
            asuiNode: "image-holder",
            asuiMetaVersion: 1,
            size: tg,
            sizePreset: "custom",
            layoutMode: "manual",
          },
        }),
          e.select(a),
          e.zoomToSelection({ animation: { duration: 220 } }),
          ii("idle"),
          io(""));
      }, [iB, tg]),
      i6 = (0, o.useCallback)(() => {
        let e = C.current;
        if (!e) return;
        iB();
        let t = e.getViewportPageBounds().center,
          a = (0, c.n6Y)();
        (e.createShape({
          id: a,
          type: "frame",
          x: t.x - 180,
          y: t.y - 110,
          props: { w: 360, h: 220, name: tS },
          meta: {
            kind: "video-node",
            asuiNode: "video-node",
            asuiMetaVersion: 1,
            status: "draft",
            creationMode: "standalone",
          },
        }),
          rY((0, ta.ML)("")),
          r4([]),
          e.select(a),
          e.zoomToSelection({ animation: { duration: 220 } }),
          ii("idle"),
          io(""));
      }, [iB]),
      i9 = (0, o.useCallback)(
        async (e = {}) => {
          let t = C.current;
          if (!t || Z?.kind !== "holder") return;
          let a = Z.shapeId,
            r = t.getShapePageBounds(a);
          if (r) {
            (iR(a, "正在生成图片", "shaping"), ii("generating"), io(""));
            try {
              let e = tX(r),
                i = await b(
                  await aH({
                    prompt: rK,
                    bounds: e,
                    requestSize: (0, eV.I)(rK, e),
                    referenceImageSrcs: r1.map((e) => e.src),
                  }),
                ),
                n = t.getShape(a),
                s =
                  n?.type === "frame"
                    ? aC(t, i, { x: 0, y: 0, w: e.w, h: e.h }, { parentId: a })
                    : aC(t, i, e);
              (n &&
                t.updateShape({
                  id: a,
                  type: n.type,
                  meta: {
                    ...n.meta,
                    kind: "image-holder",
                    asuiNode: "image-holder",
                    asuiMetaVersion: 1,
                    latestImageShapeId: s,
                    latestVersionId: i.versionId,
                  },
                }),
                t.select(a),
                iu((e) => [...e, i]),
                ii("success"),
                iB());
            } catch (i) {
              console.error("Failed to fill image holder", i);
              let r = tY(i, "图片生成失败");
              if ((t.select(a), ii("error"), io(r), il(r), iB(), e.rethrow)) throw i;
            }
          }
        },
        [iB, b, rK, r1, Z, iR],
      );
    (0, o.useCallback)(async () => {
      let e = C.current;
      if (!e || rj) return;
      let t = aD(e);
      if (!t) return void il("请先选中一个图片画布再使用一键高清");
      let a = e.getShapePageBounds(t.sourceHolderId);
      if (a) {
        (rP(!0),
          iR(t.sourceHolderId, "正在一键高清", "shaping", "scan-light"),
          ii("generating"),
          io(""));
        try {
          let r = (0, ea.HU)(),
            i = await fetch("/api/images/upscale", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...r,
                src: t.sourceImageSrc,
                parentVersionId: tK(t.sourceVersionId),
                prompt: "保持原图内容不变，只提升清晰度和细节质量",
                scale: 2,
                width: t.sourceWidth,
                height: t.sourceHeight,
                mode: r.baseUrl.trim() && r.apiKey.trim() ? "ai" : "local",
              }),
            }),
            n = await i.json().catch(() => ({}));
          if (!i.ok || !n.version) throw Error(n.error || "一键高清失败");
          let s = await b(n.version),
            o = tX(a),
            d = aB(e).filter((e) => !(0, eP.HY)(e, o)),
            l = (0, eP.eF)({ anchor: o, width: o.w, height: o.h, obstacles: d, margin: 72 }),
            { holderId: c } = aN(e, s, l);
          (e.select(c), iu((e) => [...e, s]), ii("success"), il("已生成一键高清图片"));
        } catch (t) {
          let e = tY(t, "一键高清失败");
          (ii("error"), io(e), il(e));
        } finally {
          (rP(!1), iB());
        }
      }
    }, [iB, b, iR, rj]);
    let i8 = (0, o.useCallback)(
        async (e) => {
          let t = C.current;
          if (!t || rk) return;
          let a = t.getShape(e);
          if (!a || "image" !== a.type || "effect-text" !== t7(a))
            return void il("请选择一个效果文字图层");
          let r = aW(t, e),
            i = a.props.assetId ? t.getAsset(a.props.assetId) : null;
          if (!r || !i || "image" !== i.type) return void il("无法读取该文字图层");
          (rC(String(e)), ii("generating"), io("正在识别文字图层"));
          try {
            var n, s, o;
            let e,
              d,
              l,
              u = await fetch("/api/vision/ocr", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ src: r }),
              }),
              h = await u.json().catch(() => ({}));
            if (!u.ok || !h.blocks) throw Error(h.error || "文字识别失败");
            if (0 === h.blocks.length) throw Error("没有识别到可编辑文字");
            t.markHistoryStoppingPoint("convert-layered-text-to-editable");
            let p =
              ((n = Math.max(1, Math.round(i.props.w))),
              (s = Math.max(1, Math.round(i.props.h))),
              (o = h.blocks),
              (e = a.props.w / n),
              (d = a.props.h / s),
              (l = []),
              o.forEach((r, i) => {
                let n = (r.fontSizePx ?? r.sourceRect.height) * d,
                  s = r.color?.toUpperCase(),
                  o = (0, c.n6Y)();
                (t.createShape({
                  id: o,
                  type: "text",
                  parentId: a.parentId,
                  x: a.x + r.sourceRect.x * e,
                  y: a.y + r.sourceRect.y * d,
                  props: {
                    richText: (0, c.TP3)(aL(r.content)),
                    color: "#FFFFFF" === s || "#F2F8FE" === s ? "white" : "black",
                    size: n >= 34 ? "l" : n >= 22 ? "m" : "s",
                    font: "sans",
                    textAlign:
                      "center" === r.align ? "middle" : "right" === r.align ? "end" : "start",
                    w: Math.max(16, r.sourceRect.width * e),
                    scale: 1,
                    autoSize: !1,
                  },
                  meta: {
                    kind: "layering-editable-text",
                    asuiNode: "layering-editable-text",
                    asuiMetaVersion: 1,
                    sourceImageId: a.id,
                    sourceBlockIndex: i,
                    sourceRect: r.sourceRect,
                    sourceConfidence: r.confidence,
                    extractedColor: r.color ?? null,
                    extractedFontSizePx: r.fontSizePx ?? null,
                    extractedLineHeightPx: r.lineHeightPx ?? null,
                    extractedFontWeight: r.fontWeight ?? null,
                    status: "ready" === r.editableStatus ? "completed" : "needs_review",
                    fontMatchStatus: r.editableStatus,
                    layerName: r.content,
                  },
                }),
                  l.push(o));
              }),
              l);
            (t.select(...p),
              ii("success"),
              il(
                h.reviewCount
                  ? `已创建 ${p.length} 个可编辑文字层，其中 ${h.reviewCount} 个需要复核`
                  : `已创建 ${p.length} 个可编辑文字层`,
              ));
          } catch (t) {
            let e = tY(t, "文字图层转换失败");
            (ii("error"), io(e), il(e));
          } finally {
            rC(void 0);
          }
        },
        [rk],
      ),
      i7 = (0, o.useCallback)(
        async (e) => {
          let t = C.current;
          if (!t || rM) return;
          let a = t.getShape(e);
          if (!a || "image" !== a.type || "icon" !== t7(a)) return void il("请选择一个 Icon 图层");
          let r = aW(t, e),
            i = a.props.assetId ? t.getAsset(a.props.assetId) : null,
            s = (0, ea.HU)();
          if (!r || !i || "image" !== i.type) return void il("无法读取该 Icon 图层");
          if (!s.textBaseUrl || !s.textApiKey || !s.textModel)
            return void il("转换 SVG 需要先配置支持图片理解的文字模型");
          (rN(String(e)), ii("generating"), io("正在重建 SVG 图标"));
          try {
            let e = await fetch("/api/vision/trace-icon", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  src: r,
                  width: Math.max(1, Math.round(i.props.w)),
                  height: Math.max(1, Math.round(i.props.h)),
                  textBaseUrl: s.textBaseUrl,
                  textApiKey: s.textApiKey,
                  textModel: s.textModel,
                }),
              }),
              o = await e.json().catch(() => ({}));
            if (!e.ok || !o.src || !o.width || !o.height) throw Error(o.error || "SVG 重建失败");
            let d = tC(a),
              l = await b({
                versionId: `svg-icon-${(0, n.i)()}`,
                parentVersionId: tL(a),
                prompt: `SVG 重建：${String(d.layerName || "Icon")}`,
                src: o.src,
                width: a.props.w,
                height: a.props.h,
                pixelWidth: o.width,
                pixelHeight: o.height,
                createdAt: new Date().toISOString(),
              });
            t.markHistoryStoppingPoint("convert-layered-icon-to-svg");
            let c = aC(
              t,
              l,
              { x: a.x, y: a.y, w: a.props.w, h: a.props.h },
              {
                parentId: a.parentId,
                mediaInset: 0,
                meta: {
                  kind: "layering-svg-icon",
                  asuiNode: "layering-svg-icon",
                  sourcePngShapeId: a.id,
                  sourceRect: d.sourceRect,
                  analysisId: d.analysisId,
                  analysisElementId: d.analysisElementId,
                  status: "completed",
                  layerName: `${String(d.layerName || "Icon")} SVG`,
                },
              },
            );
            (t.updateShape({
              id: a.id,
              type: "image",
              opacity: 0,
              meta: { ...d, replacedByShapeId: c },
            }),
              iu((e) => [...e, l]),
              t.select(c),
              ii("success"),
              il("已转换为 SVG，原 PNG 图层已保留"));
          } catch (t) {
            let e = tY(t, "SVG 重建失败");
            (ii("error"), io(e), il(e));
          } finally {
            rN(void 0);
          }
        },
        [rM, b],
      ),
      ne = (0, o.useCallback)((e) => {
        let t = C.current;
        if (!t) return;
        let a = t.getShape(e),
          r = tC(a).sourcePngShapeId;
        if ("string" != typeof r) return void il("没有找到原 PNG 图层");
        let i = t.getShape(r);
        i
          ? (t.markHistoryStoppingPoint("restore-layered-png-icon"),
            t.updateShapes([
              { id: i.id, type: i.type, opacity: 1 },
              { id: a.id, type: a.type, opacity: 0 },
            ]),
            t.select(i.id),
            il("已恢复原 PNG 图层"))
          : il("原 PNG 图层已被删除");
      }, []),
      nt = (0, o.useCallback)(
        async (e = {}) => {
          let t = C.current;
          if (!t || !ed) return;
          let a = t.getShapePageBounds(ed.imageId);
          if (!a) return;
          let r = ic.find((e) => e.versionId === ed.versionId);
          (iR(ed.imageId, "正在生成新版本", "composing", "scan-light"), ii("editing"), io(""));
          try {
            await new Promise((e) => window.setTimeout(e, 650));
            let e = t
                .getCurrentPageShapes()
                .filter((e) => e.id !== ed.imageId)
                .map((e) => t.getShapePageBounds(e.id))
                .filter((e) => !!e)
                .map(tX),
              i = (0, eP.eF)({ anchor: tX(a), width: a.w, height: a.h, obstacles: e, margin: 190 }),
              n = ac(t, ed.imageId, [ed.annotationId]),
              s =
                (await ad(t, ed.imageId, n).catch(
                  (e) => (console.warn("Failed to export annotated reference image", e), null),
                )) ??
                r?.src ??
                aW(t, ed.imageId) ??
                void 0,
              o = await b(
                await aH({
                  prompt: r?.prompt ?? rK,
                  feedbackItems: ah(t, ed.imageId, [
                    {
                      annotationId: ed.annotationId,
                      imageId: ed.imageId,
                      versionId: ed.versionId,
                      text: au(t, ed.annotationId, n),
                    },
                  ]),
                  parentVersionId: tK(ed.versionId),
                  bounds: i,
                  requestSize: ap(r, a),
                  sourceImageSrc: s,
                  sourceImageMode: "edit",
                }),
              ),
              { holderId: d, imageId: l } = aN(t, o, i);
            (aM(t, l, ed.imageId, [ed.annotationId]),
              tp(ai(t)),
              t.select(d),
              t.zoomToSelection({ animation: { duration: 240 } }),
              iu((e) => [...e, o]),
              ii("success"),
              iB());
          } catch (a) {
            console.error("Failed to generate from annotation", a);
            let t = tY(a, "图片生成失败");
            if ((ii("error"), io(t), il(t), iB(), e.rethrow)) throw a;
          }
        },
        [ed, iB, rK, iR, ic],
      ),
      na = (0, o.useCallback)(async () => {
        var e;
        let t,
          a,
          r = C.current;
        if (!r || !ed) return;
        let i = r.getShapePageBounds(ed.imageId);
        if (!i) return;
        let n = aW(r, ed.imageId),
          s =
            ((t = ac(r, ed.imageId, [(e = ed.annotationId)])
              .filter((e) => !av(r, e))
              .map((e) => r.getShapePageBounds(e))
              .filter((e) => !!e)
              .map(tX)),
            (a = r.getShapePageBounds(e)),
            al(t) ?? (a ? tX(a) : null));
        if (n && s) {
          (iR(ed.imageId, "正在启动抠图服务", "searching", "scan-light"),
            ii("editing"),
            io("正在抠取圈选区域主体"));
          try {
            let e = await ao(n, tX(i), s),
              t = await (0, e2.P)({
                onPhase: (e) => {
                  let t = tq[e];
                  (io(t),
                    iR(ed.imageId, t, "processing" === e ? "working" : "searching", "scan-light"));
                },
                run: async () => b(await aO({ imageSrc: e.src, width: e.width, height: e.height })),
              }),
              a = r
                .getCurrentPageShapes()
                .filter((e) => e.id !== ed.imageId)
                .map((e) => r.getShapePageBounds(e.id))
                .filter((e) => !!e)
                .map(tX),
              o = Math.min(1, 320 / Math.max(1, s.w)),
              d = (0, eP.eF)({
                anchor: s,
                width: Math.max(80, s.w * o),
                height: Math.max(80, s.h * o),
                obstacles: a,
                margin: 80,
              }),
              l = aC(r, t, d);
            (r.select(l),
              r.zoomToSelection({ animation: { duration: 240 } }),
              iu((e) => [...e, t]),
              ii("success"),
              io(""),
              iB());
          } catch (t) {
            console.error("Failed to cut out annotation region", t);
            let e = tY(t, "抠图失败");
            (ii("error"), io(e), il(e), iB());
          }
        }
      }, [ed, iB, iR]),
      nr = (0, o.useCallback)(async () => {
        (ru(!0), rp(""));
        try {
          let e = await fetch("/api/local-models"),
            t = await e.json().catch(() => ({}));
          if (!e.ok || !t.models) throw Error(t.error ?? "无法读取本地抠图模型");
          rl(t.models);
        } catch (e) {
          rp(tY(e, "无法读取本地抠图模型"));
        } finally {
          ru(!1);
        }
      }, []),
      ni = (0, o.useCallback)(async () => {
        (rv(!0), rI(""));
        try {
          let e = await fetch("/api/local-models"),
            t = await e.json().catch(() => ({}));
          if (!e.ok || !t.models) throw Error(t.error ?? "无法读取本地标记模型");
          ry(t.models);
        } catch (e) {
          rI(tY(e, "无法读取本地标记模型"));
        } finally {
          rv(!1);
        }
      }, []),
      nn = (0, o.useCallback)(
        async (e, t) => {
          let a = C.current;
          if (!a) return;
          let r = t ?? aK(a);
          if (!r) return void il("请先选中一个包含图片的画布");
          if (r.sourceWidth >= 4096 || r.sourceHeight >= 4096)
            return void il("原图已达到扩图尺寸上限 4096 像素");
          let i = eU.TU.find((t) => t.id === e)?.name ?? e,
            n = a.getShape(r.sourceImageId);
          if (!n) return void il("画布图片读取失败");
          (ii("editing"),
            io(`正在使用${i}识别画面元素`),
            iR(r.sourceHolderId, `正在使用${i}识别`, "searching", "scan-light"));
          try {
            let t = r.sourceImageSrc;
            if (
              (t.startsWith("asset:") &&
                n.props.assetId &&
                (t =
                  (await a.resolveAssetUrl(n.props.assetId, { shouldResolveToOriginal: !0 })) ?? t),
              !t || t.startsWith("asset:"))
            )
              throw Error("画布图片资源不可读取");
            let s = await fetch("/api/local-models/infer", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: e, imageSrc: t }),
              }),
              o = await s.json().catch(() => ({}));
            if (!s.ok) throw Error(o.error ?? `${i}识别失败`);
            let d = (o.candidates ?? []).filter(
                (e) => e.width > 2 && e.height > 2 && e.confidence > 0,
              ),
              l = a.getCurrentPageShapes().filter((e) => {
                let t = tC(e);
                return "model-annotation" === t.kind && t.sourceShapeId === r.sourceImageId;
              });
            l.length && a.deleteShapes(l.map((e) => e.id));
            let u = n.props.w / Math.max(1, r.sourceWidth),
              h = n.props.h / Math.max(1, r.sourceHeight),
              p = d.map((t) => {
                let i = (0, c.n6Y)();
                return (
                  a.createShape({
                    id: i,
                    type: "geo",
                    parentId: n.parentId,
                    x: n.x + t.x * u,
                    y: n.y + t.y * h,
                    props: {
                      geo: "rectangle",
                      w: Math.max(4, t.width * u),
                      h: Math.max(4, t.height * h),
                      color: "red",
                      labelColor: "red",
                      fill: "none",
                      dash: "dashed",
                      size: "m",
                      font: "sans",
                      align: "middle",
                      verticalAlign: "middle",
                      richText: (0, c.TP3)(`${t.label} ${(100 * t.confidence).toFixed(0)}%`),
                    },
                    meta: {
                      kind: "model-annotation",
                      asuiNode: "model-annotation",
                      asuiMetaVersion: 1,
                      sourceShapeId: r.sourceImageId,
                      sourceImageId: r.sourceImageId,
                      markingModelId: e,
                      confidence: t.confidence,
                      sourceRect: { x: t.x, y: t.y, width: t.width, height: t.height },
                      label: t.label,
                    },
                  }),
                  i
                );
              });
            (p.length
              ? (a.markHistoryStoppingPoint("model marking"),
                a.select(...p),
                il(`已标记 ${p.length} 个画面元素`))
              : (a.select(r.sourceHolderId),
                il("未识别到常见物体；界面按钮和文字请使用手动切图或精修")),
              ii("success"),
              io(""));
          } catch (t) {
            console.error("Failed to mark selected canvas", t);
            let e = tY(t, "标记失败");
            (ii("error"), io(e), il(e), a.select(r.sourceHolderId));
          } finally {
            iB();
          }
        },
        [iB, iR],
      ),
      ns = (0, o.useCallback)(
        async (e) => {
          if (rS) return;
          let t = C.current,
            a = t ? aK(t) : null;
          if (!a) return void il("请先选中一个包含图片的画布");
          let r = eU.TU.find((t) => t.id === e)?.name ?? e;
          (rb(e), rI(""), il(`正在下载${r}，完成后自动标记`));
          try {
            let t = await (0, eY.T)(e);
            (ry(t), rb(null), await nn(e, a));
          } catch (t) {
            let e = tY(t, `${r}下载失败`);
            (rI(e), il(e));
          } finally {
            rb(null);
          }
        },
        [rS, nn],
      ),
      no = (0, o.useCallback)(
        async (e, t) => {
          let a = C.current;
          if (!a || rs) return;
          let r = t ?? aK(a);
          if (!r) return void il("请先选中一个包含图片的画布");
          let i = a.getShapePageBounds(r.sourceHolderId) ?? r.sourceImageBounds,
            n = r.sourceVersionId,
            s = eU.YA.find((t) => t.id === e)?.name ?? e;
          (ro(!0),
            iR(r.sourceHolderId, `正在加载${s}`, "searching", "scan-light"),
            ii("editing"),
            io(`正在加载${s}`));
          try {
            let t = await fetch("/api/local-models"),
              o = await t.json().catch(() => ({}));
            if (!t.ok) throw Error(o.error ?? "无法读取本地抠图模型");
            let d = o.models ?? {};
            if ((rl(d), !d[e])) throw Error(`${s}尚未下载，请重新打开抠图菜单下载`);
            ((0, eU.Ne)(e),
              io("正在识别主体并移除背景"),
              iR(r.sourceHolderId, "正在识别主体并移除背景", "working", "scan-light"));
            let l = await aO({
                imageSrc: r.sourceImageSrc,
                width: r.sourceWidth,
                height: r.sourceHeight,
                engine: e,
              }),
              c = await b({ ...l, parentVersionId: tK(n) }),
              u = a
                .getCurrentPageShapes()
                .filter((e) => e.id !== r.sourceHolderId && e.parentId !== r.sourceHolderId)
                .map((e) => a.getShapePageBounds(e.id))
                .filter((e) => !!e)
                .map(tX),
              h = (0, eP.eF)({ anchor: tX(i), width: i.w, height: i.h, obstacles: u, margin: 190 }),
              { holderId: p, imageId: g } = aN(a, c, h);
            (aM(a, g, r.sourceImageId),
              tp(ai(a)),
              iu((e) => [...e, c]),
              a.select(p),
              a.zoomToSelection({ animation: { duration: 240 } }),
              ii("success"),
              io(""));
          } catch (t) {
            console.error("Failed to cut out selected canvas", t);
            let e = tY(t, "抠图失败");
            (a.select(r.sourceHolderId), ii("error"), io(e), il(e));
          } finally {
            (ro(!1), iB());
          }
        },
        [iB, rs, b, iR],
      ),
      nd = (0, o.useCallback)(
        async (e) => {
          if (rg || rs) return;
          let t = C.current,
            a = t ? aK(t) : null;
          if (!a) return void il("请先选中一个包含图片的画布");
          let r = eU.YA.find((t) => t.id === e)?.name ?? e;
          (rm(e), rp(""), il(`正在下载${r}，完成后自动抠图`));
          try {
            let t = await (0, eY.T)(e);
            (rl(t), (0, eU.Ne)(e), rm(null), await no(e, a));
          } catch (t) {
            let e = tY(t, `${r}下载失败`);
            (rp(e), il(e));
          } finally {
            rm(null);
          }
        },
        [no, rs, rg],
      ),
      nl = (0, o.useCallback)(
        async (e = {}) => {
          let t = C.current;
          if (!t || !ec) return;
          let a = t.getShapePageBounds(ec.imageId);
          if (!a) return;
          let r = ic.find((e) => e.versionId === ec.versionId);
          (iR(ec.imageId, "正在整合多个标注", "solving", "scan-light"), ii("editing"), io(""));
          try {
            await new Promise((e) => window.setTimeout(e, 650));
            let e = t
                .getCurrentPageShapes()
                .filter((e) => e.id !== ec.imageId)
                .map((e) => t.getShapePageBounds(e.id))
                .filter((e) => !!e)
                .map(tX),
              i = (0, eP.eF)({ anchor: tX(a), width: a.w, height: a.h, obstacles: e, margin: 190 }),
              n = ac(
                t,
                ec.imageId,
                ec.annotations.map((e) => e.annotationId),
              ),
              s =
                (await ad(t, ec.imageId, n).catch(
                  (e) => (console.warn("Failed to export annotated reference image", e), null),
                )) ??
                r?.src ??
                aW(t, ec.imageId) ??
                void 0;
            (console.info("[asui-canvas] multi annotation edit", {
              imageId: ec.imageId,
              versionId: ec.versionId,
              annotationCount: ec.annotations.length,
              relatedAnnotationCount: n.length,
              annotations: ec.annotations.map((e) => e.text),
            }),
              io("正在整合多个标注"));
            let o = ah(t, ec.imageId, ec.annotations),
              d = await b(
                await aH({
                  prompt: r?.prompt ?? rK,
                  feedbackItems: o,
                  parentVersionId: tK(ec.versionId),
                  bounds: i,
                  requestSize: ap(r, a),
                  sourceImageSrc: s,
                  sourceImageMode: "edit",
                }),
              ),
              { holderId: l, imageId: c } = aN(t, d, i);
            (aM(
              t,
              c,
              ec.imageId,
              ec.annotations.map((e) => e.annotationId),
            ),
              tp(ai(t)),
              t.select(l),
              t.zoomToSelection({ animation: { duration: 240 } }),
              iu((e) => [...e, d]),
              ii("success"),
              iB());
          } catch (a) {
            console.error("Failed to generate from annotations", a);
            let t = tY(a, "图片生成失败");
            if ((ii("error"), io(t), il(t), iB(), e.rethrow)) throw a;
          }
        },
        [iB, ec, rK, iR, ic],
      ),
      nc = (0, o.useCallback)(
        async (e) => {
          let t = C.current;
          if (!t) return;
          let a = await b(e),
            r = im.current,
            i =
              ("string" == typeof r?.sourceShapeId ? r.sourceShapeId : null) ??
              ec?.imageId ??
              ed?.imageId ??
              (function (e, t) {
                if (!t) return null;
                let a = e.getCurrentPageShapes().find((e) => {
                  let a = tC(e);
                  return "image" === e.type && a.versionId === t;
                });
                return a?.id;
              })(t, a.parentVersionId),
            n = i ? t.getShapePageBounds(i) : null,
            s =
              r?.annotationIds ??
              ec?.annotations.map((e) => e.annotationId) ??
              (ed ? [ed.annotationId] : []);
          if (i && n) {
            let e = t
                .getCurrentPageShapes()
                .filter((e) => e.id !== i)
                .map((e) => t.getShapePageBounds(e.id))
                .filter((e) => !!e)
                .map(tX),
              { holderId: r, imageId: o } = aN(
                t,
                a,
                (0, eP.eF)({ anchor: tX(n), width: n.w, height: n.h, obstacles: e, margin: 190 }),
              );
            (aM(t, o, i, s),
              tp(ai(t)),
              t.select(r),
              t.zoomToSelection({ animation: { duration: 240 } }),
              iu((e) => [...e, a]),
              ii("success"),
              io(""));
            return;
          }
          if (Z?.kind === "holder") {
            let e = Z.shapeId,
              r = t.getShapePageBounds(e),
              i = t.getShape(e);
            if (r && tN(i)) {
              let n = tX(r),
                s =
                  i?.type === "frame"
                    ? aC(t, a, { x: 0, y: 0, w: n.w, h: n.h }, { parentId: e })
                    : aC(t, a, n);
              (i &&
                t.updateShape({
                  id: e,
                  type: i.type,
                  meta: {
                    ...i.meta,
                    kind: "image-holder",
                    asuiNode: "image-holder",
                    asuiMetaVersion: 1,
                    latestImageShapeId: s,
                    latestVersionId: a.versionId,
                  },
                }),
                t.select(e),
                iu((e) => [...e, a]),
                ii("success"),
                io(""));
              return;
            }
          }
          let o = t.getViewportPageBounds(),
            d = Math.min(a.width, Math.max(240, 0.4 * o.w)),
            l = Math.max(120, d * (a.height / Math.max(1, a.width))),
            { holderId: c } = aN(t, a, {
              x: o.x + o.w / 2 - d / 2,
              y: o.y + o.h / 2 - l / 2,
              w: d,
              h: l,
            });
          (t.select(c),
            t.zoomToSelection({ animation: { duration: 240 } }),
            iu((e) => [...e, a]),
            ii("success"),
            io(""));
        },
        [ed, ec, Z],
      ),
      nu = (0, o.useCallback)(
        async (e) => {
          for (let t = 0; t < 120; t += 1) {
            await new Promise((e) => setTimeout(e, 1200));
            let t = await fetch(`/api/codex-tasks?taskId=${encodeURIComponent(e)}`);
            if (!t.ok) continue;
            let a = await t.json();
            if (a.task?.status === "done") {
              (a.task.result?.version
                ? (await nc(a.task.result.version),
                  il(a.task.result.message ?? "Codex 图片任务已完成，结果已插回画布。"))
                : il("Codex 图片任务已完成，但没有返回可插入的图片结果。"),
                rE("idle"),
                rD(""),
                (im.current = null));
              return;
            }
            if (a.task?.status === "failed") {
              (il(a.task.error ?? "Codex 图片任务处理失败。"),
                rE("idle"),
                rD(""),
                (im.current = null));
              return;
            }
          }
          il("Codex 图片任务仍在处理中；请确认 codex:image-runner 正在运行。");
        },
        [nc],
      );
    (0, o.useEffect)(() => {
      rW &&
        "generating" === rA &&
        ig.current !== rW &&
        ((ig.current = rW),
        nu(rW).finally(() => {
          ig.current === rW && (ig.current = "");
        }));
    }, [rW, rA, nu]);
    let nh = (0, o.useCallback)(async () => {
        let e = C.current;
        if (!e) return {};
        if (ec) {
          let t = ac(
              e,
              ec.imageId,
              ec.annotations.map((e) => e.annotationId),
            ),
            a = await ad(e, ec.imageId, t).catch(() => null);
          return {
            sourceShapeId: ec.imageId,
            versionId: ec.versionId,
            sourceImageSrc: aW(e, ec.imageId) ?? void 0,
            referenceImageSrc: a ?? void 0,
            feedbackItems: ah(e, ec.imageId, ec.annotations),
          };
        }
        if (ed) {
          let t = ac(e, ed.imageId, [ed.annotationId]),
            a = await ad(e, ed.imageId, t).catch(() => null);
          return {
            sourceShapeId: ed.imageId,
            versionId: ed.versionId,
            sourceImageSrc: aW(e, ed.imageId) ?? void 0,
            referenceImageSrc: a ?? void 0,
            feedbackItems: ah(e, ed.imageId, [
              {
                annotationId: ed.annotationId,
                imageId: ed.imageId,
                versionId: ed.versionId,
                text: au(e, ed.annotationId, t),
              },
            ]),
          };
        }
        if (Z?.kind === "image" || Z?.kind === "holder") {
          let t = (function (e, t) {
            if (!t) return null;
            if ("image" === t.kind) {
              let a = e.getShape(t.shapeId),
                r = e.getShapePageBounds(t.shapeId);
              if (!a || "image" !== a.type || !r) return null;
              let i = tC(a);
              return {
                imageId: a.id,
                versionId: "string" == typeof i.versionId ? i.versionId : t.versionId,
                bounds: tX(r),
              };
            }
            if ("holder" === t.kind) {
              let a = e.getShape(t.shapeId),
                r = e.getShapePageBounds(t.shapeId),
                i = ay(e, t.shapeId);
              if (!a || !r || !i) return null;
              let n = tC(e.getShape(i)),
                s = tC(a);
              return {
                imageId: i,
                versionId:
                  "string" == typeof n.versionId
                    ? n.versionId
                    : "string" == typeof s.latestVersionId
                      ? s.latestVersionId
                      : void 0,
                bounds: tX(r),
              };
            }
            return null;
          })(e, Z);
          if (!t) return {};
          let a = aS(e, t.imageId),
            r = a.map((e) => e.annotationId),
            i = r.length ? ac(e, t.imageId, r) : [],
            n = i.length ? await ad(e, t.imageId, i).catch(() => null) : null;
          return {
            sourceShapeId: t.imageId,
            versionId: t.versionId,
            annotationIds: r,
            sourceImageSrc: aW(e, t.imageId) ?? void 0,
            referenceImageSrc: n ?? void 0,
            feedbackItems: a.length ? ah(e, t.imageId, a) : void 0,
            width: Math.round(t.bounds.w),
            height: Math.round(t.bounds.h),
          };
        }
        let t = e
          .getSelectedShapeIds()
          .map((t) => {
            let a = e.getShape(t);
            return a && tv.has(a.type) ? av(e, a.id) : "";
          })
          .filter(Boolean)
          .join("\n")
          .trim();
        return t
          ? {
              annotationIds: e.getSelectedShapeIds().filter((t) => {
                let a = e.getShape(t);
                return !!(a && tv.has(a.type));
              }),
              prompt: t,
              width: tg.width,
              height: tg.height,
            }
          : {};
      }, [ed, tg.height, tg.width, ec, Z]),
      np = (0, o.useCallback)(() => {
        let e = O.current;
        (L.current?.abort(new DOMException("用户结束切图", "AbortError")),
          (L.current = null),
          e?.aiJob && (0, ts.KH)(e.sessionId),
          (W.current = {}),
          (D.current = void 0),
          aA(null),
          aJ(null));
      }, []),
      ng = (0, o.useCallback)((e, t) => {
        let a = C.current;
        if (!a) return;
        let r = new c.l2P(t.x, t.y);
        "in" === e
          ? a.zoomIn(r, { animation: { duration: 100 } })
          : a.zoomOut(r, { animation: { duration: 100 } });
      }, []),
      nm = (0, o.useCallback)(async () => {
        if (O.current) return void np();
        let e = C.current;
        if (!e) return;
        let t = aD(e);
        if (!t) return void il("请先选中一个包含图片的画布");
        let a = t.sourceImageSrc;
        if (a.startsWith("asset:")) {
          let r = e.getShape(t.sourceImageId);
          a = r?.props.assetId
            ? ((await e.resolveAssetUrl(r.props.assetId, { shouldResolveToOriginal: !0 })) ?? a)
            : a;
        }
        let r = await aE(a).catch(() => null),
          i = {
            ...t,
            sourceImageSrc: a,
            ...(r ? { sourceWidth: r.width, sourceHeight: r.height } : {}),
            sessionId: `slice-${(0, n.i)()}`,
            phase: "menu",
            processingMode: "native",
            nativeOptions: (0, eO.lp)(),
            settingsSidebarOpen: !1,
            candidates: [],
            selectedIds: new Set(),
          };
        ((O.current = i), aA(i), aJ(t0(e, t.sourceImageId)), e.select(t.sourceHolderId));
      }, [np]),
      nf = (0, o.useCallback)(async () => {
        let e = O.current;
        if (!e) return;
        let t = (0, ea.HU)(),
          a = !!(t.textBaseUrl && t.textApiKey && t.textModel);
        aA((e) => (e ? { ...e, phase: "detecting", mode: "automatic", isSupplementing: !1 } : e));
        try {
          let r = await fetch("/api/slices/candidates", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                sourceImageSrc: e.sourceImageSrc,
                width: e.sourceWidth,
                height: e.sourceHeight,
                ...(a
                  ? { textBaseUrl: t.textBaseUrl, textApiKey: t.textApiKey, textModel: t.textModel }
                  : { localModelId: "marking-nano" }),
              }),
            }),
            i = await r.json();
          if (!r.ok) throw Error(i.error || "一键切图识别失败");
          let n = i.candidates ?? [];
          if (!1 === i.isUiDesign || 0 === n.length) {
            (aA((e) => (e ? { ...e, phase: "menu" } : e)),
              il("没有识别到可靠的独立素材，可以改用手动切图"));
            return;
          }
          aA((e) =>
            e
              ? {
                  ...e,
                  phase: "reviewing",
                  candidates: n,
                  selectedIds: new Set(n.filter((e) => e.recommended).map((e) => e.id)),
                }
              : e,
          );
        } catch (e) {
          (aA((e) => (e ? { ...e, phase: "menu" } : e)), il(tY(e, "一键切图识别失败")));
        }
      }, []),
      ny = (0, o.useCallback)(() => {
        aA((e) =>
          e
            ? {
                ...e,
                phase: "manual",
                mode: "manual",
                settingsSidebarOpen: !0,
                isSupplementing: !1,
                candidates: [],
                selectedIds: new Set(),
              }
            : e,
        );
      }, []),
      nx = (0, o.useCallback)(
        async (e) => {
          O.current ? np() : (await nm(), O.current && ("automatic" === e ? await nf() : ny()));
        },
        [nf, ny, np, nm],
      ),
      nv = (0, o.useCallback)(() => {
        aA((e) => (e ? { ...e, phase: "manual", isSupplementing: !0 } : e));
      }, []),
      nw = (0, o.useCallback)((e) => {
        aA((t) => {
          if (!t || "manual" !== t.phase) return t;
          let a = t.candidates.length + 1,
            r = {
              id: `manual-${(0, n.i)()}`,
              name: `manual-slice-${String(a).padStart(2, "0")}`,
              assetType: "region",
              cropMode: "rectangle",
              elementType: "unknown",
              decision: "extract",
              ...e,
              confidence: 1,
              recommended: !0,
            };
          return {
            ...t,
            candidates: [...t.candidates, r],
            selectedIds: new Set([...t.selectedIds, r.id]),
          };
        });
      }, []),
      nI = (0, o.useCallback)((e) => {
        aA((t) => {
          if (!t) return t;
          let a = new Set(t.selectedIds);
          return (a.has(e) ? a.delete(e) : a.add(e), { ...t, selectedIds: a });
        });
      }, []),
      nS = (0, o.useCallback)((e, t) => {
        aA((a) =>
          a ? { ...a, candidates: a.candidates.map((a) => (a.id === e ? { ...a, ...t } : a)) } : a,
        );
      }, []),
      nb = (0, o.useCallback)((e) => {
        aA((t) => {
          if (!t) return t;
          let a = new Set(t.selectedIds);
          return (
            a.delete(e),
            { ...t, candidates: t.candidates.filter((t) => t.id !== e), selectedIds: a }
          );
        });
      }, []),
      nk = (0, o.useCallback)((e, t) => {
        aA((a) =>
          a
            ? {
                ...a,
                candidates: a.candidates.map((a) =>
                  a.id === e
                    ? {
                        ...a,
                        layerType: t,
                        textMode: "text" === t ? (a.textMode ?? "auto") : void 0,
                      }
                    : a,
                ),
              }
            : a,
        );
      }, []),
      nC = (0, o.useCallback)((e, t) => {
        aA((a) =>
          a
            ? {
                ...a,
                candidates: a.candidates.map((a) =>
                  a.id === e ? { ...a, layerType: "text", textMode: t } : a,
                ),
              }
            : a,
        );
      }, []),
      nM = (0, o.useCallback)(async () => {
        try {
          if ((await (0, es.sB)()).configured) return !0;
          il("模型切图需要先配置阿里云；AI 切图不受影响");
        } catch (e) {
          il(tY(e, "无法读取模型切图配置"));
        }
        return ((0, ea.bZ)("layering"), !1);
      }, []),
      nN = (0, o.useCallback)(
        (e) => {
          (aA((t) => {
            if (!t) return t;
            let a = { ...t, processingMode: e };
            return ((O.current = a), a);
          }),
            (0, es.h1)(e) && nM());
        },
        [nM],
      ),
      nj = (0, o.useCallback)((e) => {
        aA((t) => {
          if (!t) return t;
          let a = { ...t, nativeOptions: (0, eO.St)(t.nativeOptions, e) };
          return ((O.current = a), a);
        });
      }, []),
      nP = (0, o.useCallback)((e) => {
        aA((t) => {
          if (!t) return t;
          let a = {
            ...t,
            nativeOptions: {
              ...t.nativeOptions,
              outputBackground: e,
              backgroundMode:
                "original" === e ? "original-preserved" : t.nativeOptions.backgroundMode,
            },
          };
          return ((O.current = a), a);
        });
      }, []),
      n$ = (0, o.useCallback)((e) => {
        aA((t) => {
          if (!t || "layerd" !== t.nativeOptions.mattingEngine) return t;
          let a = { ...t, nativeOptions: { ...t.nativeOptions, backgroundMode: e } };
          return ((O.current = a), a);
        });
      }, []),
      nT = (0, o.useCallback)(() => {
        aA((e) =>
          e
            ? {
                ...e,
                selectedIds: new Set(e.candidates.filter((e) => e.recommended).map((e) => e.id)),
              }
            : e,
        );
      }, []),
      nA = (0, o.useCallback)(() => {
        aA((e) =>
          e
            ? { ...e, candidates: "manual" === e.phase ? [] : e.candidates, selectedIds: new Set() }
            : e,
        );
      }, []),
      nE = (0, o.useCallback)(() => {
        aA((e) =>
          e
            ? {
                ...e,
                ...("manual" === e.mode
                  ? { settingsSidebarOpen: !0 }
                  : { phase: "export-settings" }),
              }
            : e,
        );
      }, []),
      nR = (0, o.useCallback)(() => {
        np();
      }, [np]),
      nB = (0, o.useCallback)(() => {
        aA((e) =>
          e
            ? { ...e, phase: "manual" === e.mode || e.isSupplementing ? "manual" : "reviewing" }
            : e,
        );
      }, []),
      n_ = (0, o.useCallback)(async () => {
        let e = C.current,
          t = O.current;
        if (!e || !t || !(await nM())) return;
        let a = t.candidates.filter((e) => t.selectedIds.has(e.id));
        if (0 === a.length) return;
        if (a.some((e) => !e.layerType)) return void il("请先为每个选中的框选择图片、Icon 或文字");
        let r = e.getShapePageBounds(t.sourceImageId);
        if (!r) return;
        aA((e) => (e ? { ...e, phase: "exporting" } : e));
        let i = null;
        try {
          (ii("generating"), io("正在上传原图"));
          let s = await (0, eJ.MW)(t.sourceImageSrc),
            o = s.source,
            d = { width: t.sourceWidth, height: t.sourceHeight },
            l = a.map((e, a) => ({
              id: (0, n.i)(),
              sequence: a + 1,
              type: e.layerType,
              ...("text" === e.layerType ? { textMode: e.textMode ?? "auto" } : {}),
              box: [
                e.x / t.sourceWidth,
                e.y / t.sourceHeight,
                e.width / t.sourceWidth,
                e.height / t.sourceHeight,
              ],
              z: a,
            }));
          io("正在拆分图层和修复背景");
          let u = await (0, eJ.$3)({
              source: o,
              sourceToken: s.sourceToken,
              imageSize: d,
              selections: l,
            }),
            h = e.getShapePageBounds(t.sourceHolderId),
            p = tX(h ?? r),
            g = (0, eP.eF)({
              anchor: p,
              width: p.w,
              height: p.h,
              obstacles: aB(e).filter((e) => !(0, eP.HY)(e, p)),
              margin: 96,
            }),
            m = (0, c.n6Y)();
          ((i = m), e.markHistoryStoppingPoint("create-layering-result"));
          let f = tC(e.getShape(t.sourceHolderId));
          aj(e, g, {
            id: m,
            name: "拆分结果画布",
            meta: {
              kind: "layering-result",
              asuiNode: "image-holder",
              asuiMetaVersion: 1,
              layeringResult: !0,
              sourceHolderId: t.sourceHolderId,
              sourceImageId: t.sourceImageId,
              sessionId: t.sessionId,
              size: { width: Math.round(g.w), height: Math.round(g.h) },
              sizePreset: f.sizePreset ?? "custom",
              sourceKey: o.key,
              sourceToken: s.sourceToken,
              layeringResultManifest: tM(u),
              status: u.status,
              warningCount: u.warnings.length + u.errors.length,
              layeringMediaLayoutVersion: 2,
            },
          });
          let y = eA({ x: 0, y: 0, w: g.w, h: g.h }),
            x = y.h / d.height,
            v = [],
            w = [],
            I = async (e) => {
              let t = await b(e).catch(() => e);
              return (v.push(t), t);
            },
            S = u.background?.artifact;
          if (
            (function ({ status: e, artifactKey: t }) {
              return !!(t && ("completed" === e || "needs_review" === e));
            })({ status: u.background?.status, artifactKey: S?.key }) &&
            S?.key
          ) {
            let a = await (0, eJ.Iq)(o.key, s.sourceToken, S.key),
              r = await I({
                versionId: `layering-background-${(0, n.i)()}`,
                parentVersionId: t.sourceVersionId,
                prompt:
                  u.background?.status === "needs_review"
                    ? "拆分结果背景（待复核）"
                    : "拆分结果背景",
                src: a.src,
                width: d.width,
                height: d.height,
                createdAt: new Date().toISOString(),
              }),
              i = aC(
                e,
                r,
                { ...y },
                {
                  parentId: m,
                  mediaInset: 0,
                  meta: {
                    kind: "layering-background",
                    asuiNode: "layering-background",
                    sourceBox: [0, 0, 1, 1],
                    status: u.background?.status ?? "completed",
                    layerName:
                      u.background?.status === "needs_review" ? "背景图层（待复核）" : "背景图层",
                  },
                },
              );
            w.push({
              id: "background",
              shapeId: i,
              sequence: 0,
              type: "background",
              renderKind: "background",
              name: u.background?.status === "needs_review" ? "背景图层（待复核）" : "背景图层",
              status: u.background?.status ?? "completed",
              sourceBox: [0, 0, 1, 1],
            });
          } else {
            let a = await I({
                versionId: `layering-background-fallback-${(0, n.i)()}`,
                parentVersionId: t.sourceVersionId,
                prompt: "原图背景（背景修复待复核）",
                src: t.sourceImageSrc,
                width: d.width,
                height: d.height,
                createdAt: new Date().toISOString(),
              }),
              r = aC(
                e,
                a,
                { ...y },
                {
                  parentId: m,
                  mediaInset: 0,
                  meta: {
                    kind: "layering-background",
                    asuiNode: "layering-background",
                    sourceBox: [0, 0, 1, 1],
                    status: "needs_review",
                    candidateBackgroundArtifactKey: S?.key ?? null,
                    layerName: "原图背景（待复核）",
                  },
                },
              );
            w.push({
              id: "background",
              shapeId: r,
              sequence: 0,
              type: "background",
              renderKind: "background",
              name:
                u.background?.status === "failed" ? "原图背景（修复失败）" : "原图背景（待复核）",
              status: u.background?.status ?? "needs_review",
              sourceBox: [0, 0, 1, 1],
              warnings: S?.key ? ["背景修复需要复核，画布中暂以原图背景保持视觉一致"] : void 0,
            });
          }
          let k = new Map(u.selections.map((e) => [e.sequence, e]));
          for (let { candidate: r, sequence: i, selection: l } of a.map((e, t) => {
            let a = t + 1;
            return { candidate: e, sequence: a, selection: k.get(a) ?? null };
          })) {
            if (!l || "failed" === l.status) {
              let a = l?.sourceBox ?? [
                  r.x / d.width,
                  r.y / d.height,
                  r.width / d.width,
                  r.height / d.height,
                ],
                s = await tG(t.sourceImageSrc, r);
              if ("text" === r.layerType && "effect" !== r.textMode) {
                let n = await tQ(s.src).catch(() => []);
                if (n.length > 0) {
                  let s = aU(e, m, g, d, r, i, n, {
                    sourceHolderId: t.sourceHolderId,
                    sourceImageId: t.sourceImageId,
                    sourceBox: a,
                  });
                  w.push(
                    ...s.map((e, t) => ({
                      id: `${l?.id ?? `selection-${i}`}-text-${t + 1}`,
                      shapeId: e,
                      sequence: i,
                      type: "text",
                      renderKind: "editable-text",
                      name:
                        s.length > 1
                          ? `#${i}.${t + 1} ${r.name} 可编辑文字`
                          : `#${i} ${r.name} 可编辑文字`,
                      status: "needs_review",
                      sourceBox: a,
                      warnings: [
                        ...(l?.warnings ?? []),
                        l
                          ? "分层服务返回失败，已使用本地 OCR 生成可编辑文字"
                          : "分层服务未返回该选区，已使用本地 OCR 生成可编辑文字",
                        "字体、颜色和位置需要复核",
                      ],
                    })),
                  );
                  continue;
                }
              }
              let o = await I({
                  versionId: `layering-fallback-${i}-${(0, n.i)()}`,
                  parentVersionId: t.sourceVersionId,
                  prompt: `待复核图层：${r.name}`,
                  src: s.src,
                  width: s.width,
                  height: s.height,
                  createdAt: new Date().toISOString(),
                }),
                c = aC(e, o, eE(y, a), {
                  parentId: m,
                  mediaInset: 0,
                  meta: {
                    kind:
                      "text" === r.layerType ? "layering-effect-text" : `layering-${r.layerType}`,
                    asuiNode:
                      "text" === r.layerType ? "layering-effect-text" : `layering-${r.layerType}`,
                    asuiMetaVersion: 1,
                    sourceHolderId: t.sourceHolderId,
                    sourceImageId: t.sourceImageId,
                    sourceBox: a,
                    status: "needs_review",
                    fallbackFromSourceCrop: !0,
                    layerName: `#${i} ${r.name} 待复核`,
                  },
                });
              w.push({
                id: `selection-${i}`,
                shapeId: c,
                sequence: i,
                type: r.layerType,
                renderKind: "text" === r.layerType ? "effect-text" : r.layerType,
                name: `#${i} ${r.name} 待复核`,
                status: "needs_review",
                sourceBox: a,
                warnings: [
                  ...(l?.warnings ?? []),
                  l
                    ? "分层服务返回失败，已保留原始框选区域"
                    : "分层服务未返回该选区，已保留原始框选区域",
                ],
              });
              continue;
            }
            let [a, u, h, p] = l.sourceBox,
              f = eE(y, l.sourceBox),
              v = l.text,
              S = (function ({
                status: e,
                fontMatchStatus: t,
                ocrConfidence: a,
                recompositionSsim: r,
              }) {
                return "completed" === e && "matched" === t && (a ?? 0) >= 0.9 && (r ?? 0) >= 0.98;
              })({
                status: l.status,
                fontMatchStatus: v?.mode === "editable" ? v.fontMatchStatus : void 0,
                ocrConfidence: v?.mode === "editable" ? v.ocrConfidence : void 0,
                recompositionSsim: v?.mode === "editable" ? v.recompositionSsim : void 0,
              });
            if ("text" === l.type && "editable" === r.textMode && v?.mode === "editable") {
              let a = Math.max(10, v.fontSizePx * x),
                i = a / 24,
                n = (0, c.n6Y)(),
                s = Math.max(a, v.lineHeightPx * x);
              (e.createShape({
                id: n,
                type: "text",
                x: f.x,
                y: f.y,
                parentId: m,
                props: {
                  richText: (0, c.TP3)(v.content),
                  color: (() => {
                    let e = v.color?.toLowerCase();
                    return "#ffffff" === e || "#f2f8fe" === e ? "white" : "black";
                  })(),
                  size: i >= 2.2 ? "xl" : i >= 1.7 ? "l" : i >= 1.1 ? "m" : "s",
                  font: /mono/i.test(v.fontFamily ?? "")
                    ? "mono"
                    : /serif/i.test(v.fontFamily ?? "")
                      ? "serif"
                      : "sans",
                  textAlign:
                    "center" === v.align ? "middle" : "right" === v.align ? "end" : "start",
                  w: Math.max(16, f.w),
                  scale: 1,
                  autoSize: !1,
                },
                meta: {
                  kind: "layering-editable-text",
                  asuiNode: "layering-editable-text",
                  asuiMetaVersion: 1,
                  sourceHolderId: t.sourceHolderId,
                  sourceImageId: t.sourceImageId,
                  sourceBox: l.sourceBox,
                  status: S ? l.status : "needs_review",
                  layerName: `#${l.sequence} ${r?.name ?? "文字图层"}`,
                  fontMatchStatus: v.fontMatchStatus ?? "needs_review",
                  extractedColor: v.color ?? null,
                  extractedFontFamily: v.fontFamily ?? null,
                  extractedFontSizePx: v.fontSizePx,
                  extractedLineHeightPx: v.lineHeightPx,
                  extractedFontWeight: v.fontWeight,
                  renderFontSizePx: a,
                  renderLineHeightPx: s,
                },
              }),
                w.push({
                  id: l.id,
                  shapeId: n,
                  sequence: l.sequence,
                  type: "text",
                  renderKind: "editable-text",
                  name: `#${l.sequence} ${r?.name ?? "文字图层"}`,
                  status: S ? l.status : "needs_review",
                  sourceBox: l.sourceBox,
                  warnings: [
                    ...(l.warnings ?? []),
                    ...(S ? [] : ["文字结构已转换为可编辑图层，但质量指标需要复核"]),
                    ...("needs_review" === v.fontMatchStatus ? ["字体匹配需要复核"] : []),
                  ],
                }));
              continue;
            }
            let b = v?.mode === "effect" ? v.artifact : l.artifact;
            if ("editable" === r.textMode && v?.mode !== "editable") {
              let a = await tG(t.sourceImageSrc, r),
                i = await tQ(a.src).catch(() => []);
              if (i.length > 0) {
                let a = aU(e, m, g, d, r, l.sequence, i, {
                  sourceHolderId: t.sourceHolderId,
                  sourceImageId: t.sourceImageId,
                  sourceBox: l.sourceBox,
                });
                w.push(
                  ...a.map((e, t) => ({
                    id: `${l.id}-text-${t + 1}`,
                    shapeId: e,
                    sequence: l.sequence,
                    type: "text",
                    renderKind: "editable-text",
                    name:
                      a.length > 1
                        ? `#${l.sequence}.${t + 1} ${r.name} 可编辑文字`
                        : `#${l.sequence} ${r.name} 可编辑文字`,
                    status: "needs_review",
                    sourceBox: l.sourceBox,
                    warnings: [
                      ...l.warnings,
                      "分层服务未返回可编辑文字结构，已使用本地 OCR 生成可编辑文字",
                      "字体、颜色和位置需要复核",
                    ],
                  })),
                );
                continue;
              }
            }
            if (!b?.key) {
              let a = await tG(t.sourceImageSrc, r);
              if ("text" === l.type && "effect" !== r.textMode) {
                let i = await tQ(a.src).catch(() => []);
                if (i.length > 0) {
                  let a = aU(e, m, g, d, r, l.sequence, i, {
                    sourceHolderId: t.sourceHolderId,
                    sourceImageId: t.sourceImageId,
                    sourceBox: l.sourceBox,
                  });
                  w.push(
                    ...a.map((e, t) => ({
                      id: `${l.id}-text-${t + 1}`,
                      shapeId: e,
                      sequence: l.sequence,
                      type: "text",
                      renderKind: "editable-text",
                      name:
                        a.length > 1
                          ? `#${l.sequence}.${t + 1} ${r?.name ?? "文字图层"}`
                          : `#${l.sequence} ${r?.name ?? "文字图层"} 可编辑文字`,
                      status: "needs_review",
                      sourceBox: l.sourceBox,
                      warnings: [
                        ...l.warnings,
                        "分层服务未返回图层文件，已使用本地 OCR 生成可编辑文字",
                        "字体、颜色和位置需要复核",
                      ],
                    })),
                  );
                  continue;
                }
              }
              let i = await I({
                  versionId: `layering-fallback-${l.sequence}-${(0, n.i)()}`,
                  parentVersionId: t.sourceVersionId,
                  prompt: `待复核图层：${r?.name ?? l.type}`,
                  src: a.src,
                  width: a.width,
                  height: a.height,
                  createdAt: new Date().toISOString(),
                }),
                s = aC(e, i, f, {
                  parentId: m,
                  mediaInset: 0,
                  meta: {
                    kind: "text" === l.type ? "layering-effect-text" : `layering-${l.type}`,
                    asuiNode: "text" === l.type ? "layering-effect-text" : `layering-${l.type}`,
                    asuiMetaVersion: 1,
                    sourceHolderId: t.sourceHolderId,
                    sourceImageId: t.sourceImageId,
                    sourceBox: l.sourceBox,
                    status: "needs_review",
                    fallbackFromSourceCrop: !0,
                    layerName: `#${l.sequence} ${r?.name ?? l.type} 待复核`,
                  },
                });
              w.push({
                id: l.id,
                shapeId: s,
                sequence: l.sequence,
                type: l.type,
                renderKind: "text" === l.type ? "effect-text" : l.type,
                name: `#${l.sequence} ${r?.name ?? l.type} 待复核`,
                status: "needs_review",
                sourceBox: l.sourceBox,
                warnings: [...l.warnings, "分层服务未返回图层文件，已保留原始框选区域"],
              });
              continue;
            }
            let k = await (0, eJ.Iq)(o.key, s.sourceToken, b.key),
              C = await I({
                versionId: `layering-${l.sequence}-${(0, n.i)()}`,
                parentVersionId: t.sourceVersionId,
                prompt: `拆分图层：${r?.name ?? `${l.type}-${l.sequence}`}`,
                src: k.src,
                width: k.width,
                height: k.height,
                createdAt: new Date().toISOString(),
              }),
              M = l.visiblePixelBox,
              N = v?.mode === "effect" ? v.offsetPx : void 0,
              j =
                "image" === l.type
                  ? [a * d.width, u * d.height, h * d.width, p * d.height]
                  : N
                    ? [
                        N.x,
                        N.y,
                        b.width ?? M?.[2] ?? h * d.width,
                        b.height ?? M?.[3] ?? p * d.height,
                      ]
                    : M || [a * d.width, u * d.height, h * d.width, p * d.height],
              P = {
                x: y.x + (j[0] / d.width) * y.w,
                y: y.y + (j[1] / d.height) * y.h,
                w: (j[2] / d.width) * y.w,
                h: (j[3] / d.height) * y.h,
              },
              $ = aC(
                e,
                C,
                { x: P.x, y: P.y, w: Math.max(1, P.w), h: Math.max(1, P.h) },
                {
                  parentId: m,
                  mediaInset: 0,
                  meta: {
                    kind: "text" === l.type ? "layering-effect-text" : `layering-${l.type}`,
                    asuiNode: "text" === l.type ? "layering-effect-text" : `layering-${l.type}`,
                    sourceHolderId: t.sourceHolderId,
                    sourceImageId: t.sourceImageId,
                    sourceBox: l.sourceBox,
                    visiblePixelBox: l.visiblePixelBox ?? null,
                    maskOffsetPx: l.maskOffsetPx ?? null,
                    artifactKey: b.key,
                    maskKey: l.mask?.key ?? null,
                    ocrContent: v?.mode === "effect" ? v.content : null,
                    status: l.status,
                    layerName: `#${l.sequence} ${r?.name ?? l.type}`,
                  },
                },
              );
            w.push({
              id: l.id,
              shapeId: $,
              sequence: l.sequence,
              type: l.type,
              renderKind: "text" === l.type ? "effect-text" : l.type,
              name: `#${l.sequence} ${r?.name ?? l.type}`,
              status: l.status,
              sourceBox: l.sourceBox,
              warnings: l.warnings,
            });
          }
          let C = e.getShape(m),
            M = e
              .getSortedChildIdsForParent(m)
              .map((t) => e.getShape(t))
              .find((e) => e?.type === "image");
          (C &&
            e.updateShape({
              id: m,
              type: "frame",
              meta: {
                ...tC(C),
                latestImageShapeId: M?.id ?? null,
                latestVersionId: v[0]?.versionId ?? t.sourceVersionId ?? null,
                layeringResult: tM(u),
                layeringLayers: tM(w),
                warningCount:
                  u.warnings.length +
                  u.errors.length +
                  w.filter((e) => "completed" !== e.status).length,
              },
            }),
            iI.current.set(String(m), { sourceKey: o.key, sourceToken: s.sourceToken, result: u }),
            iu((e) => [...e, ...v]),
            e.select(m),
            ii("success"),
            io(""),
            np(),
            il(
              "completed" === u.status
                ? "图层拆分完成，已生成新的拆分结果画布"
                : "图层拆分完成，但背景或部分图层需要复核",
            ));
        } catch (t) {
          if (i) {
            let t = e.getSortedChildIdsForParent(i);
            (e.deleteShapes([...t, i]), iI.current.delete(String(i)));
          }
          (aA((e) => (e ? { ...e, phase: "manual" === e.mode ? "manual" : "reviewing" } : e)),
            ii("error"),
            io(""),
            il(tY(t, "图层拆分失败，请确认分层服务已启动")));
        }
      }, [nM, np]),
      nz = (0, o.useCallback)(async () => {
        let e = C.current,
          t = O.current;
        if (!e || !t) return;
        let a = t.candidates.filter((e) => t.selectedIds.has(e.id));
        if (0 === a.length) return void il("请至少选择一个需要切出的元素");
        let r = t.nativeOptions.mattingEngine,
          i = t.nativeOptions.outputBackground,
          s = "transparent" === i && "layerd" === r,
          o = "transparent" === i && r.startsWith("matting-"),
          d = s && "layerd-repaired" === t.nativeOptions.backgroundMode,
          l = e.getShapePageBounds(t.sourceHolderId);
        if (!l) return void il("无法读取原图片画板位置");
        (aA((e) => (e ? { ...e, phase: "exporting" } : e)),
          ii("editing"),
          io(s ? "正在准备 LayerD 增强切图" : "正在进行原生切图"));
        let u = null;
        try {
          let h,
            p = await tZ(t.sourceImageSrc, a, { width: t.sourceWidth, height: t.sourceHeight }),
            g = null,
            m = null;
          if ("original" === i) h = (0, eL.ew)(p, { engine: r });
          else if (s) {
            let e = async (e) => {
              try {
                return await (0, e2.P)({
                  onPhase: (e) =>
                    io(
                      "layerd" !== r
                        ? tq[e]
                        : "starting" === e
                          ? "正在启动 LayerD 透明提取服务"
                          : "stopping" === e
                            ? "正在关闭 LayerD 透明提取服务"
                            : "正在加载 LayerD 并提取透明素材（首次使用会下载模型）",
                    ),
                  run: () =>
                    (0, eL.CI)(
                      e,
                      async (e) => {
                        let t = await aO({
                          imageSrc: e.src,
                          width: e.width,
                          height: e.height,
                          nativeUiSurface: (0, eL.zr)(e.candidate),
                          engine: r,
                        });
                        return {
                          src: t.src,
                          width: t.pixelWidth ?? t.width,
                          height: t.pixelHeight ?? t.height,
                        };
                      },
                      { engine: r },
                    ),
                });
              } catch (t) {
                return (0, eL._m)(e, tY(t, "LayerD 透明提取不可用，已保留矩形裁切"), { engine: r });
              }
            };
            try {
              let i = await (0, e4.k)({
                onPhase: (e) => io(tJ[e]),
                run: () =>
                  (0, e3.Vb)({
                    imageSrc: t.sourceImageSrc,
                    selectedCandidates: a.map((e) => ({
                      id: e.id,
                      x: e.x,
                      y: e.y,
                      width: e.width,
                      height: e.height,
                    })),
                    repairBackground: d,
                    maxIterations: 3,
                    processSize: 1024,
                  }),
              });
              if (i.width !== t.sourceWidth || i.height !== t.sourceHeight)
                throw Error("LayerD 分解尺寸与原图不一致");
              d &&
                ((m = i.backgroundWarning),
                i.repairedBackground
                  ? (g = {
                      width: i.width,
                      height: i.height,
                      repairedBackground: i.repairedBackground,
                      removedLayerIds: i.removedLayerIds,
                      recompositedLayerIds: i.recompositedLayerIds,
                      edgeMeanAbsoluteError: i.edgeMeanAbsoluteError,
                    })
                  : m || (m = "LayerD 背景修复未完成，已使用完整原图"));
              let n = new Map(i.slices.map((e) => [e.candidateId, e])),
                s = new Map(),
                o = [];
              for (let e of p) {
                let t = n.get(e.candidate.id);
                if (!t || t.width !== e.width || t.height !== e.height) {
                  o.push(e);
                  continue;
                }
                s.set(e.candidate.id, {
                  ...e,
                  src: t.image,
                  width: t.width,
                  height: t.height,
                  status: "transparent",
                  engine: r,
                  originalCropSrc: e.src,
                  transparentSrc: t.image,
                });
              }
              let l = o.length > 0 ? await e(o) : { items: [], fallbackCount: 0 },
                c = new Map(l.items.map((e) => [e.candidate.id, e])),
                u = p.map((e) => {
                  let t = s.get(e.candidate.id) ?? c.get(e.candidate.id);
                  if (!t) throw Error(`LayerD 切图结果无法对应：${e.candidate.name}`);
                  return t;
                });
              h = {
                items: u,
                fallbackCount: u.filter((e) => "rectangle-fallback" === e.status).length,
              };
            } catch (e) {
              throw Error(`LayerD 增强切图失败：${tY(e, "服务不可用")}`, { cause: e });
            }
          } else {
            let e = () =>
              (0, eL.CI)(p, async (e) => {
                let t = await aO({
                  imageSrc: e.src,
                  width: e.width,
                  height: e.height,
                  nativeUiSurface: (0, eL.zr)(e.candidate),
                  engine: r,
                });
                return {
                  src: t.src,
                  width: t.pixelWidth ?? t.width,
                  height: t.pixelHeight ?? t.height,
                };
              });
            try {
              h = o ? await e() : await (0, e2.P)({ onPhase: (e) => io(tq[e]), run: e });
            } catch (e) {
              h = (0, eL._m)(p, tY(e, "BiRefNet 服务不可用，已保留矩形裁切"));
            }
          }
          if (("transparent" === i && (0, eL.Vj)(h), s && d && !g)) {
            let e = h.items.flatMap((e) =>
              "transparent" === e.status && e.transparentSrc
                ? [
                    {
                      candidate: {
                        id: e.candidate.id,
                        x: e.candidate.x,
                        y: e.candidate.y,
                        width: e.candidate.width,
                        height: e.candidate.height,
                      },
                      foreground: e.transparentSrc,
                    },
                  ]
                : [],
            );
            if (e.length === h.items.length)
              try {
                let a = await (0, e3.mG)({ imageSrc: t.sourceImageSrc, slices: e });
                a.repairedBackground && a.width === t.sourceWidth && a.height === t.sourceHeight
                  ? ((g = {
                      width: a.width,
                      height: a.height,
                      repairedBackground: a.repairedBackground,
                      removedLayerIds: [],
                      recompositedLayerIds: [],
                      edgeMeanAbsoluteError: 0,
                    }),
                    (m = null))
                  : a.backgroundWarning && (m = a.backgroundWarning);
              } catch (e) {
                m = tY(e, m ?? "LayerD 遮罩背景修复未完成，已使用完整原图");
              }
          }
          let f = tX(l),
            y = (0, eP.eF)({
              anchor: f,
              width: f.w,
              height: f.h,
              obstacles: aB(e).filter((e) => !(0, eP.HY)(e, f)),
              margin: 96,
            }),
            x = (0, c.n6Y)();
          u = x;
          let v = new Date().toISOString(),
            w = { width: t.sourceWidth, height: t.sourceHeight },
            I = {
              version: "1.0",
              mode: "native",
              outputBackground: i,
              sessionId: t.sessionId,
              sourceHolderId: t.sourceHolderId,
              sourceImageId: t.sourceImageId,
              sourceVersionId: t.sourceVersionId ?? null,
              sourceImageSize: w,
              backgroundPolicy: g ? "layerd-repaired" : "original-preserved",
              ocr: !1,
              ...(s
                ? {
                    mattingEngine: r,
                    originalBackgroundSrc: null,
                    repairedBackgroundSrc: null,
                    backgroundWarning: m,
                  }
                : {}),
              createdAt: v,
              slices: h.items.map((e, t) => ({
                candidateId: e.candidate.id,
                name: e.candidate.name,
                sequence: t + 1,
                sourceRect: {
                  x: e.candidate.x,
                  y: e.candidate.y,
                  width: e.candidate.width,
                  height: e.candidate.height,
                },
                status: e.status,
                ...(s ? { engine: e.engine } : {}),
                warning: e.warning ?? null,
                originalCropSrc: null,
                transparentSrc: null,
              })),
            };
          e.markHistoryStoppingPoint("create-native-slicing-result");
          let S = tC(e.getShape(t.sourceHolderId));
          aj(e, y, {
            id: x,
            name: "原生拆分结果画布",
            meta: {
              kind: "layering-result",
              asuiNode: "image-holder",
              asuiMetaVersion: 1,
              layeringResult: !0,
              nativeSlicingResult: !0,
              nativeSlicingManifest: tM(I),
              sourceHolderId: t.sourceHolderId,
              sourceImageId: t.sourceImageId,
              sessionId: t.sessionId,
              size: { width: Math.round(y.w), height: Math.round(y.h) },
              sizePreset: S.sizePreset ?? "custom",
              status: h.fallbackCount > 0 || m ? "needs_review" : "completed",
              warningCount: h.fallbackCount + +!!m,
              layeringMediaLayoutVersion: 2,
            },
          });
          let k = eA({ x: 0, y: 0, w: y.w, h: y.h }),
            C = [],
            M = [],
            N = async (e, t = !0) => {
              let a = e.src.startsWith("/canvas-assets/") ? e : await b(e).catch(() => e);
              return (t && C.push(a), a);
            },
            j = await N({
              versionId: `native-background-${(0, n.i)()}`,
              parentVersionId: t.sourceVersionId,
              prompt: "原生切图完整原图背景",
              src: t.sourceImageSrc,
              width: w.width,
              height: w.height,
              pixelWidth: w.width,
              pixelHeight: w.height,
              createdAt: v,
            }),
            P = null;
          if (g)
            try {
              let e = {
                  versionId: `layerd-background-${(0, n.i)()}`,
                  parentVersionId: j.versionId,
                  prompt: "LayerD 修复背景",
                  src: g.repairedBackground,
                  width: w.width,
                  height: w.height,
                  pixelWidth: w.width,
                  pixelHeight: w.height,
                  createdAt: v,
                },
                t = await b(e);
              if (!eK(t.src)) throw Error("修复背景未能保存为画布素材");
              ((P = t), C.push(t));
            } catch (e) {
              ((m = tY(e, "LayerD 修复背景保存失败，已使用完整原图")), (g = null));
            }
          let $ = P
              ? "原图背景（可恢复）"
              : m
                ? "原图背景（背景修复回退）"
                : "原图背景（保留已切元素）",
            T = aC(
              e,
              j,
              { ...k },
              {
                parentId: x,
                mediaInset: 0,
                meta: {
                  kind: "layering-background",
                  asuiNode: "layering-background",
                  sourceBox: [0, 0, 1, 1],
                  status: "completed",
                  layerName: $,
                  nativeSlicing: !0,
                  ...(s ? { nativeMattingEngine: r, nativeBackgroundRole: "original" } : {}),
                },
              },
            );
          (P && e.updateShape({ id: T, type: "image", opacity: 0 }),
            M.push({
              id: "native-background",
              shapeId: T,
              sequence: P ? -1 : 0,
              type: "background",
              renderKind: "background",
              name: $,
              status: "completed",
              sourceBox: [0, 0, 1, 1],
            }));
          let A = T;
          if (P) {
            let t = aC(
              e,
              P,
              { ...k },
              {
                parentId: x,
                mediaInset: 0,
                meta: {
                  kind: "layering-background",
                  asuiNode: "layering-background",
                  sourceBox: [0, 0, 1, 1],
                  status: "completed",
                  layerName: "LayerD 修复背景",
                  nativeSlicing: !0,
                  nativeMattingEngine: r,
                  nativeBackgroundRole: "repaired",
                },
              },
            );
            ((A = t),
              M.push({
                id: "layerd-repaired-background",
                shapeId: t,
                sequence: 0,
                type: "background",
                renderKind: "background",
                name: "LayerD 修复背景",
                status: "completed",
                sourceBox: [0, 0, 1, 1],
              }));
          }
          let E = [];
          for (let [a, r] of h.items.entries()) {
            let i = a + 1,
              o = {
                x: r.candidate.x,
                y: r.candidate.y,
                width: r.candidate.width,
                height: r.candidate.height,
              },
              d = [o.x / w.width, o.y / w.height, o.width / w.width, o.height / w.height],
              l = await N(
                {
                  versionId: `native-crop-${(0, n.i)()}`,
                  parentVersionId: t.sourceVersionId,
                  prompt: `原生矩形裁切：${r.candidate.name}`,
                  src: r.originalCropSrc,
                  width: o.width,
                  height: o.height,
                  pixelWidth: o.width,
                  pixelHeight: o.height,
                  createdAt: v,
                },
                "rectangle-fallback" === r.status,
              ),
              c =
                "transparent" === r.status
                  ? await N({
                      versionId: `native-slice-${(0, n.i)()}`,
                      parentVersionId: l.versionId,
                      prompt: `原生透明切图：${r.candidate.name}`,
                      src: r.transparentSrc ?? r.src,
                      width: r.width,
                      height: r.height,
                      pixelWidth: r.width,
                      pixelHeight: r.height,
                      createdAt: v,
                    })
                  : l,
              u = (function (e, t) {
                let a = eK(e);
                if (!a) throw Error(`${t}保存失败`);
                return a;
              })(l.src, `原始裁切“${r.candidate.name}”`),
              h = "transparent" === r.status ? eK(c.src) : null,
              p = "rectangle-fallback" === r.status ? "needs_review" : "completed",
              g =
                "rectangle-fallback" === r.status
                  ? `#${i} ${r.candidate.name}（矩形回退）`
                  : `#${i} ${r.candidate.name}`,
              m = aC(e, c, eE(k, d), {
                parentId: x,
                mediaInset: 0,
                meta: {
                  kind: "layering-image",
                  asuiNode: "layering-image",
                  sourceHolderId: t.sourceHolderId,
                  sourceImageId: t.sourceImageId,
                  sourceRect: o,
                  sourceBox: d,
                  status: p,
                  layerName: g,
                  nativeSlicing: !0,
                  ...(s ? { nativeMattingEngine: r.engine } : {}),
                  nativeSliceStatus: r.status,
                  nativeFallbackRectangle: "rectangle-fallback" === r.status,
                  nativeCandidateId: r.candidate.id,
                  nativeCandidateName: r.candidate.name,
                  nativeAssetType: r.candidate.assetType,
                  nativeElementType: r.candidate.elementType ?? null,
                  nativeSequence: i,
                  originalCropSrc: u,
                  transparentSrc: h,
                  nativeAssetStorage:
                    u && ("transparent" !== r.status || h) ? "persisted" : "inline-only",
                  warning: r.warning ?? null,
                },
              });
            (M.push({
              id: r.candidate.id,
              shapeId: m,
              sequence: i,
              type: "image",
              renderKind: "image",
              name: g,
              status: p,
              sourceBox: d,
              warnings: r.warning ? [r.warning] : [],
            }),
              E.push({
                candidateId: r.candidate.id,
                name: r.candidate.name,
                sequence: i,
                assetType: r.candidate.assetType,
                elementType: r.candidate.elementType ?? null,
                sourceRect: o,
                status: r.status,
                ...(s ? { engine: r.engine } : {}),
                warning: r.warning ?? null,
                originalCropSrc: u,
                transparentSrc: h,
                assetStorage: u && ("transparent" !== r.status || h) ? "persisted" : "inline-only",
              }));
          }
          let R = e.getShape(x);
          if (R) {
            let t = s
              ? {
                  ...I,
                  backgroundPolicy: P ? "layerd-repaired" : "original-preserved",
                  originalBackgroundSrc: eK(j.src),
                  repairedBackgroundSrc: P ? eK(P.src) : null,
                  backgroundWarning: m,
                  slices: E,
                }
              : { ...I, slices: E };
            e.updateShape({
              id: x,
              type: "frame",
              meta: {
                ...tC(R),
                latestImageShapeId: A,
                latestVersionId: P?.versionId ?? j.versionId,
                status: h.fallbackCount > 0 || m ? "needs_review" : "completed",
                warningCount: h.fallbackCount + +!!m,
                layeringLayers: tM(M),
                nativeSlicingManifest: tM(t),
              },
            });
          }
          (iu((e) => [...e, ...C]),
            e.select(x),
            ii("success"),
            io(""),
            np(),
            il(
              P
                ? "LayerD 分层完成，已保留原图并生成修复背景"
                : d && m
                  ? `LayerD 前景已生成；${m}`
                  : s
                    ? (0, eL.UT)(h.items.length, h.fallbackCount, r, i)
                    : (0, eL.UT)(h.items.length, h.fallbackCount, "birefnet-hr", i),
            ));
        } catch (t) {
          if (u) {
            let t = e.getSortedChildIdsForParent(u);
            e.deleteShapes([...t, u]);
          }
          (aA((e) => (e ? { ...e, phase: "manual" === e.mode ? "manual" : "reviewing" } : e)),
            ii("error"),
            io(""),
            il(tY(t, "原生切图失败")));
        }
      }, [np]),
      nH = (0, o.useCallback)(async (e, t, a) => {
        let r,
          i = e.candidates.filter((t) => e.selectedIds.has(t.id)),
          s = t.tasks.find((e) => e.id === a),
          o = s ? i.filter((e) => e.id === s.candidateId) : i;
        if (0 === o.length) throw Error("没有可供模型切图的框选区域");
        let d = await (0, eJ.MW)(e.sourceImageSrc),
          l = await (0, eJ.$3)({
            source: d.source,
            sourceToken: d.sourceToken,
            imageSize: { width: e.sourceWidth, height: e.sourceHeight },
            selections: o.map((t, a) => ({
              id: (0, n.i)(),
              sequence: a + 1,
              type: t.layerType,
              ...("text" === t.layerType ? { textMode: "effect" } : {}),
              box: [
                t.x / e.sourceWidth,
                t.y / e.sourceHeight,
                t.width / e.sourceWidth,
                t.height / e.sourceHeight,
              ],
              z: a,
            })),
          }),
          c = s
            ? ((r = l.selections[0]), r?.text?.mode === "effect" ? r.text.artifact : r?.artifact)
            : l.background?.artifact;
        if (!c?.key) throw Error("模型切图没有返回可用图片");
        let u = await (0, eJ.Iq)(d.source.key, d.sourceToken, c.key),
          h = `ai-slice-model-fallback-${(0, n.i)()}`,
          p = await b({
            versionId: h,
            parentVersionId: e.sourceVersionId,
            prompt: s ? `模型切图回退：${s.name}` : "模型切图回退：背景",
            src: u.src,
            width: u.width,
            height: u.height,
            pixelWidth: u.width,
            pixelHeight: u.height,
            createdAt: new Date().toISOString(),
          });
        return {
          versionId: h,
          src: p.src,
          width: p.width,
          height: p.height,
          pixelWidth: p.pixelWidth,
          pixelHeight: p.pixelHeight,
          contentType: "image/png",
        };
      }, []),
      nF = (0, o.useCallback)(async (e, t) => {
        let a = C.current;
        if (!a) return;
        let r = a.getCurrentPageShapes().find((e) => {
          let a = tC(e);
          return "frame" === e.type && a.aiSlicingJobId === t.id;
        });
        if (r) {
          if ("completed" === tC(r).aiSlicingAssemblyStatus) {
            (a.select(r.id), (0, ts.KH)(e.sessionId));
            return;
          }
          a.deleteShapes([...a.getSortedChildIdsForParent(r.id), r.id]);
        }
        let i = a.getShapePageBounds(e.sourceImageId);
        if (!i) throw Error("无法读取原图片画板位置");
        let n = t.backgroundTask.artifact;
        if (!n) throw Error("AI 切图背景未完成");
        let s = await eG(t.tasks, async (t) => {
            let a = e.candidates.find((e) => e.id === t.candidateId);
            if (!a) throw Error(`“${t.name}”缺少原始文字选区`);
            let r = W.current[t.candidateId],
              i = r ? { src: r } : await tG(e.sourceImageSrc, a),
              n = await tQ(i.src).catch(() => []);
            return (
              0 === n.length && t.artifact?.src && (n = await tQ(t.artifact.src).catch(() => [])),
              n
            );
          }),
          o = tX(a.getShapePageBounds(e.sourceHolderId) ?? i),
          d = (0, eP.eF)({
            anchor: o,
            width: o.w,
            height: o.h,
            obstacles: aB(a).filter((e) => !(0, eP.HY)(e, o)),
            margin: 96,
          }),
          l = (0, c.n6Y)(),
          u = tC(a.getShape(e.sourceHolderId)),
          h = [],
          p = [];
        (a.markHistoryStoppingPoint("create-ai-slicing-result"),
          aj(a, d, {
            id: l,
            name: "AI 拆分结果画布",
            meta: {
              kind: "layering-result",
              asuiNode: "image-holder",
              asuiMetaVersion: 1,
              layeringResult: !0,
              aiSlicingResult: !0,
              aiSlicingJobId: t.id,
              aiSlicingAssemblyStatus: "assembling",
              aiSlicingManifest: tM(t),
              sourceHolderId: e.sourceHolderId,
              sourceImageId: e.sourceImageId,
              sessionId: e.sessionId,
              size: { width: Math.round(d.w), height: Math.round(d.h) },
              sizePreset: u.sizePreset ?? "custom",
              status: t.status,
              layeringMediaLayoutVersion: 2,
            },
          }));
        let g = eA({ x: 0, y: 0, w: d.w, h: d.h }),
          m = async (t, a) => {
            let r = await b({
              versionId: t.versionId,
              parentVersionId: e.sourceVersionId,
              prompt: a,
              src: t.src,
              width: t.width,
              height: t.height,
              pixelWidth: t.pixelWidth,
              pixelHeight: t.pixelHeight,
              createdAt: new Date().toISOString(),
            }).catch(() => ({
              versionId: t.versionId,
              parentVersionId: e.sourceVersionId,
              prompt: a,
              src: t.src,
              width: t.width,
              height: t.height,
              pixelWidth: t.pixelWidth,
              pixelHeight: t.pixelHeight,
              createdAt: new Date().toISOString(),
            }));
            return (h.push(r), r);
          },
          f = await m(n, "AI 切图完整背景"),
          y = aC(
            a,
            f,
            { ...g },
            {
              parentId: l,
              mediaInset: 0,
              meta: {
                kind: "layering-background",
                asuiNode: "layering-background",
                status: t.backgroundTask.status,
                sourceBox: [0, 0, 1, 1],
                layerName: "背景图层",
              },
            },
          );
        for (let r of (p.push({
          id: t.backgroundTask.id,
          shapeId: y,
          sequence: 0,
          type: "background",
          renderKind: "background",
          name: "背景图层",
          status: t.backgroundTask.status,
          sourceBox: [0, 0, 1, 1],
        }),
        [...t.tasks].sort((e, t) => e.z - t.z))) {
          if ("skipped" === r.status) continue;
          let i = [
            r.sourceRect.x / t.sourceImageSize.width,
            r.sourceRect.y / t.sourceImageSize.height,
            r.sourceRect.width / t.sourceImageSize.width,
            r.sourceRect.height / t.sourceImageSize.height,
          ];
          if (
            (function ({ type: e, textMode: t }) {
              return "text" === e && "editable" === t;
            })(r)
          ) {
            let n = e.candidates.find((e) => e.id === r.candidateId);
            if (!n) throw Error(`“${r.name}”缺少原始文字选区`);
            let o = s.get(r.id);
            if (!o?.length) throw Error(`“${r.name}”未生成可编辑文字图层`);
            let c = aU(a, l, d, t.sourceImageSize, n, r.z + 1, o, {
              sourceHolderId: e.sourceHolderId,
              sourceImageId: e.sourceImageId,
              sourceBox: i,
            });
            p.push(
              ...c.map((e, t) => ({
                id: `${r.id}-text-${t + 1}`,
                shapeId: e,
                sequence: r.z + 1,
                type: "text",
                renderKind: "editable-text",
                name:
                  c.length > 1
                    ? `#${r.z + 1}.${t + 1} ${r.name} 可编辑文字`
                    : `#${r.z + 1} ${r.name} 可编辑文字`,
                status: "needs_review",
                sourceBox: i,
                warnings: ["已从原始框选截图识别并转换为可编辑文字，请复核字体与排版"],
              })),
            );
            continue;
          }
          if (!r.artifact) continue;
          let n = await m(r.artifact, `AI 切图：${r.name}`),
            o = (function ({
              sourceRect: e,
              sourceImageSize: t,
              canvasArea: a,
              artifactSize: r,
              exactAspectTolerance: i = 0.03,
            }) {
              let n,
                s,
                o,
                d,
                l,
                c = {
                  x: (a.x ?? 0) + (e.x / t.width) * a.width,
                  y: (a.y ?? 0) + (e.y / t.height) * a.height,
                  w: (e.width / t.width) * a.width,
                  h: (e.height / t.height) * a.height,
                },
                u = e.width / e.height,
                h = Math.abs(r.width / r.height / u - 1),
                p = Number.isFinite(h) && h <= i;
              return {
                bounds: p
                  ? c
                  : ((n = Math.max(1, r.width)),
                    (s = Math.max(1, r.height)),
                    (o = Math.min(c.w / n, c.h / s)),
                    (d = n * o),
                    (l = s * o),
                    { x: c.x + (c.w - d) / 2, y: c.y + (c.h - l) / 2, w: d, h: l }),
                canvasBounds: c,
                positionStatus: p ? "exact" : "needs_review",
                aspectRatioDrift: h,
              };
            })({
              sourceRect: r.sourceRect,
              sourceImageSize: t.sourceImageSize,
              canvasArea: { x: g.x, y: g.y, width: g.w, height: g.h },
              artifactSize: {
                width: r.artifact.pixelWidth ?? r.artifact.width,
                height: r.artifact.pixelHeight ?? r.artifact.height,
              },
            }),
            c = aC(a, n, o.bounds, {
              parentId: l,
              mediaInset: 0,
              meta: {
                kind: "text" === r.type ? "layering-effect-text" : `layering-${r.type}`,
                asuiNode: "text" === r.type ? "layering-effect-text" : `layering-${r.type}`,
                sourceHolderId: e.sourceHolderId,
                sourceImageId: e.sourceImageId,
                sourceRect: r.sourceRect,
                analysisId: r.analysisId,
                analysisElementId: r.analysisElementId,
                sourceRectConfidence: r.sourceRectConfidence,
                canvasBounds: o.canvasBounds,
                positionStatus: o.positionStatus,
                aspectRatioDrift: o.aspectRatioDrift,
                status: r.status,
                layerName: r.name,
                aiGenerated: "completed" === r.status,
                modelFallback: "completed-via-model" === r.status,
              },
            });
          p.push({
            id: r.id,
            shapeId: c,
            sequence: r.z + 1,
            type: r.type,
            renderKind: "text" === r.type ? "effect-text" : r.type,
            name: r.name,
            status: r.status,
            sourceBox: [...i],
          });
        }
        let x = a.getShape(l);
        (x &&
          a.updateShape({
            id: l,
            type: "frame",
            meta: {
              ...tC(x),
              latestImageShapeId: y,
              latestVersionId: f.versionId,
              layeringLayers: tM(p),
              aiSlicingAssemblyStatus: "completed",
            },
          }),
          iu((e) => [...e, ...h]),
          a.select(l),
          (0, ts.KH)(e.sessionId));
      }, []),
      nV = (0, o.useCallback)(
        async (e, t) => {
          let a;
          L.current?.abort(new DOMException("启动新的 AI 切图队列", "AbortError"));
          let r = new AbortController();
          L.current = r;
          let i = (0, ea.HU)();
          try {
            a = await (0, tl.M)({
              job: t,
              sourceImageSrc: e.sourceImageSrc,
              annotatedSourceImageSrc: D.current,
              referenceByCandidateId: W.current,
              apiConfig: i,
              signal: r.signal,
              verifyQuality: ty,
              dependencies: { generate: tn.BN, verifyElement: tn.Yn, verifyBackground: tn.a_ },
              onUpdate: (t) => {
                ((0, ts.Bh)(t), aA((a) => (a?.sessionId === e.sessionId ? { ...a, aiJob: t } : a)));
                let a = [...t.tasks, t.backgroundTask].filter((e) =>
                  ["completed", "completed-via-model", "skipped"].includes(e.status),
                ).length;
                io(`AI 切图 ${a}/${t.tasks.length + 1}`);
              },
            });
          } finally {
            L.current === r && (L.current = null);
          }
          if (!r.signal.aborted) {
            if ("paused" === a.status) {
              (aA((t) =>
                t?.sessionId === e.sessionId ? { ...t, phase: "export-settings", aiJob: a } : t,
              ),
                ii("error"),
                io(""),
                il("当前素材连续 2 次未通过，请选择是否切换为模型切图"));
              return;
            }
            if ("completed" !== a.status && "partial" !== a.status)
              throw Error("AI 切图任务未完成");
            (await nF(e, a),
              ii("success"),
              io(""),
              np(),
              il(
                "completed" === a.status
                  ? "AI 切图完成，已生成新的分层画板"
                  : "AI 切图完成，已跳过未通过的素材",
              ));
          }
        },
        [nF, np],
      );
    (0, o.useEffect)(() => {
      if (!ee || J.current) return;
      J.current = !0;
      let e = !1;
      return (
        (async () => {
          let t = (0, ts.Hy)().find(
            (e) =>
              !["cancelled", "failed"].includes(e.status) &&
              !!ee.getShape(e.sourceHolderId) &&
              !!ee.getShape(e.sourceImageId),
          );
          if (!t || e) return;
          let a = aW(ee, t.sourceImageId),
            r = ee.getShape(t.sourceImageId);
          if (!a || !r?.props.assetId) return void (0, ts.KH)(t.sessionId);
          a.startsWith("asset:") &&
            (a = (await ee.resolveAssetUrl(r.props.assetId, { shouldResolveToOriginal: !0 })) ?? a);
          let i = (0, td.kc)(t),
            n = i.tasks.map((e) => ({
              id: e.candidateId,
              name: e.name,
              assetType: "icon" === e.type ? "icon" : "region",
              elementType: "icon" === e.type ? "icon" : "text" === e.type ? "text" : "illustration",
              decision: "extract",
              cropMode: "transparent",
              layerType: e.type,
              textMode: e.textMode,
              confidence: 1,
              recommended: !0,
              ...e.sourceRect,
            })),
            s = {
              sessionId: i.sessionId,
              sourceHolderId: i.sourceHolderId,
              sourceImageId: i.sourceImageId,
              sourceVersionId: i.sourceVersionId,
              sourceImageSrc: a,
              sourceWidth: i.sourceImageSize.width,
              sourceHeight: i.sourceImageSize.height,
              phase:
                "completed" === i.status || "partial" === i.status
                  ? "exporting"
                  : "export-settings",
              processingMode: "ai-redraw",
              nativeOptions: (0, eO.lp)(),
              mode: "manual",
              candidates: n,
              selectedIds: new Set(n.map((e) => e.id)),
              aiJob: i,
            },
            o = await (0, tn.p7)(a, n);
          if (!e) {
            if (
              ((W.current = Object.fromEntries(o.slices.map((e) => [e.candidate.id, e.src]))),
              (D.current = o.annotatedSrc),
              (0, ts.Bh)(i),
              (O.current = s),
              aA(s),
              aJ(t0(ee, s.sourceImageId)),
              ee.select(s.sourceHolderId),
              "completed" === i.status || "partial" === i.status)
            ) {
              (await nF(s, i), e || np());
              return;
            }
            if ("queued" === i.status) {
              (ii("generating"), await nV(s, i));
              return;
            }
            (ii("error"), il("AI 切图在上次生成期间中断，已暂停以避免重复扣费"));
          }
        })().catch((t) => {
          e || il(tY(t, "AI 切图任务恢复失败"));
        }),
        () => {
          e = !0;
        }
      );
    }, [nF, ee, nV, np]);
    let nO = (0, o.useCallback)(async () => {
        let e = O.current;
        if (!e) return void il("当前切图任务已失效，请重新选择图片并进入切图模式");
        let t = e.candidates.filter((t) => e.selectedIds.has(t.id));
        if (0 === t.length) return void il("请至少选择一个需要切出的元素");
        if (t.some((e) => !e.layerType)) return void il("请先为每个选中的框选择图片、Icon 或文字");
        let a = (0, ea.HU)();
        if (!a.baseUrl || !a.apiKey || !a.model) return void il("AI 切图需要先配置生图模型");
        (aA((e) => (e ? { ...e, phase: "exporting" } : e)),
          ii("generating"),
          io("正在读取框选参考图"));
        try {
          let a = await (0, tn.p7)(e.sourceImageSrc, t);
          ((W.current = Object.fromEntries(a.slices.map((e) => [e.candidate.id, e.src]))),
            (D.current = a.annotatedSrc));
          let r = (0, td.iB)({
            id: `ai-slice-${(0, n.i)()}`,
            sessionId: e.sessionId,
            sourceHolderId: String(e.sourceHolderId),
            sourceImageId: String(e.sourceImageId),
            sourceVersionId: e.sourceVersionId,
            sourceImageSize: { width: e.sourceWidth, height: e.sourceHeight },
            tasks: t.map((e, t) => ({
              candidateId: e.id,
              analysisId: e.analysisId,
              analysisElementId: e.analysisElementId,
              sourceRectConfidence: e.sourceRectConfidence,
              name: e.name,
              type: e.layerType,
              sourceRect: { x: e.x, y: e.y, width: e.width, height: e.height },
              z: t,
              textMode: e.textMode,
            })),
          });
          ((0, ts.Bh)(r), aA((e) => (e ? { ...e, aiJob: r } : e)), await nV(e, r));
        } catch (e) {
          (aA((e) => (e ? { ...e, phase: "export-settings" } : e)),
            ii("error"),
            io(""),
            il(tY(e, "AI 切图失败")));
        }
      }, [nV]),
      nW = (0, o.useCallback)(
        async (e) => {
          let t = O.current,
            a = t?.aiJob;
          if (!t || !a) return;
          let r = [...a.tasks, a.backgroundTask].find((e) => "awaiting-fallback" === e.status);
          if (r) {
            if (!("name" in r) && "skip" === e)
              return void il("背景任务不能跳过，请切换模型切图或取消");
            if ("cancel" === e) {
              let e = (0, td.xE)(a, r.id, "cancel");
              ((0, ts.Bh)(e), np(), ii("idle"), io(""), il("已取消 AI 切图"));
              return;
            }
            if ("model" !== e || (await nM())) {
              (aA((e) => (e ? { ...e, phase: "exporting" } : e)), ii("generating"));
              try {
                let i = "model" === e ? await nH(t, a, r.id) : void 0,
                  n = (0, td.xE)(a, r.id, e, i);
                ((0, ts.Bh)(n), aA((e) => (e ? { ...e, aiJob: n } : e)), await nV(t, n));
              } catch (e) {
                (aA((e) => (e ? { ...e, phase: "export-settings" } : e)),
                  ii("error"),
                  io(""),
                  il(tY(e, "模型切图回退失败")));
              }
            }
          }
        },
        [nH, nM, nV, np],
      ),
      nD = (0, o.useCallback)(
        async (e) => {
          let t,
            a = O.current,
            r = a?.aiJob;
          if (a && r) {
            try {
              t = (0, td.UW)(r, e);
            } catch (e) {
              il(tY(e, "无法重新生成该切图"));
              return;
            }
            ((0, ts.Bh)(t),
              aA((e) => (e ? { ...e, phase: "exporting", aiJob: t } : e)),
              ii("generating"),
              io("正在重新生成失败的切图"));
            try {
              await nV(a, t);
            } catch (e) {
              (aA((e) => (e ? { ...e, phase: "export-settings" } : e)),
                ii("error"),
                io(""),
                il(tY(e, "单项切图重新生成失败")));
            }
          }
        },
        [nV],
      );
    ((0, o.useCallback)(async (e) => {
      let t = C.current;
      if (!t) return;
      e && t.getShape(e) && t.select(e);
      let a = aD(t);
      if (!a) return;
      let r = aY(t, a.sourceHolderId).flatMap((e, a) => {
        let r = ay(t, e.id),
          i = r ? aW(t, r) : null;
        return r && i
          ? [
              {
                name: `${String(e.props.name || `slice-${a + 1}`).replace(/[^A-Za-z0-9\u4e00-\u9fff_-]+/g, "-")}.png`,
                src: i,
                metadata: tC(e).sliceMetadata,
              },
            ]
          : [];
      });
      if (0 === r.length) return void il("当前画布还没有切图结果");
      let n = (0, i.B9)(r.length);
      try {
        let e = await fetch("/api/slices/archive", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            archiveName: `canvas-slices-${new Date().toISOString().slice(0, 10)}`,
            original: { name: `original.${ab(a.sourceImageSrc)}`, src: a.sourceImageSrc },
            slices: r.map(({ name: e, src: t }) => ({ name: e, src: t })),
            manifest: {
              version: "2.1.2",
              sourceHolderId: a.sourceHolderId,
              sourceImageId: a.sourceImageId,
              sourceVersionId: a.sourceVersionId,
              sourceImageSize: { width: a.sourceWidth, height: a.sourceHeight },
              slices: r.map(({ name: e, metadata: t }) => ({ name: e, metadata: t })),
            },
          }),
        });
        if (!e.ok) {
          let t = await e.json().catch(() => ({}));
          throw Error(t.error || "打包下载失败");
        }
        (aq(await e.blob(), `canvas-slices-${new Date().toISOString().slice(0, 10)}.zip`),
          n.ready("zip"),
          il("切图压缩包已开始下载"));
      } catch (e) {
        (n.failed(), il(tY(e, "打包下载失败")));
      }
    }, []),
      (0, o.useCallback)(async () => {
        var e, t;
        let a = C.current,
          r = a?.getOnlySelectedShape();
        if (!a || !r || !tj(r)) return void il("请先选中拆分结果画布");
        let n = tC(r);
        if (!0 === n.nativeSlicingResult) {
          let t,
            s,
            o = eW.safeParse(n.nativeSlicingManifest);
          if (!o.success) return void il("原生拆分结果缺少可用清单");
          let d = o.data,
            l = a
              .getSortedChildIdsForParent(r.id)
              .map((e) => a.getShape(e))
              .filter((e) => e?.type === "image"),
            c =
              l.find((e) => "original" === tC(e).nativeBackgroundRole) ??
              l.find((e) => {
                let t = tC(e);
                return "layering-background" === t.kind || "layering-background" === t.asuiNode;
              }),
            u = l.find((e) => "repaired" === tC(e).nativeBackgroundRole),
            h = c ? aW(a, c.id) : null,
            p = u ? aW(a, u.id) : null,
            g = aX(n, "sourceImageId"),
            m = g ? aW(a, g) : null;
          try {
            t = (function (e, t) {
              let a = e || t;
              if (!a) throw Error("原生拆分结果的原图已不可用");
              return a;
            })(h ?? void 0, m ?? void 0);
          } catch (e) {
            il(tY(e, "原生拆分结果的原图已不可用"));
            return;
          }
          let f =
            ((e = l.flatMap((e, t) => {
              let r = tC(e);
              if ("layering-background" === r.kind) return [];
              let i = aW(a, e.id);
              if (!i) return [];
              let n =
                "rectangle-fallback" === r.nativeSliceStatus
                  ? "rectangle-fallback"
                  : "original" === r.nativeSliceStatus
                    ? "original"
                    : "transparent";
              return [
                {
                  sequence: "number" == typeof r.nativeSequence ? r.nativeSequence : t + 1,
                  name: String(r.nativeCandidateName || r.layerName || `slice-${t + 1}`),
                  assetType: "string" == typeof r.nativeAssetType ? r.nativeAssetType : void 0,
                  elementType:
                    "string" == typeof r.nativeElementType ? r.nativeElementType : void 0,
                  status: n,
                  src: i,
                },
              ];
            })),
            (s = new Set()),
            e.map((e) => {
              let t = String(Math.max(1, Math.floor(e.sequence))).padStart(2, "0"),
                a = "rectangle-fallback" === e.status ? "_rectangle_fallback" : "",
                r = `${(function (e) {
                  let t = String(Math.max(1, Math.floor(e.sequence))).padStart(2, "0"),
                    a =
                      "icon" === e.assetType || "icon" === e.elementType
                        ? "icon"
                        : (e.assetType && eD.has(e.assetType)) ||
                            ["avatar", "banner", "illustration", "product"].includes(
                              e.elementType ?? "",
                            )
                          ? "image"
                          : "slice";
                  if ("slice" === a) return `slice_${t}`;
                  let r = e.name
                    .replace(/[^A-Za-z0-9\u4e00-\u9fff]+/g, "_")
                    .replace(/^_+|_+$/g, "");
                  return r ? `${a}_${r}` : `${a}_${t}`;
                })(e)}${a}`,
                i = r,
                n = 0;
              for (; s.has(i.toLowerCase()); )
                ((n += 1), (i = 1 === n ? `${r}_${t}` : `${r}_${t}_${n}`));
              return (s.add(i.toLowerCase()), { name: `${i}.png`, src: e.src });
            }));
          if (0 === f.length) return void il("原生拆分结果中没有可下载图层");
          let y = new Date().toISOString().slice(0, 10),
            x = (0, i.B9)(f.length);
          try {
            let e = await fetch("/api/slices/archive", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                archiveName: `native-layered-assets-${y}`,
                original: { name: `original.${ab(t)}`, src: t },
                ...("layerd-repaired" === d.backgroundPolicy && p
                  ? { repairedBackground: { name: "background_repaired.png", src: p } }
                  : {}),
                slices: f,
                manifest: d,
              }),
            });
            if (!e.ok) {
              let t = await e.json().catch(() => ({}));
              throw Error(t.error || "原生图层打包失败");
            }
            (aq(await e.blob(), `native-layered-assets-${y}.zip`),
              x.ready("zip"),
              il("原生拆分图层压缩包已开始下载"));
          } catch (e) {
            (x.failed(), il(tY(e, "原生图层打包失败")));
          }
          return;
        }
        if (!0 === n.aiSlicingResult) {
          let e = a
            .getSortedChildIdsForParent(r.id)
            .map((e) => a.getShape(e))
            .filter((e) => e?.type === "image")
            .flatMap((e, t) => {
              let r = aW(a, e.id);
              return r ? [{ name: String(tC(e).layerName || `layer-${t + 1}`), src: r }] : [];
            });
          if (0 === e.length) return void il("AI 拆分结果中没有可下载图层");
          let s = tc.HZ.safeParse(n.aiSlicingManifest).data;
          if (!s) return void il("AI 拆分结果缺少可用任务清单");
          let o = aW(a, s.sourceImageId);
          if (!o) return void il("AI 拆分结果的原图已不可用");
          let d = (0, i.B9)(e.length);
          try {
            let a =
                ((t = {
                  archiveName: `ai-layered-assets-${new Date().toISOString().slice(0, 10)}`,
                  originalSrc: o,
                  job: s,
                  layers: e,
                }),
                {
                  archiveName: to(t.archiveName, "ai-layered-assets"),
                  original: { name: "original.png", src: t.originalSrc },
                  slices: t.layers.map((e, t) => {
                    var a;
                    return {
                      name: `${String(t + 1).padStart(2, "0")}-${to(e.name, `layer-${t + 1}`)}.${(a = e.src).startsWith("data:image/svg+xml") || /\.svg(?:$|\?)/i.test(a) ? "svg" : a.startsWith("data:image/jpeg") || /\.jpe?g(?:$|\?)/i.test(a) ? "jpg" : a.startsWith("data:image/webp") || /\.webp(?:$|\?)/i.test(a) ? "webp" : "png"}`,
                      src: e.src,
                    };
                  }),
                  manifest: JSON.parse((0, ts.gC)(t.job)),
                }),
              r = await fetch("/api/slices/archive", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(a),
              });
            if (!r.ok) {
              let e = await r.json().catch(() => ({}));
              throw Error(e.error || "AI 图层打包失败");
            }
            (aq(await r.blob(), `ai-layered-assets-${new Date().toISOString().slice(0, 10)}.zip`),
              d.ready("zip"),
              il("AI 拆分图层压缩包已开始下载"));
          } catch (e) {
            (d.failed(), il(tY(e, "AI 图层打包失败")));
          }
          return;
        }
        let s = iI.current.get(String(r.id)),
          o = s?.sourceKey ?? aX(n, "sourceKey"),
          d = s?.sourceToken ?? aX(n, "sourceToken");
        if (!o || !d) return void il("拆分结果凭证已失效，请重新执行拆分");
        let l = s?.result ?? eZ.q.safeParse(n.layeringResult).data;
        if (!l) return void il("当前拆分结果无法恢复下载清单，请重新执行拆分");
        let c = (function (e) {
            var t;
            let a = [];
            for (let t of e.selections) {
              let e = t.text?.mode === "effect" ? t.text.artifact : t.artifact;
              (e?.key &&
                a.push({
                  artifactKey: e.key,
                  filename: `${String(t.sequence).padStart(2, "0")}-${t.type}.png`,
                }),
                t.mask?.key &&
                  a.push({
                    artifactKey: t.mask.key,
                    filename: `${String(t.sequence).padStart(2, "0")}-${t.type}-mask.png`,
                  }));
            }
            let r =
              ((t = e.background),
              t?.status === "completed"
                ? "background-clean.png"
                : t?.status === "needs_review"
                  ? "background-needs-review.png"
                  : null);
            return (
              r &&
                e.background?.artifact?.key &&
                a.push({ artifactKey: e.background.artifact.key, filename: r }),
              e.background?.mask?.key &&
                a.push({
                  artifactKey: e.background.mask.key,
                  filename: "background-removal-mask.png",
                }),
              a
            );
          })(l),
          u = (0, i.B9)(Math.max(1, c.length));
        try {
          let e = await (0, eJ.hc)({ sourceKey: o, sourceToken: d, entries: c, manifest: l });
          (aq(e, `layered-assets-${new Date().toISOString().slice(0, 10)}.zip`),
            u.ready("zip"),
            il("拆分图层资源压缩包已开始下载"));
        } catch (e) {
          (u.failed(), il(tY(e, "拆分图层下载失败")));
        }
      }, []));
    let nK = (0, o.useCallback)(
        async (e, t) => {
          let a = C.current;
          if (!a) return;
          let r = e.map((e) => a.getShape(e)).find((e) => !!(e && "frame" === e.type && tN(e)));
          r && ay(a, r.id)
            ? (a.select(r.id), iC(a), await nm(), "automatic" === t ? await nf() : ny())
            : il("没有找到这次生成的图片画布");
        },
        [nf, ny, iC, nm],
      ),
      nL = (0, o.useCallback)(() => {
        let e = C.current;
        e && aK(e)
          ? (rz((e) => e + 1), il("已添加当前画布到对话"))
          : il("当前画布还没有可添加到对话的图片");
      }, []),
      nU = (0, o.useCallback)(() => {
        let e = C.current;
        e && aK(e)
          ? (e.setCurrentTool("draw"), ag(!0), il("已进入精修，可直接在图片上绘制修改区域"))
          : il("请先选中一个包含图片的画布");
      }, []),
      nY = (0, o.useCallback)(() => {
        let e = C.current;
        if (!e) return;
        let t = aK(e);
        if (!t) return void il("请先选中一个包含图片的画布");
        if (e.isIn("select.crop.")) {
          (e.setCroppingShape(null), e.setCurrentTool("select.idle"));
          return;
        }
        (e.select(t.sourceImageId), e.setCurrentTool("select.crop.idle"), iC(e));
      }, [iC]),
      nq = (0, o.useCallback)(() => {
        let e = C.current,
          t = e ? aK(e) : null;
        t
          ? (ej({ target: t, insets: ew.e5 }), il("拖动蓝色边框，或选择扩图比例"))
          : il("请先选中一个包含图片的画布");
      }, []),
      nJ = (0, o.useCallback)(async () => {
        let e = C.current;
        if (!e || !eM || e$ || !e.getShape(eM.target.sourceImageId)) return;
        let { target: t, insets: a } = eM,
          r = (0, ew.Si)(t.sourceWidth, t.sourceHeight, a);
        if (r.width === t.sourceWidth && r.height === t.sourceHeight) return;
        let i = (0, ea.HU)();
        if (!i.baseUrl?.trim() || !i.apiKey?.trim() || !i.model?.trim())
          return void il("扩图需要先配置可用的生图模型");
        (eT(!0),
          ii("editing"),
          io("正在扩展图片"),
          iR(t.sourceImageId, "正在扩展图片", "composing", "scan-light"));
        try {
          let n = t.sourceImageSrc,
            s = e.getShape(t.sourceImageId);
          n.startsWith("asset:") &&
            s?.props.assetId &&
            (n = (await e.resolveAssetUrl(s.props.assetId, { shouldResolveToOriginal: !0 })) ?? n);
          let o = await fetch("/api/images/outpaint", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...i,
                sourceImageSrc: n,
                parentVersionId: t.sourceVersionId,
                insets: a,
              }),
            }),
            d = await o.json().catch(() => ({}));
          if (!o.ok || !d.version) throw Error(d.error || "扩图失败");
          let l = await b(d.version),
            c = tX(t.sourceImageBounds),
            u = e
              .getCurrentPageShapes()
              .filter((e) => e.id !== t.sourceImageId && e.id !== t.sourceHolderId)
              .map((t) => e.getShapePageBounds(t.id))
              .filter((e) => !!e)
              .map(tX),
            h = (0, eP.eF)({
              anchor: c,
              width: (c.w * r.width) / t.sourceWidth,
              height: (c.h * r.height) / t.sourceHeight,
              obstacles: u,
              margin: 120,
            });
          e.markHistoryStoppingPoint("generate outpaint");
          let { holderId: p, imageId: g } = aN(e, l, h);
          (aM(e, g, t.sourceImageId),
            tp(ai(e)),
            iu((e) => [...e, l]),
            ej(null),
            e.select(p),
            e.zoomToSelection({ animation: { duration: 240 } }),
            ii("success"),
            io(""),
            il("扩图完成，原图已保留"));
        } catch (t) {
          let e = tY(t, "扩图失败");
          (ii("error"), io(e), il(e));
        } finally {
          (eT(!1), iB());
        }
      }, [iB, eM, e$, b, iR]),
      nX = (0, o.useCallback)(() => {
        let e = C.current,
          t = e?.getOnlySelectedShape();
        e &&
          t &&
          (e.markHistoryStoppingPoint("duplicate selected canvas"),
          e.duplicateShapes([t.id], { x: 36, y: 36 }),
          iC(e),
          il("已复制画布"));
      }, [iC]),
      nG = (0, o.useCallback)(async () => {
        let e = C.current;
        if (!e) return;
        let t = aK(e);
        if (!t) return void il("当前画布没有可下载的图片");
        let a = (0, i.B9)(1, t.sourceImageSrc);
        try {
          let r = e.getShape(t.sourceImageId),
            i = r?.props.assetId ? e.getAsset(r.props.assetId) : null,
            n = t.sourceImageSrc;
          n.startsWith("asset:") &&
            r?.props.assetId &&
            (n = (await e.resolveAssetUrl(r.props.assetId, { shouldResolveToOriginal: !0 })) ?? n);
          let s = await fetch(n);
          if (!s.ok) throw Error("图片资源读取失败");
          let o = await s.blob(),
            d = i?.type === "image" ? i.props.name?.trim() : "",
            l = o.type.includes("png") ? "png" : o.type.includes("webp") ? "webp" : "jpg",
            c = d && /\.[a-z0-9]+$/i.test(d) ? d : `${d || "canvas-image"}.${l}`;
          (aq(o, c), a.ready(l), il("图片已开始下载"));
        } catch (e) {
          (a.failed(), il(tY(e, "图片下载失败")));
        }
      }, []),
      nZ = (0, o.useCallback)(() => {
        let e = C.current,
          t = e?.getOnlySelectedShape();
        e &&
          t &&
          (e.markHistoryStoppingPoint("delete selected canvas"),
          e.deleteShapes([t.id]),
          iC(e),
          il("已删除画布"));
      }, [iC]),
      nQ = !!ed && "editing" !== ir,
      n0 = !!ec && "editing" !== ir,
      n1 = !!ed && "editing" !== ir,
      n2 = Z?.kind === "image" || (Z?.kind === "holder" && tO),
      n3 = (0, o.useMemo)(
        () =>
          ak || !eb || (Z?.kind !== "holder" && Z?.kind !== "image")
            ? null
            : { x: eb.x + eb.w / 2, y: (0, q.b9)(eb.y) },
        [eb, Z?.kind, ak],
      ),
      n4 = Z?.kind === "video" ? Z.shapeId : "",
      n5 = n4 && ee ? a4(ee, n4) : void 0,
      n6 = n4 ? r9[n4] : void 0,
      n9 = n6?.status === "ready" && n5 && n6.source === (0, ti.dc)(n5) ? n6.frame : void 0,
      n8 = (0, o.useMemo)(() => (n9 ? [n9] : []), [n9]),
      n7 = (0, ti.Kg)({
        manual: r7,
        automatic: r9,
        videoNodeId: n4,
        automaticSource: n5 ? (0, ti.dc)(n5) : void 0,
        hasManualFirstFrame: !!r5[n4]?.first,
      }),
      se = (0, ti.KT)({
        automatic: r9,
        videoNodeId: n4,
        automaticSource: n5 ? (0, ti.dc)(n5) : void 0,
        hasManualFirstFrame: !!r5[n4]?.first,
      }),
      st = (0, eN.KE)(r5, n4, n9);
    (0, o.useEffect)(() => {
      let e = C.current;
      if (!e || Z?.kind !== "video") return;
      let t = tC(e.getShape(Z.shapeId));
      (rY((0, tr.Qn)(t)),
        "number" == typeof t.durationSeconds &&
          rX(Math.min(15, Math.max(4, Math.round(t.durationSeconds)))),
        ("480p" === t.resolution || "720p" === t.resolution || "1080p" === t.resolution) &&
          rZ(t.resolution),
        ("adaptive" === t.aspectRatio ||
          "16:9" === t.aspectRatio ||
          "4:3" === t.aspectRatio ||
          "1:1" === t.aspectRatio ||
          "3:4" === t.aspectRatio ||
          "9:16" === t.aspectRatio ||
          "21:9" === t.aspectRatio) &&
          r0(t.aspectRatio));
    }, [Z?.kind, Z?.shapeId]);
    let sa = (0, o.useCallback)(
      (e) => {
        let t = (0, ta._W)(e);
        rY(t);
        let a = C.current;
        if (!a || !n4) return;
        let r = a.getShape(n4);
        if (!r || "frame" !== r.type) return;
        let i = (0, tr.Gh)(t);
        a.updateShape({
          id: r.id,
          type: "frame",
          meta: {
            ...tC(r),
            prompt: i.prompt,
            videoPromptDocument: tM(i.videoPromptDocument),
            cameraMotions: tM(i.cameraMotions),
            updatedAt: new Date().toISOString(),
          },
        });
      },
      [n4],
    );
    (0, o.useCallback)(() => {
      rB((e) => e + 1);
    }, []);
    let sr = (0, o.useCallback)(
        (e) => {
          r0(e);
          let t = C.current;
          if (!t || Z?.kind !== "video") return;
          let a = t.getShape(Z.shapeId);
          if (!a || "frame" !== a.type) return;
          let r = Number(a.props.w),
            i = Number(a.props.h);
          if (!Number.isFinite(r) || !Number.isFinite(i)) return;
          if ("adaptive" === e)
            return void t.updateShape({
              id: a.id,
              type: "frame",
              meta: { ...tC(a), aspectRatio: e },
            });
          let [n, s] = e.split(":").map(Number),
            o = Math.max(r, i),
            d = n >= s ? o : Math.round((o * n) / s),
            l = n >= s ? Math.round((o * s) / n) : o,
            c = a.x + (r - d) / 2,
            u = a.y + (i - l) / 2,
            h = eA({ x: 0, y: 0, w: d, h: l });
          for (let r of (t.updateShape({
            id: a.id,
            type: "frame",
            x: c,
            y: u,
            props: { w: d, h: l },
            meta: { ...tC(a), aspectRatio: e },
          }),
          t.getSortedChildIdsForParent(a.id))) {
            let e = t.getShape(r);
            e &&
              ("video" === e.type || "image" === e.type) &&
              t.updateShape({ id: e.id, type: e.type, x: h.x, y: h.y, props: { w: h.w, h: h.h } });
          }
        },
        [Z],
      ),
      si = (0, o.useCallback)(async () => {
        let e = C.current;
        if (Z?.kind !== "video") return;
        let t = e?.getShape(Z.shapeId);
        if (!e || !t || "frame" !== t.type) return;
        let a = a4(e, t.id),
          r = (0, ti.Kg)({
            manual: iw.current,
            automatic: ix.current,
            videoNodeId: String(t.id),
            automaticSource: a ? (0, ti.dc)(a) : void 0,
            hasManualFirstFrame: !!r5[t.id]?.first,
          });
        if (r.first || r.last) return void il("视频帧正在准备，请稍后再试");
        let i = (0, ti.KT)({
          automatic: ix.current,
          videoNodeId: String(t.id),
          automaticSource: a ? (0, ti.dc)(a) : void 0,
          hasManualFirstFrame: !!r5[t.id]?.first,
        });
        if (i) return void il(i);
        let n = e.getShapePageBounds(t.id);
        if (!n) return;
        let s = [...n8, ...r3].filter((e) => "video" !== e.mediaType).length,
          o = r3.filter((e) => "video" === e.mediaType).length,
          d = tC(t),
          l = "string" == typeof d.videoTaskId ? d.videoTaskId : "",
          c = !!l && ("video-task-created" === d.status || "generating-video" === d.status),
          u = c && "number" == typeof d.durationSeconds ? d.durationSeconds : rJ,
          h =
            c &&
            ("480p" === d.resolution ||
              "720p" === d.resolution ||
              "1080p" === d.resolution ||
              "4K" === d.resolution)
              ? d.resolution
              : rG,
          p =
            c &&
            ("adaptive" === d.aspectRatio ||
              "16:9" === d.aspectRatio ||
              "4:3" === d.aspectRatio ||
              "1:1" === d.aspectRatio ||
              "3:4" === d.aspectRatio ||
              "9:16" === d.aspectRatio ||
              "21:9" === d.aspectRatio)
              ? d.aspectRatio
              : rQ,
          g = c ? (0, tr.Qn)(d) : (0, ta._W)(rU),
          m = (0, tr.Gh)(g),
          f = c && "string" == typeof d.prompt ? d.prompt : m.prompt,
          y = (0, tt.C)(f, [...n8, ...r3]),
          x = (0, tt.T)(
            y,
            n8.find((e) => "video" !== e.mediaType),
          ),
          v = (0, eN.KE)(r5, t.id, y.primaryImage),
          w = "first-last-frame" === y.mode ? y.firstFrame : v.firstFrame,
          I = "first-last-frame" === y.mode ? y.lastFrame : v.lastFrame,
          b = a6(d.videoFrameSources),
          k = {
            ...d,
            status: "generating-video",
            prompt: f,
            videoPromptDocument: tM(m.videoPromptDocument),
            cameraMotions: tM(m.cameraMotions),
            durationSeconds: u,
            resolution: h,
            aspectRatio: p,
            imageReferenceCount: s,
            videoReferenceCount: o,
            videoInputMode: y.mode,
            videoFrameSources: Object.keys(b).length > 0 ? tM(b) : null,
            updatedAt: new Date().toISOString(),
          };
        if (!l || iy.current !== l) {
          (l && (iy.current = l),
            iR(t.id, c ? "正在恢复视频任务" : "正在提交视频任务", c ? "searching" : "working"),
            ii("generating"),
            io(c ? "正在恢复视频任务" : "正在提交任务"),
            e.updateShape({ id: t.id, type: "frame", props: { name: tS }, meta: k }));
          try {
            let a = c
              ? {
                  taskId: l,
                  poll: () =>
                    aV({
                      taskId: l,
                      prompt: f,
                      videoPromptDocument: m.videoPromptDocument,
                      durationSeconds: u,
                      resolution: h,
                      aspectRatio: p,
                      firstFrameSrc: w?.src,
                      lastFrameSrc: I?.src,
                    }),
                }
              : await (async () => {
                  let a = (0, e5.R)((t) =>
                      (0, e5.z)(t, {
                        resolveLocalAsset: (t) =>
                          e.resolveAssetUrl(t, { shouldResolveToOriginal: !0 }),
                        toDataUrl: (e) => as(e, 1572864),
                        forceDataUrl: !0,
                      }),
                    ),
                    r = async (e) => ("video" === e.mediaType ? e : { ...e, src: await a(e.src) }),
                    i = await Promise.all(n8.map(r)),
                    n = await Promise.all(r3.map(r)),
                    [s, o] = await Promise.all([w ? r(w) : void 0, I ? r(I) : void 0]),
                    d = s?.src,
                    l = o?.src;
                  if (d && l) {
                    let [e, t] = await Promise.all([te(d), te(l)]);
                    if (!(0, eN.hF)(e, t)) throw Error("首帧和尾帧比例不一致，请更换图片");
                  }
                  let c = {};
                  (w &&
                    d &&
                    (c.first = (0, eN.bX)({ sourceKind: a5(w, x), name: w.name, source: d })),
                    I && l && (c.last = (0, eN.bX)({ sourceKind: a5(I), name: I.name, source: l })),
                    (k = { ...k, videoFrameSources: Object.keys(c).length > 0 ? tM(c) : null }),
                    e.updateShape({ id: t.id, type: "frame", meta: k }));
                  let g = new Set(y.supportingReferences.map((e) => e.id)),
                    v = d || l ? [] : [...i, ...n].filter((e) => g.has(e.id));
                  return aF({
                    prompt: f,
                    videoPromptDocument: m.videoPromptDocument,
                    firstFrameSrc: d,
                    lastFrameSrc: l,
                    referenceAssets: v,
                    durationSeconds: u,
                    resolution: h,
                    aspectRatio: p,
                  });
                })();
            ((iy.current = a.taskId),
              e.updateShape({
                id: t.id,
                type: "frame",
                meta: { ...k, status: "video-task-created", videoTaskId: a.taskId },
              }),
              io("视频生成中，请稍等"),
              iR(t.id, "正在生成视频", "working"));
            let r = null;
            for (let i = 1; i <= 240; i += 1) {
              await new Promise((e) => window.setTimeout(e, VIDEO_POLL_INTERVAL_MS));
              let n = await a.poll();
              io(n.statusText || "视频生成中，请稍等");
              let s = e.getShape(t.id);
              if (
                (s &&
                  e.updateShape({
                    id: t.id,
                    type: "frame",
                    meta: {
                      ...tC(s),
                      status: "video-task-created",
                      videoTaskId: a.taskId,
                      pollStatus: n.status,
                      statusText: n.statusText,
                      pollAttempt: i,
                      updatedAt: new Date().toISOString(),
                    },
                  }),
                (r = n.video))
              )
                break;
            }
            if (!r) throw Error(`视频生成超时，任务 ID：${a.taskId}`);
            let i = aP(e, {
              src: r.src,
              prompt: f,
              bounds: { x: 0, y: 0, w: tX(n).w, h: tX(n).h },
              parentId: t.id,
              taskId: r.taskId,
              workspaceTarget: S,
            });
            (e.updateShape({
              id: t.id,
              type: "frame",
              meta: {
                ...k,
                status: "generated-video",
                latestVideoShapeId: i,
                videoTaskId: r.taskId ?? a.taskId,
                videoSrc: r.src,
              },
            }),
              (iy.current = ""),
              e.select(t.id),
              ii("success"),
              io(`${u}s \xb7 ${h} \xb7 已生成`));
          } catch (o) {
            let a, r, i;
            (console.error("Failed to generate video", o), (iy.current = ""));
            let n =
                ((a = o instanceof Error ? o.message : "视频生成失败"),
                (i = (r = /request id[:：]\s*([a-zA-Z0-9_-]+)/i.exec(a)?.[1])
                  ? ` 请求 ID：${r}`
                  : ""),
                /real person|person|human/i.test(a)
                  ? `视频模型拒绝了这次生成：参考图可能包含真实人物。可以换成非真人图、卡通图，或去掉人物参考后再试。${i}`
                  : /copyright|intellectual property|trademark|brand/i.test(a)
                    ? `视频模型拒绝了这次生成：输出视频可能涉及版权、品牌或 IP 限制。建议换成原创素材，或去掉明显品牌、游戏界面、影视/动漫角色等参考后再试。${i}`
                    : /safety|policy|rejected|blocked/i.test(a)
                      ? `视频模型安全系统拒绝了这次生成。请检查参考图和提示词后重试。${i}`
                      : a),
              s = e.getShape(t.id);
            (s &&
              e.updateShape({
                id: t.id,
                type: "frame",
                meta: {
                  ...tC(s),
                  status: "failed-video",
                  error: n,
                  updatedAt: new Date().toISOString(),
                },
              }),
              e.select(t.id),
              ii("error"),
              io(""),
              il(n));
          } finally {
            iB();
          }
        }
      }, [iB, Z, iR, rQ, rJ, r5, rU, n8, rG, r3]);
    (0, o.useEffect)(() => {
      let e = C.current;
      if (!e || Z?.kind !== "video" || "generating" === ir) return;
      let t = tC(e.getShape(Z.shapeId)),
        a = "string" == typeof t.videoTaskId ? t.videoTaskId : "";
      a &&
        iy.current !== a &&
        ("video-task-created" === t.status || "generating-video" === t.status) &&
        si();
    }, [si, Z, ir]);
    let sn = (0, o.useCallback)(
        (e) => {
          let t = C.current;
          if (!t) return;
          let a = Array.from(
              new Set(
                e.flatMap((e) => {
                  let a = t.getShape(e),
                    r = at(t, a);
                  return r ? [r] : a ? [a.id] : [];
                }),
              ),
            ),
            r = Array.from(
              new Set(
                t.getSelectedShapeIds().flatMap((e) => {
                  let a = t.getShape(e),
                    r = at(t, a);
                  return r ? [r] : a ? [a.id] : [];
                }),
              ),
            );
          (a.length === r.length && a.every((e) => r.includes(e))) ||
            (a.length > 0 ? t.select(...a) : t.selectNone(), iC(t));
        },
        [iC],
      ),
      ss = (0, o.useCallback)(
        (e) => {
          let t = C.current;
          if (t) {
            for (let a of e) {
              if (!("id" in a)) continue;
              let e = t.getShape(a.id);
              if (e) {
                if ("remove" === a.type) {
                  t.deleteShapes([e.id]);
                  continue;
                }
                if (
                  ("position" === a.type &&
                    a.position &&
                    ("frame" === e.type
                      ? t.updateShape({ id: e.id, type: "frame", x: a.position.x, y: a.position.y })
                      : "image" === e.type
                        ? t.updateShape({
                            id: e.id,
                            type: "image",
                            x: a.position.x,
                            y: a.position.y,
                          })
                        : "video" === e.type
                          ? t.updateShape({
                              id: e.id,
                              type: "video",
                              x: a.position.x,
                              y: a.position.y,
                            })
                          : "text" === e.type
                            ? t.updateShape({
                                id: e.id,
                                type: "text",
                                x: a.position.x,
                                y: a.position.y,
                              })
                            : "geo" === e.type
                              ? t.updateShape({
                                  id: e.id,
                                  type: "geo",
                                  x: a.position.x,
                                  y: a.position.y,
                                })
                              : "draw" === e.type &&
                                t.updateShape({
                                  id: e.id,
                                  type: "draw",
                                  x: a.position.x,
                                  y: a.position.y,
                                })),
                  "dimensions" === a.type && a.dimensions)
                ) {
                  let r = a.dimensions.width,
                    i = a.dimensions.height;
                  if (r <= 0 || i <= 0) continue;
                  ("frame" === e.type
                    ? t.updateShape({ id: e.id, type: "frame", props: { w: r, h: i } })
                    : "image" === e.type
                      ? t.updateShape({ id: e.id, type: "image", props: { w: r, h: i } })
                      : "video" === e.type
                        ? t.updateShape({ id: e.id, type: "video", props: { w: r, h: i } })
                        : "geo" === e.type
                          ? t.updateShape({ id: e.id, type: "geo", props: { w: r, h: i } })
                          : "text" === e.type &&
                            t.updateShape({ id: e.id, type: "text", props: { w: r } }),
                    "frame" === e.type && (tN(e) || t$(e)) && a$(t, e.id, { width: r, height: i }));
                }
              }
            }
            (e8(ar(t)), tp(ai(t)), iC(t));
          }
        },
        [iC],
      ),
      so = (0, o.useCallback)((e) => {
        let t = C.current,
          a = t?.getShape(e.source),
          r = t?.getShape(e.target);
        t &&
          a &&
          r &&
          (t.updateShape({
            id: r.id,
            type: r.type,
            meta: {
              ...tC(r),
              sourceShapeId: a.id,
              flowEdgeKind: "source-link",
              targetShapeId: null,
            },
          }),
          e8(ar(t)),
          tp(ai(t)));
      }, []),
      sd = (0, o.useCallback)(
        (e, t) => {
          let a = C.current;
          if (a) {
            for (let r of e) {
              if ("remove" !== r.type) continue;
              let e = t.find((e) => e.id === r.id);
              if (!e) continue;
              let i = a.getShape(e.target);
              if (!i) continue;
              let n = tC(i);
              n.sourceShapeId === e.source &&
                a.updateShape({
                  id: i.id,
                  type: i.type,
                  meta: { ...n, sourceShapeId: null, targetShapeId: null, flowEdgeKind: null },
                });
            }
            iC(a);
          }
        },
        [iC],
      ),
      sl = (0, o.useCallback)(
        (e) => {
          let t = C.current;
          if (!t) return;
          let a = t.getCamera();
          (a.x !== e.x || a.y !== e.y || a.z !== e.zoom) &&
            (t.setCamera({ x: e.x, y: e.y, z: e.zoom }), iO(t));
        },
        [iO],
      );
    return (0, r.jsxs)("div", {
      className: "canvas-root-shell flex h-screen min-h-0 overflow-hidden",
      children: [
        (0, r.jsxs)("main", {
          className: "canvas-app-shell",
          children: [
            (0, r.jsx)("div", {
              className: `canvas-surface${re ? " is-layer-panel-collapsed" : ""}${ak ? " is-slicing-active" : ""}`,
              onPointerDownCapture: iK,
              onDoubleClickCapture: iL,
              onPointerUpCapture: iY,
              onPointerCancelCapture: iq,
              onWheelCapture: iU,
              children: (0, r.jsxs)(E.Provider, {
                value: {
                  assistantMode: tm ? "agent" : "codex",
                  assistantOpen: tm || r$,
                  assistantBusy: tm ? rH : "generating" === rA,
                  onCreateImageNode: i5,
                  onCreateVideoNode: i6,
                  onToggleAssistant: () => {
                    tm || rT((e) => !e);
                  },
                  onOpenApiConfig: () => window.dispatchEvent(new Event("asui:open-api-config")),
                  onToolModeChange: eo,
                },
                children: [
                  (0, r.jsx)("div", {
                    className: `canvas-tldraw-engine${I ? " is-xyflow-compatibility" : ""}${I && en ? " is-xyflow-tool-active" : ""}`,
                    children: (0, r.jsx)(c.Z1z, {
                      persistenceKey: (function (e) {
                        if (!(0, eB.iv)(e) || e.legacyRoot) return e_;
                        let t = eR.WU.safeParse(e.workspaceId),
                          a = eR.Ev.safeParse(e.projectId),
                          r = eR.Nr.safeParse(e.canvasId);
                        return t.success && a.success && r.success
                          ? `asui-workspace-v23:${t.data}:${a.data}:${r.data}`
                          : e_;
                      })(t),
                      assetUrls: tk,
                      components: tB,
                      overlayUtils: tH,
                      shapeUtils: tW,
                      onMount: iD,
                    }),
                  }),
                  I &&
                    ee &&
                    (0, r.jsx)("div", {
                      className: `canvas-flow-bridge-layer${en ? " is-passive" : ""}`,
                      children: (0, r.jsx)(T, {
                        initialDocument: er ?? t?.initialDocument ?? null,
                        selectedNodeIds: tE,
                        onSelectionChange: sn,
                        onNodeChanges: ss,
                        onConnect: so,
                        onEdgesChange: sd,
                        onViewportChange: sl,
                      }),
                    }),
                ],
              }),
            }),
            t &&
              ra &&
              (0, r.jsxs)("div", {
                className: "canvas-document-save-warning",
                role: "alert",
                children: [
                  (0, r.jsxs)("span", { children: ["浏览器草稿尚未写入项目文件：", ra] }),
                  (0, r.jsx)("button", {
                    type: "button",
                    onClick: () => void iV().catch(() => void 0),
                    children: "重试保存",
                  }),
                  t.discardBrowserDraft &&
                    (0, r.jsx)("button", {
                      type: "button",
                      onClick: () => {
                        (t.discardBrowserDraft?.(), rr(null));
                      },
                      children: "丢弃浏览器草稿",
                    }),
                ],
              }),
            (0, r.jsx)(X, {
              editor: ee,
              canvases: ri.canvases,
              activeCanvasName: ri.activeCanvasName,
              layers: ri.layers,
              selectedShapeIds: tE,
              collapsed: re,
              onCollapsedChange: rt,
              onConvertTextLayer: (e) => void i8(e),
              convertingTextLayerId: rk,
              onConvertIconToSvg: (e) => void i7(e),
              onRestorePngLayer: ne,
              convertingSvgLayerId: rM,
              projectNavigation: s,
              projectMenu: d
                ? {
                    ...d,
                    onCreateCanvas: async () => {
                      (await R.current(), await d.onCreateCanvas());
                    },
                    onOpenProject: async (e) => {
                      (await R.current(), await d.onOpenProject(e));
                    },
                    onGoHome: async () => {
                      (await R.current(), await d.onGoHome());
                    },
                  }
                : void 0,
              onRefresh: () => {
                let e = C.current;
                e && (iC(e), iO(e, !0));
              },
            }),
            ih &&
              ("agent" !== ih.owner || (!!(v = rV?.status) && tb.has(v))) &&
              (0, r.jsx)(w, {
                bounds: ih.bounds,
                label: ih.label,
                state: ih.state,
                effect: ih.effect,
              }),
            id &&
              (0, r.jsxs)("div", {
                className: "canvas-toast",
                role: "status",
                "aria-live": "polite",
                children: [
                  (0, r.jsx)("p", { children: id }),
                  (0, r.jsx)(x.$, {
                    type: "button",
                    size: "icon-xs",
                    variant: "ghost",
                    className: "canvas-toast__close",
                    "aria-label": "关闭提示",
                    onClick: () => il(""),
                    children: "\xd7",
                  }),
                ],
              }),
            ak &&
              aR &&
              (0, r.jsx)(G.Q, {
                bounds: aR,
                sourceWidth: ak.sourceWidth,
                sourceHeight: ak.sourceHeight,
                phase: ak.phase,
                candidates: ak.candidates,
                selectedIds: ak.selectedIds,
                processingMode: ak.processingMode,
                nativeOptions: ak.nativeOptions,
                showModelSlicing: !1,
                settingsSidebarOpen: !!ak.settingsSidebarOpen,
                selectionBarStyle: "manual" === ak.mode,
                aiSlicingEnabled: tf,
                aiJob: ak.aiJob,
                onAutomatic: () => void nf(),
                onManual: ny,
                onSupplementManual: nv,
                onAddManual: nw,
                onUpdateCandidate: nS,
                onDeleteCandidate: nb,
                onToggleCandidate: nI,
                onSetLayerType: nk,
                onSetTextMode: nC,
                onSetProcessingMode: nN,
                onSetNativeMattingEngine: nj,
                onSetNativeOutputBackground: nP,
                onSetNativeBackgroundMode: n$,
                onRetryAiTask: (e) => void nD(e),
                onResolveAiFallback: (e) => void nW(e),
                onSelectAll: nT,
                onClear: nA,
                onOpenExportSettings: nE,
                onCloseSidebar: nR,
                onCloseExportSettings: nB,
                onExport: () => {
                  var e, t;
                  ((e = O.current?.processingMode ?? "native"),
                    (t = { model: n_, aiRedraw: nO, native: nz }),
                    "native" === e
                      ? Promise.resolve(t.native())
                      : "ai-redraw" === e
                        ? Promise.resolve(t.aiRedraw())
                        : Promise.resolve(t.model()));
                },
                onCancel: np,
                onCanvasZoom: ng,
              }),
            !I &&
              e9.length + tu.length > 0 &&
              (0, r.jsx)("svg", {
                className: "video-node-link-layer",
                "aria-hidden": "true",
                children: [...e9, ...tu].map((e) => {
                  let t = Math.max(80, 0.45 * Math.abs(e.target.x - e.source.x)),
                    a = e.source.x <= e.target.x ? 1 : -1,
                    i = `M ${e.source.x} ${e.source.y} C ${e.source.x + t * a} ${e.source.y}, ${e.target.x - t * a} ${e.target.y}, ${e.target.x} ${e.target.y}`;
                  return (0, r.jsxs)(
                    "g",
                    {
                      children: [
                        (0, r.jsx)("path", { className: "video-node-link-layer__base", d: i }),
                        (0, r.jsx)("path", { className: "video-node-link-layer__glow", d: i }),
                        (0, r.jsx)("path", { className: "video-node-link-layer__pulse", d: i }),
                      ],
                    },
                    e.id,
                  );
                }),
              }),
            (Z?.kind === "holder" || Z?.kind === "image") &&
              eb &&
              (0, r.jsx)(r.Fragment, {
                children: ["left", "right"].map((e) => {
                  let t = aa(eb, e),
                    a = "left" === e ? -14 : 14;
                  return (0, r.jsx)(
                    x.$,
                    {
                      type: "button",
                      size: "icon-xs",
                      variant: "outline",
                      className: "node-connector-button",
                      style: { left: t.x + a, top: t.y },
                      "aria-label": "left" === e ? "从左侧新增节点" : "从右侧新增节点",
                      onPointerDown: (t) => iZ(t, e),
                      onPointerMove: iQ,
                      onPointerUp: i0,
                      onPointerCancel: () => e6(null),
                      children: (0, r.jsx)(u.A, { className: "size-3" }),
                    },
                    e,
                  );
                }),
              }),
            eQ?.active &&
              (0, r.jsxs)("svg", {
                className: "node-connector-drag-line",
                "aria-hidden": "true",
                children: [
                  (0, r.jsx)("path", {
                    d: `M ${eQ.start.x} ${eQ.start.y} C ${(eQ.start.x + eQ.current.x) / 2} ${eQ.start.y}, ${(eQ.start.x + eQ.current.x) / 2} ${eQ.current.y}, ${eQ.current.x} ${eQ.current.y}`,
                  }),
                  (0, r.jsx)("circle", { cx: eQ.current.x, cy: eQ.current.y, r: "7" }),
                ],
              }),
            eF &&
              (0, r.jsxs)("div", {
                className: "node-connector-menu",
                style: { left: eF.x, top: eF.y },
                onPointerDown: (e) => e.stopPropagation(),
                children: [
                  (0, r.jsxs)(x.$, {
                    type: "button",
                    variant: "ghost",
                    onClick: () => iX("text"),
                    children: [
                      (0, r.jsx)(h.A, { className: "size-4" }),
                      (0, r.jsx)("span", { children: "生成文本" }),
                    ],
                  }),
                  (0, r.jsxs)(x.$, {
                    type: "button",
                    variant: "ghost",
                    onClick: () => iX("image"),
                    children: [
                      (0, r.jsx)(p.A, { className: "size-4" }),
                      (0, r.jsx)("span", { children: "生成图片" }),
                    ],
                  }),
                  (0, r.jsxs)(x.$, {
                    type: "button",
                    variant: "ghost",
                    onClick: iG,
                    children: [
                      (0, r.jsx)(g.A, { className: "size-4" }),
                      (0, r.jsx)("span", { children: "生成视频" }),
                    ],
                  }),
                ],
              }),
            ed &&
              (0, r.jsxs)("div", {
                className: "absolute z-30 flex gap-2",
                style: { left: ed.x, top: ed.y },
                onPointerDown: (e) => e.stopPropagation(),
                children: [
                  (0, r.jsxs)(x.$, {
                    type: "button",
                    size: "sm",
                    className: "h-8 gap-1.5 rounded-full px-3 text-xs shadow-xl",
                    disabled: !nQ,
                    onClick: (e) => {
                      (e.stopPropagation(), nt());
                    },
                    children: [
                      "editing" === ir
                        ? (0, r.jsx)(m.A, { className: "size-3.5 animate-spin" })
                        : (0, r.jsx)(f.A, { className: "size-3.5" }),
                      "生成",
                    ],
                  }),
                  (0, r.jsxs)(x.$, {
                    type: "button",
                    size: "sm",
                    variant: "secondary",
                    className: "h-8 gap-1.5 rounded-full px-3 text-xs shadow-xl",
                    disabled: !n1,
                    onClick: (e) => {
                      (e.stopPropagation(), na());
                    },
                    children: [
                      "editing" === ir
                        ? (0, r.jsx)(m.A, { className: "size-3.5 animate-spin" })
                        : (0, r.jsx)(y.A, { className: "size-3.5" }),
                      "抠图",
                    ],
                  }),
                ],
              }),
            n3 &&
              !eM &&
              (0, r.jsx)(q.Ql, {
                x: n3.x,
                y: n3.y,
                hasImage: n2,
                cuttingOut: rs,
                mattingModelStatuses: rd,
                mattingModelsLoading: rc,
                mattingModelsError: rh,
                downloadingMattingModel: rg,
                markingModelStatuses: rf,
                markingModelsLoading: rx,
                markingModelsError: rw,
                downloadingMarkingModel: rS,
                onAddToConversation: nL,
                onSliceManual: () => void nx("manual"),
                onPreciseEdit: nU,
                preciseEditActive: an,
                onExitPreciseEdit: aw,
                onCrop: nY,
                onOutpaint: nq,
                onRefreshMattingModels: () => void nr(),
                onCutout: (e) => void no(e),
                onDownloadAndCutout: (e) => void nd(e),
                onRefreshMarkingModels: () => void ni(),
                onMarkModel: (e) => void nn(e),
                onDownloadAndMark: (e) => void ns(e),
                onDuplicate: nX,
                onDownload: () => void nG(),
                onDelete: nZ,
              }),
            eM &&
              eb &&
              (0, r.jsx)(Y.l, {
                bounds: eb,
                sourceWidth: eM.target.sourceWidth,
                sourceHeight: eM.target.sourceHeight,
                insets: eM.insets,
                busy: e$,
                onChange: (e) => ej((t) => (t ? { ...t, insets: e } : null)),
                onCancel: () => ej(null),
                onGenerate: () => void nJ(),
              }),
            Z?.kind === "video" &&
              ep &&
              (0, r.jsx)(
                U,
                {
                  x: ep.x,
                  y: ep.y,
                  size: tP,
                  presetId: ep.presetId,
                  onPresetChange: i4,
                  onSizeChange: (e) => i3(e, "custom"),
                },
                `${Z.kind}-${Z.shapeId}`,
              ),
            ec &&
              (0, r.jsxs)(x.$, {
                type: "button",
                size: "sm",
                variant: "secondary",
                className: "absolute z-30 h-8 gap-1.5 rounded-full px-3 text-xs shadow-xl",
                style: { left: ec.x, top: ec.y },
                disabled: !n0,
                onPointerDown: (e) => e.stopPropagation(),
                onClick: (e) => {
                  (e.stopPropagation(), nl());
                },
                children: [
                  "editing" === ir
                    ? (0, r.jsx)(m.A, { className: "size-3.5 animate-spin" })
                    : (0, r.jsx)(f.A, { className: "size-3.5" }),
                  "全部标注生成",
                ],
              }),
            r$ &&
              (0, r.jsx)(ef, {
                selectedShapeIds: tE,
                annotationIds: tF,
                prompt: rK,
                width: tg.width,
                height: tg.height,
                resolveCanvasContext: nh,
                onInsertResult: nc,
                onTaskQueued: (e, t) => {
                  ((im.current = t), rD(e), rE("generating"));
                },
                onClose: () => rT(!1),
              }),
            (0, r.jsx)(eu, {}),
            an &&
              Z?.kind === "holder" &&
              em &&
              (0, r.jsx)(ey.Lm, {
                selection: Z,
                x: em.x,
                y: em.y,
                prompt: rK,
                status: ir,
                statusDetail: is,
                referenceImages: r1,
                onPromptChange: rL,
                onReferenceImagesChange: r2,
                onFill: i9,
              }),
            Z?.kind === "video" &&
              em &&
              (0, r.jsx)(ey.Lm, {
                mode: "video",
                selection: Z,
                x: em.x,
                y: em.y,
                prompt: rq,
                videoPromptDocument: rU,
                status: ir,
                statusDetail: is,
                referenceImages: r3,
                lockedReferenceImages: n8,
                firstFrame: st.firstFrame,
                lastFrame: st.lastFrame,
                automaticFirstFrame: st.automaticFirstFrame,
                activeFramePick: it?.targetVideoShapeId === n4 ? it.slot : null,
                framePersistencePending: n7,
                framePersistenceError: { first: se },
                videoDurationSeconds: rJ,
                videoResolution: rG,
                videoAspectRatio: rQ,
                onPromptChange: (e) => sa((0, ta.ML)(e)),
                onVideoPromptDocumentChange: sa,
                onReferenceImagesChange: r4,
                onVideoDurationChange: rX,
                onVideoResolutionChange: rZ,
                onVideoAspectRatioChange: sr,
                onFirstFrameChange: (e) => iP(n4, "first", e),
                onLastFrameChange: (e) => iP(n4, "last", e),
                onFramePickChange: (e) => {
                  if (!e) return void iM(null);
                  let t = C.current;
                  t && (0, eN.oR)(a9(t), n4)
                    ? iM({ targetVideoShapeId: n4, slot: e, mutationToken: iN(n4, e) })
                    : iM(null);
                },
                onFill: si,
              }),
          ],
        }),
        tm &&
          (0, r.jsx)(th, {
            open: !ak,
            className: ak ? "is-suppressed-by-slicing" : void 0,
            storyboardRequestKey: rR,
            addSelectionRequestKey: r_,
            selectionKey: t_,
            getCanvasContext: ik,
            onClearCanvasContext: (e) => {
              let t = C.current;
              if (!t) return;
              let a = t.getSelectedShapeIds().filter((t) => t !== e);
              a.length > 0 ? t.select(...a) : t.selectNone();
            },
            onImportImages: async (e) => {
              let t = C.current;
              if (!t) throw Error("画布尚未准备完成");
              t.markHistoryStoppingPoint("agent-import-images");
              let a = await a_(t, e, void 0, S);
              (iu((e) => [...e, ...a.versions]),
                a.holderIds.length > 0 && t.select(...a.holderIds),
                iC(t));
            },
            onBusyChange: rF,
            onForegroundTaskChange: rO,
            onStartSlicing: (e, t) => void nK(e, t),
          }),
      ],
    });
  }
};
export default factory;
