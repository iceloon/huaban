// Webpack 99050
const factory = (e, t, r) => {
  "use strict";
  r.d(t, { Qx: () => y, a6: () => g, h4: () => ed, jM: () => ef, ss: () => ec });
  var n,
    i = Symbol.for("immer-nothing"),
    a = Symbol.for("immer-draftable"),
    o = Symbol.for("immer-state");
  function l(e) {
    throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`);
  }
  var u = Object,
    c = u.getPrototypeOf,
    s = "constructor",
    f = "prototype",
    d = "configurable",
    h = "enumerable",
    p = "writable",
    v = "value",
    y = (e) => !!e && !!e[o];
  function g(e) {
    return !!e && (x(e) || M(e) || !!e[a] || !!e[s]?.[a] || S(e) || P(e));
  }
  var m = u[f][s].toString(),
    b = new WeakMap();
  function x(e) {
    if (!e || !k(e)) return !1;
    let t = c(e);
    if (null === t || t === u[f]) return !0;
    let r = u.hasOwnProperty.call(t, s) && t[s];
    if (r === Object) return !0;
    if (!_(r)) return !1;
    let n = b.get(r);
    return (void 0 === n && ((n = Function.toString.call(r)), b.set(r, n)), n === m);
  }
  function w(e, t, r = !0) {
    0 === O(e)
      ? (r ? Reflect.ownKeys(e) : u.keys(e)).forEach((r) => {
          t(r, e[r], e);
        })
      : e.forEach((r, n) => t(n, r, e));
  }
  function O(e) {
    let t = e[o];
    return t ? t.type_ : M(e) ? 1 : S(e) ? 2 : 3 * !!P(e);
  }
  var A = (e, t, r = O(e)) => (2 === r ? e.has(t) : u[f].hasOwnProperty.call(e, t)),
    j = (e, t, r = O(e)) => (2 === r ? e.get(t) : e[t]),
    E = (e, t, r, n = O(e)) => {
      2 === n ? e.set(t, r) : 3 === n ? e.add(r) : (e[t] = r);
    },
    M = Array.isArray,
    S = (e) => e instanceof Map,
    P = (e) => e instanceof Set,
    k = (e) => "object" == typeof e,
    _ = (e) => "function" == typeof e,
    I = (e) => (e.modified_ ? e.copy_ : e.base_);
  function C(e, t) {
    if (S(e)) return new Map(e);
    if (P(e)) return new Set(e);
    if (M(e)) return Array[f].slice.call(e);
    let r = x(e);
    if (!0 !== t && ("class_only" !== t || r)) {
      let t = c(e);
      if (null !== t && r) return { ...e };
      let n = u.create(t);
      return u.assign(n, e);
    }
    {
      let t = u.getOwnPropertyDescriptors(e);
      delete t[o];
      let r = Reflect.ownKeys(t);
      for (let n = 0; n < r.length; n++) {
        let i = r[n],
          a = t[i];
        (!1 === a[p] && ((a[p] = !0), (a[d] = !0)),
          (a.get || a.set) && (t[i] = { [d]: !0, [p]: !0, [h]: a[h], [v]: e[i] }));
      }
      return u.create(c(e), t);
    }
  }
  function D(e, t = !1) {
    return (
      z(e) ||
        y(e) ||
        !g(e) ||
        (O(e) > 1 && u.defineProperties(e, { set: T, add: T, clear: T, delete: T }),
        u.freeze(e),
        t &&
          w(
            e,
            (e, t) => {
              D(t, !0);
            },
            !1,
          )),
      e
    );
  }
  var T = {
    [v]: function () {
      l(2);
    },
  };
  function z(e) {
    return !(null !== e && k(e)) || u.isFrozen(e);
  }
  var N = "MapSet",
    L = "Patches",
    R = "ArrayMethods",
    U = {};
  function $(e) {
    let t = U[e];
    return (t || l(0), t);
  }
  var F = (e) => !!U[e];
  function B(e, t) {
    t &&
      ((e.patchPlugin_ = $(L)),
      (e.patches_ = []),
      (e.inversePatches_ = []),
      (e.patchListener_ = t));
  }
  function H(e) {
    (G(e), e.drafts_.forEach(W), (e.drafts_ = null));
  }
  function G(e) {
    e === n && (n = e.parent_);
  }
  var Z = (e) =>
    (n = {
      drafts_: [],
      parent_: n,
      immer_: e,
      canAutoFreeze_: !0,
      unfinalizedDrafts_: 0,
      handledSet_: new Set(),
      processedForPatches_: new Set(),
      mapSetPlugin_: F(N) ? $(N) : void 0,
      arrayMethodsPlugin_: F(R) ? $(R) : void 0,
    });
  function W(e) {
    let t = e[o];
    0 === t.type_ || 1 === t.type_ ? t.revoke_() : (t.revoked_ = !0);
  }
  function K(e, t) {
    t.unfinalizedDrafts_ = t.drafts_.length;
    let r = t.drafts_[0];
    if (void 0 !== e && e !== r) {
      (r[o].modified_ && (H(t), l(4)), g(e) && (e = V(t, e)));
      let { patchPlugin_: n } = t;
      n && n.generateReplacementPatches_(r[o].base_, e, t);
    } else e = V(t, r);
    return (
      (function (e, t, r = !1) {
        !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && D(t, r);
      })(t, e, !0),
      H(t),
      t.patches_ && t.patchListener_(t.patches_, t.inversePatches_),
      e !== i ? e : void 0
    );
  }
  function V(e, t) {
    if (z(t)) return t;
    let r = t[o];
    if (!r) return ee(t, e.handledSet_, e);
    if (!Y(r, e)) return t;
    if (!r.modified_) return r.base_;
    if (!r.finalized_) {
      let { callbacks_: t } = r;
      if (t) for (; t.length > 0; ) t.pop()(e);
      Q(r, e);
    }
    return r.copy_;
  }
  function q(e) {
    ((e.finalized_ = !0), e.scope_.unfinalizedDrafts_--);
  }
  var Y = (e, t) => e.scope_ === t,
    X = [];
  function J(e, t, r, n) {
    let i = e.copy_ || e.base_,
      a = e.type_;
    if (void 0 !== n && j(i, n, a) === t) return void E(i, n, r, a);
    if (!e.draftLocations_) {
      let t = (e.draftLocations_ = new Map());
      w(i, (e, r) => {
        if (y(r)) {
          let n = t.get(r) || [];
          (n.push(e), t.set(r, n));
        }
      });
    }
    for (let n of e.draftLocations_.get(t) ?? X) E(i, n, r, a);
  }
  function Q(e, t) {
    if (
      e.modified_ &&
      !e.finalized_ &&
      (3 === e.type_ || (1 === e.type_ && e.allIndicesReassigned_) || (e.assigned_?.size ?? 0) > 0)
    ) {
      let { patchPlugin_: r } = t;
      if (r) {
        let n = r.getPath(e);
        n && r.generatePatches_(e, n, t);
      }
      q(e);
    }
  }
  function ee(e, t, r) {
    return (
      (!r.immer_.autoFreeze_ && r.unfinalizedDrafts_ < 1) ||
        y(e) ||
        t.has(e) ||
        !g(e) ||
        z(e) ||
        (t.add(e),
        w(e, (n, i) => {
          if (y(i)) {
            let t = i[o];
            Y(t, r) && (E(e, n, I(t), e.type_), q(t));
          } else g(i) && ee(i, t, r);
        })),
      e
    );
  }
  var et = {
      get(e, t) {
        var r, n, i, a;
        let l;
        if (t === o) return e;
        let u = e.scope_.arrayMethodsPlugin_,
          c = 1 === e.type_ && "string" == typeof t;
        if (c && u?.isArrayOperationMethod(t)) return u.createMethodInterceptor(e, t);
        let s = e.copy_ || e.base_;
        if (!A(s, t, e.type_)) {
          let n;
          return ((r = e), (n = ei(s, t)) ? (v in n ? n[v] : n.get?.call(r.draft_)) : void 0);
        }
        let f = s[t];
        if (
          e.finalized_ ||
          !g(f) ||
          (c &&
            e.operationMethod &&
            u?.isMutatingArrayMethod(e.operationMethod) &&
            Number.isInteger((l = +t)) &&
            String(l) === t)
        )
          return f;
        if (
          f === en(e.base_, t) ||
          ((n = e),
          (i = t),
          (a = f),
          !(1 !== n.type_ || !n.allIndicesReassigned_ || n.assigned_?.get(i)) &&
            g(a) &&
            !a[o] &&
            n.baseRefs_.has(a))
        ) {
          eo(e);
          let r = 1 === e.type_ ? +t : t,
            n = eu(e.scope_, f, e, r);
          return (e.copy_[r] = n);
        }
        return f;
      },
      has: (e, t) => t in (e.copy_ || e.base_),
      ownKeys: (e) => Reflect.ownKeys(e.copy_ || e.base_),
      set(e, t, r) {
        let n = ei(e.copy_ || e.base_, t);
        if (n?.set) return (n.set.call(e.draft_, r), !0);
        if (!e.modified_) {
          let n = en(e.copy_ || e.base_, t),
            i = n?.[o];
          if (i && i.base_ === r) return ((e.copy_[t] = r), e.assigned_.set(t, !1), !0);
          if (
            (r === n ? 0 !== r || 1 / r == 1 / n : r != r && n != n) &&
            (void 0 !== r || A(e.base_, t, e.type_))
          )
            return !0;
          (eo(e), ea(e));
        }
        return (
          !!(
            (e.copy_[t] === r && (void 0 !== r || A(e.copy_, t, e.type_))) ||
            (Number.isNaN(r) && Number.isNaN(e.copy_[t]))
          ) ||
          ((e.copy_[t] = r),
          e.assigned_.set(t, !0),
          !(function (e, t, r) {
            let { scope_: n } = e;
            if (y(r)) {
              let i = r[o];
              Y(i, n) &&
                i.callbacks_.push(function () {
                  (eo(e), J(e, r, I(i), t));
                });
            } else
              g(r) &&
                e.callbacks_.push(function () {
                  let i = e.copy_ || e.base_;
                  3 === e.type_
                    ? i.has(r) && ee(r, n.handledSet_, n)
                    : j(i, t, e.type_) === r &&
                      n.drafts_.length > 1 &&
                      (e.assigned_.get(t) ?? !1) === !0 &&
                      e.copy_ &&
                      ee(j(e.copy_, t, e.type_), n.handledSet_, n);
                });
          })(e, t, r),
          !0)
        );
      },
      deleteProperty: (e, t) => (
        eo(e),
        void 0 !== en(e.base_, t) || t in e.base_
          ? (e.assigned_.set(t, !1), ea(e))
          : e.assigned_.delete(t),
        e.copy_ && delete e.copy_[t],
        !0
      ),
      getOwnPropertyDescriptor(e, t) {
        let r = e.copy_ || e.base_,
          n = Reflect.getOwnPropertyDescriptor(r, t);
        return n ? { [p]: !0, [d]: 1 !== e.type_ || "length" !== t, [h]: n[h], [v]: r[t] } : n;
      },
      defineProperty() {
        l(11);
      },
      getPrototypeOf: (e) => c(e.base_),
      setPrototypeOf() {
        l(12);
      },
    },
    er = {};
  for (let e in et) {
    let t = et[e];
    er[e] = function () {
      let e = arguments;
      return ((e[0] = e[0][0]), t.apply(this, e));
    };
  }
  function en(e, t) {
    let r = e[o];
    return (r ? r.copy_ || r.base_ : e)[t];
  }
  function ei(e, t) {
    if (!(t in e)) return;
    let r = c(e);
    for (; r; ) {
      let e = Object.getOwnPropertyDescriptor(r, t);
      if (e) return e;
      r = c(r);
    }
  }
  function ea(e) {
    !e.modified_ && ((e.modified_ = !0), e.parent_ && ea(e.parent_));
  }
  function eo(e) {
    e.copy_ ||
      ((e.assigned_ = new Map()), (e.copy_ = C(e.base_, e.scope_.immer_.useStrictShallowCopy_)));
  }
  ((er.deleteProperty = function (e, t) {
    return er.set.call(this, e, t, void 0);
  }),
    (er.set = function (e, t, r) {
      return et.set.call(this, e[0], t, r, e[0]);
    }));
  var el = class {
    constructor(e) {
      ((this.autoFreeze_ = !0),
        (this.useStrictShallowCopy_ = !1),
        (this.useStrictIteration_ = !1),
        (this.produce = (e, t, r) => {
          let n;
          if (_(e) && !_(t)) {
            let r = t;
            t = e;
            let n = this;
            return function (e = r, ...i) {
              return n.produce(e, (e) => t.call(this, e, ...i));
            };
          }
          if ((_(t) || l(6), void 0 === r || _(r) || l(7), g(e))) {
            let i = Z(this),
              a = eu(i, e, void 0),
              o = !0;
            try {
              ((n = t(a)), (o = !1));
            } finally {
              o ? H(i) : G(i);
            }
            return (B(i, r), K(n, i));
          }
          if (e && k(e)) l(1);
          else {
            if (
              (void 0 === (n = t(e)) && (n = e),
              n === i && (n = void 0),
              this.autoFreeze_ && D(n, !0),
              r)
            ) {
              let t = [],
                i = [];
              ($(L).generateReplacementPatches_(e, n, { patches_: t, inversePatches_: i }),
                r(t, i));
            }
            return n;
          }
        }),
        (this.produceWithPatches = (e, t) => {
          let r, n;
          return _(e)
            ? (t, ...r) => this.produceWithPatches(t, (t) => e(t, ...r))
            : [
                this.produce(e, t, (e, t) => {
                  ((r = e), (n = t));
                }),
                r,
                n,
              ];
        }),
        "boolean" == typeof e?.autoFreeze && this.setAutoFreeze(e.autoFreeze),
        "boolean" == typeof e?.useStrictShallowCopy &&
          this.setUseStrictShallowCopy(e.useStrictShallowCopy),
        "boolean" == typeof e?.useStrictIteration &&
          this.setUseStrictIteration(e.useStrictIteration));
    }
    createDraft(e) {
      (g(e) || l(8), y(e) && (e = ec(e)));
      let t = Z(this),
        r = eu(t, e, void 0);
      return ((r[o].isManual_ = !0), G(t), r);
    }
    finishDraft(e, t) {
      let r = e && e[o];
      (r && r.isManual_) || l(9);
      let { scope_: n } = r;
      return (B(n, t), K(void 0, n));
    }
    setAutoFreeze(e) {
      this.autoFreeze_ = e;
    }
    setUseStrictShallowCopy(e) {
      this.useStrictShallowCopy_ = e;
    }
    setUseStrictIteration(e) {
      this.useStrictIteration_ = e;
    }
    shouldUseStrictIteration() {
      return this.useStrictIteration_;
    }
    applyPatches(e, t) {
      let r;
      for (r = t.length - 1; r >= 0; r--) {
        let n = t[r];
        if (0 === n.path.length && "replace" === n.op) {
          e = n.value;
          break;
        }
      }
      r > -1 && (t = t.slice(r + 1));
      let n = $(L).applyPatches_;
      return y(e) ? n(e, t) : this.produce(e, (e) => n(e, t));
    }
  };
  function eu(e, t, r, i) {
    let [a, o] = S(t)
      ? $(N).proxyMap_(t, r)
      : P(t)
        ? $(N).proxySet_(t, r)
        : (function (e, t) {
            let r = M(e),
              i = {
                type_: +!!r,
                scope_: t ? t.scope_ : n,
                modified_: !1,
                finalized_: !1,
                assigned_: void 0,
                parent_: t,
                base_: e,
                draft_: null,
                copy_: null,
                revoke_: null,
                isManual_: !1,
                callbacks_: void 0,
              },
              a = i,
              o = et;
            r && ((a = [i]), (o = er));
            let { revoke: l, proxy: u } = Proxy.revocable(a, o);
            return ((i.draft_ = u), (i.revoke_ = l), [u, i]);
          })(t, r);
    if (
      ((r?.scope_ ?? n).drafts_.push(a),
      (o.callbacks_ = r?.callbacks_ ?? []),
      (o.key_ = i),
      r && void 0 !== i)
    )
      r.callbacks_.push(function (e) {
        if (!o || !Y(o, e)) return;
        e.mapSetPlugin_?.fixSetContents(o);
        let t = I(o);
        (J(r, o.draft_ ?? o, t, i), Q(o, e));
      });
    else
      o.callbacks_.push(function (e) {
        e.mapSetPlugin_?.fixSetContents(o);
        let { patchPlugin_: t } = e;
        o.modified_ && t && t.generatePatches_(o, [], e);
      });
    return a;
  }
  function ec(e) {
    return (
      y(e) || l(10),
      (function e(t) {
        let r;
        if (!g(t) || z(t)) return t;
        let n = t[o],
          i = !0;
        if (n) {
          if (!n.modified_) return n.base_;
          ((n.finalized_ = !0),
            (r = C(t, n.scope_.immer_.useStrictShallowCopy_)),
            (i = n.scope_.immer_.shouldUseStrictIteration()));
        } else r = C(t, !0);
        return (
          w(
            r,
            (t, n) => {
              E(r, t, e(n));
            },
            i,
          ),
          n && (n.finalized_ = !1),
          r
        );
      })(e)
    );
  }
  var es = globalThis.Iterator;
  es?.from;
  var ef = new el().produce,
    ed = (e) => e;
};
export default factory;
