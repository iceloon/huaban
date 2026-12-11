// Webpack 54733
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { D: () => l, P: () => i });
  let s = { schedulers: new Set([]), isScheduled: !1 };
  var i = class {
    _task;
    _isDirty = !1;
    constructor(e) {
      this._task = e;
    }
    get isDirty() {
      return this._isDirty;
    }
    markDirty() {
      ((this._isDirty = !0), s.schedulers.add(this), n());
    }
    runTask() {
      ((this._isDirty = !1), this._task());
    }
  };
  let n = () => {
      s.isScheduled || ((s.isScheduled = !0), a());
    },
    o = () => {
      try {
        let e = [],
          t = 0;
        for (let r of s.schedulers)
          if ((s.schedulers.delete(r), r.isDirty)) {
            if (++t > 50)
              throw Error(
                "Maximum update depth exceeded. This can happen when a resource repeatedly calls setState inside useEffect.",
              );
            try {
              r.runTask();
            } catch (t) {
              e.push(t);
            }
          }
        if (e.length > 0)
          if (1 === e.length) throw e[0];
          else {
            for (let t of e) console.error(t);
            throw AggregateError(e, "Errors occurred during flushSync");
          }
      } finally {
        (s.schedulers.clear(), (s.isScheduled = !1));
      }
    },
    a = (() => {
      if ("u" > typeof MessageChannel) {
        let e = new MessageChannel();
        return ((e.port1.onmessage = o), () => e.port2.postMessage(null));
      }
      return () => setTimeout(o, 0);
    })(),
    l = (e) => {
      let t = s;
      s = { schedulers: new Set([]), isScheduled: !0 };
      try {
        let t = e();
        return (o(), t);
      } finally {
        s = t;
      }
    };
};
export default factory;
