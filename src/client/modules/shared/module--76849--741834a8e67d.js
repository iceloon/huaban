// Webpack 76849
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n,
    a = {
      EntryStatus: function () {
        return o;
      },
      Fallback: function () {
        return i;
      },
      createCacheMap: function () {
        return c;
      },
      deleteFromCacheMap: function () {
        return y;
      },
      deleteMapEntry: function () {
        return g;
      },
      getFromCacheMap: function () {
        return f;
      },
      isValueExpired: function () {
        return d;
      },
      setInCacheMap: function () {
        return p;
      },
      setSizeInCacheMap: function () {
        return _;
      },
    };
  for (var u in a) Object.defineProperty(t, u, { enumerable: !0, get: a[u] });
  let l = r(42777);
  var o =
    (((n = {})[(n.Empty = 0)] = "Empty"),
    (n[(n.Pending = 1)] = "Pending"),
    (n[(n.Fulfilled = 2)] = "Fulfilled"),
    (n[(n.Rejected = 3)] = "Rejected"),
    n);
  let i = {},
    s = {};
  function c() {
    return { parent: null, key: null, value: null, map: null, prev: null, next: null, size: 0 };
  }
  function f(e, t, r, n, a, u) {
    let o = (function e(t, r, n, a, u, l, o) {
      let c, f;
      if (null !== a) ((c = a.value), (f = a.parent));
      else if (u && l !== s) ((c = s), (f = null));
      else {
        if (null === n.value) return n;
        let e = n.value;
        return d(t, r, e) ? (g(n), null) : o && 2 !== e.status ? null : n;
      }
      let p = n.map;
      if (null !== p) {
        let n = p.get(c);
        if (void 0 !== n) {
          let a = e(t, r, n, f, u, c, o);
          if (null !== a) return a;
        }
        let a = p.get(i);
        if (void 0 !== a) return e(t, r, a, f, u, c, o);
      }
      return null;
    })(e, t, r, n, a, 0, u);
    return null === o || null === o.value ? null : ((0, l.lruPut)(o), o.value);
  }
  function d(e, t, r) {
    return r.staleAt <= e || r.version < t;
  }
  function p(e, t, r, n) {
    let a = (function (e, t, r) {
      let n = e,
        a = t,
        u = null;
      for (;;) {
        let e = u;
        if (null !== a) ((u = a.value), (a = a.parent));
        else if (r && e !== s) {
          if (null === n.value) return n;
          u = s;
        } else break;
        let t = n.map;
        if (null !== t) {
          let e = t.get(u);
          if (void 0 !== e) {
            n = e;
            continue;
          }
        } else ((t = new Map()), (n.map = t));
        let l = { parent: n, key: u, value: null, map: null, prev: null, next: null, size: 0 };
        (t.set(u, l), (n = l));
      }
      return n;
    })(e, t, n);
    (h(a, r), (0, l.lruPut)(a), (0, l.updateLruSize)(a, r.size));
  }
  function h(e, t) {
    null !== e.value && ((e.value.ref = null), (e.value = null));
    let r = t.ref;
    ((e.value = t),
      (t.ref = e),
      (0, l.updateLruSize)(e, t.size),
      null !== r && r !== e && r.value === t && g(r));
  }
  function y(e) {
    let t = e.ref;
    null !== t && ((e.ref = null), g(t));
  }
  function g(e) {
    ((e.value = null), (0, l.deleteFromLru)(e));
    let t = e.map;
    if (null === t) {
      let t = e.parent,
        r = e.key;
      for (; null !== t; ) {
        let e = t.map;
        if (null !== e && (e.delete(r), 0 === e.size) && ((t.map = null), null === t.value)) {
          ((r = t.key), (t = t.parent));
          continue;
        }
        break;
      }
    } else {
      let r = t.get(s);
      void 0 !== r && null !== r.value && h(e, r.value);
    }
  }
  function _(e, t) {
    let r = e.ref;
    null !== r && ((e.size = t), (0, l.updateLruSize)(r, t));
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
