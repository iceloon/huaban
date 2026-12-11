// Webpack 79165 · Exports OrdersChartCard
const factory = (e, l, t) => {
  (t.r(l), t.d(l, { OrdersChartCard: () => k }));
  var a = t(95155),
    s = t(12115),
    i = t(21742),
    n = t(95295),
    r = t(17218),
    o = ["axis", "item"],
    c = (0, s.forwardRef)((e, l) =>
      s.createElement(r.P, {
        chartName: "BarChart",
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: o,
        tooltipPayloadSearcher: n.uN,
        categoricalChartProps: e,
        ref: l,
      }),
    ),
    d = t(59656),
    h = t(32539),
    m = t(97944),
    x = t(67869),
    u = t(2460),
    j = t(20376),
    p = t(57658),
    v = t.n(p);
  function k({ data: e }) {
    let [l, t] = (0, s.useState)("count"),
      n = "totalTokens" === l,
      [r, o] = (0, s.useState)(null),
      p = e.filter((e) => !n || null !== e.totalTokens),
      g = p.reduce((e, l) => e + (n ? (l.totalTokens ?? 0) : l.count), 0),
      b = null !== r ? e[r] : null,
      f = b ? (n ? b.totalTokens : b.count) : p.length ? g : null,
      y = (e) => (null === e ? "未提供" : e.toLocaleString("zh-CN"));
    return (0, a.jsxs)("section", {
      className: v().card,
      "aria-label": "模型使用情况",
      children: [
        (0, a.jsxs)("div", {
          className: v().header,
          children: [
            (0, a.jsxs)("div", {
              children: [
                (0, a.jsx)("h2", { children: "模型使用情况" }),
                (0, a.jsxs)("div", {
                  className: v().headline,
                  children: [
                    (0, a.jsx)("strong", { children: y(f) }),
                    (0, a.jsxs)(u.v, {
                      variant: "bold",
                      color: "lime",
                      children: [e.length, " 个模型"],
                    }),
                  ],
                }),
                (0, a.jsxs)("p", {
                  className: v().caption,
                  children: [
                    b?.model ?? "自开始统计以来",
                    " \xb7 ",
                    n ? "已报告 Token" : "累计调用次数",
                  ],
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: v().modelControls,
              children: [
                (0, a.jsxs)("span", {
                  className: v().legendDot,
                  children: [(0, a.jsx)("i", {}), n ? "已报告 Token" : "调用次数"],
                }),
                (0, a.jsxs)(j.I, {
                  selectedKeys: [l],
                  onSelectionChange: (e) => {
                    let l = [...e][0];
                    void 0 !== l && (t(String(l)), o(null));
                  },
                  "aria-label": "模型统计指标",
                  children: [
                    (0, a.jsx)(j.t, { id: "count", children: "调用次数" }),
                    (0, a.jsx)(j.t, { id: "totalTokens", children: "Token 用量" }),
                  ],
                }),
              ],
            }),
          ],
        }),
        e.length
          ? (0, a.jsxs)(a.Fragment, {
              children: [
                (0, a.jsx)("div", {
                  className: v().barScroll,
                  children: (0, a.jsx)("div", {
                    style: { height: 230, minWidth: Math.max(600, 180 * e.length) },
                    children: (0, a.jsx)(i.u, {
                      width: "100%",
                      height: "100%",
                      minWidth: 0,
                      children: (0, a.jsxs)(c, {
                        data: e,
                        margin: { top: 8, right: 24, bottom: 8, left: 8 },
                        barCategoryGap: "28%",
                        accessibilityLayer: !0,
                        onMouseMove: (e) => {
                          let l = Number(e?.activeTooltipIndex);
                          o(e?.isTooltipActive && Number.isInteger(l) ? l : null);
                        },
                        onMouseLeave: () => o(null),
                        children: [
                          (0, a.jsx)(d.h, {
                            width: 60,
                            tickCount: 4,
                            tickFormatter: (e) =>
                              Intl.NumberFormat("en", {
                                notation: "compact",
                                maximumFractionDigits: 1,
                              }).format(e),
                            tickLine: !1,
                            axisLine: !1,
                            tick: { fontSize: 13, fill: "var(--text-secondary)" },
                            domain: [0, "auto"],
                          }),
                          (0, a.jsx)(h.W, {
                            dataKey: "model",
                            interval: 0,
                            tickLine: !1,
                            axisLine: !1,
                            tickMargin: 12,
                            tick: { fontSize: 13, fill: "var(--text-secondary)" },
                          }),
                          (0, a.jsx)(m.m, {
                            contentStyle: {
                              background: "var(--surface)",
                              border: "1px solid var(--border)",
                              borderRadius: 10,
                              color: "var(--foreground)",
                            },
                            itemStyle: { color: "var(--foreground)" },
                            cursor: { fill: "var(--color-chart-track)", opacity: 0.5 },
                          }),
                          (0, a.jsx)(x.yP, {
                            dataKey: l,
                            name: n ? "已报告 Token" : "调用次数",
                            fill: "var(--color-chart-9-active)",
                            radius: [4, 4, 0, 0],
                            maxBarSize: 32,
                            isAnimationActive: !1,
                          }),
                        ],
                      }),
                    }),
                  }),
                }),
                n &&
                  e.some((e) => null === e.totalTokens) &&
                  (0, a.jsxs)("p", {
                    className: v().caption,
                    children: [
                      "未报告 Token：",
                      e
                        .filter((e) => null === e.totalTokens)
                        .map((e) => e.model)
                        .join("、"),
                      "。不绘制为零用量。",
                    ],
                  }),
                (0, a.jsxs)("details", {
                  className: v().details,
                  children: [
                    (0, a.jsx)("summary", { children: "查看模型用量明细" }),
                    (0, a.jsxs)("table", {
                      className: "bui-table",
                      children: [
                        (0, a.jsx)("caption", { className: "sr-only", children: "模型使用汇总" }),
                        (0, a.jsx)("thead", {
                          children: (0, a.jsxs)("tr", {
                            children: [
                              (0, a.jsx)("th", { scope: "col", children: "模型" }),
                              (0, a.jsx)("th", { scope: "col", children: "调用次数" }),
                              (0, a.jsx)("th", { scope: "col", children: "已报告 Token" }),
                            ],
                          }),
                        }),
                        (0, a.jsx)("tbody", {
                          children: e.map((e) =>
                            (0, a.jsxs)(
                              "tr",
                              {
                                children: [
                                  (0, a.jsx)("th", { scope: "row", children: e.model }),
                                  (0, a.jsx)("td", { children: y(e.count) }),
                                  (0, a.jsx)("td", { children: y(e.totalTokens) }),
                                ],
                              },
                              e.model,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })
          : (0, a.jsx)("p", {
              className: v().empty,
              children: "还没有模型调用，完成一次生成后会显示在这里。",
            }),
      ],
    });
  }
};
export default factory;
