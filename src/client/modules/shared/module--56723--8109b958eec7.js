// Webpack 56723
const factory = (e, a, t) => {
  t.d(a, {
    AW: () => u,
    ZV: () => x,
    _3: () => y,
    _x: () => p,
    do: () => m,
    kU: () => j,
    vf: () => b,
    xj: () => d,
  });
  var s = t(95155),
    l = t(12115),
    n = t(25919),
    r = t(2460),
    i = t(73756),
    o = t(29634);
  let c = [2, 6, 5, 3, 8, 7, 4, 1].map((e) => ({
    color: `var(--color-chart-${e})`,
    activeColor: `var(--color-chart-${e}-active)`,
  }));
  function d(e, a, t) {
    return a
      ? { color: a, activeColor: t ?? `color-mix(in srgb, ${a} 82%, black)` }
      : c[e % c.length];
  }
  function u(e) {
    let a = Math.round(1e3 * Math.abs(e)) / 10;
    return 0 === a
      ? { label: "0.0%", color: "neutral" }
      : { label: `${e > 0 ? "+" : "-"}${a}%`, color: e > 0 ? "lime" : "rose" };
  }
  let x = (e) => e.toLocaleString("en-US");
  function m({ className: e, children: a }) {
    return (0, s.jsx)("section", {
      className: (0, o.cx)(
        "flex h-[329px] w-full min-w-0 flex-col gap-4 rounded-2xl bg-background-secondary-default px-4 pt-4 pb-3",
        e,
      ),
      children: a,
    });
  }
  function p({
    label: e,
    value: a,
    format: t = x,
    delta: l,
    hovering: n = !1,
    fadeKey: i,
    range: c,
    ranges: d,
    rangeId: u,
    onRangeChange: m,
    trailing: h,
    className: b,
  }) {
    return (0, s.jsxs)("div", {
      className: (0, o.cx)("flex w-full items-start justify-between gap-3", b),
      children: [
        (0, s.jsxs)("div", {
          className: "flex min-w-0 flex-1 flex-col gap-0.5",
          children: [
            (0, s.jsx)("h2", {
              className: "w-full truncate text-body-medium text-text-secondary",
              children: e,
            }),
            void 0 !== a &&
              (0, s.jsxs)("div", {
                className: "flex w-full items-center gap-2",
                children: [
                  (0, s.jsx)(
                    "p",
                    {
                      className:
                        "text-title-1-medium whitespace-nowrap text-text-primary tabular-nums",
                      children: t(a ?? 0),
                    },
                    i,
                  ),
                  l &&
                    (0, s.jsx)(r.v, {
                      variant: "bold",
                      color: l.color,
                      className: n ? "invisible" : void 0,
                      children: l.label,
                    }),
                ],
              }),
          ],
        }),
        h,
        d && d.length > 0
          ? (0, s.jsx)(g, { ranges: d, value: u, onChange: m })
          : c && (0, s.jsx)(f, { label: c }),
      ],
    });
  }
  let h =
    "flex h-10 shrink-0 items-center gap-1.5 rounded-2lg border border-border-button-default bg-background-primary-default pr-2.5 pl-2 shadow-xs";
  function f({ label: e, className: a }) {
    return (0, s.jsxs)("div", {
      className: (0, o.cx)(h, a),
      children: [
        (0, s.jsx)(n.Vv, { className: "size-4 shrink-0 text-text-secondary", "aria-hidden": !0 }),
        (0, s.jsx)("span", {
          className: "text-body-medium whitespace-nowrap text-text-primary",
          children: e,
        }),
      ],
    });
  }
  function b(e, a, t) {
    let [s, n] = (0, l.useState)(a),
      r = e?.find((e) => e.id === s) ?? e?.[0];
    return {
      selected: r,
      selectedId: r?.id,
      select: (e) => {
        (n(e), t?.(e));
      },
    };
  }
  function g({ ranges: e, value: a, onChange: t, className: r }) {
    let [c, d] = (0, l.useState)(!1),
      u = e.find((e) => e.id === a) ?? e[0];
    return (0, s.jsxs)(i.ms, {
      isOpen: c,
      onOpenChange: d,
      children: [
        (0, s.jsxs)(i.uu, {
          "aria-label": "趋势时间范围",
          className: (0, o.cx)(
            h,
            "pr-1.5 transition-colors duration-150 ease-out hover:bg-background-primary-hover",
            r,
          ),
          children: [
            (0, s.jsx)(n.Vv, {
              className: "size-4 shrink-0 text-text-secondary",
              "aria-hidden": !0,
            }),
            (0, s.jsx)("span", {
              className: "text-body-medium whitespace-nowrap text-text-primary",
              children: u?.label,
            }),
            (0, s.jsx)(n.yQ, {
              className: (0, o.cx)(
                "size-4 shrink-0 text-text-secondary transition-transform duration-200 ease-out",
                c && "rotate-180",
              ),
              "aria-hidden": !0,
            }),
          ],
        }),
        (0, s.jsx)(i.dY, {
          "aria-label": "选择趋势时间范围",
          placement: "bottom end",
          className: "w-[188px] p-2",
          dialogClassName: "gap-1",
          children: e.map((e) => {
            let a = e.id === u?.id;
            return (0, s.jsxs)(
              i.tJ,
              {
                selected: a,
                className: "px-2 py-1.5",
                onSelect: () => {
                  (t?.(e.id), d(!1));
                },
                children: [
                  (0, s.jsx)("span", { className: "flex-1 text-body-medium", children: e.label }),
                  a &&
                    (0, s.jsx)(n.Jl, {
                      className: "size-4 shrink-0 text-text-secondary",
                      "aria-hidden": !0,
                    }),
                ],
              },
              e.id,
            );
          }),
        }),
      ],
    });
  }
  let v = { 2: "sm:col-span-2", 3: "sm:col-span-3", 6: "sm:col-span-6" };
  function j({ items: e, activeIndex: a = null, onActiveChange: t, className: l }) {
    let n = null !== a,
      r = e.length % 3,
      i = e.length % 2 == 1;
    return (0, s.jsx)("div", {
      className: (0, o.cx)("-mx-2 -mb-1 grid grid-cols-2 gap-2 sm:grid-cols-6", l),
      children: e.map((l, c) => {
        let d = a === c,
          u = r > 0 && c >= e.length - r;
        return (0, s.jsxs)(
          "div",
          {
            className: (0, o.cx)(
              "flex min-w-0 flex-col items-start gap-px rounded-2lg bg-background-inner-default px-2.5 py-2 transition-opacity duration-200 ease-out",
              i && c === e.length - 1 ? "col-span-2" : "col-span-1",
              v[u ? 6 / r : 2],
            ),
            style: { opacity: n && !d ? 0.4 : 1 },
            onMouseEnter: t ? () => t(c) : void 0,
            onMouseLeave: t ? () => t(null) : void 0,
            children: [
              (0, s.jsxs)("div", {
                className: "flex min-w-0 max-w-full items-center gap-1.5",
                children: [
                  l.color &&
                    (0, s.jsx)("span", {
                      className:
                        "size-3 shrink-0 rounded-[4px] transition-colors duration-150 ease-out",
                      style: { backgroundColor: d && l.activeColor ? l.activeColor : l.color },
                    }),
                  (0, s.jsx)("span", {
                    className: "truncate text-body-regular text-text-secondary",
                    children: l.label,
                  }),
                ],
              }),
              (0, s.jsx)("span", {
                className: "text-body-medium whitespace-nowrap text-text-primary tabular-nums",
                children: l.value,
              }),
            ],
          },
          `${l.label}-${c}`,
        );
      }),
    });
  }
  function y({ items: e, activeIndex: a = null, onActiveChange: t, className: l }) {
    return (0, s.jsx)("div", {
      className: (0, o.cx)("flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-1", l),
      children: e.map((e, l) =>
        (0, s.jsxs)(
          "div",
          {
            className: (0, o.cx)(
              "flex items-center gap-1.5 transition-opacity duration-200 ease-out",
              null !== a && a !== l && "opacity-50",
            ),
            onMouseEnter: t ? () => t(l) : void 0,
            onMouseLeave: t ? () => t(null) : void 0,
            children: [
              (0, s.jsx)("span", {
                className: "size-3 shrink-0 rounded-[4px]",
                style: { backgroundColor: e.color },
              }),
              (0, s.jsx)("span", {
                className: "text-body-regular whitespace-nowrap text-text-secondary",
                children: e.label,
              }),
              void 0 !== e.value &&
                (0, s.jsx)("span", {
                  className: "text-body-medium whitespace-nowrap text-text-primary tabular-nums",
                  children: e.value,
                }),
            ],
          },
          e.label,
        ),
      ),
    });
  }
};
export default factory;
