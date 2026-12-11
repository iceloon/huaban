// Webpack 29991
const factory = (e, t, a) => {
  a.d(t, {
    M: () => S,
    bq: () => w,
    eb: () => C,
    gC: () => I,
    l6: () => j,
    s3: () => N,
    yv: () => k,
  });
  var i = a(95155),
    n = a(12115),
    r = a(31595),
    s = a(94536),
    o = a(11699),
    l = a(70943),
    c = a(29381),
    d = a(34181),
    m = a(18440),
    p = a(58585),
    u = a(59739),
    h = a(76286),
    g = a(73255),
    f = a(43208),
    x = a(19766),
    v = a(12363),
    y = a(64577),
    b = a(40980);
  function j(e) {
    return (0, i.jsx)(r.H, { ...e });
  }
  let w = n.forwardRef(({ className: e, children: t, ...a }, n) =>
    (0, i.jsxs)(s.b, {
      ref: n,
      className: (0, b.cn)(
        "group/select-trigger flex h-9 w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-input bg-transparent px-3 py-1 text-sm text-foreground shadow-xs outline-none transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 data-popup-open:border-ring data-popup-open:bg-muted/35 data-popup-open:ring-[3px] data-popup-open:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 dark:bg-input/30",
        e,
      ),
      ...a,
      children: [
        t,
        (0, i.jsx)(o.w, {
          className:
            "shrink-0 text-muted-foreground transition-transform group-data-[popup-open]/select-trigger:rotate-180",
          children: (0, i.jsx)(v.A, { className: "size-4", "aria-hidden": "true" }),
        }),
      ],
    }),
  );
  w.displayName = "SelectTrigger";
  let k = n.forwardRef(({ className: e, ...t }, a) =>
    (0, i.jsx)(l.y, {
      ref: a,
      className: (0, b.cn)(
        "min-w-0 flex-1 truncate text-left data-placeholder:text-muted-foreground",
        e,
      ),
      ...t,
    }),
  );
  function I({ className: e, children: t, ...a }) {
    return (0, i.jsx)(c.V, {
      children: (0, i.jsx)(d.l, {
        className: "z-[2100] outline-none select-none",
        side: "bottom",
        align: "end",
        sideOffset: 4,
        alignItemWithTrigger: !1,
        collisionAvoidance: { side: "none", align: "none", fallbackAxisSide: "none" },
        onPointerDown: (e) => e.stopPropagation(),
        children: (0, i.jsx)(m.t, {
          className: (0, b.cn)(
            "max-h-[min(360px,calc(100vh-2rem))] min-w-[var(--anchor-width)] origin-[var(--transform-origin)] overflow-hidden rounded-xl border border-border bg-popover bg-clip-padding text-sm text-popover-foreground shadow-xl outline-none transition-[scale,opacity] duration-100 ease-out data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0",
            e,
          ),
          onPointerDown: (e) => e.stopPropagation(),
          ...a,
          children: (0, i.jsx)(p.B, {
            className: "max-h-[inherit] overflow-y-auto p-1.5",
            children: t,
          }),
        }),
      }),
    });
  }
  k.displayName = "SelectValue";
  let N = u.s,
    S = n.forwardRef(({ className: e, ...t }, a) =>
      (0, i.jsx)(h.M, {
        ref: a,
        className: (0, b.cn)("px-2.5 pb-1 pt-2 text-[11px] font-medium text-muted-foreground", e),
        ...t,
      }),
    );
  S.displayName = "SelectGroupLabel";
  let C = n.forwardRef(({ className: e, children: t, ...a }, n) =>
    (0, i.jsxs)(g.e, {
      ref: n,
      className: (0, b.cn)(
        "grid min-h-8 w-full cursor-default grid-cols-[1rem_minmax(0,1fr)] items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm outline-none select-none transition-colors data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 data-selected:bg-primary/10 data-selected:text-primary",
        e,
      ),
      ...a,
      children: [
        (0, i.jsx)(f.h, {
          className: "col-start-1 flex size-4 items-center justify-center",
          children: (0, i.jsx)(y.A, { className: "size-3.5", "aria-hidden": "true" }),
        }),
        (0, i.jsx)(x.h, { className: "col-start-2 min-w-0 truncate", children: t }),
      ],
    }),
  );
  C.displayName = "SelectItem";
};
export default factory;
