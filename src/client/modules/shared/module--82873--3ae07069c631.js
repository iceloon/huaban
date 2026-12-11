// Webpack 82873
const factory = (e, t, n) => {
  n.d(t, { D: () => o, M: () => u });
  var r = n(12115);
  let o = r.createContext({
    register: () => {},
    unregister: () => {},
    subscribeMapChange: () => () => {},
    nextIndexRef: { current: 0 },
  });
  function u() {
    return r.useContext(o);
  }
};
export default factory;
