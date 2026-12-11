// Webpack 29991
const factory = (e, s, a) => {
  "use strict";
  a.d(s, {
    M: () => C,
    bq: () => k,
    eb: () => S,
    gC: () => _,
    l6: () => w,
    s3: () => N,
    yv: () => f,
  });
  var t = a(95155),
    r = a(12115),
    i = a(31595),
    l = a(94536),
    n = a(11699),
    o = a(70943),
    c = a(29381),
    d = a(34181),
    u = a(18440),
    p = a(58585),
    h = a(59739),
    m = a(76286),
    x = a(73255),
    v = a(43208),
    b = a(19766),
    y = a(12363),
    g = a(64577),
    j = a(40980);
  function w(e) {
    return (0, t.jsx)(i.H, { ...e });
  }
  let k = r.forwardRef(({ className: e, children: s, ...a }, r) =>
    (0, t.jsxs)(l.b, {
      ref: r,
      className: (0, j.cn)(
        "group/select-trigger flex h-9 w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-input bg-transparent px-3 py-1 text-sm text-foreground shadow-xs outline-none transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 data-popup-open:border-ring data-popup-open:bg-muted/35 data-popup-open:ring-[3px] data-popup-open:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 dark:bg-input/30",
        e,
      ),
      ...a,
      children: [
        s,
        (0, t.jsx)(n.w, {
          className:
            "shrink-0 text-muted-foreground transition-transform group-data-[popup-open]/select-trigger:rotate-180",
          children: (0, t.jsx)(y.A, { className: "size-4", "aria-hidden": "true" }),
        }),
      ],
    }),
  );
  k.displayName = "SelectTrigger";
  let f = r.forwardRef(({ className: e, ...s }, a) =>
    (0, t.jsx)(o.y, {
      ref: a,
      className: (0, j.cn)(
        "min-w-0 flex-1 truncate text-left data-placeholder:text-muted-foreground",
        e,
      ),
      ...s,
    }),
  );
  function _({ className: e, children: s, ...a }) {
    return (0, t.jsx)(c.V, {
      children: (0, t.jsx)(d.l, {
        className: "z-[2100] outline-none select-none",
        side: "bottom",
        align: "end",
        sideOffset: 4,
        alignItemWithTrigger: !1,
        collisionAvoidance: { side: "none", align: "none", fallbackAxisSide: "none" },
        onPointerDown: (e) => e.stopPropagation(),
        children: (0, t.jsx)(u.t, {
          className: (0, j.cn)(
            "max-h-[min(360px,calc(100vh-2rem))] min-w-[var(--anchor-width)] origin-[var(--transform-origin)] overflow-hidden rounded-xl border border-border bg-popover bg-clip-padding text-sm text-popover-foreground shadow-xl outline-none transition-[scale,opacity] duration-100 ease-out data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0",
            e,
          ),
          onPointerDown: (e) => e.stopPropagation(),
          ...a,
          children: (0, t.jsx)(p.B, {
            className: "max-h-[inherit] overflow-y-auto p-1.5",
            children: s,
          }),
        }),
      }),
    });
  }
  f.displayName = "SelectValue";
  let N = h.s,
    C = r.forwardRef(({ className: e, ...s }, a) =>
      (0, t.jsx)(m.M, {
        ref: a,
        className: (0, j.cn)("px-2.5 pb-1 pt-2 text-[11px] font-medium text-muted-foreground", e),
        ...s,
      }),
    );
  C.displayName = "SelectGroupLabel";
  let S = r.forwardRef(({ className: e, children: s, ...a }, r) =>
    (0, t.jsxs)(x.e, {
      ref: r,
      className: (0, j.cn)(
        "grid min-h-8 w-full cursor-default grid-cols-[1rem_minmax(0,1fr)] items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm outline-none select-none transition-colors data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 data-selected:bg-primary/10 data-selected:text-primary",
        e,
      ),
      ...a,
      children: [
        (0, t.jsx)(v.h, {
          className: "col-start-1 flex size-4 items-center justify-center",
          children: (0, t.jsx)(g.A, { className: "size-3.5", "aria-hidden": "true" }),
        }),
        (0, t.jsx)(b.h, { className: "col-start-2 min-w-0 truncate", children: s }),
      ],
    }),
  );
  S.displayName = "SelectItem";
};
export default factory;
