// Webpack 65477
const factory = (e, t, n) => {
  n.d(t, { H: () => p });
  var r = n(12115),
    i = n(8039),
    o = n(94577),
    l = n(39034),
    u = n(27243);
  let s = (0, l._)(19)
    ? function (e, t, n, o, l) {
        let s,
          c = (0, u.iE)();
        if (!c) {
          let u;
          return (
            (u = r.useCallback(() => t(e.getSnapshot(), n, o, l), [e, t, n, o, l])),
            (0, i.useSyncExternalStore)(e.subscribe, u, u)
          );
        }
        let a = c.syncIndex;
        return (
          (c.syncIndex += 1),
          c.didInitialize
            ? ((s = c.syncHooks[a]).store === e &&
                s.selector === t &&
                Object.is(s.a1, n) &&
                Object.is(s.a2, o) &&
                Object.is(s.a3, l)) ||
              (s.store !== e && (c.didChangeStore = !0),
              (s.store = e),
              (s.selector = t),
              (s.a1 = n),
              (s.a2 = o),
              (s.a3 = l),
              (s.value = t(e.getSnapshot(), n, o, l)))
            : ((s = {
                store: e,
                selector: t,
                a1: n,
                a2: o,
                a3: l,
                value: t(e.getSnapshot(), n, o, l),
              }),
              c.syncHooks.push(s)),
          s.value
        );
      }
    : function (e, t, n, r, i) {
        return (0, o.useSyncExternalStoreWithSelector)(
          e.subscribe,
          e.getSnapshot,
          e.getSnapshot,
          (e) => t(e, n, r, i),
        );
      };
  (0, u.kz)({
    before(e) {
      ((e.syncIndex = 0),
        e.didInitialize ||
          ((e.syncTick = 1),
          (e.syncHooks = []),
          (e.didChangeStore = !0),
          (e.getSnapshot = () => {
            let t = !1;
            for (let n = 0; n < e.syncHooks.length; n += 1) {
              let r = e.syncHooks[n],
                i = r.selector(r.store.state, r.a1, r.a2, r.a3);
              Object.is(r.value, i) || ((t = !0), (r.value = i));
            }
            return (t && (e.syncTick += 1), e.syncTick);
          })));
    },
    after(e) {
      e.syncHooks.length > 0 &&
        (e.didChangeStore &&
          ((e.didChangeStore = !1),
          (e.subscribe = (t) => {
            let n = new Set();
            for (let t of e.syncHooks) n.add(t.store);
            let r = [];
            for (let e of n) r.push(e.subscribe(t));
            return () => {
              for (let e of r) e();
            };
          })),
        (0, i.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
    },
  });
  class c {
    static create(e) {
      return new this(e);
    }
    constructor(e) {
      ((this.state = e), (this.listeners = new Set()), (this.updateTick = 0));
    }
    subscribe = (e) => (
      this.listeners.add(e),
      () => {
        this.listeners.delete(e);
      }
    );
    getSnapshot = () => this.state;
    setState(e) {
      if (this.state === e) return;
      ((this.state = e), (this.updateTick += 1));
      let t = this.updateTick;
      for (let n of this.listeners) {
        if (t !== this.updateTick) return;
        n(e);
      }
    }
    update(e) {
      for (let t in e)
        if (!Object.is(this.state[t], e[t])) return void this.setState({ ...this.state, ...e });
    }
    set(e, t) {
      Object.is(this.state[e], t) || this.setState({ ...this.state, [e]: t });
    }
    notifyAll() {
      let e = { ...this.state };
      this.setState(e);
    }
    use(e, t, n, r) {
      return s(this, e, t, n, r);
    }
  }
  var a = n(23068),
    f = n(66652),
    d = n(8994);
  class p extends c {
    constructor(e, t = {}, n) {
      (super(e), (this.context = t), (this.selectors = n));
    }
    useSyncedValue(e, t) {
      r.useDebugValue(e);
      let n = this;
      (0, f.g)(() => {
        n.state[e] !== t && n.set(e, t);
      }, [n, e, t]);
    }
    useSyncedValueWithCleanup(e, t) {
      let n = this;
      (0, f.g)(
        () => (
          n.state[e] !== t && n.set(e, t),
          () => {
            n.set(e, void 0);
          }
        ),
        [n, e, t],
      );
    }
    useSyncedValues(e) {
      let t = this,
        n = Object.values(e);
      (0, f.g)(() => {
        t.update(e);
      }, [t, ...n]);
    }
    useControlledProp(e, t) {
      r.useDebugValue(e);
      let n = this,
        i = void 0 !== t;
      (0, f.g)(() => {
        i && !Object.is(n.state[e], t) && n.setState({ ...n.state, [e]: t });
      }, [n, e, t, i]);
    }
    select(e, t, n, r) {
      return (0, this.selectors[e])(this.state, t, n, r);
    }
    useState(e, t, n, i) {
      return (r.useDebugValue(e), s(this, this.selectors[e], t, n, i));
    }
    useContextCallback(e, t) {
      r.useDebugValue(e);
      let n = (0, a.K)(t ?? d.tE);
      this.context[e] = n;
    }
    useStateSetter(e) {
      let t = r.useRef(void 0);
      return (
        void 0 === t.current &&
          (t.current = (t) => {
            this.set(e, t);
          }),
        t.current
      );
    }
    observe(e, t) {
      let n,
        r = (n = "function" == typeof e ? e : this.selectors[e])(this.state);
      return (
        t(r, r, this),
        this.subscribe((e) => {
          let i = n(e);
          if (!Object.is(r, i)) {
            let e = r;
            ((r = i), t(i, e, this));
          }
        })
      );
    }
  }
};
export default factory;
