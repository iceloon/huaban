// Webpack 27091
const factory = (e, t, r) => {
  r.d(t, { s: () => c });
  var n = r(12115),
    o = r(6791),
    a = r(23068),
    l = r(66652),
    u = r(40253),
    i = r(70481),
    s = r(44137);
  function c(e = {}) {
    let {
        disabled: t = !1,
        focusableWhenDisabled: r,
        tabIndex: f = 0,
        native: b = !0,
        composite: v,
      } = e,
      y = n.useRef(null),
      p = (0, i.G)(!0),
      g = v ?? void 0 !== p,
      { props: m } = (function (e) {
        let {
            focusableWhenDisabled: t,
            disabled: r,
            composite: o = !1,
            tabIndex: a = 0,
            isNativeButton: l,
          } = e,
          u = o && !1 !== t,
          i = o && !1 === t;
        return {
          props: n.useMemo(() => {
            let e = {
              onKeyDown(e) {
                r && t && "Tab" !== e.key && e.preventDefault();
              },
            };
            return (
              o || ((e.tabIndex = a), !l && r && (e.tabIndex = t ? a : -1)),
              ((l && (t || u)) || (!l && r)) && (e["aria-disabled"] = r),
              l && (!t || i) && (e.disabled = r),
              e
            );
          }, [o, r, t, u, i, l, a]),
        };
      })({ focusableWhenDisabled: r, disabled: t, composite: g, tabIndex: f, isNativeButton: b }),
      h = n.useCallback(() => {
        let e = y.current;
        d(e) && g && t && void 0 === m.disabled && e.disabled && (e.disabled = !1);
      }, [t, m.disabled, g]);
    return (
      (0, l.g)(h, [h]),
      {
        getButtonProps: n.useCallback(
          (e = {}) => {
            let {
              onClick: r,
              onMouseDown: n,
              onKeyUp: a,
              onKeyDown: l,
              onPointerDown: i,
              ...c
            } = e;
            return (0, u.v6)(
              {
                onClick(e) {
                  t ? e.preventDefault() : r?.(e);
                },
                onMouseDown(e) {
                  t || n?.(e);
                },
                onKeyDown(e) {
                  var r;
                  if (t || ((0, u.PT)(e), l?.(e), e.baseUIHandlerPrevented)) return;
                  let n = e.target === e.currentTarget,
                    a = e.currentTarget,
                    i = d(a),
                    c = !b && ((r = a), (0, o.sb)(r) && "A" === r.tagName && !!r.href),
                    f = n && (b ? i : !c),
                    v = "Enter" === e.key,
                    y = " " === e.key,
                    p = a.getAttribute("role"),
                    m = p?.startsWith("menuitem") || "option" === p || "gridcell" === p;
                  if (n && g && y) {
                    if (e.defaultPrevented && m) return;
                    (e.preventDefault(), (!b || i) && (e.preventBaseUIHandler(), (0, s.B)(a, e)));
                    return;
                  }
                  if (!f || b || (!y && !v)) {
                    n && c && y && e.preventDefault();
                    return;
                  }
                  !e.defaultPrevented &&
                    (e.preventDefault(), v && (e.preventBaseUIHandler(), (0, s.B)(a, e)));
                },
                onKeyUp(e) {
                  t ||
                    (((0, u.PT)(e),
                    a?.(e),
                    e.target === e.currentTarget && b && g && d(e.currentTarget) && " " === e.key)
                      ? e.preventDefault()
                      : !e.baseUIHandlerPrevented &&
                        (e.target !== e.currentTarget ||
                          b ||
                          g ||
                          e.defaultPrevented ||
                          " " !== e.key ||
                          (e.preventBaseUIHandler(), (0, s.B)(e.currentTarget, e))));
                },
                onPointerDown(e) {
                  t ? e.preventDefault() : i?.(e);
                },
              },
              b ? { type: "button" } : { role: "button" },
              m,
              c,
            );
          },
          [t, m, g, b],
        ),
        buttonRef: (0, a.K)((e) => {
          ((y.current = e), h());
        }),
      }
    );
  }
  function d(e) {
    return (0, o.sb)(e) && "BUTTON" === e.tagName;
  }
};
export default factory;
