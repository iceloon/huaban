// Webpack 64951
const factory = (e, t, n) => {
  n.d(t, { E: () => o, Z: () => l });
  var r = n(14187),
    i = n(92592);
  class o {
    static create() {
      return new o();
    }
    start(e, t) {
      (this.clear(),
        (this.currentId = setTimeout(() => {
          ((this.currentId = 0), t());
        }, e)));
    }
    isStarted() {
      return 0 !== this.currentId;
    }
    constructor() {
      ((this.currentId = 0),
        (this.clear = () => {
          0 !== this.currentId && (clearTimeout(this.currentId), (this.currentId = 0));
        }),
        (this.disposeEffect = () => this.clear));
    }
  }
  function l() {
    let e = (0, r.j)(o.create).current;
    return ((0, i.y)(e.disposeEffect), e);
  }
};
export default factory;
