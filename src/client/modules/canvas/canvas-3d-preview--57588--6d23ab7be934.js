// Webpack 57588 · Canvas3dPreview
const factory = (e, t, n) => {
  (n.r(t), n.d(t, { Canvas3dPreview: () => c }));
  var a = n(95155),
    s = n(12115),
    i = n(54747),
    r = n(90630);
  let l = ["前侧三分之四", "正侧面", "后侧三分之四", "顶部与结构细节"];
  function c({ title: e, sources: t, onActivate: n }) {
    let o = (0, s.useRef)(null),
      [d, h] = (0, s.useState)(0),
      [p, u] = (0, s.useState)(!0),
      [v, g] = (0, s.useState)(() => new Set()),
      x = 0 === t.length ? 0 : d % t.length,
      w = t.filter((e) => v.has(e.shapeId)).length;
    (0, s.useEffect)(() => {
      if (!p || t.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;
      let e = window.setInterval(() => {
        h((e) => (e + 1) % t.length);
      }, 2400);
      return () => window.clearInterval(e);
    }, [p, t.length]);
    let j = () => {
        0 !== t.length && h((e) => (e - 1 + t.length) % t.length);
      },
      b = () => {
        0 !== t.length && h((e) => (e + 1) % t.length);
      },
      _ = l[x] ?? `参考视角 ${x + 1}`,
      m = "3D 多视角代理" === e ? "多视角参考预览" : e;
    return (0, a.jsxs)("div", {
      className: "canvas-3d-preview",
      onPointerDown: n,
      children: [
        (0, a.jsxs)("div", {
          className: "canvas-3d-preview__chrome",
          children: [
            (0, a.jsxs)("div", {
              className: "canvas-3d-preview__title",
              children: [
                (0, a.jsx)(i.n, { icon: r.ExNZ, size: 17, strokeWidth: 1.7 }),
                (0, a.jsx)("span", { children: m }),
              ],
            }),
            (0, a.jsx)("span", {
              className: "canvas-3d-preview__badge",
              children: "多视角参考 \xb7 非 3D 模型",
            }),
          ],
        }),
        (0, a.jsxs)("div", {
          className: "canvas-3d-preview__stage",
          "aria-label": `${m}，可左右拖动切换参考视角`,
          onPointerDown: (e) => {
            ((o.current = e.clientX), e.currentTarget.setPointerCapture(e.pointerId));
          },
          onPointerUp: (e) => {
            let t = o.current;
            if (((o.current = null), null === t)) return;
            let n = e.clientX - t;
            36 > Math.abs(n) || (n > 0 ? j() : b());
          },
          onPointerCancel: () => {
            o.current = null;
          },
          children: [
            t.map((e, t) =>
              (0, a.jsx)(
                "img",
                {
                  className: "canvas-3d-preview__image",
                  src: e.src,
                  alt: l[t] ?? `参考视角 ${t + 1}`,
                  "data-active": t === x,
                  draggable: !1,
                  style: {
                    position: "absolute",
                    zIndex: 1,
                    width: "84%",
                    height: "84%",
                    objectFit: "contain",
                    opacity: +(t === x),
                    pointerEvents: t === x ? "auto" : "none",
                    transform: t === x ? "translateX(0) scale(1)" : "translateX(18px) scale(0.985)",
                  },
                  onLoad: () => {
                    g((t) => {
                      if (t.has(e.shapeId)) return t;
                      let n = new Set(t);
                      return (n.add(e.shapeId), n);
                    });
                  },
                },
                e.shapeId,
              ),
            ),
            t.length < 2 &&
              (0, a.jsx)("div", {
                className: "canvas-3d-preview__empty",
                children: "至少需要 2 张仍在画布中的参考图",
              }),
            t.length > 1 &&
              (0, a.jsx)("div", {
                className: "canvas-3d-preview__pagination",
                "aria-hidden": "true",
                children: t.map((e, t) =>
                  (0, a.jsx)("span", { "data-active": t === x }, e.shapeId),
                ),
              }),
          ],
        }),
        (0, a.jsxs)("div", {
          className: "canvas-3d-preview__footer",
          children: [
            (0, a.jsxs)("span", { children: [_, " \xb7 ", w, "/", t.length, " 张参考已加载"] }),
            (0, a.jsxs)("div", {
              className: "canvas-3d-preview__actions",
              children: [
                (0, a.jsx)("button", {
                  type: "button",
                  title: "上一视角",
                  "aria-label": "上一视角",
                  onClick: (e) => {
                    (e.stopPropagation(), j());
                  },
                  children: (0, a.jsx)(i.n, { icon: r.pQEb, size: 16, strokeWidth: 1.8 }),
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  title: p ? "暂停轮播" : "自动轮播",
                  "aria-label": p ? "暂停轮播" : "自动轮播",
                  "aria-pressed": p,
                  onClick: (e) => {
                    (e.stopPropagation(), u((e) => !e));
                  },
                  children: (0, a.jsx)(i.n, {
                    icon: p ? r.E$nI : r.udU,
                    size: 16,
                    strokeWidth: 1.8,
                  }),
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  title: "下一视角",
                  "aria-label": "下一视角",
                  onClick: (e) => {
                    (e.stopPropagation(), b());
                  },
                  children: (0, a.jsx)(i.n, { icon: r.eXOi, size: 16, strokeWidth: 1.8 }),
                }),
                (0, a.jsx)("button", {
                  type: "button",
                  title: "回到第一视角",
                  "aria-label": "回到第一视角",
                  onClick: (e) => {
                    (e.stopPropagation(), h(0));
                  },
                  children: (0, a.jsx)(i.n, { icon: r.GdFb, size: 16, strokeWidth: 1.8 }),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }
};
export default factory;
