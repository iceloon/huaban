// Webpack 54285
const factory = (e, t, n) => {
  n.d(t, { k: () => i });
  var r = n(20061);
  class i {
    nodesRef = { current: [] };
    events = (0, r.d)();
    addNode(e) {
      this.nodesRef.current.push(e);
    }
    removeNode(e) {
      let t = this.nodesRef.current.findIndex((t) => t === e);
      -1 !== t && this.nodesRef.current.splice(t, 1);
    }
  }
};
export default factory;
