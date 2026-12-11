// Webpack 1280
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "reducer", {
      enumerable: !0,
      get: function () {
        return s;
      },
    }));
  let n = r(74616),
    a = r(15368),
    u = r(41467),
    l = r(23629),
    o = r(92512),
    i = r(87491),
    s = function (e, t) {
      switch (t.type) {
        case n.ACTION_NAVIGATE:
          return (0, a.navigateReducer)(e, t);
        case n.ACTION_SERVER_PATCH:
          return (0, u.serverPatchReducer)(e, t);
        case n.ACTION_RESTORE:
          return (0, l.restoreReducer)(e, t);
        case n.ACTION_REFRESH:
          return (0, o.refreshReducer)(e, t);
        case n.ACTION_HMR_REFRESH:
          throw Error(
            "hmrRefresh can only be used in development mode. Please use refresh instead.",
          );
        case n.ACTION_SERVER_ACTION:
          return (0, i.serverActionReducer)(e, t);
        default:
          throw Error("Unknown action");
      }
    };
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
