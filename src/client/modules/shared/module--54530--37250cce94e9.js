// Webpack 54530
const factory = (e, t, n) => {
  "use strict";
  let r;
  n.d(t, {
    _j: () => V,
    uw: () => X,
    zq: () => J,
    ee: () => ep,
    il: () => ew,
    fX: () => eC,
    uY: () => ek,
    L4: () => es,
    bo: () => Q,
    _B: () => Z,
    XD: () => ee,
    WE: () => ef,
    RF: () => el,
    E8: () => ea,
    Dm: () => ec,
    Fl: () => eu,
  });
  var i = n(24167),
    o = n(83102);
  function s(e) {
    return ((e >>> 1) & 0x40000000) | (0xbfffffff & e);
  }
  let a = Object.prototype.valueOf;
  function l(e) {
    if (null == e) return d(e);
    if ("function" == typeof e.hashCode) return s(e.hashCode(e));
    let t = (n = e).valueOf !== a && "function" == typeof n.valueOf ? n.valueOf(n) : n;
    if (null == t) return d(t);
    switch (typeof t) {
      case "boolean":
        return t ? 0x42108421 : 0x42108420;
      case "number":
        var n,
          r,
          i,
          o,
          l = t;
        if (l != l || 1 / 0 === l) return 0;
        let f = 0 | l;
        for (f !== l && (f ^= 0xffffffff * l); l > 0xffffffff; ) ((l /= 0xffffffff), (f ^= l));
        return s(f);
      case "string":
        let b;
        return (
          void 0 === (b = g[(r = t)]) &&
            ((b = c(r)), m === y && ((m = 0), (g = Object.create(null))), (g[r] = b), m++),
          b
        );
      case "object":
      case "function":
        let x;
        return ((i = t), void 0 !== (x = h.get(i)) || ((x = u()), h.set(i, x)), x);
      case "symbol":
        let v;
        return (void 0 !== (v = p[(o = t)]) || ((v = u()), (p[o] = v)), v);
      default:
        if ("function" == typeof t.toString) return c(t.toString());
        throw Error("Value type " + typeof t + " cannot be hashed.");
    }
  }
  function d(e) {
    return null === e ? 0x42108422 : 0x42108423;
  }
  function c(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) t = (31 * t + e.charCodeAt(n)) | 0;
    return s(t);
  }
  function u() {
    let e = ++f;
    return (0x40000000 & f && (f = 0), e);
  }
  let h = new WeakMap(),
    p = Object.create(null),
    f = 0,
    g = Object.create(null),
    m = 0,
    y = 24e3,
    b = {};
  function x() {
    return { value: !1 };
  }
  function v(e) {
    e && (e.value = !0);
  }
  function w(e, t = 0) {
    return e.slice(t);
  }
  function S(e, t) {
    return e === t || (e != e && t != t);
  }
  class k {}
  class C {
    _root;
    size;
    __ownerID;
    __hash;
    __altered;
    constructor(e) {
      return null == e
        ? $()
        : e instanceof C
          ? e
          : $().withMutations((t) => {
              for (let [n, r] of e) t.set(n, r);
            });
    }
    get(e, t) {
      return this._root ? this._root.get(0, void 0, e, t) : t;
    }
    set(e, t) {
      return F(this, e, t);
    }
    delete(e) {
      return F(this, e, b);
    }
    deleteAll(e) {
      return this.withMutations((t) => {
        for (let n of e) t.delete(n);
      });
    }
    __ensureOwner(e) {
      return e === this.__ownerID
        ? this
        : e
          ? D(this.size, this._root, e, this.__hash)
          : 0 === this.size
            ? $()
            : ((this.__ownerID = e), (this.__altered = !1), this);
    }
    withMutations(e) {
      let t = this.asMutable();
      return (e(t), t.wasAltered() ? t.__ensureOwner(this.__ownerID) : this);
    }
    wasAltered() {
      return this.__altered;
    }
    asMutable() {
      return this.__ownerID ? this : this.__ensureOwner(new k());
    }
    [Symbol.iterator]() {
      return this.entries()[Symbol.iterator]();
    }
    entries() {
      return new M(this, L, !1);
    }
    keys() {
      return new M(this, O, !1);
    }
    values() {
      return new M(this, z, !1);
    }
  }
  class T {
    constructor(e, t) {
      ((this.ownerID = e), (this.entries = t));
    }
    ownerID;
    entries;
    get(e, t, n, r) {
      let i = this.entries;
      for (let e = 0, t = i.length; e < t; e++) if (S(n, i[e][0])) return i[e][1];
      return r;
    }
    update(e, t, n, r, i, o, s) {
      let a = i === b,
        d = this.entries,
        c = 0,
        u = d.length;
      for (; c < u && !S(r, d[c][0]); c++);
      let h = c < u;
      if (h ? d[c][1] === i : a) return this;
      if ((v(s), (a || !h) && v(o), a && 1 === d.length)) return;
      if (!h && !a && d.length >= W) {
        var p = e,
          f = d,
          g = r,
          m = i;
        p || (p = new k());
        let t = new I(p, l(g), [g, m]);
        for (let e = 0; e < f.length; e++) {
          let n = f[e];
          t = t.update(p, 0, void 0, n[0], n[1]);
        }
        return t;
      }
      let y = e && e === this.ownerID,
        x = y ? d : w(d);
      return (h
        ? a
          ? c === u - 1
            ? x.pop()
            : (x[c] = x.pop())
          : (x[c] = [r, i])
        : x.push([r, i]),
      y)
        ? ((this.entries = x), this)
        : new T(e, x);
    }
  }
  class P {
    constructor(e, t, n) {
      ((this.ownerID = e), (this.bitmap = t), (this.nodes = n));
    }
    ownerID;
    bitmap;
    nodes;
    get(e, t, n, r) {
      void 0 === t && (t = l(n));
      let i = 1 << ((0 === e ? t : t >>> e) & 31),
        o = this.bitmap;
      return (o & i) == 0 ? r : this.nodes[H(o & (i - 1))].get(e + 5, t, n, r);
    }
    update(e, t, n, r, i, o, s) {
      void 0 === n && (n = l(r));
      let a = (0 === t ? n : n >>> t) & 31,
        d = 1 << a,
        c = this.bitmap,
        u = (c & d) != 0;
      if (!u && i === b) return this;
      let h = H(c & (d - 1)),
        p = this.nodes,
        f = u ? p[h] : void 0,
        g = R(f, e, t + 5, n, r, i, o, s);
      if (g === f) return this;
      if (!u && g && p.length >= Y) {
        var m = e,
          y = p,
          x = c,
          v = a,
          w = g;
        let t = 0,
          n = Array(32);
        for (let e = 0; 0 !== x; e++, x >>>= 1) n[e] = 1 & x ? y[t++] : void 0;
        return ((n[v] = w), new E(m, t + 1, n));
      }
      if (u && !g && 2 === p.length && N(p[1 ^ h])) return p[1 ^ h];
      if (u && g && 1 === p.length && N(g)) return g;
      let S = e && e === this.ownerID,
        k = u ? (g ? c : c ^ d) : c | d,
        C = u
          ? g
            ? U(p, h, g, S)
            : (function (e, t, n) {
                let r = e.length - 1;
                if (n && t === r) return (e.pop(), e);
                let i = Array(r),
                  o = 0;
                for (let n = 0; n < r; n++) (n === t && (o = 1), (i[n] = e[n + o]));
                return i;
              })(p, h, S)
          : (function (e, t, n, r) {
              let i = e.length + 1;
              if (r && t + 1 === i) return ((e[t] = n), e);
              let o = Array(i),
                s = 0;
              for (let r = 0; r < i; r++) r === t ? ((o[r] = n), (s = -1)) : (o[r] = e[r + s]);
              return o;
            })(p, h, g, S);
      return S ? ((this.bitmap = k), (this.nodes = C), this) : new P(e, k, C);
    }
  }
  class E {
    constructor(e, t, n) {
      ((this.ownerID = e), (this.count = t), (this.nodes = n));
    }
    ownerID;
    count;
    nodes;
    get(e, t, n, r) {
      void 0 === t && (t = l(n));
      let i = (0 === e ? t : t >>> e) & 31,
        o = this.nodes[i];
      return o ? o.get(e + 5, t, n, r) : r;
    }
    update(e, t, n, r, i, o, s) {
      void 0 === n && (n = l(r));
      let a = (0 === t ? n : n >>> t) & 31,
        d = i === b,
        c = this.nodes,
        u = c[a];
      if (d && !u) return this;
      let h = R(u, e, t + 5, n, r, i, o, s);
      if (h === u) return this;
      let p = this.count;
      if (u) {
        if (!h && --p < K)
          return (function (e, t, n, r) {
            let i = 0,
              o = 0,
              s = Array(n);
            for (let e = 0, n = 1, a = t.length; e < a; e++, n <<= 1) {
              let a = t[e];
              void 0 !== a && e !== r && ((i |= n), (s[o++] = a));
            }
            return new P(e, i, s);
          })(e, c, p, a);
      } else p++;
      let f = e && e === this.ownerID,
        g = U(c, a, h, f);
      return f ? ((this.count = p), (this.nodes = g), this) : new E(e, p, g);
    }
  }
  class _ {
    constructor(e, t, n) {
      ((this.ownerID = e), (this.keyHash = t), (this.entries = n));
    }
    ownerID;
    keyHash;
    entries;
    get(e, t, n, r) {
      let i = this.entries;
      for (let e = 0, t = i.length; e < t; e++) if (S(n, i[e][0])) return i[e][1];
      return r;
    }
    update(e, t, n, r, i, o, s) {
      void 0 === n && (n = l(r));
      let a = i === b;
      if (n !== this.keyHash) return a ? this : (v(s), v(o), B(this, e, t, n, [r, i]));
      let d = this.entries,
        c = 0,
        u = d.length;
      for (; c < u && !S(r, d[c][0]); c++);
      let h = c < u;
      if (h ? d[c][1] === i : a) return this;
      if ((v(s), (a || !h) && v(o), a && 2 === u)) return new I(e, this.keyHash, d[1 ^ c]);
      let p = e && e === this.ownerID,
        f = p ? d : w(d);
      return (h
        ? a
          ? c === u - 1
            ? f.pop()
            : (f[c] = f.pop())
          : (f[c] = [r, i])
        : f.push([r, i]),
      p)
        ? ((this.entries = f), this)
        : new _(e, this.keyHash, f);
    }
  }
  class I {
    constructor(e, t, n) {
      ((this.ownerID = e), (this.keyHash = t), (this.entry = n));
    }
    ownerID;
    keyHash;
    entry;
    get(e, t, n, r) {
      return S(n, this.entry[0]) ? this.entry[1] : r;
    }
    update(e, t, n, r, i, o, s) {
      let a = i === b,
        d = S(r, this.entry[0]);
      return (d ? i === this.entry[1] : a)
        ? this
        : (v(s), a)
          ? void v(o)
          : d
            ? e && e === this.ownerID
              ? ((this.entry[1] = i), this)
              : new I(e, this.keyHash, [r, i])
            : (v(o), B(this, e, t, l(r), [r, i]));
    }
  }
  class M {
    constructor(e, t, n) {
      ((this._type = t), (this._reverse = n), (this._stack = e._root && j(e._root)));
    }
    _type;
    _reverse;
    _stack;
    [Symbol.iterator]() {
      return this;
    }
    next() {
      let e = this._type,
        t = this._stack;
      for (; t; ) {
        let n,
          r = t.node,
          i = t.index++;
        if (r.entry) {
          if (0 === i) return A(e, r.entry);
        } else if ("entries" in r && r.entries) {
          if (i <= (n = r.entries.length - 1)) return A(e, r.entries[this._reverse ? n - i : i]);
        } else if (i <= (n = r.nodes.length - 1)) {
          let o = r.nodes[this._reverse ? n - i : i];
          if (o) {
            if (o.entry) return A(e, o.entry);
            t = this._stack = j(o, t);
          }
          continue;
        }
        t = this._stack = this._stack.__prev;
      }
      return { value: void 0, done: !0 };
    }
  }
  function A(e, t) {
    var n, r, i, o;
    let s;
    return (
      (n = e),
      (r = t[0]),
      (i = t[1]),
      (s = n === O ? r : n === z ? i : [r, i]),
      o ? (o.value = s) : (o = { value: s, done: !1 }),
      o
    );
  }
  function j(e, t) {
    return { node: e, index: 0, __prev: t };
  }
  let O = 0,
    z = 1,
    L = 2;
  function D(e, t, n, r) {
    let i = Object.create(C.prototype);
    return ((i.size = e), (i._root = t), (i.__ownerID = n), (i.__hash = r), (i.__altered = !1), i);
  }
  function $() {
    return r || (r = D(0));
  }
  function F(e, t, n) {
    let r, i;
    if (e._root) {
      let o = x(),
        s = x();
      if (((r = R(e._root, e.__ownerID, 0, void 0, t, n, o, s)), !s.value)) return e;
      i = e.size + (o.value ? (n === b ? -1 : 1) : 0);
    } else {
      if (n === b) return e;
      ((i = 1), (r = new T(e.__ownerID, [[t, n]])));
    }
    return e.__ownerID
      ? ((e.size = i), (e._root = r), (e.__hash = void 0), (e.__altered = !0), e)
      : r
        ? D(i, r)
        : $();
  }
  function R(e, t, n, r, i, o, s, a) {
    return e ? e.update(t, n, r, i, o, s, a) : o === b ? e : (v(a), v(s), new I(t, r, [i, o]));
  }
  function N(e) {
    return e.constructor === I || e.constructor === _;
  }
  function B(e, t, n, r, i) {
    let o;
    if (e.keyHash === r) return new _(t, r, [e.entry, i]);
    let s = (0 === n ? e.keyHash : e.keyHash >>> n) & 31,
      a = (0 === n ? r : r >>> n) & 31,
      l = s === a ? [B(e, t, n + 5, r, i)] : ((o = new I(t, r, i)), s < a ? [e, o] : [o, e]);
    return new P(t, (1 << s) | (1 << a), l);
  }
  function H(e) {
    return (
      (e -= (e >> 1) & 0x55555555),
      (e = ((e = (0x33333333 & e) + ((e >> 2) & 0x33333333)) + (e >> 4)) & 0xf0f0f0f),
      (e += e >> 8),
      127 & (e += e >> 16)
    );
  }
  function U(e, t, n, r) {
    let i = r ? e : w(e);
    return ((i[t] = n), i);
  }
  let W = 8,
    Y = 16,
    K = 8;
  class V {
    constructor(e, t) {
      this.name = e;
      let n = $();
      (t &&
        (n = n.withMutations((n) => {
          for (let [r, i] of t) n.set(r, (0, o.eU)(`${e}:${String(r)}`, i));
        })),
        (this.atoms = (0, o.eU)(`${e}:atoms`, n)));
    }
    name;
    atoms;
    getAtom(e) {
      let t = this.atoms.__unsafe__getWithoutCapture().get(e);
      return t || void this.atoms.get();
    }
    get(e) {
      let t = this.getAtom(e)?.get();
      return ((0, i.vA)(t !== o.UP), t);
    }
    __unsafe__getWithoutCapture(e) {
      let t = this.atoms.__unsafe__getWithoutCapture().get(e);
      if (!t) return;
      let n = t.__unsafe__getWithoutCapture();
      return ((0, i.vA)(n !== o.UP), n);
    }
    has(e) {
      let t = this.getAtom(e);
      return !!t && t.get() !== o.UP;
    }
    __unsafe__hasWithoutCapture(e) {
      let t = this.atoms.__unsafe__getWithoutCapture().get(e);
      return !!t && ((0, i.vA)(t.__unsafe__getWithoutCapture() !== o.UP), !0);
    }
    set(e, t) {
      let n = this.atoms.__unsafe__getWithoutCapture().get(e);
      return (
        n
          ? n.set(t)
          : this.atoms.update((n) => n.set(e, (0, o.eU)(`${this.name}:${String(e)}`, t))),
        this
      );
    }
    getOrInsert(e, t) {
      return this.getOrInsertComputed(e, () => t);
    }
    getOrInsertComputed(e, t) {
      let n = this.getAtom(e);
      if (n) {
        let e = n.get();
        if (e !== o.UP) return e;
      }
      let r = t(e);
      return (this.set(e, r), r);
    }
    update(e, t) {
      let n = this.atoms.__unsafe__getWithoutCapture().get(e);
      if (!n) throw Error(`AtomMap: key ${e} not found`);
      let r = n.__unsafe__getWithoutCapture();
      ((0, i.vA)(r !== o.UP), n.set(t(r)));
    }
    delete(e) {
      let t = this.atoms.__unsafe__getWithoutCapture().get(e);
      return (
        !!t &&
        ((0, o.hL)(() => {
          (t.set(o.UP), this.atoms.update((t) => t.delete(e)));
        }),
        !0)
      );
    }
    deleteMany(e) {
      return (0, o.hL)(() => {
        let t = [],
          n = this.atoms.get().withMutations((n) => {
            for (let r of e) {
              let e = n.get(r);
              if (!e) continue;
              let s = e.get();
              ((0, i.vA)(s !== o.UP), t.push([r, s]), n.delete(r), e.set(o.UP));
            }
          });
        return (t.length && this.atoms.set(n), t);
      });
    }
    clear() {
      return (0, o.hL)(() => {
        for (let e of this.atoms.__unsafe__getWithoutCapture().values()) e.set(o.UP);
        this.atoms.set($());
      });
    }
    *entries() {
      for (let [e, t] of this.atoms.get()) {
        let n = t.get();
        n !== o.UP && (yield [e, n]);
      }
    }
    *keys() {
      for (let [e, t] of this.atoms.get()) t.__unsafe__getWithoutCapture() !== o.UP && (yield e);
    }
    *values() {
      for (let e of this.atoms.get().values()) {
        let t = e.get();
        t !== o.UP && (yield t);
      }
    }
    get size() {
      return this.atoms.get().size;
    }
    forEach(e, t) {
      for (let [n, r] of this.entries()) e.call(t, r, n, this);
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    [Symbol.toStringTag] = "AtomMap";
  }
  class X {
    constructor(e, t) {
      this.name = e;
      let n = t ? Array.from(t, (e) => [e, e]) : void 0;
      this.map = new V(e, n);
    }
    name;
    map;
    add(e) {
      return (this.map.set(e, e), this);
    }
    clear() {
      this.map.clear();
    }
    delete(e) {
      return this.map.delete(e);
    }
    forEach(e, t) {
      for (let n of this) e.call(t, n, n, this);
    }
    has(e) {
      return this.map.has(e);
    }
    get size() {
      return this.map.size;
    }
    entries() {
      return this.map.entries();
    }
    keys() {
      return this.map.keys();
    }
    values() {
      return this.map.keys();
    }
    [Symbol.iterator]() {
      return this.map.keys();
    }
    [Symbol.toStringTag] = "AtomSet";
  }
  let q = !1;
  try {
    q = !1;
  } catch (e) {}
  try {
    q =
      q ||
      (void 0).DEV ||
      (void 0).TEST ||
      "development" === (void 0).MODE ||
      "test" === (void 0).MODE;
  } catch (e) {}
  function G(e) {
    if (!q) return e;
    let t = Object.getPrototypeOf(e);
    if (t && !(Array.isArray(e) || t === Object.prototype || null === t || t === i.DM))
      throw (
        console.error("cannot include non-js data in a record", e),
        Error("cannot include non-js data in a record")
      );
    if (Object.isFrozen(e)) return e;
    for (let t of Object.getOwnPropertyNames(e)) {
      let n = e[t];
      n && "object" == typeof n && G(n);
    }
    return Object.freeze(e);
  }
  class J {
    constructor(e) {
      this.previousValue = e;
    }
    previousValue;
    nextValue;
    diff;
    get() {
      let e = this.diff?.removed?.size ?? 0,
        t = this.diff?.added?.size ?? 0;
      if (0 !== e || 0 !== t)
        return (
          0 === t && delete this.diff.added,
          0 === e && delete this.diff.removed,
          { value: this.nextValue, diff: this.diff }
        );
    }
    _add(e, t) {
      ((this.nextValue ??= new Set(this.previousValue)),
        this.nextValue.add(e),
        (this.diff ??= {}),
        t
          ? this.diff.removed?.delete(e)
          : ((this.diff.added ??= new Set()), this.diff.added.add(e)));
    }
    add(e) {
      let t = this.previousValue.has(e);
      if (t) {
        if (!this.diff?.removed?.has(e)) return;
        return this._add(e, t);
      }
      this.nextValue?.has(e) || this._add(e, t);
    }
    _remove(e, t) {
      ((this.nextValue ??= new Set(this.previousValue)),
        this.nextValue.delete(e),
        (this.diff ??= {}),
        t
          ? ((this.diff.removed ??= new Set()), this.diff.removed.add(e))
          : this.diff.added?.delete(e));
    }
    remove(e) {
      let t = this.previousValue.has(e);
      if (!t) {
        if (!this.diff?.added?.has(e)) return;
        return this._remove(e, t);
      }
      this.diff?.removed?.has(e) || this._remove(e, t);
    }
  }
  function Z({ sequence: e, sequenceId: t, retroactive: n = !0 }) {
    let r = {
      sequenceId: t,
      retroactive: n,
      sequence: (function (e) {
        let t = [];
        for (let n = e.length - 1; n >= 0; n--) {
          let r = e[n];
          if ("id" in r) t.unshift(r);
          else {
            let e = r.dependsOn,
              n = t[0];
            n && (t[0] = { ...n, dependsOn: e.concat(n.dependsOn ?? []) });
          }
        }
        return t;
      })(e),
    };
    return (er(r), r);
  }
  function Q(e, t) {
    return Object.fromEntries((0, i.iA)(t).map(([t, n]) => [t, `${e}/${n}`]));
  }
  function ee(e) {
    return Z({
      sequenceId: e.sequenceId,
      retroactive: e.retroactive ?? !0,
      sequence: e.sequence.map((t) => ({
        ...t,
        scope: "record",
        filter: (n) =>
          n.typeName === e.recordType && (t.filter?.(n) ?? !0) && (e.filter?.(n) ?? !0),
      })),
    });
  }
  function et(e) {
    let [t, n] = e.split("/");
    return { sequenceId: t, version: parseInt(n) };
  }
  function en(e, t) {
    (t &&
      (0, i.vA)(
        e.startsWith(t + "/"),
        `Every migration in sequence '${t}' must have an id starting with '${t}/'. Got invalid id: '${e}'`,
      ),
      (0, i.vA)(e.match(/^(.*?)\/(0|[1-9]\d*)$/), `Invalid migration id: '${e}'`));
  }
  function er(e) {
    if (
      ((0, i.vA)(
        !e.sequenceId.includes("/"),
        `sequenceId cannot contain a '/', got ${e.sequenceId}`,
      ),
      (0, i.vA)(e.sequenceId.length, "sequenceId must be a non-empty string"),
      0 === e.sequence.length)
    )
      return;
    en(e.sequence[0].id, e.sequenceId);
    let t = et(e.sequence[0].id).version;
    (0, i.vA)(
      1 === t,
      `Expected the first migrationId to be '${e.sequenceId}/1' but got '${e.sequence[0].id}'`,
    );
    for (let n = 1; n < e.sequence.length; n++) {
      let r = e.sequence[n].id;
      en(r, e.sequenceId);
      let o = et(r).version;
      ((0, i.vA)(
        o === t + 1,
        `Migration id numbers must increase in increments of 1, expected ${e.sequenceId}/${t + 1} but got '${e.sequence[n].id}'`,
      ),
        (t = o));
    }
  }
  let ei = "target-version-too-old",
    eo = "migration-error";
  function es() {
    return { added: {}, updated: {}, removed: {} };
  }
  function ea(e) {
    let t = { added: { ...e.removed }, removed: { ...e.added }, updated: {} };
    for (let [n, r] of (0, i.Ic)(e.updated)) t.updated[n.id] = [r, n];
    return t;
  }
  function el(e) {
    return !ed(e.added) && !ed(e.updated) && !ed(e.removed);
  }
  function ed(e) {
    for (let t in e) return !0;
    return !1;
  }
  function ec(e, t) {
    if (t?.mutateFirstDiff) {
      let t = e[0];
      if (!t) return es();
      for (let e in t.updated) {
        let [n, r] = t.updated[e];
        t.updated[e] = [n, r];
      }
      return (eu(t, e, 1), t);
    }
    let n = { added: {}, removed: {}, updated: {} };
    return (eu(n, e), n);
  }
  function eu(e, t, n = 0) {
    eh(e, t, n);
  }
  function eh(e, t, n, r) {
    let i = 0,
      o = void 0 !== r;
    for (let s = n; s < t.length; s++) {
      let n = t[s],
        a = ed(e.removed);
      for (let t in n.added) {
        let s = n.added[t];
        if (void 0 === r || s.typeName === r)
          if (a && e.removed[t]) {
            let n = e.removed[t];
            (delete e.removed[t], o && i--, n !== s && ((e.updated[t] = [n, s]), o && i++));
          } else (o && !e.added[t] && i++, (e.added[t] = s));
      }
      let l = ed(e.added);
      for (let t in n.updated) {
        let s = n.updated[t][1];
        if (void 0 !== r && s.typeName !== r) continue;
        if (l && e.added[t]) {
          ((e.added[t] = s),
            o && e.updated[t] && i--,
            delete e.updated[t],
            a && (o && e.removed[t] && i--, delete e.removed[t]));
          continue;
        }
        let d = e.updated[t];
        if (d) {
          ((d[1] = s), a && (o && e.removed[t] && i--, delete e.removed[t]));
          continue;
        }
        ((e.updated[t] = [n.updated[t][0], s]),
          o && i++,
          a && (o && e.removed[t] && i--, delete e.removed[t]));
      }
      for (let t in n.removed)
        (void 0 === r || n.removed[t].typeName === r) &&
          (e.added[t]
            ? (delete e.added[t], o && i--)
            : e.updated[t]
              ? ((e.removed[t] = e.updated[t][0]), delete e.updated[t])
              : (o && !e.removed[t] && i++, (e.removed[t] = n.removed[t])));
    }
    return i;
  }
  class ep {
    constructor(e, t) {
      ((this.typeName = e),
        (this.createDefaultProperties = t.createDefaultProperties),
        (this.validator = t.validator ?? { validate: (e) => e }),
        (this.scope = t.scope ?? "document"),
        (this.ephemeralKeys = t.ephemeralKeys));
      let n = new Set();
      if (t.ephemeralKeys) for (let [e, r] of (0, i.iA)(t.ephemeralKeys)) r && n.add(e);
      this.ephemeralKeySet = n;
    }
    typeName;
    createDefaultProperties;
    validator;
    ephemeralKeys;
    ephemeralKeySet;
    scope;
    create(e) {
      let t = { ...this.createDefaultProperties(), id: e.id ?? this.createId() };
      for (let [n, r] of (0, i.iA)(e)) void 0 !== r && (t[n] = r);
      return ((t.typeName = this.typeName), t);
    }
    clone(e) {
      return { ...(0, i.pN)(e), id: this.createId() };
    }
    createId(e) {
      return this.typeName + ":" + (e ?? (0, i.NF)());
    }
    parseId(e) {
      if (!this.isId(e)) throw Error(`ID "${e}" is not a valid ID for type "${this.typeName}"`);
      return e.slice(this.typeName.length + 1);
    }
    isInstance(e) {
      return e?.typeName === this.typeName;
    }
    isId(e) {
      if (!e) return !1;
      for (let t = 0; t < this.typeName.length; t++) if (e[t] !== this.typeName[t]) return !1;
      return ":" === e[this.typeName.length];
    }
    withDefaultProperties(e) {
      return new ep(this.typeName, {
        createDefaultProperties: e,
        validator: this.validator,
        scope: this.scope,
        ephemeralKeys: this.ephemeralKeys,
      });
    }
    validate(e, t) {
      return t && this.validator.validateUsingKnownGoodVersion
        ? this.validator.validateUsingKnownGoodVersion(t, e)
        : this.validator.validate(e);
    }
  }
  function ef(e, t) {
    return new ep(e, {
      createDefaultProperties: () => ({}),
      validator: t.validator,
      scope: t.scope,
      ephemeralKeys: t.ephemeralKeys,
    });
  }
  function eg(e) {
    return "object" == typeof e && null !== e && ("eq" in e || "neq" in e || "gt" in e);
  }
  function em(e, t) {
    for (let [n, r] of Object.entries(e)) {
      let e = t[n];
      if (eg(r)) {
        if (
          ("eq" in r && e !== r.eq) ||
          ("neq" in r && (e === r.neq || void 0 === e)) ||
          ("gt" in r && ("number" != typeof e || e <= r.gt))
        )
          return !1;
        continue;
      }
      if ("object" != typeof e || null === e || !em(r, e)) return !1;
    }
    return !0;
  }
  function ey(e, t, n) {
    let r = (function e(t, n = "") {
        let r = [];
        for (let [i, o] of Object.entries(t)) {
          let t = n ? `${n}\\${i}` : i;
          eg(o)
            ? r.push({ path: t, matcher: o })
            : "object" == typeof o && null !== o && r.push(...e(o, t));
        }
        return r;
      })(n),
      o = (0, i._e)(r.map(({ path: e }) => [e, new Set()]));
    for (let { path: n, matcher: i } of r) {
      let r = e.index(t, n);
      if ("eq" in i) {
        let e = r.get().get(i.eq);
        if (e) for (let t of e) o[n].add(t);
      } else if ("neq" in i) {
        for (let [e, t] of r.get()) if (e !== i.neq) for (let e of t) o[n].add(e);
      } else if ("gt" in i) {
        for (let [e, t] of r.get())
          if ("number" == typeof e && e > i.gt) for (let e of t) o[n].add(e);
      }
      if (0 === o[n].size) return new Set();
    }
    return (function (e) {
      if (0 === e.length) return new Set();
      let t = e[0],
        n = e.slice(1),
        r = new Set();
      for (let e of t) n.every((t) => t.has(e)) && r.add(e);
      return r;
    })((0, i.Ic)(o));
  }
  class eb {
    constructor(e, t) {
      ((this.recordMap = e), (this.history = t));
    }
    recordMap;
    history;
    indexCache = new Map();
    historyCache = new Map();
    getAllIdsForType(e) {
      let t = new Set();
      for (let n of this.recordMap.values()) n.typeName === e && t.add(n.id);
      return t;
    }
    getRecordById(e, t) {
      let n = this.recordMap.get(t);
      if (n && n.typeName === e) return n;
    }
    getNestedValue(e, t) {
      let n = e;
      for (let e of t) {
        if (null == n || "object" != typeof n) return;
        n = n[e];
      }
      return n;
    }
    filterHistory(e) {
      if (this.historyCache.has(e)) return this.historyCache.get(e);
      let t = (0, o.EW)(
        "filterHistory:" + e,
        (t, n) => {
          if ((0, o._O)(t)) return this.history.get();
          let r = Math.max(this.history.get(), t + 1),
            i = this.history.getDiffSince(n);
          if (i === o.c2) return r;
          let s = { added: {}, removed: {}, updated: {} };
          return eh(s, i, 0, e) ? (0, o._D)(r, s) : t;
        },
        { historyLength: 100 },
      );
      return (this.historyCache.set(e, t), t);
    }
    index(e, t) {
      let n = e + ":" + t;
      if (this.indexCache.has(n)) return this.indexCache.get(n);
      let r = this.__uncached_createIndex(e, t);
      return (this.indexCache.set(n, r), r);
    }
    __uncached_createIndex(e, t) {
      let n = this.filterHistory(e),
        r = t.split("\\"),
        s = r.length > 1 ? (e) => this.getNestedValue(e, r) : (e) => e[t],
        a = () => {
          n.get();
          let t = new Map();
          for (let n of this.recordMap.values())
            if (n.typeName === e) {
              let e = s(n);
              void 0 !== e && (t.has(e) || t.set(e, new Set()), t.get(e).add(n.id));
            }
          return t;
        };
      return (0, o.EW)(
        "index:" + e + ":" + t,
        (t, r) => {
          let l, d;
          if ((0, o._O)(t)) return a();
          let c = n.getDiffSince(r);
          if (c === o.c2) return a();
          let u = new Map(),
            h = (e, n) => {
              let r = u.get(e);
              (r || (r = new J(t.get(e) ?? new Set())), r.add(n), u.set(e, r));
            },
            p = (e, n) => {
              let r = u.get(e);
              (r || (r = new J(t.get(e) ?? new Set())), r.remove(n), u.set(e, r));
            };
          for (let t of c) {
            for (let n of (0, i.Ic)(t.added))
              if (n.typeName === e) {
                let e = s(n);
                void 0 !== e && h(e, n.id);
              }
            for (let [n, r] of (0, i.Ic)(t.updated))
              if (r.typeName === e) {
                let e = s(n),
                  t = s(r);
                e !== t && (void 0 !== e && p(e, r.id), void 0 !== t && h(t, r.id));
              }
            for (let n of (0, i.Ic)(t.removed))
              if (n.typeName === e) {
                let e = s(n);
                void 0 !== e && p(e, n.id);
              }
          }
          for (let [e, n] of u) {
            let r = n.get();
            r &&
              (l || (l = new Map(t)),
              d || (d = new Map()),
              0 === r.value.size ? l.delete(e) : l.set(e, r.value),
              d.set(e, r.diff));
          }
          return l && d ? (0, o._D)(l, d) : t;
        },
        { historyLength: 100 },
      );
    }
    record(e, t = () => ({}), n = "record:" + e + ":" + t.toString()) {
      let r = this.ids(e, t, n);
      return (0, o.EW)(n, () => {
        for (let e of r.get()) return this.recordMap.get(e);
      });
    }
    records(e, t = () => ({}), n = "records:" + e + ":" + t.toString()) {
      let r = this.ids(e, t, "ids:" + n);
      return (0, o.EW)(n, () => Array.from(r.get(), (e) => this.recordMap.get(e)), {
        isEqual: i.vq,
      });
    }
    ids(e, t = () => ({}), n = "ids:" + e + ":" + t.toString()) {
      let r = this.filterHistory(e),
        s = () => {
          r.get();
          let n = t();
          return ed(n) ? ey(this, e, n) : this.getAllIdsForType(e);
        },
        a = (e) => {
          let t = s(),
            n = (function (e, t) {
              let n = {};
              for (let r of t) e.has(r) || ((n.added ??= new Set()), n.added.add(r));
              for (let r of e) t.has(r) || ((n.removed ??= new Set()), n.removed.add(r));
              return n.added || n.removed ? n : void 0;
            })(e, t);
          return n ? (0, o._D)(t, n) : e;
        },
        l = (0, o.EW)("ids_query:" + n, () => t(), { isEqual: i.n4 });
      return (0, o.EW)(
        "query:" + n,
        (t, n) => {
          let d = l.get();
          if ((0, o._O)(t)) return s();
          if (n < l.lastChangedEpoch) return a(t);
          let c = r.getDiffSince(n);
          if (c === o.c2) return a(t);
          let u = new J(t);
          for (let t of c) {
            for (let n of (0, i.Ic)(t.added)) n.typeName === e && em(d, n) && u.add(n.id);
            for (let [n, r] of (0, i.Ic)(t.updated))
              r.typeName === e && (em(d, r) ? u.add(r.id) : u.remove(r.id));
            for (let n of (0, i.Ic)(t.removed)) n.typeName === e && u.remove(n.id);
          }
          let h = u.get();
          return h ? (0, o._D)(h.value, h.diff) : t;
        },
        { historyLength: 50 },
      );
    }
    exec(e, t) {
      let n = ey(this, e, t);
      return 0 === n.size ? o.Ml : Array.from(n, (e) => this.recordMap.get(e));
    }
  }
  class ex {
    constructor(e) {
      this.store = e;
    }
    store;
    _beforeCreateHandlers = {};
    _afterCreateHandlers = {};
    _beforeChangeHandlers = {};
    _afterChangeHandlers = {};
    _beforeDeleteHandlers = {};
    _afterDeleteHandlers = {};
    _operationCompleteHandlers = [];
    _isEnabled = !0;
    addHandler(e, t, n) {
      return (
        (e[t] = [...(e[t] ?? []), n]),
        () => {
          e[t] = ev(e[t] ?? [], n);
        }
      );
    }
    isEnabled() {
      return this._isEnabled;
    }
    setIsEnabled(e) {
      this._isEnabled = e;
    }
    handleBeforeCreate(e, t) {
      if (!this._isEnabled) return e;
      let n = this._beforeCreateHandlers[e.typeName];
      if (n) {
        let r = e;
        for (let e of n) r = e(r, t);
        return r;
      }
      return e;
    }
    handleAfterCreate(e, t) {
      if (!this._isEnabled) return;
      let n = this._afterCreateHandlers[e.typeName];
      if (n) for (let r of n) r(e, t);
    }
    handleBeforeChange(e, t, n) {
      if (!this._isEnabled) return t;
      let r = this._beforeChangeHandlers[t.typeName];
      if (r) {
        let i = t;
        for (let t of r) i = t(e, i, n);
        return i;
      }
      return t;
    }
    handleAfterChange(e, t, n) {
      if (!this._isEnabled) return;
      let r = this._afterChangeHandlers[t.typeName];
      if (r) for (let i of r) i(e, t, n);
    }
    handleBeforeDelete(e, t) {
      if (!this._isEnabled) return !0;
      let n = this._beforeDeleteHandlers[e.typeName];
      if (n) {
        for (let r of n) if (!1 === r(e, t)) return !1;
      }
      return !0;
    }
    handleAfterDelete(e, t) {
      if (!this._isEnabled) return;
      let n = this._afterDeleteHandlers[e.typeName];
      if (n) for (let r of n) r(e, t);
    }
    handleOperationComplete(e) {
      if (this._isEnabled) for (let t of this._operationCompleteHandlers) t(e);
    }
    register(e) {
      let t = [];
      for (let [n, r] of Object.entries(e))
        (r?.beforeCreate && t.push(this.registerBeforeCreateHandler(n, r.beforeCreate)),
          r?.afterCreate && t.push(this.registerAfterCreateHandler(n, r.afterCreate)),
          r?.beforeChange && t.push(this.registerBeforeChangeHandler(n, r.beforeChange)),
          r?.afterChange && t.push(this.registerAfterChangeHandler(n, r.afterChange)),
          r?.beforeDelete && t.push(this.registerBeforeDeleteHandler(n, r.beforeDelete)),
          r?.afterDelete && t.push(this.registerAfterDeleteHandler(n, r.afterDelete)));
      return () => {
        for (let e of t) e();
      };
    }
    registerBeforeCreateHandler(e, t) {
      return this.addHandler(this._beforeCreateHandlers, e, t);
    }
    registerAfterCreateHandler(e, t) {
      return this.addHandler(this._afterCreateHandlers, e, t);
    }
    registerBeforeChangeHandler(e, t) {
      return this.addHandler(this._beforeChangeHandlers, e, t);
    }
    registerAfterChangeHandler(e, t) {
      return this.addHandler(this._afterChangeHandlers, e, t);
    }
    registerBeforeDeleteHandler(e, t) {
      return this.addHandler(this._beforeDeleteHandlers, e, t);
    }
    registerAfterDeleteHandler(e, t) {
      return this.addHandler(this._afterDeleteHandlers, e, t);
    }
    registerOperationCompleteHandler(e) {
      return (
        (this._operationCompleteHandlers = [...this._operationCompleteHandlers, e]),
        () => {
          this._operationCompleteHandlers = ev(this._operationCompleteHandlers, e);
        }
      );
    }
  }
  function ev(e, t) {
    let n = e.indexOf(t);
    return n < 0 ? e : [...e.slice(0, n), ...e.slice(n + 1)];
  }
  class ew {
    id;
    records;
    history = (0, o.eU)("history", 0, { historyLength: 1e3 });
    query;
    listeners = new Set();
    historyAccumulator = new eS();
    historyReactor;
    cancelHistoryReactor = null;
    schema;
    props;
    scopedTypes;
    sideEffects = new ex(this);
    constructor(e) {
      let { initialData: t, schema: n, id: r } = e;
      ((this.id = r ?? (0, i.NF)()),
        (this.schema = n),
        (this.props = e.props),
        t
          ? (this.records = new V(
              "store",
              (0, i.iA)(t).map(([e, t]) => [
                e,
                G(this.schema.validateRecord(this, t, "initialize", null)),
              ]),
            ))
          : (this.records = new V("store")),
        (this.query = new eb(this.records, this.history)),
        (this.historyReactor = (0, o.Px)(
          "Store.historyReactor",
          () => {
            (this.history.get(), this._flushHistory());
          },
          { scheduleEffect: (e) => (this.cancelHistoryReactor = (0, i.Uo)(e)) },
        )));
      let s = { document: new Set(), session: new Set(), presence: new Set() };
      for (let e of (0, i.Ic)(this.schema.types)) s[e.scope].add(e.typeName);
      this.scopedTypes = s;
    }
    _flushHistory() {
      if (this.historyAccumulator.hasChanges()) {
        let e = this.historyAccumulator.flush(),
          t = [];
        for (let { changes: n, source: r } of e) {
          let e = new Map();
          for (let { onHistory: i, filters: o } of this.listeners) {
            if ("all" !== o.source && o.source !== r) continue;
            let s = n;
            if ("all" !== o.scope) {
              e.has(o.scope) || e.set(o.scope, this.filterChangesByScope(n, o.scope));
              let t = e.get(o.scope);
              if (!t) continue;
              s = t;
            }
            try {
              i({ changes: s, source: r });
            } catch (e) {
              t.push(e);
            }
          }
        }
        if (t.length > 0) throw t[0];
      }
    }
    dispose() {
      try {
        this._flushHistory();
      } finally {
        this.cancelHistoryReactor?.();
      }
    }
    filterChangesByScope(e, t) {
      let n = {
        added: (0, i.J2)(e.added, (e, n) => this.scopedTypes[t].has(n.typeName)),
        updated: (0, i.J2)(e.updated, (e, n) => this.scopedTypes[t].has(n[1].typeName)),
        removed: (0, i.J2)(e.removed, (e, n) => this.scopedTypes[t].has(n.typeName)),
      };
      return el(n) ? null : n;
    }
    updateHistory(e) {
      (this.historyAccumulator.add({
        changes: e,
        source: this.isMergingRemoteChanges ? "remote" : "user",
      }),
        0 === this.listeners.size && this.historyAccumulator.clear(),
        this.history.set(this.history.get() + 1, e));
    }
    validate(e) {
      this.allRecords().forEach((t) => this.schema.validateRecord(this, t, e, null));
    }
    put(e, t) {
      this.atomic(() => {
        let n,
          r = {},
          i = {},
          o = !1,
          s = this.isMergingRemoteChanges ? "remote" : "user";
        for (let a = 0, l = e.length; a < l; a++) {
          n = e[a];
          let l = this.records.__unsafe__getWithoutCapture(n.id);
          if (l) {
            n = this.sideEffects.handleBeforeChange(l, n, s);
            let e = this.schema.validateRecord(this, n, t ?? "updateRecord", l);
            if (e === l) continue;
            ((n = G(e)),
              this.records.set(n.id, n),
              (o = !0),
              (r[n.id] = [l, n]),
              this.addDiffForAfterEvent(l, n));
          } else
            ((n = this.sideEffects.handleBeforeCreate(n, s)),
              (o = !0),
              (i[(n = G((n = this.schema.validateRecord(this, n, t ?? "createRecord", null)))).id] =
                n),
              this.addDiffForAfterEvent(null, n),
              this.records.set(n.id, n));
        }
        o && this.updateHistory({ added: i, updated: r, removed: {} });
      });
    }
    remove(e) {
      this.atomic(() => {
        let t = new Set(e),
          n = this.isMergingRemoteChanges ? "remote" : "user";
        if (this.sideEffects.isEnabled())
          for (let r of e) {
            let e = this.records.__unsafe__getWithoutCapture(r);
            e && !1 === this.sideEffects.handleBeforeDelete(e, n) && t.delete(r);
          }
        let r = this.records.deleteMany(t);
        if (0 === r.length) return;
        let i = {};
        for (let [e, t] of r) ((i[e] = t), this.addDiffForAfterEvent(t, null));
        this.updateHistory({ added: {}, updated: {}, removed: i });
      });
    }
    get(e) {
      return this.records.get(e);
    }
    unsafeGetWithoutCapture(e) {
      return this.records.__unsafe__getWithoutCapture(e);
    }
    serialize(e = "document") {
      let t = {};
      for (let [n, r] of this.records)
        ("all" === e || this.scopedTypes[e].has(r.typeName)) && (t[n] = r);
      return t;
    }
    getStoreSnapshot(e = "document") {
      return { store: this.serialize(e), schema: this.schema.serialize() };
    }
    migrateSnapshot(e) {
      let t = this.schema.migrateStoreSnapshot(e);
      if ("error" === t.type) throw Error(`Failed to migrate snapshot: ${t.reason}`);
      return { store: t.value, schema: this.schema.serialize() };
    }
    loadStoreSnapshot(e) {
      let t = this.schema.migrateStoreSnapshot(e);
      if ("error" === t.type) throw Error(`Failed to migrate snapshot: ${t.reason}`);
      let n = this.sideEffects.isEnabled();
      try {
        (this.sideEffects.setIsEnabled(!1),
          this.atomic(() => {
            (this.clear(), this.put(Object.values(t.value)), this.ensureStoreIsUsable());
          }, !1));
      } finally {
        this.sideEffects.setIsEnabled(n);
      }
    }
    allRecords() {
      return Array.from(this.records.values());
    }
    clear() {
      this.remove(Array.from(this.records.keys()));
    }
    update(e, t) {
      let n = this.unsafeGetWithoutCapture(e);
      n ? this.put([t(n)]) : console.error(`Record ${e} not found. This is probably an error`);
    }
    has(e) {
      return this.records.has(e);
    }
    listen(e, t) {
      this._flushHistory();
      let n = { onHistory: e, filters: { source: t?.source ?? "all", scope: t?.scope ?? "all" } };
      return (
        this.historyReactor.scheduler.isActivelyListening ||
          (this.historyReactor.start(), this.historyReactor.scheduler.execute()),
        this.listeners.add(n),
        () => {
          (this.listeners.delete(n), 0 === this.listeners.size && this.historyReactor.stop());
        }
      );
    }
    isMergingRemoteChanges = !1;
    mergeRemoteChanges(e) {
      if (this.isMergingRemoteChanges) return e();
      if (this._isInAtomicOp) throw Error("Cannot merge remote changes while in atomic operation");
      try {
        this.atomic(e, !0, !0);
      } finally {
        this.ensureStoreIsUsable();
      }
    }
    extractingChanges(e) {
      let t = [],
        n = this.historyAccumulator.addInterceptor((e) => t.push(e.changes));
      try {
        return ((0, o.hL)(e), ec(t));
      } finally {
        n();
      }
    }
    applyDiff(e, { runCallbacks: t = !0, ignoreEphemeralKeys: n = !1 } = {}) {
      this.atomic(() => {
        let t = (0, i.Ic)(e.added);
        for (let [r, o] of (0, i.Ic)(e.updated)) {
          let e = this.schema.getType(o.typeName);
          if (n && e.ephemeralKeySet.size) {
            let n = this.get(o.id);
            if (!n) {
              t.push(o);
              continue;
            }
            let r = null;
            for (let [t, s] of Object.entries(o))
              e.ephemeralKeySet.has(t) ||
                Object.is(s, (0, i.g5)(n, t)) ||
                (r || (r = { ...n }), (r[t] = s));
            for (let t of Object.keys(n))
              e.ephemeralKeySet.has(t) || Object.hasOwn(o, t) || (r || (r = { ...n }), delete r[t]);
            r && t.push(r);
          } else t.push(o);
        }
        let r = (0, i.w$)(e.removed);
        (t.length && this.put(t), r.length && this.remove(r));
      }, t);
    }
    createCache(e) {
      let t = new i.l();
      return {
        get: (n) => {
          let r = this.records.getAtom(n);
          if (r) return t.get(r, () => e(n, r)).get();
        },
      };
    }
    createComputedCache(e, t, n) {
      return this.createCache((r, i) => {
        let s = n?.areRecordsEqual
          ? (0, o.EW)(`${e}:${r}:isEqual`, () => i.get(), { isEqual: n.areRecordsEqual })
          : i;
        return (0, o.EW)(e + ":" + r, () => t(s.get()), { isEqual: n?.areResultsEqual });
      });
    }
    _integrityChecker;
    ensureStoreIsUsable() {
      this.atomic(() => {
        ((this._integrityChecker ??= this.schema.createIntegrityChecker(this)),
          this._integrityChecker?.());
      });
    }
    _isPossiblyCorrupted = !1;
    markAsPossiblyCorrupted() {
      this._isPossiblyCorrupted = !0;
    }
    isPossiblyCorrupted() {
      return this._isPossiblyCorrupted;
    }
    pendingAfterEvents = null;
    addDiffForAfterEvent(e, t) {
      if (
        ((0, i.vA)(this.pendingAfterEvents, "must be in event operation"),
        e === t || (e && t && (0, i.vA)(e.id === t.id), !e && !t))
      )
        return;
      let n = (e || t).id,
        r = this.pendingAfterEvents.get(n);
      r ? (r.after = t) : this.pendingAfterEvents.set(n, { before: e, after: t });
    }
    flushAtomicCallbacks(e) {
      let t = 0,
        n = e ? "remote" : "user";
      for (; this.pendingAfterEvents; ) {
        let e = this.pendingAfterEvents;
        if (((this.pendingAfterEvents = null), this.sideEffects.isEnabled())) {
          if (++t > 100) throw Error("Maximum store update depth exceeded, bailing out");
          for (let { before: t, after: r } of e.values())
            t && r && t !== r && !(0, i.n4)(t, r)
              ? this.sideEffects.handleAfterChange(t, r, n)
              : t && !r
                ? this.sideEffects.handleAfterDelete(t, n)
                : !t && r && this.sideEffects.handleAfterCreate(r, n);
          (this.pendingAfterEvents || this.sideEffects.handleOperationComplete(n), (n = "user"));
        }
      }
    }
    _isInAtomicOp = !1;
    atomic(e, t = !0, n = !1) {
      return (0, o.hL)(() => {
        if (this._isInAtomicOp) {
          this.pendingAfterEvents || (this.pendingAfterEvents = new Map());
          let r = this.sideEffects.isEnabled();
          (0, i.vA)(!n, "cannot call mergeRemoteChanges while in atomic operation");
          try {
            return (r && !t && this.sideEffects.setIsEnabled(!1), e());
          } finally {
            this.sideEffects.setIsEnabled(r);
          }
        }
        this.pendingAfterEvents = new Map();
        let r = this.sideEffects.isEnabled();
        (this.sideEffects.setIsEnabled(t && r),
          (this._isInAtomicOp = !0),
          n && (this.isMergingRemoteChanges = !0));
        try {
          let t = e();
          return ((this.isMergingRemoteChanges = !1), this.flushAtomicCallbacks(n), t);
        } finally {
          ((this.pendingAfterEvents = null),
            this.sideEffects.setIsEnabled(r),
            (this._isInAtomicOp = !1),
            (this.isMergingRemoteChanges = !1));
        }
      });
    }
    addHistoryInterceptor(e) {
      return this.historyAccumulator.addInterceptor((t) =>
        e(t, this.isMergingRemoteChanges ? "remote" : "user"),
      );
    }
  }
  class eS {
    _history = [];
    _interceptors = new Set();
    addInterceptor(e) {
      return (
        this._interceptors.add(e),
        () => {
          this._interceptors.delete(e);
        }
      );
    }
    add(e) {
      for (let t of (this._history.push(e), this._interceptors)) t(e);
    }
    flush() {
      let e = (function (e) {
        let t;
        if (0 === e.length) return [];
        let n = [],
          r = [e[0]];
        for (let i = 1, o = e.length; i < o; i++)
          ((t = e[i]), r[0].source !== t.source && (n.push(r), (r = [])), r.push(t));
        return (
          n.push(r),
          G(
            n.map((e) => ({
              source: e[0].source,
              changes: 1 === e.length ? e[0].changes : ec(e.map((e) => e.changes)),
            })),
          )
        );
      })(this._history);
      return ((this._history = []), e);
    }
    clear() {
      this._history = [];
    }
    hasChanges() {
      return this._history.length > 0;
    }
  }
  function ek(e, t, n) {
    let r = new i.l();
    return {
      get: (i, o) =>
        r
          .get(i, () => (i instanceof ew ? i : i.store).createComputedCache(e, (e) => t(i, e), n))
          .get(o),
    };
  }
  class eC {
    constructor(e, t) {
      for (let n of ((this.types = e), (this.options = t), t.migrations ?? []))
        ((0, i.vA)(
          !this.migrations[n.sequenceId],
          `Duplicate migration sequenceId ${n.sequenceId}`,
        ),
          er(n),
          (this.migrations[n.sequenceId] = n));
      let n = Object.values(this.migrations).flatMap((e) => e.sequence);
      for (let e of ((this.sortedMigrations = (function (e) {
        if (0 === e.length) return [];
        let t = new Map(e.map((e) => [e.id, e])),
          n = new Map(),
          r = new Map(),
          o = new Map();
        for (let t of e) (r.set(t.id, 0), n.set(t.id, new Set()), o.set(t.id, new Set()));
        for (let i of e) {
          let { version: e, sequenceId: s } = et(i.id),
            a = `${s}/${e - 1}`;
          if ((t.has(a) && (n.get(a).add(i.id), r.set(i.id, r.get(i.id) + 1)), i.dependsOn))
            for (let e of i.dependsOn) {
              if (!t.has(e)) continue;
              o.get(i.id).add(e);
              let s = n.get(e);
              s.has(i.id) || (s.add(i.id), r.set(i.id, r.get(i.id) + 1));
            }
        }
        let s = e.filter((e) => 0 === r.get(e.id)),
          a = [],
          l = new Set();
        for (; s.length > 0; ) {
          let e,
            i = -1 / 0;
          for (let t of s) {
            let r = 0;
            for (let e of n.get(t.id) || [])
              !l.has(e) && ((r += 1), o.get(e).has(t.id) && (r += 100));
            (r > i || (r === i && 0 > t.id.localeCompare(e?.id ?? ""))) && ((e = t), (i = r));
          }
          let d = e;
          for (let e of (s.splice(s.indexOf(d), 1), a.push(d), l.add(d.id), n.get(d.id) || []))
            l.has(e) || (r.set(e, r.get(e) - 1), 0 === r.get(e) && s.push(t.get(e)));
        }
        if (a.length !== e.length) {
          let t = e.filter((e) => !l.has(e.id));
          (0, i.vA)(!1, `Circular dependency in migrations: ${t[0].id}`);
        }
        return a;
      })(n)),
      this.sortedMigrations))
        if (e.dependsOn?.length)
          for (let t of e.dependsOn) {
            let r = n.find((e) => e.id === t);
            (0, i.vA)(r, `Migration '${e.id}' depends on missing migration '${t}'`);
          }
    }
    types;
    options;
    static create(e, t) {
      return new eC(e, t ?? {});
    }
    migrations = {};
    sortedMigrations;
    migrationCache = new WeakMap();
    validateRecord(e, t, n, r) {
      try {
        let e = (0, i.g5)(this.types, t.typeName);
        if (!e) throw Error(`Missing definition for record type ${t.typeName}`);
        return e.validate(t, r ?? void 0);
      } catch (i) {
        if (this.options.onValidationFailure)
          return this.options.onValidationFailure({
            store: e,
            record: t,
            phase: n,
            recordBefore: r,
            error: i,
          });
        throw i;
      }
    }
    getMigrationsSince(e) {
      let t = this.migrationCache.get(e);
      if (t) return t;
      let n = this.computeMigrationsSince(e);
      return (this.migrationCache.set(e, n), n);
    }
    computeMigrationsSince(e) {
      let t = (function (e) {
        if (e.schemaVersion > 2 || e.schemaVersion < 1) return i.Q7.err("Bad schema version");
        if (2 === e.schemaVersion) return i.Q7.ok(e);
        let t = { schemaVersion: 2, sequences: { "com.tldraw.store": e.storeVersion } };
        for (let [n, r] of Object.entries(e.recordVersions))
          if (((t.sequences[`com.tldraw.${n}`] = r.version), "subTypeKey" in r))
            for (let [e, i] of Object.entries(r.subTypeVersions))
              t.sequences[`com.tldraw.${n}.${e}`] = i;
        return i.Q7.ok(t);
      })(e);
      if (!t.ok) return t;
      let n = t.value,
        r = new Set(Object.keys(n.sequences).filter((e) => this.migrations[e]));
      for (let e in this.migrations)
        void 0 === n.sequences[e] && this.migrations[e].retroactive && r.add(e);
      if (0 === r.size) return i.Q7.ok([]);
      let o = new Set();
      for (let e of r) {
        let t = n.sequences[e];
        if (("number" != typeof t && this.migrations[e].retroactive) || 0 === t) {
          for (let t of this.migrations[e].sequence) o.add(t.id);
          continue;
        }
        let r = `${e}/${t}`,
          s = this.migrations[e].sequence.findIndex((e) => e.id === r);
        if (-1 === s) return i.Q7.err("Incompatible schema?");
        for (let t of this.migrations[e].sequence.slice(s + 1)) o.add(t.id);
      }
      return i.Q7.ok(this.sortedMigrations.filter(({ id: e }) => o.has(e)));
    }
    migratePersistedRecord(e, t, n = "up") {
      let r = this.getMigrationsSince(t);
      if (!r.ok)
        return (console.error("Error migrating record", r.error), { type: "error", reason: eo });
      let o = r.value;
      if (0 === o.length) return { type: "success", value: e };
      if (!o.every((e) => "record" === e.scope))
        return { type: "error", reason: "down" === n ? ei : "target-version-too-new" };
      if ("down" === n) {
        if (!o.every((e) => "record" === e.scope && e.down)) return { type: "error", reason: ei };
        o = o.slice().reverse();
      }
      e = (0, i.pN)(e);
      try {
        for (let t of o) {
          if ("store" === t.scope || "storage" === t.scope) throw Error();
          if (!(!t.filter || t.filter(e))) continue;
          let r = t[n](e);
          r && (e = (0, i.pN)(r));
        }
      } catch (e) {
        return (console.error("Error migrating record", e), { type: "error", reason: eo });
      }
      return { type: "success", value: e };
    }
    migrateStorage(e) {
      let t = e.getSchema();
      (0, i.vA)(t, "Schema is missing.");
      let n = this.getMigrationsSince(t);
      if (!n.ok) throw (console.error("Error migrating store", n.error), Error(n.error));
      let r = n.value;
      if (0 === r.length) return;
      for (let t of (e.setSchema(this.serialize()), r))
        if ("record" === t.scope) {
          let n = [];
          for (let [r, o] of e.entries()) {
            if (!(!t.filter || t.filter(o))) continue;
            let e = (0, i.pN)(o),
              s = t.up(e) ?? e;
            (0, i.n4)(s, o) || n.push([r, s]);
          }
          for (let [t, r] of n) e.set(t, r);
        } else if ("store" === t.scope) {
          let n = Object.fromEntries(e.entries()),
            r = (0, i.pN)(n);
          for (let [o, s] of Object.entries((r = t.up(r) ?? r)))
            s && ((0, i.n4)(s, n[o]) || e.set(o, s));
          for (let t of Object.keys(n)) r[t] || e.delete(t);
        } else "storage" === t.scope ? t.up(e) : (0, i.h6)(t);
      let o = [];
      for (let [t, n] of e.entries()) "document" !== this.getType(n.typeName).scope && o.push(t);
      for (let t of o) e.delete(t);
    }
    migrateStoreSnapshot(e, t) {
      let n = this.getMigrationsSince(e.schema);
      if (!n.ok)
        return (console.error("Error migrating store", n.error), { type: "error", reason: eo });
      if (0 === n.value.length) return { type: "success", value: e.store };
      let r = Object.assign(new Map((0, i.iA)(e.store).map(G)), {
        getSchema: () => e.schema,
        setSchema: (e) => {},
      });
      try {
        if ((this.migrateStorage(r), !t?.mutateInputStore))
          return { type: "success", value: Object.fromEntries(r.entries()) };
        for (let [t, n] of r.entries()) e.store[t] = n;
        for (let t of Object.keys(e.store)) r.has(t) || delete e.store[t];
        return { type: "success", value: e.store };
      } catch (e) {
        return (console.error("Error migrating store", e), { type: "error", reason: eo });
      }
    }
    createIntegrityChecker(e) {
      return this.options.createIntegrityChecker?.(e) ?? void 0;
    }
    serialize() {
      return {
        schemaVersion: 2,
        sequences: Object.fromEntries(
          Object.values(this.migrations).map(({ sequenceId: e, sequence: t }) => [
            e,
            t.length ? et(t.at(-1).id).version : 0,
          ]),
        ),
      };
    }
    serializeEarliestVersion() {
      return {
        schemaVersion: 2,
        sequences: Object.fromEntries(
          Object.values(this.migrations).map(({ sequenceId: e }) => [e, 0]),
        ),
      };
    }
    getType(e) {
      let t = (0, i.g5)(this.types, e);
      return ((0, i.vA)(t, "record type does not exist"), t);
    }
  }
  (0, i.lF)("@tldraw/store", "5.5.2", "esm");
};
export default factory;
