// Webpack 78616
const factory = (e, t, r) => {
  "use strict";
  (Object.defineProperty(t, "__esModule", { value: !0 }),
    Object.defineProperty(t, "ClientSegmentRoot", {
      enumerable: !0,
      get: function () {
        return o;
      },
    }));
  let n = r(95155),
    a = r(22909),
    u = r(12115),
    l = r(58956);
  function o({ Component: e, slots: t, serverProvidedParams: r }) {
    let i;
    if (null !== r) i = r.params;
    else {
      let e = (0, u.use)(a.LayoutRouterContext);
      i = null !== e ? e.parentParams : {};
    }
    let s = (0, l.createClientParams)(i);
    return (0, n.jsx)(e, { ...t, params: s });
  }
  ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
    void 0 === t.default.__esModule &&
    (Object.defineProperty(t.default, "__esModule", { value: !0 }),
    Object.assign(t.default, t),
    (e.exports = t.default));
};
export default factory;
