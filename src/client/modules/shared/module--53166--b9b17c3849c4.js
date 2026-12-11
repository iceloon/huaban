// Webpack 53166
const factory = (e, t, n) => {
  n.d(t, { mk: () => o, ZV: () => r, dc: () => u });
  let r = {
      badInput: !1,
      customError: !1,
      patternMismatch: !1,
      rangeOverflow: !1,
      rangeUnderflow: !1,
      stepMismatch: !1,
      tooLong: !1,
      tooShort: !1,
      typeMismatch: !1,
      valid: null,
      valueMissing: !1,
    },
    o = { disabled: !1, valid: null, touched: !1, dirty: !1, filled: !1, focused: !1 },
    u = { valid: (e) => (null === e ? null : e ? { "data-valid": "" } : { "data-invalid": "" }) };
};
export default factory;
