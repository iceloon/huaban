// Webpack 12991
const factory = (e, t, n) => {
  n.d(t, { V$: () => s });
  var r = n(25803),
    o = n(12115),
    u = n(8994),
    l = n(53166);
  let a = {
      invalid: void 0,
      name: void 0,
      validityData: { state: l.ZV, errors: [], error: "", value: "", initialValue: null },
      setValidityData: u.tE,
      disabled: void 0,
      setTouched: u.tE,
      setDirty: u.tE,
      setFilled: u.tE,
      setFocused: u.tE,
      validationMode: "onSubmit",
      shouldValidateOnChange: () => !1,
      state: l.mk,
      registerFieldControl: u.tE,
      validation: {
        getValidationProps: (e, t = u.t0) => t,
        inputRef: { current: null },
        registeredInputs: new Map(),
        registerInput: u.tE,
        getInputControl: () => null,
        commit: async () => {},
        change: u.tE,
      },
    },
    i = o.createContext(a);
  function s(e = !0) {
    let t = o.useContext(i);
    if (t.setValidityData === u.tE && !e) throw Error((0, r.A)(28));
    return t;
  }
};
export default factory;
