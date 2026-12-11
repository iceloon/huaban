// Webpack 2847 · Exports AreaChartCard
const factory = (e, r, a) => {
  (a.r(r), a.d(r, { AreaChartCard: () => p }));
  var t = a(95155),
    o = a(12115),
    l = a(21742),
    s = a(90639),
    i = a(77496),
    c = a(59656),
    n = a(32539),
    d = a(97944),
    h = a(19538),
    u = a(56723),
    x = a(29634);
  let k = (e) =>
    e >= 1e3 ? `${Math.round(e / 100) / 10}K`.replace(".0K", "K") : String(Math.round(e));
  function p({
    variant: e = "stacked",
    shape: r = "curved",
    title: a = "Visitors",
    data: v,
    series: y,
    headline: m,
    delta: b,
    range: j,
    ranges: f,
    defaultRange: g,
    onRangeChange: N,
    format: C = u.ZV,
    tiles: $ = !1,
    className: M,
  }) {
    let [S, w] = (0, o.useState)(null),
      K = (0, o.useId)(),
      { selected: L, selectedId: _, select: A } = (0, u.vf)(f, g, N),
      I = L?.data ?? v,
      W = L?.series ?? y,
      D = L?.headline ?? m,
      E = L?.delta ?? b,
      O = W.map((e, r) => (0, u.xj)(r, e.color, e.activeColor)),
      z = (e, r) => Number(I[r]?.[e] ?? 0),
      G = (e) => I.reduce((r, a) => r + Number(a[e] ?? 0), 0),
      R = null !== S && S < I.length,
      T = W.reduce((e, r) => e + G(r.key), 0),
      V = D ?? ("overlap" === e ? G(W[0].key) : T),
      F = R ? ("overlap" === e ? z(W[0].key, S) : W.reduce((e, r) => e + z(r.key, S), 0)) : 0,
      Q = "percent" === e,
      U = "sharp" === r ? "linear" : "monotone",
      Z = "overlap" === e ? void 0 : "total",
      q = W.map((e, r) => ({
        label: e.label,
        color: O[r].color,
        value: C(R ? z(e.key, S) : G(e.key)),
      }));
    return (0, t.jsxs)(u.do, {
      className: (0, x.cx)($ && "h-auto", M),
      children: [
        (0, t.jsx)(u._x, {
          label: a,
          value: R ? F : V,
          format: C,
          delta: void 0 !== E ? (0, u.AW)(E) : void 0,
          hovering: R,
          fadeKey: `${_ ?? ""}:${S}`,
          range: j,
          ranges: f,
          rangeId: _,
          onRangeChange: (e) => {
            (w(null), A(e));
          },
        }),
        (0, t.jsx)("div", {
          style: { height: 240, flex: "none" },
          className: "min-h-0 w-full",
          children: (0, t.jsx)(l.u, {
            width: "100%",
            height: "100%",
            children: (0, t.jsxs)(s.Q, {
              data: I,
              accessibilityLayer: !0,
              stackOffset: Q ? "expand" : "none",
              margin: { top: 4, right: 6, bottom: 0, left: 0 },
              onMouseMove: (e) => {
                let r = Number(e?.activeTooltipIndex);
                e?.isTooltipActive && Number.isInteger(r) ? w(r) : w(null);
              },
              onMouseLeave: () => w(null),
              children: [
                (0, t.jsx)("defs", {
                  children: W.map((r, a) =>
                    (0, t.jsxs)(
                      "linearGradient",
                      {
                        id: `${K}-${a}`,
                        x1: "0",
                        y1: "0",
                        x2: "0",
                        y2: "1",
                        children: [
                          (0, t.jsx)("stop", {
                            offset: "0%",
                            stopColor: O[a].color,
                            stopOpacity: "overlap" === e ? 0.4 : 0.55,
                          }),
                          (0, t.jsx)("stop", {
                            offset: "100%",
                            stopColor: O[a].color,
                            stopOpacity: 0.04,
                          }),
                        ],
                      },
                      r.key,
                    ),
                  ),
                }),
                (0, t.jsx)(i.d, {
                  vertical: !1,
                  stroke: "var(--color-chart-track)",
                  strokeDasharray: "4 4",
                }),
                (0, t.jsx)(c.h, {
                  width: 44,
                  domain: Q ? [0, 1] : void 0,
                  ticks: Q ? [0, 0.25, 0.5, 0.75, 1] : void 0,
                  tickCount: 4,
                  tickFormatter: Q ? (e) => `${Math.round(100 * e)}%` : k,
                  tickLine: !1,
                  axisLine: !1,
                  tick: { fontSize: 12, fill: "var(--color-text-secondary)" },
                }),
                (0, t.jsx)(n.W, {
                  dataKey: "label",
                  tickLine: !1,
                  axisLine: !1,
                  tickMargin: 12,
                  interval: "preserveStartEnd",
                  tick: { fontSize: 13, fill: "var(--color-text-secondary)" },
                }),
                (0, t.jsx)(d.m, {
                  contentStyle: {
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 10,
                    color: "var(--foreground)",
                  },
                  itemStyle: { color: "var(--foreground)" },
                  cursor: {
                    stroke: "var(--color-chart-cursor)",
                    strokeWidth: 1,
                    strokeDasharray: "4 4",
                  },
                }),
                W.map((e, r) =>
                  (0, t.jsx)(
                    h.Gk,
                    {
                      type: U,
                      dataKey: e.key,
                      name: e.label,
                      stackId: Z,
                      stroke: O[r].activeColor,
                      strokeWidth: 2,
                      fill: `url(#${K}-${r})`,
                      isAnimationActive: !1,
                      activeDot: {
                        r: 4,
                        fill: O[r].activeColor,
                        stroke: "var(--color-background-secondary-default)",
                        strokeWidth: 2,
                      },
                    },
                    e.key,
                  ),
                ),
              ],
            }),
          }),
        }),
        !$ && (0, t.jsx)(u._3, { items: q, className: "pb-1" }),
        (0, t.jsxs)("details", {
          className: "text-body-2-regular text-text-secondary",
          children: [
            (0, t.jsx)("summary", { className: "cursor-pointer py-2", children: "查看趋势数据" }),
            (0, t.jsxs)("table", {
              className: "bui-table",
              children: [
                (0, t.jsx)("caption", { className: "sr-only", children: "访问与创作趋势明细" }),
                (0, t.jsx)("thead", {
                  children: (0, t.jsxs)("tr", {
                    children: [
                      (0, t.jsx)("th", { scope: "col", children: "日期" }),
                      W.map((e) => (0, t.jsx)("th", { scope: "col", children: e.label }, e.key)),
                    ],
                  }),
                }),
                (0, t.jsx)("tbody", {
                  children: I.map((e) =>
                    (0, t.jsxs)(
                      "tr",
                      {
                        children: [
                          (0, t.jsx)("th", { scope: "row", children: e.label }),
                          W.map((r) => (0, t.jsx)("td", { children: C(Number(e[r.key])) }, r.key)),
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
        $ &&
          (0, t.jsx)(u.kU, {
            items: W.map((e, r) => ({
              label: e.label,
              value: C(R ? z(e.key, S) : G(e.key)),
              color: O[r].color,
              activeColor: O[r].activeColor,
            })),
          }),
      ],
    });
  }
};
export default factory;
