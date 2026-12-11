// Webpack 22213
const factory = (e, t) => {
  "use strict";
  function r(e, t) {
    var r = e.length;
    for (e.push(t); 0 < r; ) {
      var n = (r - 1) >>> 1,
        a = e[n];
      if (0 < u(a, t)) ((e[n] = t), (e[r] = a), (r = n));
      else break;
    }
  }
  function n(e) {
    return 0 === e.length ? null : e[0];
  }
  function a(e) {
    if (0 === e.length) return null;
    var t = e[0],
      r = e.pop();
    if (r !== t) {
      e[0] = r;
      for (var n = 0, a = e.length, l = a >>> 1; n < l; ) {
        var o = 2 * (n + 1) - 1,
          i = e[o],
          s = o + 1,
          c = e[s];
        if (0 > u(i, r))
          s < a && 0 > u(c, i)
            ? ((e[n] = c), (e[s] = r), (n = s))
            : ((e[n] = i), (e[o] = r), (n = o));
        else if (s < a && 0 > u(c, r)) ((e[n] = c), (e[s] = r), (n = s));
        else break;
      }
    }
    return t;
  }
  function u(e, t) {
    var r = e.sortIndex - t.sortIndex;
    return 0 !== r ? r : e.id - t.id;
  }
  if (
    ((t.unstable_now = void 0),
    "object" == typeof performance && "function" == typeof performance.now)
  ) {
    var l,
      o = performance;
    t.unstable_now = function () {
      return o.now();
    };
  } else {
    var i = Date,
      s = i.now();
    t.unstable_now = function () {
      return i.now() - s;
    };
  }
  var c = [],
    f = [],
    d = 1,
    p = null,
    h = 3,
    y = !1,
    g = !1,
    _ = !1,
    v = !1,
    m = "function" == typeof setTimeout ? setTimeout : null,
    b = "function" == typeof clearTimeout ? clearTimeout : null,
    P = "u" > typeof setImmediate ? setImmediate : null;
  function S(e) {
    for (var t = n(f); null !== t; ) {
      if (null === t.callback) a(f);
      else if (t.startTime <= e) (a(f), (t.sortIndex = t.expirationTime), r(c, t));
      else break;
      t = n(f);
    }
  }
  function R(e) {
    if (((_ = !1), S(e), !g))
      if (null !== n(c)) ((g = !0), E || ((E = !0), l()));
      else {
        var t = n(f);
        null !== t && x(R, t.startTime - e);
      }
  }
  var E = !1,
    T = -1,
    O = 5,
    j = -1;
  function w() {
    return !!v || !(t.unstable_now() - j < O);
  }
  function A() {
    if (((v = !1), E)) {
      var e = t.unstable_now();
      j = e;
      var r = !0;
      try {
        e: {
          ((g = !1), _ && ((_ = !1), b(T), (T = -1)), (y = !0));
          var u = h;
          try {
            t: {
              for (S(e), p = n(c); null !== p && !(p.expirationTime > e && w()); ) {
                var o = p.callback;
                if ("function" == typeof o) {
                  ((p.callback = null), (h = p.priorityLevel));
                  var i = o(p.expirationTime <= e);
                  if (((e = t.unstable_now()), "function" == typeof i)) {
                    ((p.callback = i), S(e), (r = !0));
                    break t;
                  }
                  (p === n(c) && a(c), S(e));
                } else a(c);
                p = n(c);
              }
              if (null !== p) r = !0;
              else {
                var s = n(f);
                (null !== s && x(R, s.startTime - e), (r = !1));
              }
            }
            break e;
          } finally {
            ((p = null), (h = u), (y = !1));
          }
        }
      } finally {
        r ? l() : (E = !1);
      }
    }
  }
  if ("function" == typeof P)
    l = function () {
      P(A);
    };
  else if ("u" > typeof MessageChannel) {
    var C = new MessageChannel(),
      M = C.port2;
    ((C.port1.onmessage = A),
      (l = function () {
        M.postMessage(null);
      }));
  } else
    l = function () {
      m(A, 0);
    };
  function x(e, r) {
    T = m(function () {
      e(t.unstable_now());
    }, r);
  }
  ((t.unstable_IdlePriority = 5),
    (t.unstable_ImmediatePriority = 1),
    (t.unstable_LowPriority = 4),
    (t.unstable_NormalPriority = 3),
    (t.unstable_Profiling = null),
    (t.unstable_UserBlockingPriority = 2),
    (t.unstable_cancelCallback = function (e) {
      e.callback = null;
    }),
    (t.unstable_forceFrameRate = function (e) {
      0 > e || 125 < e
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (O = 0 < e ? Math.floor(1e3 / e) : 5);
    }),
    (t.unstable_getCurrentPriorityLevel = function () {
      return h;
    }),
    (t.unstable_next = function (e) {
      switch (h) {
        case 1:
        case 2:
        case 3:
          var t = 3;
          break;
        default:
          t = h;
      }
      var r = h;
      h = t;
      try {
        return e();
      } finally {
        h = r;
      }
    }),
    (t.unstable_requestPaint = function () {
      v = !0;
    }),
    (t.unstable_runWithPriority = function (e, t) {
      switch (e) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          e = 3;
      }
      var r = h;
      h = e;
      try {
        return t();
      } finally {
        h = r;
      }
    }),
    (t.unstable_scheduleCallback = function (e, a, u) {
      var o = t.unstable_now();
      switch (
        ((u =
          "object" == typeof u && null !== u && "number" == typeof (u = u.delay) && 0 < u
            ? o + u
            : o),
        e)
      ) {
        case 1:
          var i = -1;
          break;
        case 2:
          i = 250;
          break;
        case 5:
          i = 0x3fffffff;
          break;
        case 4:
          i = 1e4;
          break;
        default:
          i = 5e3;
      }
      return (
        (i = u + i),
        (e = {
          id: d++,
          callback: a,
          priorityLevel: e,
          startTime: u,
          expirationTime: i,
          sortIndex: -1,
        }),
        u > o
          ? ((e.sortIndex = u),
            r(f, e),
            null === n(c) && e === n(f) && (_ ? (b(T), (T = -1)) : (_ = !0), x(R, u - o)))
          : ((e.sortIndex = i), r(c, e), g || y || ((g = !0), E || ((E = !0), l()))),
        e
      );
    }),
    (t.unstable_shouldYield = w),
    (t.unstable_wrapCallback = function (e) {
      var t = h;
      return function () {
        var r = h;
        h = t;
        try {
          return e.apply(this, arguments);
        } finally {
          h = r;
        }
      };
    }));
};
export default factory;
