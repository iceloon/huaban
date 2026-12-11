// Webpack 92599
const factory = (e, t, n) => {
  "use strict";
  n.d(t, { b: () => s });
  var r = n(24167);
  function i(e, t) {
    if (!t) return !1;
    switch (e.type) {
      case "mixed":
        return "mixed" === t.type;
      case "shared":
        return "shared" === t.type && e.value === t.value;
      default:
        throw (0, r.h6)(e);
    }
  }
  class o {
    map;
    constructor(e) {
      this.map = new Map(e);
    }
    get(e) {
      return this.map.get(e);
    }
    getAsKnownValue(e) {
      let t = this.get(e);
      if (t && "mixed" !== t.type) return t.value;
    }
    get size() {
      return this.map.size;
    }
    equals(e) {
      if (this.size !== e.size) return !1;
      let t = new Set();
      for (let [n, r] of this) {
        if (!i(r, e.get(n))) return !1;
        t.add(n);
      }
      for (let [n, r] of e) if (!t.has(n) && !i(r, this.get(n))) return !1;
      return !0;
    }
    keys() {
      return this.map.keys();
    }
    values() {
      return this.map.values();
    }
    entries() {
      return this.map.entries();
    }
    [Symbol.iterator]() {
      return this.map[Symbol.iterator]();
    }
  }
  class s extends o {
    set(e, t) {
      this.map.set(e, t);
    }
    applyValue(e, t) {
      let n = this.get(e);
      if (!n) return void this.set(e, { type: "shared", value: t });
      switch (n.type) {
        case "mixed":
          return;
        case "shared":
          n.value !== t && this.set(e, { type: "mixed" });
          return;
        default:
          (0, r.h6)(n, "type");
      }
    }
  }
};
export default factory;
