// Webpack 73756
const factory = (e, a, t) => {
  t.d(a, { dY: () => p, ms: () => x, rx: () => f, tJ: () => h, uu: () => m });
  var s = t(95155),
    l = t(12115),
    n = t(86795),
    r = t(90318),
    i = t(25298),
    o = t(25145),
    c = t(29634),
    d = t(47497);
  let u = (0, l.createContext)(null);
  function x({ isOpen: e, onOpenChange: a, children: t }) {
    let r = (0, l.useRef)(null),
      i = (0, l.useRef)(null),
      [o, c] = (0, l.useState)(!1),
      m = e ?? o,
      p = (e) => {
        (c(e), a?.(e));
      };
    (0, d.h)(m, () => p(!1), [r, i]);
    let h = (0, d.W)(m, r);
    return (0, s.jsx)(u.Provider, {
      value: { triggerRef: r, popoverRef: i },
      children: (0, s.jsx)(n.zM, { isOpen: m, onOpenChange: (e) => h(e) && p(e), children: t }),
    });
  }
  function m({ className: e, ...a }) {
    let t = (0, l.useContext)(u);
    return (0, s.jsx)(r.$, {
      ref: t?.triggerRef,
      ...a,
      className: (0, c.cx)(
        "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
        e,
      ),
    });
  }
  function p({
    "aria-label": e,
    placement: a = "bottom start",
    offset: t = 4,
    crossOffset: r,
    className: d,
    dialogClassName: x,
    children: m,
  }) {
    let h = (0, l.useContext)(u);
    return (0, s.jsx)(i.A, {
      ref: h?.popoverRef,
      isNonModal: !0,
      placement: a,
      offset: t,
      crossOffset: r,
      className: (0, c.cx)(o.Hg, o.Mz, "z-[var(--z-dropdown)]", d),
      children: (0, s.jsx)(n.lG, {
        "aria-label": e,
        className: (0, c.cx)("flex flex-col gap-1 outline-none", x),
        children: m,
      }),
    });
  }
  function h({ disabled: e, selected: a, onSelect: t, className: l, children: n }) {
    return (0, s.jsx)("button", {
      type: "button",
      disabled: e,
      "aria-pressed": a,
      onClick: t,
      className: (0, c.cx)(o.y, a ? o.X6 : o.Pe, l),
      children: n,
    });
  }
  function f({ className: e }) {
    return (0, s.jsx)("div", {
      className: (0, c.cx)("-mx-2.5 my-1.5 h-px shrink-0 bg-border-button-default", e),
    });
  }
};
export default factory;
