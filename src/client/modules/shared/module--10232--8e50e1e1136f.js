// Webpack 10232
const factory = (e, t, n) => {
  n.d(t, { x: () => l });
  var r = n(12115),
    o = n(8994);
  let u = r.createContext({
    elementRef: { current: null },
    formRef: { current: { fields: new Map() } },
    errors: {},
    clearErrors: o.tE,
    validationMode: "onSubmit",
    submitCountRef: { current: 0 },
  });
  function l() {
    return r.useContext(u);
  }
};
export default factory;
