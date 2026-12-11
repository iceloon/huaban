// Webpack 95236
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    createSkippedSegmentData: function () {
      return l;
    },
    readFulfilledValue: function () {
      return o;
    },
    segmentToTransportSegment: function () {
      return s;
    },
    transportNodeToFlightRouterState: function () {
      return function e(t, r) {
        let n = {},
          a = t.c;
        if (void 0 !== a) for (let [t, u] of a) n[t] = e(u, r);
        let l = [c(t.s), n];
        return (void 0 !== t.h && (l[4] = t.h), l[0] === u.PAGE_SEGMENT_KEY && (l[5] = r), l);
      };
    },
    transportSegmentToSegment: function () {
      return c;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(78237);
  function l() {
    return { r: null, p: !0, v: null };
  }
  function o(e, t, r = t) {
    switch ((e.then(i, i), e.status)) {
      case "fulfilled":
        return e.value;
      case "rejected":
        return r;
      default:
        return t;
    }
  }
  let i = () => {};
  function s(e) {
    return "string" == typeof e ? e : { n: e[0], t: e[2], k: e[1], s: e[3] };
  }
  function c(e) {
    return "string" == typeof e ? e : [e.n, e.k ?? "", e.t, e.s];
  }
};
export default factory;
