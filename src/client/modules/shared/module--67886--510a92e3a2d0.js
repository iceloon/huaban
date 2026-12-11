// Webpack 67886
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { v: () => O });
  var s = r(34594),
    i = r(95452),
    n = r(71878),
    o = r(63718),
    a = r(52185),
    l = r(71234),
    c = r(7016),
    u = r(1772);
  let d = (e) => (0, u.Kr)(() => e, [...Object.entries(e).flat()]);
  var h = r(1939),
    p = r(19372);
  let g = (0, p.Z)(() => {
    let e,
      t,
      r,
      s = (0, c.c)(3);
    s[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = new Map()), (s[0] = e)) : (e = s[0]);
    let i = e;
    s[1] === Symbol.for("react.memo_cache_sentinel") ? ((t = new Set()), (s[1] = t)) : (t = s[1]);
    let n = t;
    if (s[2] === Symbol.for("react.memo_cache_sentinel")) {
      let e = new Set();
      ((r = {
        on(e, t) {
          if ("*" === e) return (n.add(t), () => n.delete(t));
          let r = i.get(e);
          return (
            r || ((r = new Set()), i.set(e, r)),
            r.add(t),
            () => {
              (r.delete(t), 0 === r.size && i.delete(e));
            }
          );
        },
        emit(e, t, r) {
          let s = i.get(e);
          (s || 0 !== n.size) &&
            queueMicrotask(() => {
              let i = [];
              if (s)
                for (let e of s)
                  try {
                    e(t, r);
                  } catch (e) {
                    i.push(e);
                  }
              if (n.size > 0) {
                let s = { event: e, payload: t };
                for (let e of n)
                  try {
                    e(s, r);
                  } catch (e) {
                    i.push(e);
                  }
              }
              if (i.length > 0)
                if (1 === i.length) throw i[0];
                else {
                  for (let e of i) console.error(e);
                  throw AggregateError(i, "Errors occurred during event emission");
                }
            });
        },
        subscribe: (t) => (e.add(t), () => e.delete(t)),
        notifySubscribers() {
          for (let t of e)
            try {
              t();
            } catch (e) {
              console.error("NotificationManager: subscriber callback error", e);
            }
        },
      }),
        (s[2] = r));
    } else r = s[2];
    return r;
  });
  var m = r(22564),
    f = r(46959),
    b = r(46173),
    _ = r(68246),
    v = r(11844),
    y = r(54733),
    S = r(26299);
  let w = (e) => e();
  var x = r(66676),
    I = r(87),
    E = r(49161),
    T = r(26591);
  let C = (e) => e(),
    A = (e) => (0, u.Kr)(() => e, e),
    M = (0, p.Z)(({ element: e, notifications: t, clientRef: r, name: s }) => {
      let n = ((e) => {
        let [t] = (0, u.J0)(() => new y.P(() => g())),
          [r] = (0, u.J0)(() => []),
          s = (0, S.X)(),
          [i] = (0, u.J0)(() => {
            let e = (0, _.jN)((s, i) => {
              if (!t.isDirty) {
                if (!s()) return;
                i();
              }
              ((0, _.jx)(e, e.committedVersion + e.changelog.length), r.push(i), t.markDirty());
            });
            return (0, v.Fs)(w, e, void 0, s());
          }),
          n = (0, f.xT)(),
          o = i.root.version - i.root.committedVersion,
          a = (0, f.pk)(n, () => (0, v.Z8)(i, [e])),
          l = (0, u.li)(!1),
          c = (0, u.li)([e]),
          d = (0, u.li)(a),
          [h] = (0, u.J0)(() => new Set()),
          p = (e) => {
            t.isDirty || d.current === e || ((d.current = e), h.forEach((e) => e()));
          },
          g = (0, u.Jt)(() => {
            ((0, _.jx)(i.root, i.root.committedVersion),
              r.forEach((e) => {
                (b.y && i.devStrictMode && e(), e());
              }),
              (0, _.jx)(i.root, i.root.committedVersion + i.root.changelog.length),
              b.y && i.devStrictMode && (0, f.pk)(i.root.context, () => (0, v.Z8)(i, c.current)));
            let e = (0, f.pk)(i.root.context, () => (0, v.Z8)(i, c.current));
            if (t.isDirty) throw Error("Scheduler is dirty, this should never happen");
            ((0, _.Yd)(i.root), (r.length = 0), l.current && (0, v.IM)(i), p(e));
          });
        return (
          (0, u.vJ)(
            () => (
              (l.current = !0),
              () => {
                ((l.current = !1), (0, v.bu)(i));
              }
            ),
            [i],
          ),
          (0, u.vJ)(() => {
            ((c.current = [e]),
              (0, _.Yd)(i.root),
              r.splice(0, o),
              (i.root.context = n),
              (0, v.IM)(i),
              p(a));
          }),
          (0, u.Kr)(
            () => ({ getValue: () => d.current, subscribe: (e) => (h.add(e), () => h.delete(e)) }),
            [h],
          )
        );
      })(function () {
        return (({ element: e, emit: t, clientRef: r }) => {
          let { methods: s, state: n } = (0, m.xq)({ clientRef: r, emit: t }, function () {
            return (0, i.Di)(e);
          });
          return (0, u.Kr)(() => ({ state: n, methods: s }), [s, n]);
        })({ element: e, emit: t.emit, clientRef: r });
      });
      return (
        (0, u.vJ)(() => n.subscribe(t.notifySubscribers), [n, t]),
        (0, u.Kr)(() => {
          let e = () => n.getValue().methods;
          return (
            Object.defineProperties(e, {
              source: { value: "root", writable: !1 },
              query: { value: {}, writable: !1 },
              name: { value: s, configurable: !0 },
            }),
            e
          );
        }, [n, s])
      );
    }),
    R = (0, p.Z)(() => {
      let e,
        t,
        r = (0, c.c)(2);
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = []), (r[0] = e)) : (e = r[0]),
        r[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = { clients: e, subscribe: void 0, on: void 0 }), (r[1] = t))
          : (t = r[1]),
        t
      );
    }),
    k = (0, p.Z)((e) => {
      let { clientRef: t } = e,
        { notifications: r, results: i } = ((e) => {
          let t,
            r,
            s,
            i,
            n,
            o = (0, c.c)(14),
            { clients: a, clientRef: l } = e;
          o[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = g()), (o[0] = t)) : (t = o[0]);
          let d = (0, x.q)(t);
          (o[1] !== l.parent || o[2] !== d.notifySubscribers
            ? ((r = () => l.parent.subscribe(d.notifySubscribers)),
              (o[1] = l.parent),
              (o[2] = d.notifySubscribers),
              (o[3] = r))
            : (r = o[3]),
            o[4] !== l || o[5] !== d
              ? ((s = [l, d]), (o[4] = l), (o[5] = d), (o[6] = s))
              : (s = o[6]),
            (0, u.vJ)(r, s),
            o[7] !== l || o[8] !== a || o[9] !== d
              ? ((i = Object.keys(a).map((e) =>
                  (0, I.i)(e, M({ element: a[e], notifications: d, clientRef: l, name: e })),
                )),
                (o[7] = l),
                (o[8] = a),
                (o[9] = d),
                (o[10] = i))
              : (i = o[10]));
          let h = A((0, E.f)(i));
          return (
            o[11] !== d || o[12] !== h
              ? ((n = { notifications: d, results: h }), (o[11] = d), (o[12] = h), (o[13] = n))
              : (n = o[13]),
            n
          );
        })(e);
      return (0, u.Kr)(
        () => ({
          clients: i,
          subscribe: r.subscribe,
          on: function (e, i) {
            if (!this)
              throw Error("const { on } = useAui() is not supported. Use aui.on() instead.");
            let { scope: n, event: o } = (0, h.l)(e);
            if ("*" !== n && null === this[n].source)
              throw Error(
                `Scope "${n}" is not available. Use { scope: "*", event: "${o}" } to listen globally.`,
              );
            let a = r.on(o, (e, t) => {
              if ("*" === n) return void i(e);
              let r = this[n]();
              r === t[(0, s.eC)(r)] && i(e);
            });
            if ("*" !== n && null === t.parent[n].source) return a;
            let l = t.parent.on(e, i);
            return () => {
              (a(), l());
            };
          },
        }),
        [i, r, t],
      );
    });
  function D(e) {
    return e.args ? e.args[0] : e.props;
  }
  let P = (0, p.Z)(({ element: e, clientRef: t, name: r }) => {
    let s = (0, u.li)(D(e));
    return (
      (s.current = D(e)),
      (0, u.Kr)(() => {
        let e = () => s.current.get(t.current);
        return (
          Object.defineProperties(e, {
            source: { value: s.current.source },
            query: { value: s.current.query },
            name: { value: r, configurable: !0 },
          }),
          e
        );
      }, [t, r])
    );
  });
  function O(e, { parent: t } = { parent: (0, o.S8)() }) {
    if (e)
      return ((e) => {
        let { value: t, effects: r } = ((e) => {
          let { createFiber: t } = (0, T.g)(),
            r = (0, u.Kr)(() => t(C, void 0), [t]),
            s = (0, v.Z8)(r, [e]);
          (0, u.vJ)(
            () => () => {
              (0, v.bu)(r);
            },
            [r],
          );
          let i = !1,
            n = () => {
              (i && r.isMounted) || ((i = !0), (0, v.IM)(r));
            };
          return ((0, u.vJ)(n), { value: s, effects: n });
        })(function () {
          return (({ parent: e, clients: t }) => {
            let { rootClients: r, derivedClients: s } = ((e, t) => {
                let r,
                  s,
                  i = (0, c.c)(6);
                i[0] !== t || i[1] !== e
                  ? ((r = (function (e, t) {
                      let r = { ...e },
                        s = new Set(),
                        i = !0;
                      for (; i; )
                        for (let e of ((i = !1), Object.values(r))) {
                          if (e.hook === a.j || s.has(e.hook)) continue;
                          s.add(e.hook);
                          let n = (0, l.AV)(e.hook);
                          if (n) {
                            (n(r, t), (i = !0));
                            break;
                          }
                        }
                      let n = {},
                        o = {};
                      for (let [e, t] of Object.entries(r))
                        t.hook === a.j ? (o[e] = t) : (n[e] = t);
                      return { rootClients: n, derivedClients: o };
                    })(e, t)),
                    (i[0] = t),
                    (i[1] = e),
                    (i[2] = r))
                  : (r = i[2]);
                let { rootClients: n, derivedClients: o } = r,
                  u = d(n),
                  h = d(o);
                return (
                  i[3] !== u || i[4] !== h
                    ? ((s = { rootClients: u, derivedClients: h }),
                      (i[3] = u),
                      (i[4] = h),
                      (i[5] = s))
                    : (s = i[5]),
                  s
                );
              })(t, e),
              i = (0, u.li)({ parent: e, current: null }).current;
            (0, u.vJ)(() => {
              i.current = g;
            });
            let h = ((e) => {
                let t,
                  r = (0, c.c)(3),
                  { rootClients: s, clientRef: i } = e;
                return (
                  r[0] !== i || r[1] !== s
                    ? ((t = Object.keys(s).length > 0 ? k({ clients: s, clientRef: i }) : R()),
                      (r[0] = i),
                      (r[1] = s),
                      (r[2] = t))
                    : (t = r[2]),
                  (0, x.q)(t)
                );
              })({ rootClients: r, clientRef: i }),
              p = ((e) => {
                let t,
                  r = (0, c.c)(3),
                  { clients: s, clientRef: i } = e;
                return (
                  r[0] !== i || r[1] !== s
                    ? ((t = Object.keys(s).map((e) => {
                        let t = s[e];
                        return (0, I.i)(
                          ((e, t) => {
                            let r;
                            try {
                              let e = {};
                              for (let r of Object.keys(t.query).sort()) e[r] = t.query[r];
                              r = JSON.stringify(e);
                            } catch {
                              r = String(t.query);
                            }
                            return `${e}::${t.source}::${r}`;
                          })(e, D(t)),
                          P({ element: t, clientRef: i, name: e }),
                        );
                      })),
                      (r[0] = i),
                      (r[1] = s),
                      (r[2] = t))
                    : (t = r[2]),
                  A((0, E.f)(t))
                );
              })({ clients: s, clientRef: i }),
              g = (0, u.Kr)(() => {
                let t = Object.create(e === o.jJ ? (0, o.eI)() : e);
                for (let r of (Object.assign(t, {
                  subscribe: h.subscribe ?? e.subscribe,
                  on: h.on ?? e.on,
                  [n.c5]: (0, n.n6)(t),
                }),
                h.clients))
                  t[r.name] = r;
                for (let e of p) t[e.name] = e;
                return t;
              }, [e, h, p]);
            return (null === i.current && (i.current = g), g);
          })(e);
        });
        return ((t[o.wl] = r), t);
      })({ parent: t ?? o.jJ, clients: e });
    if (null === t) throw Error("received null parent, this usage is not allowed");
    return t;
  }
};
export default factory;
