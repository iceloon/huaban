// Webpack 85945
const factory = (e, t, a) => {
  a.d(t, { l: () => c });
  var i = a(95155),
    n = a(12115),
    r = a(62792);
  let s = [
      "top-left",
      "top",
      "top-right",
      "right",
      "bottom-right",
      "bottom",
      "bottom-left",
      "left",
    ],
    o = {
      "top-left": "左上角",
      top: "上边",
      "top-right": "右上角",
      right: "右边",
      "bottom-right": "右下角",
      bottom: "下边",
      "bottom-left": "左下角",
      left: "左边",
    },
    l = [
      ["原始比例", 0],
      ["1:1", 1],
      ["3:4", 0.75],
      ["4:3", 4 / 3],
      ["9:16", 9 / 16],
      ["16:9", 16 / 9],
      ["2:3", 2 / 3],
      ["3:2", 1.5],
    ];
  function c({
    bounds: e,
    sourceWidth: t,
    sourceHeight: a,
    insets: d,
    busy: m,
    onChange: p,
    onCancel: u,
    onGenerate: h,
  }) {
    let g = (0, n.useRef)(null),
      f = (0, n.useRef)(null),
      x = (0, n.useRef)(null),
      [v, y] = (0, n.useState)({
        width: 0,
        height: 0,
        panelWidth: 300,
        panelHeight: 400,
        leftInset: 0,
        rightInset: 0,
      }),
      b = t / Math.max(1, e.w),
      j = a / Math.max(1, e.h),
      w = (0, r.Si)(t, a, d),
      k = w.width > t || w.height > a,
      I = {
        left: e.x - d.left / b,
        top: e.y - d.top / j,
        width: w.width / b,
        height: w.height / j,
      };
    (0, n.useLayoutEffect)(() => {
      let e = g.current,
        t = f.current;
      if (!e || !t) return;
      let a = () => {
        let a = e.getBoundingClientRect(),
          i = t.getBoundingClientRect(),
          n = getComputedStyle(e),
          r = {
            width: a.width,
            height: a.height,
            panelWidth: i.width,
            panelHeight: i.height,
            leftInset: Number.parseFloat(n.getPropertyValue("--asui-layer-panel-width")) || 0,
            rightInset: Number.parseFloat(n.getPropertyValue("--asui-agent-panel-width")) || 0,
          };
        y((e) => (Object.keys(r).every((t) => e[t] === r[t]) ? e : r));
      };
      a();
      let i = new ResizeObserver(a);
      return (
        i.observe(e),
        i.observe(t),
        window.addEventListener("resize", a),
        () => {
          (i.disconnect(), window.removeEventListener("resize", a));
        }
      );
    }, [e.x, e.y, e.w, e.h]);
    let N = v.leftInset + 12,
      S = v.width - v.rightInset - 12,
      C = I.left - v.panelWidth - 18,
      M = I.left + I.width + 18,
      _ = C >= N ? C : M + v.panelWidth <= S ? M : Math.max(N, Math.min(M, S - v.panelWidth)),
      Y = Math.max(12, Math.min(I.top, v.height - v.panelHeight - 12)),
      P = (e) => {
        if (!x.current) return;
        (e.preventDefault(), e.stopPropagation());
        let { handle: i, x: n, y: s, initial: o } = x.current;
        p((0, r.PD)(o, i, e.clientX - n, e.clientY - s, b, j, t, a));
      };
    return (0, i.jsxs)("div", {
      ref: g,
      className: "canvas-outpaint",
      onPointerDown: (e) => e.stopPropagation(),
      children: [
        (0, i.jsxs)("div", {
          className: "canvas-outpaint__frame",
          style: I,
          "aria-label": "扩图目标范围",
          children: [
            (0, i.jsx)("span", {
              className: "canvas-outpaint__source",
              style: { left: d.left / b, top: d.top / j, width: e.w, height: e.h },
            }),
            s.map((e) =>
              (0, i.jsx)(
                "button",
                {
                  type: "button",
                  disabled: m,
                  className: `canvas-outpaint__handle is-${e}`,
                  "aria-label": `拖动${o[e]}扩图边界`,
                  onPointerDown: (t) => {
                    !m &&
                      (t.preventDefault(),
                      t.stopPropagation(),
                      t.currentTarget.setPointerCapture(t.pointerId),
                      (x.current = { handle: e, x: t.clientX, y: t.clientY, initial: d }));
                  },
                  onPointerMove: P,
                  onPointerUp: (e) => {
                    (e.stopPropagation(), (x.current = null));
                  },
                  onPointerCancel: (e) => {
                    (e.stopPropagation(), (x.current = null));
                  },
                },
                e,
              ),
            ),
          ],
        }),
        (0, i.jsxs)("section", {
          ref: f,
          className: "canvas-outpaint__panel",
          style: { left: _, top: Y },
          "aria-label": "扩图设置",
          children: [
            (0, i.jsx)("strong", { children: "扩图" }),
            (0, i.jsx)("p", { children: "拖动蓝色边框，或选择目标比例" }),
            (0, i.jsxs)("div", {
              className: "canvas-outpaint__dimensions",
              children: [w.width, " \xd7 ", w.height],
            }),
            (w.width > 4096 || w.height > 4096 || w.width * w.height > 16e6) &&
              (0, i.jsx)("p", { role: "alert", children: "尺寸超过上限，请缩小扩展范围" }),
            (0, i.jsx)("div", {
              className: "canvas-outpaint__ratios",
              children: l.map(([e, n]) =>
                (0, i.jsx)(
                  "button",
                  {
                    type: "button",
                    disabled: m,
                    onClick: () =>
                      p(n ? (0, r.D5)(t, a, n) : { left: 0, right: 0, top: 0, bottom: 0 }),
                    children: e,
                  },
                  e,
                ),
              ),
            }),
            (0, i.jsx)("div", {
              className: "canvas-outpaint__scales",
              children: [1.5, 2].map((e) =>
                (0, i.jsxs)(
                  "button",
                  {
                    type: "button",
                    disabled: m,
                    onClick: () => p((0, r.U$)(t, a, e)),
                    children: [e, "\xd7"],
                  },
                  e,
                ),
              ),
            }),
            (0, i.jsxs)("div", {
              className: "canvas-outpaint__actions",
              children: [
                (0, i.jsx)("button", { type: "button", onClick: u, disabled: m, children: "取消" }),
                (0, i.jsx)("button", {
                  type: "button",
                  className: "is-primary",
                  disabled:
                    !k || m || w.width > 4096 || w.height > 4096 || w.width * w.height > 16e6,
                  onClick: h,
                  children: m ? "生成中…" : "生成扩图",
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
