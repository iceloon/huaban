// Webpack 55437
const factory = (e, t, r) => {
  "use strict";
  Object.defineProperty(t, "__esModule", { value: !0 });
  var n = {
    dispatchAppRouterAction: function () {
      return s;
    },
    dispatchGestureState: function () {
      return f;
    },
    refreshOnInstantNavigationUnlock: function () {
      return i;
    },
    useActionQueue: function () {
      return d;
    },
  };
  for (var a in n) Object.defineProperty(t, a, { enumerable: !0, get: n[a] });
  let u = r(66388)._(r(12115)),
    l = r(38108);
  r(74616);
  let o = null;
  function i() {}
  function s(e) {
    if (null === o)
      throw Error("Internal Next.js error: Router action dispatched before initialization.");
    o(e);
  }
  let c = null;
  function f(e) {
    if (null === c)
      throw Error("Internal Next.js error: Router action dispatched before initialization.");
    c(e);
  }
  function d(e) {
    let [t, r] = u.default.useState(e.state),
      [n, a] = (0, u.useOptimistic)(t);
    ((c = a), (o = (t) => e.dispatch(t, r)));
    let i = (0, u.useMemo)(() => n, [n]);
    return (0, l.isThenable)(i) ? (0, u.use)(i) : i;
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
