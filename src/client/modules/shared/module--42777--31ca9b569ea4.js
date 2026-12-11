// Webpack 42777
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    cleanup: function () {
      return p;
    },
    deleteFromLru: function () {
      return f;
    },
    lruPut: function () {
      return s;
    },
    updateLruSize: function () {
      return c;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(76849),
    l = r(57705),
    o = null,
    i = 0;
  function s(e) {
    if (o === e) return;
    let t = e.prev,
      r = e.next;
    if (
      (null === r || null === t ? ((i += e.size), d()) : ((t.next = r), (r.prev = t)), null === o)
    )
      ((e.prev = e), (e.next = e));
    else {
      let t = o.prev;
      ((e.prev = t), null !== t && (t.next = e), (e.next = o), (o.prev = e));
    }
    o = e;
  }
  function c(e, t) {
    let r = e.size;
    ((e.size = t), null !== e.next && ((i = i - r + t), d()));
  }
  function f(e) {
    let t = e.next,
      r = e.prev;
    null !== t &&
      null !== r &&
      ((i -= e.size),
      (e.next = null),
      (e.prev = null),
      o === e
        ? t === o
          ? (o = null)
          : ((o = t), (r.next = t), (t.prev = r))
        : ((r.next = t), (t.prev = r)));
  }
  function d() {
    i <= 0x3200000 || (0, l.pingPrefetchScheduler)();
  }
  function p() {
    if (!(i <= 0x3200000))
      for (; i > 0x2d00000 && null !== o; ) {
        let e = o.prev;
        null !== e && (0, u.deleteMapEntry)(e);
      }
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
