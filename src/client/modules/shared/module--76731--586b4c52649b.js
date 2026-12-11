// Webpack 76731
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r,
    n = {
      PrefetchHint: function () {
        return u;
      },
      StaticAttemptHints: function () {
        return o;
      },
      StaticPrefetchDisabled: function () {
        return l;
      },
      SubtreePrefetchHints: function () {
        return i;
      },
      propagateSubtreeBits: function () {
        return s;
      },
    };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  var u =
    (((r = {})[(r.SubtreeHasPartialPrefetching = 2)] = "SubtreeHasPartialPrefetching"),
    (r[(r.SegmentHasLoadingBoundary = 4)] = "SegmentHasLoadingBoundary"),
    (r[(r.SubtreeHasLoadingBoundary = 8)] = "SubtreeHasLoadingBoundary"),
    (r[(r.IsRootLayoutOrAbove = 16)] = "IsRootLayoutOrAbove"),
    (r[(r.ParentInlinedIntoSelf = 32)] = "ParentInlinedIntoSelf"),
    (r[(r.InlinedIntoChild = 64)] = "InlinedIntoChild"),
    (r[(r.HeadInlinedIntoSelf = 128)] = "HeadInlinedIntoSelf"),
    (r[(r.HeadOutlined = 256)] = "HeadOutlined"),
    (r[(r.InliningHintsStale = 512)] = "InliningHintsStale"),
    (r[(r.PrefetchDisabled = 1024)] = "PrefetchDisabled"),
    (r[(r.SubtreeHasInstantFalse = 8192)] = "SubtreeHasInstantFalse"),
    (r[(r.ShouldAttemptStaticShell = 16384)] = "ShouldAttemptStaticShell"),
    (r[(r.ShouldAttemptStaticPrefetch = 32768)] = "ShouldAttemptStaticPrefetch"),
    (r[(r.IsClosedParam = 65536)] = "IsClosedParam"),
    (r[(r.SubtreeHasClosedParams = 131072)] = "SubtreeHasClosedParams"),
    r);
  let l = 1024,
    o = 49152,
    i = 139274;
  function s(e, t) {
    return (
      2 & t && (e |= 2),
      12 & t && (e |= 8),
      8192 & t && (e |= 8192),
      196608 & t && (e |= 131072),
      e
    );
  }
};
export default factory;
