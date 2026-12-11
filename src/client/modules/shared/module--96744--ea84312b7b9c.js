// Webpack 96744
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "callServer", {
      enumerable: !0,
      get: function () {
        return l;
      },
    }));
  let n = r(12115),
    a = r(74616),
    u = r(55437);
  async function l(e, t) {
    return new Promise((r, l) => {
      (0, n.startTransition)(() => {
        (0, u.dispatchAppRouterAction)({
          type: a.ACTION_SERVER_ACTION,
          actionId: e,
          actionArgs: t,
          resolve: r,
          reject: l,
        });
      });
    });
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
