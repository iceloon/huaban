// Webpack 64878
const factory = (l, e, t) => {
  t.d(e, { p: () => M });
  var r = t(12115),
    o = t(50602),
    c = t(66652),
    i = t(81456),
    a = t(23068),
    s = t(64951),
    h = t(12991),
    n = t(1272),
    v = t(10232),
    f = t(57960),
    x = t(3017),
    d = t(53166),
    m = t(69938),
    p = t(42240),
    g = t(7049),
    u = t(76175),
    j = t(93093);
  let z = r.forwardRef(function (l, e) {
    let {
        render: t,
        className: z,
        id: w,
        name: M,
        value: C,
        disabled: y = !1,
        onValueChange: V,
        defaultValue: H,
        autoFocus: A = !1,
        style: F,
        ...b
      } = l,
      {
        state: L,
        name: B,
        disabled: R,
        setTouched: E,
        setDirty: T,
        validityData: G,
        setFocused: k,
        setFilled: I,
        validationMode: S,
        validation: D,
      } = (0, h.V$)(),
      { clearErrors: O, elementRef: P, submitCountRef: U } = (0, v.x)(),
      $ = R || y,
      N = B ?? M,
      _ = { ...L, disabled: $ },
      { labelId: W } = (0, f.H)(),
      q = (0, x.l)({ id: w }),
      [K] = (0, o.q)({ controlled: C, default: H, name: "FieldControl", state: "value" }),
      Z = void 0 !== C,
      Q = Z ? K : void 0,
      Y = null == Q ? void 0 : String(Q),
      J = (0, a.K)(() => D.inputRef.current?.value);
    ((0, n.I)(D.inputRef, q, Y, J, !$, M),
      (0, c.g)(() => {
        let l = Y ?? D.inputRef.current?.value;
        void 0 !== l && I("" !== l);
      }, [Y, D.inputRef, I]),
      (0, p.x)(Y, () => {
        void 0 !== Y && (O(N), T(Y !== (G.initialValue ?? "")), D.change(Y));
      }));
    let X = r.useRef(null),
      ll = (0, s.Z)();
    return (
      (0, c.g)(() => {
        A && X.current === (0, j.RS)((0, i.R)(X.current)) && k(!0);
      }, [A, k]),
      (0, m.o)("input", l, {
        ref: [e, X],
        state: _,
        props: [
          {
            id: q,
            disabled: $,
            name: N,
            ref: D.inputRef,
            "aria-labelledby": W,
            autoFocus: A,
            ...(Z ? { value: Q } : { defaultValue: H }),
            onChange(l) {
              let e = l.currentTarget.value,
                t = (0, g.d)(u.dv, l.nativeEvent);
              (V?.(e, t),
                !Z &&
                  (T(e !== (G.initialValue ?? "")),
                  I("" !== e),
                  l.nativeEvent.defaultPrevented || t.isCanceled || (O(N), D.change(e))));
            },
            onFocus() {
              k(!0);
            },
            onBlur(l) {
              if ((E(!0), k(!1), "onBlur" === S)) {
                let e = l.currentTarget.value;
                (D.commit(e),
                  Z &&
                    queueMicrotask(() => {
                      let l = D.inputRef.current?.value;
                      void 0 !== l && l !== e && l !== (G.initialValue ?? "") && D.commit(l);
                    }));
              }
            },
            onKeyDown(l) {
              if ("INPUT" === l.currentTarget.tagName && "Enter" === l.key) {
                E(!0);
                let e = l.currentTarget.value,
                  t = l.currentTarget.form;
                if (t && t === P.current && !l.defaultPrevented) {
                  let e = l.currentTarget,
                    t = U.current;
                  ll.start(0, () => {
                    U.current === t && D.commit(e.value);
                  });
                } else D.commit(e);
              }
            },
          },
          b,
          (l) => D.getValidationProps($, l),
        ],
        stateAttributesMapping: d.dc,
      })
    );
  });
  var w = t(95155);
  let M = r.forwardRef(function (l, e) {
    return (0, w.jsx)(z, { ref: e, ...l });
  });
};
export default factory;
