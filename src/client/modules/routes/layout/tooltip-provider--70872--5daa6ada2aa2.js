// Webpack 70872 · Exports TooltipProvider
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { TooltipProvider: () => f, ZI: () => v, k$: () => p, m_: () => m });
  var a = n(95155),
    i = n(3683),
    r = n(11412),
    o = n(97113),
    s = n(75314),
    d = n(93295),
    l = n(57991),
    u = n(57353),
    c = n(40980);
  function f({ delay: e = 0, ...t }) {
    return (0, a.jsx)(i.B, { "data-slot": "tooltip-provider", delay: e, ...t });
  }
  function m({ ...e }) {
    return (0, a.jsx)(r.s, { "data-slot": "tooltip", ...e });
  }
  function p({ ...e }) {
    return (0, a.jsx)(o.k, { "data-slot": "tooltip-trigger", ...e });
  }
  function v({
    className: e,
    side: t = "top",
    sideOffset: n = 4,
    align: i = "center",
    alignOffset: r = 0,
    children: o,
    ...f
  }) {
    return (0, a.jsx)(s.K, {
      children: (0, a.jsx)(d.o, {
        align: i,
        alignOffset: r,
        side: t,
        sideOffset: n,
        className: "isolate z-50",
        children: (0, a.jsxs)(l.o, {
          "data-slot": "tooltip-content",
          className: (0, c.cn)(
            "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pr-1.5 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            e,
          ),
          ...f,
          children: [
            o,
            (0, a.jsx)(u.P, {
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
