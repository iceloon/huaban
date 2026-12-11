// Webpack 64878
const factory = (e, s, a) => {
  "use strict";
  a.d(s, { p: () => k });
  var t = a(12115),
    r = a(50602),
    i = a(66652),
    l = a(81456),
    n = a(23068),
    o = a(64951),
    c = a(12991),
    d = a(1272),
    u = a(10232),
    p = a(57960),
    h = a(3017),
    m = a(53166),
    x = a(69938),
    v = a(42240),
    b = a(7049),
    y = a(76175),
    g = a(93093);
  let j = t.forwardRef(function (e, s) {
    let {
        render: a,
        className: j,
        id: w,
        name: k,
        value: f,
        disabled: _ = !1,
        onValueChange: N,
        defaultValue: C,
        autoFocus: S = !1,
        style: W,
        ...$
      } = e,
      {
        state: z,
        name: R,
        disabled: I,
        setTouched: P,
        setDirty: E,
        validityData: O,
        setFocused: D,
        setFilled: L,
        validationMode: T,
        validation: U,
      } = (0, c.V$)(),
      { clearErrors: M, elementRef: A, submitCountRef: V } = (0, u.x)(),
      Z = I || _,
      B = R ?? k,
      H = { ...z, disabled: Z },
      { labelId: J } = (0, p.H)(),
      X = (0, h.l)({ id: w }),
      [q] = (0, r.q)({ controlled: f, default: C, name: "FieldControl", state: "value" }),
      G = void 0 !== f,
      F = G ? q : void 0,
      K = null == F ? void 0 : String(F),
      Y = (0, n.K)(() => U.inputRef.current?.value);
    ((0, d.I)(U.inputRef, X, K, Y, !Z, k),
      (0, i.g)(() => {
        let e = K ?? U.inputRef.current?.value;
        void 0 !== e && L("" !== e);
      }, [K, U.inputRef, L]),
      (0, v.x)(K, () => {
        void 0 !== K && (M(B), E(K !== (O.initialValue ?? "")), U.change(K));
      }));
    let Q = t.useRef(null),
      ee = (0, o.Z)();
    return (
      (0, i.g)(() => {
        S && Q.current === (0, g.RS)((0, l.R)(Q.current)) && D(!0);
      }, [S, D]),
      (0, x.o)("input", e, {
        ref: [s, Q],
        state: H,
        props: [
          {
            id: X,
            disabled: Z,
            name: B,
            ref: U.inputRef,
            "aria-labelledby": J,
            autoFocus: S,
            ...(G ? { value: F } : { defaultValue: C }),
            onChange(e) {
              let s = e.currentTarget.value,
                a = (0, b.d)(y.dv, e.nativeEvent);
              (N?.(s, a),
                !G &&
                  (E(s !== (O.initialValue ?? "")),
                  L("" !== s),
                  e.nativeEvent.defaultPrevented || a.isCanceled || (M(B), U.change(s))));
            },
            onFocus() {
              D(!0);
            },
            onBlur(e) {
              if ((P(!0), D(!1), "onBlur" === T)) {
                let s = e.currentTarget.value;
                (U.commit(s),
                  G &&
                    queueMicrotask(() => {
                      let e = U.inputRef.current?.value;
                      void 0 !== e && e !== s && e !== (O.initialValue ?? "") && U.commit(e);
                    }));
              }
            },
            onKeyDown(e) {
              if ("INPUT" === e.currentTarget.tagName && "Enter" === e.key) {
                P(!0);
                let s = e.currentTarget.value,
                  a = e.currentTarget.form;
                if (a && a === A.current && !e.defaultPrevented) {
                  let s = e.currentTarget,
                    a = V.current;
                  ee.start(0, () => {
                    V.current === a && U.commit(s.value);
                  });
                } else U.commit(s);
              }
            },
          },
          $,
          (e) => U.getValidationProps(Z, e),
        ],
        stateAttributesMapping: m.dc,
      })
    );
  });
  var w = a(95155);
  let k = t.forwardRef(function (e, s) {
    return (0, w.jsx)(j, { ref: s, ...e });
  });
};
export default factory;
