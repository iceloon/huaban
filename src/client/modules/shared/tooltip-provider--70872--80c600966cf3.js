// Webpack 70872 · Exports TooltipProvider
const factory = (e, a, s) => {
  s.d(a, { TooltipProvider: () => p, ZI: () => j, k$: () => m, m_: () => x });
  var t = s(95155),
    n = s(3683),
    l = s(11412),
    r = s(97113),
    i = s(75314),
    d = s(93295),
    o = s(57991),
    c = s(57353),
    h = s(40980);
  function p({ delay: e = 0, ...a }) {
    return (0, t.jsx)(n.B, { "data-slot": "tooltip-provider", delay: e, ...a });
  }
  function x({ ...e }) {
    return (0, t.jsx)(l.s, { "data-slot": "tooltip", ...e });
  }
  function m({ ...e }) {
    return (0, t.jsx)(r.k, { "data-slot": "tooltip-trigger", ...e });
  }
  function j({
    className: e,
    side: a = "top",
    sideOffset: s = 4,
    align: n = "center",
    alignOffset: l = 0,
    children: r,
    ...p
  }) {
    return (0, t.jsx)(i.K, {
      children: (0, t.jsx)(d.o, {
        align: n,
        alignOffset: l,
        side: a,
        sideOffset: s,
        className: "isolate z-50",
        children: (0, t.jsxs)(o.o, {
          "data-slot": "tooltip-content",
          className: (0, h.cn)(
            "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            e,
          ),
          ...p,
          children: [
            r,
            (0, t.jsx)(c.P, {
              className:
                "z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground data-[side=bottom]:top-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-left-1 data-[side=inline-end]:-translate-y-1/2 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-right-1 data-[side=inline-start]:-translate-y-1/2 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5",
            }),
          ],
        }),
      }),
    });
  }
};
export default factory;
