// Webpack 57960
const factory = (e, t, n) => {
  n.d(t, { H: () => l });
  var r = n(12115),
    o = n(8994);
  let u = r.createContext({
    controlId: void 0,
    registerControlId: o.tE,
    resetControlId: o.tE,
    labelId: void 0,
    setLabelId: o.tE,
    messageIds: [],
    setMessageIds: o.tE,
    getDescriptionProps: (e) => e,
  });
  function l() {
    return r.useContext(u);
  }
};
export default factory;
