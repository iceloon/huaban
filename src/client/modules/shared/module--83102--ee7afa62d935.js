// Webpack 83102
const factory = (e, t, n) => {
  "use strict";
  let r;
  n.d(t, {
    Ml: () => u,
    VM: () => B,
    c2: () => v,
    UP: () => A,
    eU: () => M,
    EW: () => R,
    _O: () => j,
    wv: () => H,
    Px: () => U,
    hL: () => E,
    Pm: () => m,
    _D: () => z,
  });
  var i = n(24167);
  function o(e) {
    return e && "object" == typeof e && "parents" in e;
  }
  function s(e) {
    for (let t = 0, n = e.parents.length; t < n; t++) {
      let n = e.parents[t];
      if ((n.__unsafe__getWithoutCapture(!0), n.lastChangedEpoch !== e.parentEpochs[t])) return !0;
    }
    return !1;
  }
  function a(e, t) {
    if (e.children.remove(t) && e.children.isEmpty && o(e))
      for (let t = 0, n = e.parents.length; t < n; t++) a(e.parents[t], e);
  }
  function l(e, t) {
    if (e.children.add(t) && o(e))
      for (let t = 0, n = e.parents.length; t < n; t++) l(e.parents[t], e);
  }
  function d(e, t) {
    return e === t || Object.is(e, t) || !!(e && t && "function" == typeof e.equals && e.equals(t));
  }
  function c(e, t) {
    let n = Symbol.for(`com.tldraw.state/${e}`),
      r = globalThis;
    return ((r[n] ??= t()), r[n]);
  }
  let u = c("empty_array", () => Object.freeze([]));
  class h {
    set = null;
    array = null;
    arraySize = 0;
    get isEmpty() {
      return this.set ? 0 === this.set.size : 0 === this.arraySize;
    }
    add(e) {
      if (this.set) return !this.set.has(e) && (this.set.add(e), !0);
      if (this.array) {
        if (-1 !== this.array.indexOf(e)) return !1;
      } else this.array = Array(8);
      return (
        this.arraySize < 8
          ? ((this.array[this.arraySize] = e), this.arraySize++)
          : ((this.set = new Set(this.array)),
            this.set.add(e),
            (this.array = null),
            (this.arraySize = 0)),
        !0
      );
    }
    remove(e) {
      if (this.set) return this.set.delete(e);
      if (!this.array) return !1;
      let t = this.array.indexOf(e);
      return (
        -1 !== t &&
        (this.arraySize--,
        (this.array[t] = this.array[this.arraySize]),
        (this.array[this.arraySize] = void 0),
        !0)
      );
    }
    visit(e) {
      if (this.set) return void this.set.forEach(e);
      if (this.array) for (let t = 0; t < this.arraySize; t++) e(this.array[t]);
    }
    *[Symbol.iterator]() {
      if (this.set) yield* this.set;
      else if (this.array) for (let e = 0; e < this.arraySize; e++) yield this.array[e];
    }
    has(e) {
      return this.set ? this.set.has(e) : !!this.array && -1 !== this.array.indexOf(e);
    }
    clear() {
      this.set
        ? this.set.clear()
        : this.array && (this.array.fill(void 0, 0, this.arraySize), (this.arraySize = 0));
    }
    size() {
      return this.set ? this.set.size : this.arraySize;
    }
  }
  function p(e) {
    return !!(e && !0 === e.__isComputed);
  }
  class f {
    constructor(e, t) {
      ((this.below = e), (this.child = t));
    }
    below;
    child;
    offset = 0;
    maybeRemoved;
  }
  let g = c("capture", () => ({ stack: null }));
  function m(e) {
    let t = g.stack;
    g.stack = null;
    try {
      return e();
    } finally {
      g.stack = t;
    }
  }
  function y(e) {
    if (((g.stack = new f(g.stack, e)), e.__debug_ancestor_epochs__)) {
      let t = e.__debug_ancestor_epochs__;
      for (let t of ((e.__debug_ancestor_epochs__ = null), e.parents))
        t.__unsafe__getWithoutCapture(!0);
      !(function (e, t) {
        let n = (function e(t, n) {
          let r = {};
          for (let i = 0; i < t.parents.length; i++) {
            let o = t.parents[i];
            n.has(o) &&
              o.lastChangedEpoch !== n.get(o) &&
              (p(o) ? (r[o.name] = e(o, n)) : (r[o.name] = null));
          }
          return r;
        })(e, t);
        if (0 === Object.keys(n).length)
          return console.log(`Effect(${e.name}) was executed manually.`);
        let r = p(e)
          ? `Computed(${e.name}) is recomputing because:`
          : `Effect(${e.name}) is executing because:`;
        (!(function e(t, n) {
          let i = "\n" + " ".repeat(n) + "↳ ";
          for (let [o, s] of Object.entries(t))
            s
              ? ((r += `${i}Computed(${o}) changed`), e(s, n + 2))
              : (r += `${i}Atom(${o}) changed`);
        })(n, 1),
          console.log(r));
      })(e, t);
    }
    e.parentSet.clear();
  }
  function b() {
    let e = g.stack;
    g.stack = e.below;
    let { child: t, offset: n, maybeRemoved: r } = e;
    if (n < t.parents.length) {
      for (let e = n; e < t.parents.length; e++) {
        let n = t.parents[e];
        t.parentSet.has(n) || a(n, t);
      }
      ((t.parents.length = n), (t.parentEpochs.length = n));
    }
    if (r)
      for (let e = 0; e < r.length; e++) {
        let n = r[e];
        t.parentSet.has(n) || a(n, t);
      }
    t.__debug_ancestor_epochs__ &&
      (function e(t, n) {
        for (let r = 0; r < t.parents.length; r++) {
          let i = t.parents[r];
          (n.set(i, t.parentEpochs[r]), p(i) && e(i, n));
        }
      })(t, t.__debug_ancestor_epochs__);
  }
  function x(e) {
    let t = g.stack;
    if (!t) return;
    let { child: n } = t;
    if (n.parentSet.add(e)) {
      if ((n.isActivelyListening && l(e, n), t.offset < n.parents.length)) {
        let r = n.parents[t.offset];
        r !== e && (t.maybeRemoved ? t.maybeRemoved.push(r) : (t.maybeRemoved = [r]));
      }
      ((n.parents[t.offset] = e), (n.parentEpochs[t.offset] = e.lastChangedEpoch), t.offset++);
    }
  }
  let v = Symbol.for("com.tldraw.state/RESET_VALUE");
  class w {
    constructor(e) {
      ((this.capacity = e), (this.buffer = Array(e)));
    }
    capacity;
    index = 0;
    buffer;
    pushEntry(e, t, n) {
      n === v || void 0 === n
        ? this.clear()
        : ((this.buffer[this.index] = [e, t, n]), (this.index = (this.index + 1) % this.capacity));
    }
    clear() {
      ((this.index = 0), this.buffer.fill(void 0));
    }
    getChangesSince(e) {
      let { index: t, capacity: n, buffer: r } = this;
      for (let i = 0; i < n; i++) {
        let o = (t - 1 + n - i) % n,
          s = r[o];
        if (!s) break;
        let [a, l] = s;
        if (0 === i && e >= l) return u;
        if (a <= e && e < l) {
          let e = i + 1,
            t = Array(e);
          for (let i = 0; i < e; i++) t[i] = r[(o + i) % n][2];
          return t;
        }
      }
      return v;
    }
  }
  class S {
    constructor(e, t) {
      ((this.parent = e), (this.isSync = t));
    }
    parent;
    isSync;
    asyncProcessCount = 0;
    initialAtomValues = new Map();
    commit() {
      if (null === this.parent) return void P(this.initialAtomValues.keys());
      let e = this.parent.initialAtomValues;
      if (0 === e.size) {
        this.parent.initialAtomValues = this.initialAtomValues;
        return;
      }
      this.initialAtomValues.forEach((t, n) => {
        e.has(n) || e.set(n, t);
      });
    }
    abort() {
      (k.globalEpoch++,
        this.initialAtomValues.forEach((e, t) => {
          (t.set(e), t.historyBuffer?.clear());
        }),
        this.commit());
    }
  }
  let k = c("transactions", () => ({
    globalEpoch: 0,
    globalIsReacting: !1,
    currentTransaction: null,
    cleanupReactors: null,
  }));
  function C() {
    return k.globalEpoch;
  }
  function T(e) {
    e.lastTraversedEpoch !== k.globalEpoch &&
      ((e.lastTraversedEpoch = k.globalEpoch),
      "__isEffectScheduler" in e ? r.add(e) : e.children.visit(T));
  }
  function P(e) {
    if (k.globalIsReacting) {
      for (let n of e) {
        var t;
        ((t = n), (r = k.cleanupReactors ??= new Set()), t.children.visit(T));
      }
      return;
    }
    let n = k.currentTransaction;
    try {
      ((k.currentTransaction = null), (k.globalIsReacting = !0));
      let t = new Set();
      for (let n of ((r = t), e)) n.children.visit(T);
      for (let e of t) e.maybeScheduleEffect();
      let n = 0;
      for (; k.cleanupReactors?.size; ) {
        if (n++ > 1e3) throw Error("Reaction update depth limit exceeded");
        let e = k.cleanupReactors;
        for (let t of ((k.cleanupReactors = null), e)) t.maybeScheduleEffect();
      }
    } finally {
      ((k.cleanupReactors = null),
        (k.globalIsReacting = !1),
        (k.currentTransaction = n),
        (r = void 0));
    }
  }
  function E(e) {
    if (k.currentTransaction) return e();
    let t = new S(k.currentTransaction, !0);
    k.currentTransaction = t;
    try {
      let n,
        r = !1;
      try {
        n = e(() => (r = !0));
      } catch (e) {
        throw (t.abort(), e);
      }
      if (k.currentTransaction !== t) throw Error("Transaction boundaries overlap");
      return (r ? t.abort() : t.commit(), n);
    } finally {
      k.currentTransaction = t.parent;
    }
  }
  class _ {
    constructor(e, t, n) {
      ((this.name = e),
        (this.current = t),
        (this.isEqual = n?.isEqual ?? d),
        n?.historyLength && (this.historyBuffer = new w(n.historyLength)),
        (this.computeDiff = n?.computeDiff));
    }
    name;
    current;
    isEqual;
    computeDiff;
    lastChangedEpoch = C();
    children = new h();
    historyBuffer;
    __unsafe__getWithoutCapture(e) {
      return this.current;
    }
    get() {
      return (x(this), this.current);
    }
    set(e, t) {
      let n;
      if (this.isEqual(this.current, e)) return this.current;
      (this.historyBuffer &&
        (n =
          void 0 !== t
            ? t
            : this.computeDiff
              ? this.computeDiff(this.current, e, this.lastChangedEpoch, C() + 1)
              : v),
        k.globalEpoch++);
      let r = C();
      (this.historyBuffer && this.historyBuffer.pushEntry(this.lastChangedEpoch, r, n),
        (this.lastChangedEpoch = r));
      let i = this.current;
      return (
        (this.current = e),
        k.currentTransaction
          ? k.currentTransaction.initialAtomValues.has(this) ||
            k.currentTransaction.initialAtomValues.set(this, i)
          : P([this]),
        e
      );
    }
    update(e) {
      return this.set(e(this.current));
    }
    getDiffSince(e) {
      return (x(this), e >= this.lastChangedEpoch)
        ? u
        : (this.historyBuffer?.getChangesSince(e) ?? v);
    }
  }
  let I = c("Atom", () => _);
  function M(e, t, n) {
    return new I(e, t, n);
  }
  let A = Symbol.for("com.tldraw.state/UNINITIALIZED");
  function j(e) {
    return e === A;
  }
  let O = c(
    "WithDiff",
    () =>
      class {
        constructor(e, t) {
          ((this.value = e), (this.diff = t));
        }
        value;
        diff;
      },
  );
  function z(e, t) {
    return new O(e, t);
  }
  class L {
    constructor(e, t, n) {
      ((this.name = e),
        (this.derive = t),
        n?.historyLength && (this.historyBuffer = new w(n.historyLength)),
        (this.computeDiff = n?.computeDiff),
        (this.isEqual = n?.isEqual ?? d));
    }
    name;
    derive;
    __isComputed = !0;
    lastChangedEpoch = -1;
    lastTraversedEpoch = -1;
    __debug_ancestor_epochs__ = null;
    lastCheckedEpoch = -1;
    parentSet = new h();
    parents = [];
    parentEpochs = [];
    children = new h();
    get isActivelyListening() {
      return !this.children.isEmpty;
    }
    historyBuffer;
    state = A;
    error = null;
    computeDiff;
    isEqual;
    __unsafe__getWithoutCapture(e) {
      let t = -1 === this.lastChangedEpoch,
        n = C();
      if (
        !t &&
        (this.lastCheckedEpoch === n ||
          (this.isActivelyListening &&
            null === k.currentTransaction &&
            this.lastTraversedEpoch <= this.lastCheckedEpoch) ||
          !s(this))
      ) {
        if (((this.lastCheckedEpoch = n), !this.error)) return this.state;
        if (e) return this.state;
        throw this.error.thrownValue;
      }
      try {
        y(this);
        let e = this.derive(this.state, this.lastCheckedEpoch),
          t = e instanceof O ? e.value : e,
          n = this.state === A,
          r = C();
        if (n || !this.isEqual(this.state, t)) {
          if (this.historyBuffer && !n) {
            let n = e instanceof O ? e.diff : void 0;
            this.historyBuffer.pushEntry(
              this.lastChangedEpoch,
              r,
              void 0 !== n
                ? n
                : this.computeDiff
                  ? this.computeDiff(this.state, t, this.lastCheckedEpoch, r)
                  : v,
            );
          }
          ((this.lastChangedEpoch = r), (this.state = t));
        }
        return ((this.error = null), (this.lastCheckedEpoch = r), this.state);
      } catch (n) {
        let t = C();
        if (
          (null === this.error && ((this.state = A), (this.lastChangedEpoch = t)),
          (this.lastCheckedEpoch = t),
          this.historyBuffer && this.historyBuffer.clear(),
          (this.error = { thrownValue: n }),
          !e)
        )
          throw n;
        return this.state;
      } finally {
        b();
      }
    }
    get() {
      try {
        return this.__unsafe__getWithoutCapture();
      } finally {
        x(this);
      }
    }
    getDiffSince(e) {
      return (this.__unsafe__getWithoutCapture(!0), x(this), e >= this.lastChangedEpoch)
        ? u
        : (this.historyBuffer?.getChangesSince(e) ?? v);
    }
  }
  let D = c("Computed", () => L);
  function $(e, t, n) {
    let r = Symbol("__@tldraw/state__computed__" + e),
      i = function () {
        let i = this[r];
        return (
          i ||
            Object.defineProperty(this, r, {
              enumerable: !1,
              configurable: !1,
              writable: !1,
              value: (i = new D(e, t.bind(this), n)),
            }),
          i.get()
        );
      };
    return ((i["@@__computedDerivationKey__@@"] = r), i);
  }
  function F(e = {}, t) {
    if (2 === t.length) {
      let [n, r] = t;
      return (
        (0, i.vA)("method" === r.kind, "@computed can only be used on methods"),
        $(String(r.name), n, e)
      );
    }
    {
      let [n, r, o] = t;
      return (
        o.get
          ? ((0,
            i.mc)(`Using \`@computed\` as a decorator for getters is deprecated and will be removed in the near future. Please refactor to use \`@computed\` as a decorator for methods.

// Before
@computed
get foo() {
	return 'foo'
}

// After
@computed
getFoo() {
	return 'foo'
}
`),
            (o.get = $(r, o.get, e)))
          : (o.value = $(r, o.value, e)),
        o
      );
    }
  }
  function R() {
    if (arguments.length <= 1) {
      let e = arguments[0];
      return (...t) => F(e, t);
    }
    return "string" == typeof arguments[0]
      ? new D(arguments[0], arguments[1], arguments[2])
      : F(void 0, arguments);
  }
  class N {
    constructor(e, t, n) {
      ((this.name = e), (this.runEffect = t), (this._scheduleEffect = n?.scheduleEffect));
    }
    name;
    runEffect;
    __isEffectScheduler = !0;
    _isActivelyListening = !1;
    get isActivelyListening() {
      return this._isActivelyListening;
    }
    lastTraversedEpoch = -1;
    lastReactedEpoch = -1;
    _scheduleCount = 0;
    _executeDepth = 0;
    _wasScheduledWhileExecuting = !1;
    __debug_ancestor_epochs__ = null;
    get scheduleCount() {
      return this._scheduleCount;
    }
    parentSet = new h();
    parentEpochs = [];
    parents = [];
    _scheduleEffect;
    maybeScheduleEffect() {
      if (this._isActivelyListening && this.lastReactedEpoch !== C()) {
        if ((-1 !== this.lastReactedEpoch || this.parents.length > 0) && !s(this)) {
          this.lastReactedEpoch = C();
          return;
        }
        this.scheduleEffect();
      }
    }
    scheduleEffect() {
      (this._scheduleCount++,
        this._scheduleEffect ? this._scheduleEffect(this.maybeExecute) : this.maybeExecute());
    }
    maybeExecute = () => {
      if (this._isActivelyListening) {
        if (this._executeDepth > 0) {
          this._wasScheduledWhileExecuting = !0;
          return;
        }
        this.execute();
      }
    };
    attach() {
      this._isActivelyListening = !0;
      for (let e = 0, t = this.parents.length; e < t; e++) {
        let t = this.parents[e];
        (t.__unsafe__getWithoutCapture(!0), l(t, this));
      }
    }
    detach() {
      this._isActivelyListening = !1;
      for (let e = 0, t = this.parents.length; e < t; e++) a(this.parents[e], this);
    }
    execute() {
      if (this._executeDepth > 0) return this.executeOnce();
      this._wasScheduledWhileExecuting = !1;
      let e = this.executeOnce();
      for (let t = 0; this._wasScheduledWhileExecuting; t++) {
        if (((this._wasScheduledWhileExecuting = !1), t >= 1e3))
          throw Error("Reaction update depth limit exceeded");
        if (!this._isActivelyListening) break;
        if (!s(this)) {
          this.lastReactedEpoch = C();
          break;
        }
        e = this.executeOnce();
      }
      return e;
    }
    executeOnce() {
      this._executeDepth++;
      try {
        y(this);
        let e = C(),
          t = this.runEffect(this.lastReactedEpoch);
        return ((this.lastReactedEpoch = e), t);
      } finally {
        (b(), this._executeDepth--);
      }
    }
  }
  let B = c("EffectScheduler", () => N);
  function H(e, t, n) {
    let r = new B(e, t, n);
    return (
      r.attach(),
      r.scheduleEffect(),
      () => {
        r.detach();
      }
    );
  }
  function U(e, t, n) {
    let r = new B(e, t, n);
    return {
      scheduler: r,
      start: (e) => {
        let t = e?.force ?? !1;
        (r.attach(), t ? r.scheduleEffect() : r.maybeScheduleEffect());
      },
      stop: () => {
        r.detach();
      },
    };
  }
  if (1 !== c("apiVersion", () => 1))
    throw Error(
      "You have multiple incompatible versions of @tldraw/state in your app. Please deduplicate the package.",
    );
  (0, i.lF)("@tldraw/state", "5.5.2", "esm");
};
export default factory;
