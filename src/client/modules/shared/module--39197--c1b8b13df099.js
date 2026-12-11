// Webpack 39197
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r = {
    beginLockedNavigation: function () {
      return f;
    },
    beginNavigationLockPrefetch: function () {
      return u;
    },
    getCurrentNavigationGate: function () {
      return d;
    },
    getNavigationLockSegmentCacheMap: function () {
      return l;
    },
    getPreLockFetch: function () {
      return a;
    },
    isNavigationLocked: function () {
      return c;
    },
    resetNavigationLockToPending: function () {
      return p;
    },
    resolveNavigationLockPrefetch: function () {
      return o;
    },
    shouldRestrictNavigationToShell: function () {
      return h;
    },
    startListeningForInstantNavigationCookie: function () {
      return i;
    },
    updateCapturedSPAToTree: function () {
      return s;
    },
  };
  for (var n in r) Object.defineProperty(t, n, { enumerable: !0, get: r[n] });
  function a() {
    return null;
  }
  function u() {
    return null;
  }
  function l() {
    return null;
  }
  function o(e) {}
  function i() {}
  function s(e, t) {}
  function c() {
    return !1;
  }
  function f() {
    return null;
  }
  function d() {
    return null;
  }
  function p() {}
  function h(e, t) {
    return !1;
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
