// Webpack 18813
const factory = (e, t, n) => {
  n.d(t, { KP: () => u, NR: () => s });
  var r = n(14187),
    i = n(92592);
  class o {
    request(e) {
      let t = this.nextId;
      return (
        (this.nextId += 1),
        this.callbacks.push(e),
        (this.callbacksCount += 1),
        this.isScheduled || (requestAnimationFrame(this.tick), (this.isScheduled = !0)),
        t
      );
    }
    cancel(e) {
      let t = e - this.startId;
      t < 0 ||
        t >= this.callbacks.length ||
        (null !== this.callbacks[t] && ((this.callbacks[t] = null), (this.callbacksCount -= 1)));
    }
    constructor() {
      ((this.callbacks = []),
        (this.callbacksCount = 0),
        (this.nextId = 1),
        (this.startId = 1),
        (this.isScheduled = !1),
        (this.tick = (e) => {
          this.isScheduled = !1;
          let t = this.callbacks,
            n = this.callbacksCount;
          if (
            ((this.callbacks = []), (this.callbacksCount = 0), (this.startId = this.nextId), n > 0)
          )
            for (let n = 0; n < t.length; n += 1) t[n]?.(e);
        }));
    }
  }
  let l = new o();
  class u {
    static create() {
      return new u();
    }
    static request(e) {
      return l.request(e);
    }
    static cancel(e) {
      return l.cancel(e);
    }
    request(e) {
      (this.cancel(),
        (this.currentId = l.request(() => {
          ((this.currentId = null), e());
        })));
    }
    constructor() {
      ((this.currentId = null),
        (this.cancel = () => {
          null !== this.currentId && (l.cancel(this.currentId), (this.currentId = null));
        }),
        (this.disposeEffect = () => this.cancel));
    }
  }
  function s() {
    let e = (0, r.j)(u.create).current;
    return ((0, i.y)(e.disposeEffect), e);
  }
};
export default factory;
