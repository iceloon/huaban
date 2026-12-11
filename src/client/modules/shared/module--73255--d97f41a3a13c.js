// Webpack 73255
const factory = (e, t, r) => {
  r.d(t, { e: () => g });
  var n = r(12115),
    l = r(66652),
    o = r(40716),
    i = r(54068),
    u = r(69938),
    a = r(90366),
    s = r(27091),
    c = r(7049),
    d = r(76175),
    f = r(49131),
    p = r(17947),
    m = r(95155);
  let g = n.memo(
    n.forwardRef(function (e, t) {
      let {
          render: r,
          className: g,
          style: v,
          value: h = null,
          label: x,
          disabled: b = !1,
          nativeButton: y = !1,
          ...S
        } = e,
        R = n.useRef(null),
        w = (0, i.q)({ guess: !0, label: x, textRef: R }),
        A = (0, o.ll)(),
        { itemProps: E, multiple: M, disabled: C, readOnly: I } = (0, o.FC)(),
        T = C || b,
        V = A.useState("isActive", w.index),
        P = A.useState("open"),
        j = A.useState("isSelected", h),
        H = A.useState("isSelectedByFocus", w.index),
        F = A.useState("isItemEqualToValue"),
        O = w.index,
        k = n.useRef(null);
      ((0, l.g)(() => {
        let e = A.context.valuesRef.current;
        return (
          (e[O] = h),
          () => {
            delete e[O];
          }
        );
      }, [O, h, A]),
        (0, l.g)(() => {
          let e,
            t = A.state.value,
            r = A.state.selectedIndex,
            n = r;
          (M && Array.isArray(t)
            ? ((e = (n = (0, f.Q0)(O, h, A.context.valuesRef.current, t, F, r)) === O),
              O !== r || e || (A.context.selectedItemTextRef.current = null))
            : (e = void 0 !== t && (0, f.tl)(h, t, F)) && (n = O),
            A.set("selectedIndex", n),
            e && R.current && (A.context.selectedItemTextRef.current = R.current));
        }, [O, M, F, A, h]));
      let q = n.useRef("mouse"),
        B = n.useRef(!1),
        { getButtonProps: U, buttonRef: $ } = (0, s.s)({
          disabled: T,
          focusableWhenDisabled: !0,
          native: y,
          composite: !0,
        });
      function D() {
        A.context.selectionRef.current.dragY = 0;
      }
      let G = (0, u.o)("div", e, {
          ref: [$, t, w.ref, k],
          state: { disabled: T, selected: j, highlighted: V },
          props: [
            E,
            {
              role: "option",
              "aria-selected": j,
              tabIndex: P && V ? 0 : -1,
              onKeyDown(e) {
                (A.set("activeIndex", O),
                  " " === e.key && A.context.typingRef.current && e.preventDefault());
              },
              onClick(e) {
                let t = "touch" !== q.current,
                  r = e.nativeEvent.pointerType,
                  n = t && (0, p.YF)(e.nativeEvent) && (void 0 !== r || V),
                  l = t && !n && !B.current;
                ((B.current = !1),
                  T ||
                    l ||
                    (function (e) {
                      if (C || I) return;
                      let t = A.state.value;
                      if (M) {
                        let r = Array.isArray(t) ? t : [],
                          n = j ? (0, f.Ai)(r, h, F) : [...r, h];
                        A.context.setValue(n, (0, c.d)(d.Bo, e));
                      } else
                        (A.context.setValue(h, (0, c.d)(d.Bo, e)),
                          A.context.setOpen(!1, (0, c.d)(d.Bo, e)));
                    })(e.nativeEvent));
              },
              onPointerEnter(e) {
                q.current = e.pointerType;
              },
              onPointerMove(e) {
                if ("mouse" === e.pointerType && 1 === e.buttons) {
                  let t = A.context.selectionRef.current;
                  ((t.dragY += e.movementY), t.dragY ** 2 >= 64 && (t.allowUnselectedMouseUp = !0));
                }
              },
              onPointerDown(e) {
                ((q.current = e.pointerType), (B.current = !0), D());
              },
              onMouseUp() {
                if ((D(), T || "touch" === q.current || B.current)) return;
                let e = !A.context.selectionRef.current.allowSelectedMouseUp && j,
                  t = !A.context.selectionRef.current.allowUnselectedMouseUp && !j;
                e || t || ((B.current = !0), k.current?.click(), (B.current = !1));
              },
            },
            S,
            U,
          ],
        }),
        N = n.useMemo(
          () => ({ selected: j, index: O, textRef: R, selectedByFocus: H }),
          [j, O, R, H],
        );
      return (0, m.jsx)(a.z.Provider, { value: N, children: G });
    }),
  );
};
export default factory;
