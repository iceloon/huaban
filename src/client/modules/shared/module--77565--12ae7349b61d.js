// Webpack 77565
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r,
    n,
    a,
    u = {
      FetchStrategy: function () {
        return s;
      },
      NavigationResultTag: function () {
        return o;
      },
      PrefetchPriority: function () {
        return i;
      },
    };
  for (var l in u) Object.defineProperty(t, l, { enumerable: !0, get: u[l] });
  var o =
      (((r = {})[(r.MPA = 0)] = "MPA"),
      (r[(r.Success = 1)] = "Success"),
      (r[(r.NoOp = 2)] = "NoOp"),
      (r[(r.Async = 3)] = "Async"),
      r),
    i =
      (((n = {})[(n.Intent = 2)] = "Intent"),
      (n[(n.Default = 1)] = "Default"),
      (n[(n.Background = 0)] = "Background"),
      n),
    s =
      (((a = {})[(a.LoadingBoundary = 0)] = "LoadingBoundary"),
      (a[(a.StaticShell = 1)] = "StaticShell"),
      (a[(a.RuntimeShell = 2)] = "RuntimeShell"),
      (a[(a.PPR = 3)] = "PPR"),
      (a[(a.PPRRuntime = 4)] = "PPRRuntime"),
      (a[(a.Full = 5)] = "Full"),
      a);
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
