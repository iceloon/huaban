// Webpack 49161
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { f: () => d });
  var s = r(46959),
    i = r(78278),
    n = r(11844),
    o = r(26591),
    a = r(6932),
    l = r(1772);
  let c = (e, t) => {
      let r = e.get(t);
      r && (r.isDirty = !0);
    },
    u = (e, t) =>
      !e.isDirty &&
      !(0, s.MZ)(e.fiber) &&
      void 0 !== t &&
      void 0 !== e.committedDeps &&
      (0, i.h)(e.committedDeps, t);
  function d(e) {
    let [t] = (0, l.J0)(() => new Map()),
      { version: r, createFiber: i } = (0, o.g)(),
      d = ((e) => {
        if (!(0, s.VI)()) return !1;
        for (let { fiber: t } of e.values()) if ((0, s.MZ)(t)) return !0;
        return !1;
      })(t),
      h = (0, a.G)(
        () => {
          let r = new Set(),
            o = [],
            a = 0;
          for (let l = 0; l < e.length; l++) {
            let d = e[l],
              h = d.key;
            if (void 0 === h)
              throw Error(`useResources did not provide a key for array at index ${l}`);
            if (r.has(h)) throw Error(`Duplicate key ${h} in useResources`);
            r.add(h);
            let p = t.get(h);
            if (p)
              if (p.fiber.hook !== d.hook) {
                let e = i(d.hook, d.key, () => c(t, h)),
                  r = (0, n.Z8)(e, d.args);
                p.next = { value: r, deps: d.deps, remount: e };
              } else if (u(p, d.deps))
                (p.fiber.contextDeps && (0, s.SY)(p.fiber, p.fiber.contextDeps), (p.next = "skip"));
              else {
                let e = (0, n.Z8)(p.fiber, d.args);
                p.next = { value: e, deps: d.deps };
              }
            else {
              let e = i(d.hook, d.key, () => c(t, h));
              ((p = {
                fiber: e,
                next: { value: (0, n.Z8)(e, d.args), deps: d.deps },
                isDirty: !1,
                committedDeps: void 0,
                committedValue: void 0,
              }),
                a++,
                t.set(h, p));
            }
            o.push("object" == typeof p.next ? p.next.value : p.committedValue);
          }
          if (t.size > o.length - a) for (let e of t.keys()) r.has(e) || (t.get(e).next = "delete");
          return o;
        },
        [e, t, i, r],
        d,
      );
    return (
      (0, l.vJ)(
        () => () => {
          for (let e of t.keys()) {
            let r = t.get(e).fiber;
            (0, n.bu)(r);
          }
        },
        [t],
      ),
      (0, l.vJ)(() => {
        for (let [e, r] of t.entries()) {
          let s = r.next;
          "delete" === s
            ? (r.fiber.isMounted && (0, n.bu)(r.fiber), t.delete(e))
            : "skip" === s ||
              (s.remount && ((0, n.bu)(r.fiber), (r.fiber = s.remount)),
              (0, n.IM)(r.fiber),
              (r.committedDeps = s.deps),
              (r.committedValue = s.value),
              (r.isDirty = !1));
        }
      }, [h, t]),
      h
    );
  }
};
export default factory;
