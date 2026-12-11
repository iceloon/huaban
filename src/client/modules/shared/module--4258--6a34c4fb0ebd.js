// Webpack 4258
const factory = (e, t, n) => {
  n.d(t, { z: () => d, O: () => f });
  var r = n(12115),
    o = n(55218),
    u = n(27091),
    l = n(40253),
    a = n(97827),
    i = n(76175),
    s = n(98339),
    c = n(44137);
  let d = { type: "regular-item" };
  function f(e) {
    let {
        closeOnClick: t,
        disabled: n,
        highlighted: d,
        id: f,
        store: p,
        typingRef: g = p.context.typingRef,
        nativeButton: v,
        itemMetadata: m,
        nodeId: y,
      } = e,
      h = r.useRef(null),
      { getButtonProps: x, buttonRef: R } = (0, u.s)({
        disabled: n,
        focusableWhenDisabled: !0,
        native: v,
        composite: !0,
      }),
      b = (function (e) {
        let {
            closeOnClick: t,
            highlighted: n,
            id: o,
            nodeId: u,
            store: l,
            typingRef: d,
            itemRef: f,
            itemMetadata: p,
          } = e,
          { events: g } = l.useState("floatingTreeRoot"),
          v = l.useState("open"),
          m = (0, s.v)(!0),
          y = void 0 !== m;
        return r.useMemo(
          () => ({
            id: o,
            role: "menuitem",
            tabIndex: v && n ? 0 : -1,
            onKeyDown(e) {
              " " === e.key && d?.current && e.preventDefault();
            },
            onMouseMove(e) {
              u && g.emit("itemhover", { nodeId: u, target: e.currentTarget });
            },
            onClick(e) {
              t && g.emit("close", { domEvent: e, reason: i.Bo });
            },
            onMouseUp(e) {
              if (m) {
                let t = m.initialCursorPointRef.current;
                if (
                  ((m.initialCursorPointRef.current = null),
                  (y && t && 1 >= Math.abs(e.clientX - t.x) && 1 >= Math.abs(e.clientY - t.y)) ||
                    (y && !a.Md && 2 === e.button))
                )
                  return;
              }
              f.current &&
                l.context.allowMouseUpTriggerRef.current &&
                (!y || 2 === e.button) &&
                "regular-item" === p.type &&
                (0, c.B)(f.current, e, { detail: 1 });
            },
          }),
          [t, n, o, g, u, v, l, d, f, m, y, p],
        );
      })({
        closeOnClick: t,
        highlighted: d,
        id: f,
        nodeId: y,
        store: p,
        typingRef: g,
        itemRef: h,
        itemMetadata: m,
      }),
      E = r.useCallback(
        (e) =>
          (0, l.v6)(
            b,
            {
              onMouseEnter() {
                "submenu-trigger" === m.type && m.setActive();
              },
            },
            e,
            x,
          ),
        [b, x, m],
      ),
      S = (0, o.a)(h, R);
    return r.useMemo(() => ({ getItemProps: E, itemRef: S }), [E, S]);
  }
};
export default factory;
