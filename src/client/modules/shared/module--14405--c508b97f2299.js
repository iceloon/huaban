// Webpack 14405
const factory = (t, e, i) => {
  i.d(e, { s: () => g });
  var n = i(34017),
    s = i(94712),
    r = i(38621),
    o = i(37035),
    a = i(86075),
    l = i(27933);
  let h = (t) => {
    let e = ({ timestamp: e }) => t(e);
    return {
      start: (t = !0) => l.Gt.update(e, t),
      stop: () => (0, l.WG)(e),
      now: () => (l.uv.isProcessing ? l.uv.timestamp : o.k.now()),
    };
  };
  var u = i(41720),
    d = i(69628),
    c = i(17964),
    p = i(45343),
    m = i(47736),
    f = i(20754),
    y = i(40660);
  let v = (t) => t / 100;
  class g extends y.q {
    constructor(t) {
      (super(),
        (this.state = "idle"),
        (this.startTime = null),
        (this.isStopped = !1),
        (this.currentTime = 0),
        (this.holdTime = null),
        (this.playbackSpeed = 1),
        (this.delayState = { done: !1, value: void 0 }),
        (this.stop = () => {
          let { motionValue: t } = this.options;
          (t && t.updatedAt !== o.k.now() && this.tick(o.k.now()),
            (this.isStopped = !0),
            "idle" !== this.state && (this.teardown(), this.options.onStop?.()));
        }),
        (this.options = t),
        this.initAnimation(),
        this.play(),
        !1 === t.autoplay && this.pause());
    }
    initAnimation() {
      let { options: t } = this;
      (0, f.E)(t);
      let { type: e = d.i, repeat: i = 0, repeatDelay: s = 0, repeatType: r, velocity: o = 0 } = t,
        { keyframes: l } = t,
        h = e || d.i;
      h !== d.i &&
        "number" != typeof l[0] &&
        ((this.mixKeyframes = (0, n.F)(v, (0, a.j)(l[0], l[1]))), (l = [0, 100]));
      let u = h({ ...t, keyframes: l });
      ("mirror" === r &&
        (this.mirroredGenerator = h({ ...t, keyframes: [...l].reverse(), velocity: -o })),
        null === u.calculatedDuration && (u.calculatedDuration = (0, c.t)(u)));
      let { calculatedDuration: p } = u;
      ((this.calculatedDuration = p),
        (this.resolvedDuration = p + s),
        (this.totalDuration = this.resolvedDuration * (i + 1) - s),
        (this.generator = u));
    }
    updateTime(t) {
      let e = Math.round(t - this.startTime) * this.playbackSpeed;
      null !== this.holdTime ? (this.currentTime = this.holdTime) : (this.currentTime = e);
    }
    tick(t, e = !1) {
      let i,
        {
          generator: n,
          totalDuration: r,
          mixKeyframes: o,
          mirroredGenerator: a,
          resolvedDuration: l,
          calculatedDuration: h,
        } = this;
      if (null === this.startTime) return n.next(0);
      let {
        delay: d = 0,
        keyframes: c,
        repeat: p,
        repeatType: f,
        repeatDelay: y,
        type: v,
        onUpdate: g,
        finalKeyframe: x,
      } = this.options;
      (this.speed > 0
        ? (this.startTime = Math.min(this.startTime, t))
        : this.speed < 0 && (this.startTime = Math.min(t - r / this.speed, this.startTime)),
        e ? (this.currentTime = t) : this.updateTime(t));
      let w = this.currentTime - d * (this.playbackSpeed >= 0 ? 1 : -1),
        T = this.playbackSpeed >= 0 ? w < 0 : w > r;
      ((this.currentTime = Math.max(w, 0)),
        "finished" === this.state && null === this.holdTime && (this.currentTime = r));
      let S = this.currentTime,
        b = n;
      if (p) {
        let t = Math.min(this.currentTime, r) / l,
          e = Math.floor(t),
          i = t % 1;
        (!i && t >= 1 && (i = 1),
          1 === i && e--,
          (e = Math.min(e, p + 1)) % 2 &&
            ("reverse" === f ? ((i = 1 - i), y && (i -= y / l)) : "mirror" === f && (b = a)),
          (S = (0, s.q)(0, 1, i) * l));
      }
      (T ? ((this.delayState.value = c[0]), (i = this.delayState)) : (i = b.next(S)),
        o && !T && (i.value = o(i.value)));
      let { done: P } = i;
      T ||
        null === h ||
        (P = this.playbackSpeed >= 0 ? this.currentTime >= r : this.currentTime <= 0);
      let A =
        null === this.holdTime && ("finished" === this.state || ("running" === this.state && P));
      return (
        A && v !== u.B && (i.value = (0, m.X)(c, this.options, x, this.speed)),
        g && g(i.value),
        A && this.finish(),
        i
      );
    }
    then(t, e) {
      return this.finished.then(t, e);
    }
    get duration() {
      return (0, r.X)(this.calculatedDuration);
    }
    get iterationDuration() {
      let { delay: t = 0 } = this.options || {};
      return this.duration + (0, r.X)(t);
    }
    get time() {
      return (0, r.X)(this.currentTime);
    }
    set time(t) {
      ((t = (0, r.f)(t)),
        (this.currentTime = t),
        null === this.startTime || null !== this.holdTime || 0 === this.playbackSpeed
          ? (this.holdTime = t)
          : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed),
        this.driver
          ? this.driver.start(!1)
          : ((this.startTime = 0), (this.state = "paused"), (this.holdTime = t), this.tick(t)));
    }
    getGeneratorVelocity() {
      let t = this.currentTime;
      if (t <= 0) return this.options.velocity || 0;
      if (this.generator.velocity) return this.generator.velocity(t);
      let e = this.generator.next(t).value;
      return (0, p.z)((t) => this.generator.next(t).value, t, e);
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(t) {
      let e = this.playbackSpeed !== t;
      (e && this.driver && this.updateTime(o.k.now()),
        (this.playbackSpeed = t),
        e && this.driver && (this.time = (0, r.X)(this.currentTime)));
    }
    play() {
      if (this.isStopped) return;
      let { driver: t = h, startTime: e } = this.options;
      (this.driver || (this.driver = t((t) => this.tick(t))), this.options.onPlay?.());
      let i = this.driver.now();
      ("finished" === this.state
        ? (this.updateFinished(), (this.startTime = i))
        : null !== this.holdTime
          ? (this.startTime = i - this.holdTime)
          : this.startTime || (this.startTime = e ?? i),
        "finished" === this.state && this.speed < 0 && (this.startTime += this.calculatedDuration),
        (this.holdTime = null),
        (this.state = "running"),
        this.driver.start());
    }
    pause() {
      ((this.state = "paused"), this.updateTime(o.k.now()), (this.holdTime = this.currentTime));
    }
    complete() {
      ("running" !== this.state && this.play(), (this.state = "finished"), (this.holdTime = null));
    }
    finish() {
      (this.notifyFinished(),
        this.teardown(),
        (this.state = "finished"),
        this.options.onComplete?.());
    }
    cancel() {
      ((this.holdTime = null),
        (this.startTime = 0),
        this.tick(0),
        this.teardown(),
        this.options.onCancel?.());
    }
    teardown() {
      ((this.state = "idle"), this.stopDriver(), (this.startTime = this.holdTime = null));
    }
    stopDriver() {
      this.driver && (this.driver.stop(), (this.driver = void 0));
    }
    sample(t) {
      return ((this.startTime = 0), this.tick(t, !0));
    }
    attachTimeline(t) {
      return (
        this.options.allowFlatten &&
          ((this.options.type = "keyframes"), (this.options.ease = "linear"), this.initAnimation()),
        this.driver?.stop(),
        t.observe(this)
      );
    }
  }
};
export default factory;
