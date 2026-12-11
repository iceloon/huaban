// Webpack 64878
const factory = (e, t, n) => {
  n.d(t, { p: () => w });
  var r = n(12115),
    a = n(50602),
    i = n(66652),
    o = n(81456),
    s = n(23068),
    l = n(64951),
    h = n(12991),
    u = n(1272),
    c = n(10232),
    d = n(57960),
    f = n(3017),
    p = n(53166),
    M = n(69938),
    m = n(42240),
    g = n(7049),
    v = n(76175),
    y = n(93093);
  let x = r.forwardRef(function (e, t) {
    let {
        render: n,
        className: x,
        id: b,
        name: w,
        value: k,
        disabled: P = !1,
        onValueChange: R,
        defaultValue: z,
        autoFocus: D = !1,
        style: E,
        ...I
      } = e,
      {
        state: A,
        name: S,
        disabled: C,
        setTouched: $,
        setDirty: B,
        validityData: L,
        setFocused: F,
        setFilled: N,
        validationMode: q,
        validation: V,
      } = (0, h.V$)(),
      { clearErrors: j, elementRef: T, submitCountRef: O } = (0, c.x)(),
      U = C || P,
      _ = S ?? w,
      H = { ...A, disabled: U },
      { labelId: K } = (0, d.H)(),
      Q = (0, f.l)({ id: b }),
      [W] = (0, a.q)({ controlled: k, default: z, name: "FieldControl", state: "value" }),
      X = void 0 !== k,
      Y = X ? W : void 0,
      Z = null == Y ? void 0 : String(Y),
      G = (0, s.K)(() => V.inputRef.current?.value);
    ((0, u.I)(V.inputRef, Q, Z, G, !U, w),
      (0, i.g)(() => {
        let e = Z ?? V.inputRef.current?.value;
        void 0 !== e && N("" !== e);
      }, [Z, V.inputRef, N]),
      (0, m.x)(Z, () => {
        void 0 !== Z && (j(_), B(Z !== (L.initialValue ?? "")), V.change(Z));
      }));
    let J = r.useRef(null),
      ee = (0, l.Z)();
    return (
      (0, i.g)(() => {
        D && J.current === (0, y.RS)((0, o.R)(J.current)) && F(!0);
      }, [D, F]),
      (0, M.o)("input", e, {
        ref: [t, J],
        state: H,
        props: [
          {
            id: Q,
            disabled: U,
            name: _,
            ref: V.inputRef,
            "aria-labelledby": K,
            autoFocus: D,
            ...(X ? { value: Y } : { defaultValue: z }),
            onChange(e) {
              let t = e.currentTarget.value,
                n = (0, g.d)(v.dv, e.nativeEvent);
              (R?.(t, n),
                !X &&
                  (B(t !== (L.initialValue ?? "")),
                  N("" !== t),
                  e.nativeEvent.defaultPrevented || n.isCanceled || (j(_), V.change(t))));
            },
            onFocus() {
              F(!0);
            },
            onBlur(e) {
              if (($(!0), F(!1), "onBlur" === q)) {
                let t = e.currentTarget.value;
                (V.commit(t),
                  X &&
                    queueMicrotask(() => {
                      let e = V.inputRef.current?.value;
                      void 0 !== e && e !== t && e !== (L.initialValue ?? "") && V.commit(e);
                    }));
              }
            },
            onKeyDown(e) {
              if ("INPUT" === e.currentTarget.tagName && "Enter" === e.key) {
                $(!0);
                let t = e.currentTarget.value,
                  n = e.currentTarget.form;
                if (n && n === T.current && !e.defaultPrevented) {
                  let t = e.currentTarget,
                    n = O.current;
                  ee.start(0, () => {
                    O.current === n && V.commit(t.value);
                  });
                } else V.commit(t);
              }
            },
          },
          I,
          (e) => V.getValidationProps(U, e),
        ],
        stateAttributesMapping: p.dc,
      })
    );
  });
  var b = n(95155);
  let w = r.forwardRef(function (e, t) {
    return (0, b.jsx)(x, { ref: t, ...e });
  });
};
export default factory;
