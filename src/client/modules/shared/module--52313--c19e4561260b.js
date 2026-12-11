// Webpack 52313
const factory = (e, t, n) => {
  n.d(t, { Z: () => r });
  class r {
    constructor() {
      this.idMap = new Map();
    }
    add(e, t) {
      this.idMap.set(e, t);
    }
    delete(e) {
      this.idMap.delete(e);
    }
    hasElement(e) {
      for (let t of this.idMap.values()) if (t === e) return !0;
      return !1;
    }
    hasMatchingElement(e) {
      for (let t of this.idMap.values()) if (e(t)) return !0;
      return !1;
    }
    getById(e) {
      return this.idMap.get(e);
    }
    entries() {
      return this.idMap.entries();
    }
    elements() {
      return this.idMap.values();
    }
    get size() {
      return this.idMap.size;
    }
  }
};
export default factory;
