// Webpack 27091
const factory = (e, t, r) => {
  r.d(t, { s: () => c });
  var n = r(12115),
    o = r(6791),
    l = r(23068),
    i = r(66652),
    s = r(40253),
    a = r(70481),
    u = r(44137);
  function c(e = {}) {
    let {
        disabled: t = !1,
        focusableWhenDisabled: r,
        tabIndex: f = 0,
        native: p = !0,
        composite: h,
      } = e,
      g = n.useRef(null),
      v = (0, a.G)(!0),
      b = h ?? void 0 !== v,
      { props: m } = (function (e) {
        let {
            focusableWhenDisabled: t,
            disabled: r,
            composite: o = !1,
            tabIndex: l = 0,
            isNativeButton: i,
          } = e,
          s = o && !1 !== t,
          a = o && !1 === t;
        return {
          props: n.useMemo(() => {
            let e = {
              onKeyDown(e) {
                r && t && "Tab" !== e.key && e.preventDefault();
              },
            };
            return (
              o || ((e.tabIndex = l), !i && r && (e.tabIndex = t ? l : -1)),
              ((i && (t || s)) || (!i && r)) && (e["aria-disabled"] = r),
              i && (!t || a) && (e.disabled = r),
              e
            );
          }, [o, r, t, s, a, i, l]),
        };
      })({ focusableWhenDisabled: r, disabled: t, composite: b, tabIndex: f, isNativeButton: p }),
      w = n.useCallback(() => {
        let e = g.current;
        d(e) && b && t && void 0 === m.disabled && e.disabled && (e.disabled = !1);
      }, [t, m.disabled, b]);
    return (
      (0, i.g)(w, [w]),
      {
        getButtonProps: n.useCallback(
          (e = {}) => {
            let {
              onClick: r,
              onMouseDown: n,
              onKeyUp: l,
              onKeyDown: i,
              onPointerDown: a,
              ...c
            } = e;
            return (0, s.v6)(
              {
                onClick(e) {
                  t ? e.preventDefault() : r?.(e);
                },
                onMouseDown(e) {
                  t || n?.(e);
                },
                onKeyDown(e) {
                  var r;
                  if (t || ((0, s.PT)(e), i?.(e), e.baseUIHandlerPrevented)) return;
                  let n = e.target === e.currentTarget,
                    l = e.currentTarget,
                    a = d(l),
                    c = !p && ((r = l), (0, o.sb)(r) && "A" === r.tagName && !!r.href),
                    f = n && (p ? a : !c),
                    h = "Enter" === e.key,
                    g = " " === e.key,
                    v = l.getAttribute("role"),
                    m = v?.startsWith("menuitem") || "option" === v || "gridcell" === v;
                  if (n && b && g) {
                    if (e.defaultPrevented && m) return;
                    (e.preventDefault(), (!p || a) && (e.preventBaseUIHandler(), (0, u.B)(l, e)));
                    return;
                  }
                  if (!f || p || (!g && !h)) {
                    n && c && g && e.preventDefault();
                    return;
                  }
                  !e.defaultPrevented &&
                    (e.preventDefault(), h && (e.preventBaseUIHandler(), (0, u.B)(l, e)));
                },
                onKeyUp(e) {
                  t ||
                    (((0, s.PT)(e),
                    l?.(e),
                    e.target === e.currentTarget && p && b && d(e.currentTarget) && " " === e.key)
                      ? e.preventDefault()
                      : !e.baseUIHandlerPrevented &&
                        (e.target !== e.currentTarget ||
                          p ||
                          b ||
                          e.defaultPrevented ||
                          " " !== e.key ||
                          (e.preventBaseUIHandler(), (0, u.B)(e.currentTarget, e))));
                },
                onPointerDown(e) {
                  t ? e.preventDefault() : a?.(e);
                },
              },
              p ? { type: "button" } : { role: "button" },
              m,
              c,
            );
          },
          [t, m, b, p],
        ),
        buttonRef: (0, l.K)((e) => {
          ((g.current = e), w());
        }),
      }
    );
  }
  function d(e) {
    return (0, o.sb)(e) && "BUTTON" === e.tagName;
  }
};
export default factory;
