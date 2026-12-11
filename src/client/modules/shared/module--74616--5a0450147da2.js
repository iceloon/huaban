// Webpack 74616
const factory = (e, t) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var r,
    n,
    a = {
      ACTION_HMR_REFRESH: function () {
        return c;
      },
      ACTION_NAVIGATE: function () {
        return o;
      },
      ACTION_REFRESH: function () {
        return l;
      },
      ACTION_RESTORE: function () {
        return i;
      },
      ACTION_SERVER_ACTION: function () {
        return f;
      },
      ACTION_SERVER_PATCH: function () {
        return s;
      },
      PrefetchKind: function () {
        return d;
      },
      ScrollBehavior: function () {
        return p;
      },
    };
  for (var u in a) Object.defineProperty(t, u, { enumerable: !0, get: a[u] });
  let l = "refresh",
    o = "navigate",
    i = "restore",
    s = "server-patch",
    c = "hmr-refresh",
    f = "server-action";
  var d = (((r = {}).AUTO = "auto"), (r.FULL = "full"), r),
    p = (((n = {})[(n.Default = 0)] = "Default"), (n[(n.NoScroll = 1)] = "NoScroll"), n);
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
